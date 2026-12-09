import {Box3,BufferAttribute,BufferGeometry,MathUtils,Matrix4,Mesh,Vector3} from './vendor/three.module.js';
import {mergeGeometries} from './vendor/BufferGeometryUtils.js';
import {MeshoptSimplifier} from './vendor/MeshoptSimplifier.js';

// Keep alternate index buffers for dense meshes whose projected error is subpixel.
const prepared=new WeakMap();
const batchesBySource=new WeakMap();
const distantGlass=new WeakMap();

function lensAppearance(material) {
 if(!distantGlass.has(material)){
  const glass=material.clone();
  glass.transmission=0;
  glass.transmissionMap=null;
  glass.transparent=true;
  glass.opacity=1-material.transmission*.78;
  glass.depthWrite=false;
  distantGlass.set(material,glass);
 }
 return distantGlass.get(material);
}

function lensDiameter(object,scale) {
 const {geometry,material}=object;
 if(!geometry.boundingSphere)geometry.computeBoundingSphere();
 const diameter=2*geometry.boundingSphere.radius*scale;
 if(material.name!=='Glass_Lights'||diameter<.9)return diameter;
 // The Aventador stores both rear covers in one mesh, with empty space between them.
 const halves=[new Box3(),new Box3()],point=new Vector3(),center=geometry.boundingSphere.center.x;
 const position=geometry.getAttribute('position');
 for(let i=0;i<position.count;i++){
  point.fromBufferAttribute(position,i);
  halves[Number(point.x>center)].expandByPoint(point);
 }
 return Math.max(...halves.map(box=>box.getSize(point).length()))*scale;
}

function batchVehicleParts(model,source) {
 const selections=new Map();
 const fixedParts=new Set(model.parts.filter(({name})=>!name.includes('wheel_')).map(({group})=>group));
 for(const {group} of model.parts)for(const object of group.children){
  const {geometry,material}=object;
  if(!object.visible||!object.isMesh||object.children.length||object.isSkinnedMesh||object.isReflector||
     Array.isArray(material)||material.transparent||material.transmission||geometry.groups.length||
     Object.keys(geometry.morphAttributes).length||geometry.drawRange.start||Number.isFinite(geometry.drawRange.count))continue;
  const count=geometry.index?.count??geometry.attributes.position.count;
  if(count>9000||Object.values(geometry.attributes).some(attribute=>attribute.isInterleavedBufferAttribute))continue;
  const target=fixedParts.has(group)?model.rig:group;
  const layout=Object.entries(geometry.attributes).map(([name,a])=>
   [name,a.itemSize,a.array.constructor.name,a.normalized].join(':')).sort().join('/');
  const key=[target.uuid,material.uuid,geometry.index!==null,layout,object.castShadow,object.receiveShadow,object.renderOrder].join(';');
  if(!selections.has(key))selections.set(key,{target,objects:[]});
  selections.get(key).objects.push(object);
 }
 model.rig.updateMatrixWorld(true);
 const inverse=new Matrix4(),transform=new Matrix4();
 const cache=batchesBySource.get(source)??new Map();
 batchesBySource.set(source,cache);
 for(const {target,objects} of selections.values()){
  if(objects.length<2)continue;
  const key=[target===model.rig?'body':model.parts.find(part=>part.group===target).name,...objects.map(object=>object.geometry.uuid)].join('/');
  let merged=cache.get(key);
  if(!merged){
   inverse.copy(target.matrixWorld).invert();
   const inputs=objects.map(object=>object.geometry.clone().applyMatrix4(transform.multiplyMatrices(inverse,object.matrixWorld)));
   merged=mergeGeometries(inputs);
   for(const input of inputs)input.dispose();
   if(!merged)continue;
   cache.set(key,merged);
  }
  const first=objects[0],mesh=new Mesh(merged,first.material);
  mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;mesh.renderOrder=first.renderOrder;
  mesh.matrixAutoUpdate=false;
  target.add(mesh);
  for(const object of objects)object.removeFromParent();
 }
}

function indexIdenticalVertices(geometry) {
 const {position}=geometry.attributes;
 const count=position.count;
 const attributes=Object.entries(geometry.attributes).map(([name,attribute])=>({
  name,attribute,bits:new Uint32Array(attribute.array.buffer,attribute.array.byteOffset,attribute.array.length)
 }));
 const capacity=2**Math.ceil(Math.log2(count*2));
 const slots=new Uint32Array(capacity),indices=new Uint32Array(count),unique=new Uint32Array(count);
 let size=0;
 function matches(a,b) {
  for(const {attribute:{itemSize},bits} of attributes)for(let k=0;k<itemSize;k++){
   if(bits[a*itemSize+k]!==bits[b*itemSize+k])return false;
  }
  return true;
 }
 for(let i=0;i<count;i++){
  let hash=2166136261;
  for(const {attribute:{itemSize},bits} of attributes)for(let k=0;k<itemSize;k++){
   hash=Math.imul(hash^bits[i*itemSize+k],16777619);
  }
  let slot=(hash^(hash>>>16))&(capacity-1);
  while(slots[slot]&&!matches(i,unique[slots[slot]-1]))slot=(slot+1)&(capacity-1);
  if(!slots[slot]){unique[size]=i;slots[slot]=++size;}
  indices[i]=slots[slot]-1;
 }
 if(size>count*.85)return;
 // The garage may already have uploaded the old buffers.
 geometry.dispose();
 for(const {name,attribute:{array,itemSize,normalized}} of attributes) {
  const compact=new Float32Array(size*itemSize);
  for(let i=0;i<size;i++)for(let k=0;k<itemSize;k++)compact[i*itemSize+k]=array[unique[i]*itemSize+k];
  geometry.setAttribute(name,new BufferAttribute(compact,itemSize,normalized));
 }
 geometry.setIndex(new BufferAttribute(size<=65536?new Uint16Array(indices):indices,1));
}

function prepareGeometry(geometry) {
 let position=geometry.getAttribute('position');
 const count=geometry.index?.count??position?.count??0;
 if(count<3000||geometry.groups.length||count%3||geometry.drawRange.start||
    geometry.drawRange.count<count||!(position.array instanceof Float32Array)||
    position.isInterleavedBufferAttribute||Object.keys(geometry.morphAttributes).length)return;
 if(!geometry.index&&Object.values(geometry.attributes).every(attribute=>
  !attribute.isInterleavedBufferAttribute&&attribute.array instanceof Float32Array))indexIdenticalVertices(geometry);
 position=geometry.getAttribute('position');
 const normals=geometry.getAttribute('normal'),uv=geometry.getAttribute('uv');
 if(!normals||!uv)return;
 const indices=geometry.index?new Uint32Array(geometry.index.array):Uint32Array.from({length:count},(_,i)=>i);
 const attributes=new Float32Array(position.count*5);
 for(let i=0;i<position.count;i++) {
  const j=i*5;
  attributes[j]=normals.getX(i);attributes[j+1]=normals.getY(i);attributes[j+2]=normals.getZ(i);
  attributes[j+3]=uv.getX(i);attributes[j+4]=uv.getY(i);
 }
 const errorLimit=.012;
 const [reduced,error]=MeshoptSimplifier.simplifyWithAttributes(indices,position.array,3,attributes,5,
  [.04,.04,.04,.09,.09],null,Math.floor(count*.06/3)*3,errorLimit,['ErrorAbsolute']);
 if(reduced.length<3||reduced.length>count*.80)return;
 const detail=new BufferGeometry();
 for(const [name,attribute] of Object.entries(geometry.attributes))detail.setAttribute(name,attribute);
 detail.setIndex(new BufferAttribute(position.count<=65536?new Uint16Array(reduced):reduced,1));
 geometry.computeBoundingSphere();
 detail.boundingSphere=geometry.boundingSphere.clone();
 return {detail,error:Math.max(error,.003)};
}

export async function prepareFleetDetail(slots,progress) {
 for(const slot of slots){
  batchVehicleParts(slot.model,slot.source);
  await new Promise(resolve=>requestAnimationFrame(resolve));
 }
 if(!MeshoptSimplifier.supported)return;
 await MeshoptSimplifier.ready;
 const assets=new Set();
 for(const {model} of slots)model.rig.traverse(object=>{
  if(object.isMesh&&!object.isSkinnedMesh&&!object.isReflector)assets.add(object.geometry);
 });
 let nextYield=performance.now()+12;
 for(const geometry of assets){
  if(!prepared.has(geometry))prepared.set(geometry,prepareGeometry(geometry));
  if(performance.now()<nextYield)continue;
  await new Promise(resolve=>requestAnimationFrame(resolve));
  nextYield=performance.now()+12;
 }
 for(const {model} of slots){
  const variants=[];
  const lenses=[];
  model.rig.updateMatrixWorld(true);
  model.rig.traverse(object=>{
   if(!object.isMesh)return;
   const original=object.geometry,variant=prepared.get(original);
   const scale=object.matrixWorld.getMaxScaleOnAxis();
   if(variant)variants.push({object,original,...variant,error:variant.error*scale});
   const material=object.material;
   if(material.transmission>0&&material.thickness===0){
    const diameter=lensDiameter(object,scale);
    // Apply only to compact lenses. Windscreens and other large glazing keep refraction.
    if(diameter<.9)lenses.push({object,material,approximation:lensAppearance(material),diameter});
   }
  });
  model.renderDetail=variants;
  model.renderLenses=lenses;
 }
 progress('Vehicle graphics ready');
}

export function updateVehicleDetail(model,distance,camera,pixelHeight) {
 if(!model.renderDetail?.length&&!model.renderLenses?.length)return;
 const focalLength=camera?pixelHeight/(2*Math.tan(MathUtils.degToRad(camera.fov*.5))):Infinity;
 const pixelsPerMetre=distance>24?focalLength/(distance-8):Infinity;
 for(const {object,original,detail,error} of model.renderDetail??[]) {
  object.geometry=error*pixelsPerMetre<.24?detail:original;
 }
 for(const {object,material,approximation,diameter} of model.renderLenses??[]) {
  object.material=diameter*pixelsPerMetre<=14?approximation:material;
 }
}
