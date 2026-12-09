import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {MeshoptDecoder} from './vendor/meshopt_decoder.module.js';

export const pedestrianVariants=28;
const directory='/assets/drive/';
const sharedGeometry=new WeakSet();
const sharedMaterials=new WeakSet();

export function isSharedStreetAsset(resource) {
 return sharedGeometry.has(resource)||sharedMaterials.has(resource);
}

const sceneryLoader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

function loadScenery(name) {
 return sceneryLoader.loadAsync(directory+name+'.glb').then(asset=>{
  asset.scene.traverse(object=>{
   if(!object.isMesh)return;
   sharedGeometry.add(object.geometry);
   if(Array.isArray(object.material))object.material.forEach(material=>sharedMaterials.add(material));
   else sharedMaterials.add(object.material);
  });
  return asset;
 });
}

let driverHead;
export function loadDriverHead() {
 return driverHead??=loadScenery('driver-head').then(asset=>asset.scene);
}

export async function loadLandmarkAssets() {
 const [crate,barrier]=await Promise.all(['base-crate','bridge-barrier'].map(loadScenery));
 return {crate,barrier};
}

export function loadStreetAssets() {
 const people=new Map(),pending=[];
 let hero;
 let active=0;
 function pump() {
  while(active<4&&pending.length) {
   const {name,resolve,reject}=pending.shift();
   active++;
   loadScenery(name).then(resolve,reject).finally(()=>{active--;pump();});
  }
 }
 function person(variant) {
  if(!people.has(variant)) {
   const name='person-'+String(variant+1).padStart(2,'0');
   people.set(variant,new Promise((resolve,reject)=>{
    pending.push({name,resolve,reject});pump();
   }));
  }
  return people.get(variant);
 }
 return {
  person,
  hero:()=>hero??=loadScenery('person-hero'),
  props:Promise.all(['street-tree','street-bench','street-planter'].map(loadScenery))
 };
}

export function createPedestrianDetail(asset,parent,phase) {
 const figure=asset.scene.clone(true);
 const copies=new Map();
 const nodes=[];
 figure.traverse(object=>nodes.push(object));
 let index=0;
 asset.scene.traverse(object=>copies.set(object,nodes[index++]));
 asset.scene.traverse(object=>{
  if(!object.isMesh)return;
  const mesh=copies.get(object);
  mesh.castShadow=mesh.receiveShadow=true;
  if(!object.isSkinnedMesh)return;
  const skeleton=new T.Skeleton(object.skeleton.bones.map(bone=>copies.get(bone)),object.skeleton.boneInverses);
  mesh.bind(skeleton,object.bindMatrix);
  // The street-level observer controls visibility, including the animated bounds.
  mesh.frustumCulled=false;
 });
 figure.visible=false;
 parent.add(figure);
 const mixer=new T.AnimationMixer(figure);
 const idle=mixer.clipAction(T.AnimationClip.findByName(asset.animations,'Idle')).play();
 const walk=mixer.clipAction(T.AnimationClip.findByName(asset.animations,'Walk')).play();
 const walkingSpeed=asset.parser.json.extras?.streetWalkSpeed??1.23;
 idle.time=phase%idle.getClip().duration;
 walk.time=phase%walk.getClip().duration;
 return {
  figure,
  update(step,pace,speed) {
   const stride=T.MathUtils.smoothstep(pace,.08,.72);
   idle.setEffectiveWeight(1-stride);
   walk.setEffectiveWeight(stride).setEffectiveTimeScale(speed*pace/walkingSpeed);
   mixer.update(step);
  }
 };
}

export function instanceStreetAsset(root,asset,placements,{height,castShadow=true}={}) {
 const scene=asset.scene;
 scene.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(scene);
 const center=bounds.getCenter(new T.Vector3());
 const base=new T.Vector3(-center.x,-bounds.min.y,-center.z);
 const measuredHeight=bounds.max.y-bounds.min.y;
 const chunks=new Map(),meshParts=[];
 scene.traverse(object=>{if(object.isMesh)meshParts.push(object);});
 for(const point of placements) {
  const key=Math.floor(point.x/125)+':'+Math.floor(point.z/125);
  if(!chunks.has(key))chunks.set(key,[]);
  chunks.get(key).push(point);
 }
 const transform=new T.Object3D(),matrix=new T.Matrix4();
 const origin=new T.Matrix4().makeTranslation(base.x,base.y,base.z);
 const result=[];
 for(const points of chunks.values())for(const part of meshParts) {
  const mesh=new T.InstancedMesh(part.geometry,part.material,points.length);
  mesh.castShadow=castShadow;mesh.receiveShadow=true;
  points.forEach((point,index)=>{
   const scale=(point.height??height??measuredHeight)/measuredHeight;
   transform.position.set(point.x,point.y??0,point.z);
   transform.rotation.y=point.angle??0;
   transform.scale.set(scale*(point.width??1),scale,scale*(point.width??1));
   transform.updateMatrix();
   mesh.setMatrixAt(index,matrix.copy(transform.matrix).multiply(origin).multiply(part.matrixWorld));
   if(point.tint)mesh.setColorAt(index,new T.Color(point.tint));
  });
  mesh.computeBoundingSphere();root.add(mesh);result.push(mesh);
 }
 return result;
}
