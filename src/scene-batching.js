import * as T from './vendor/three.module.js';

// Merge stationary objects by material and neighbourhood, retaining frustum culling.
function mergeGeometry(objects) {
  const sizes=objects.map(object=>object.geometry.index?.count??object.geometry.attributes.position.count);
  const count=sizes.reduce((sum,value)=>sum+value,0);
  const geometry=new T.BufferGeometry();
  const layout=[['position',3],['normal',3],['uv',2]];
  const merged=layout.map(([,size])=>new Float32Array(count*size));
  let offset=0;
  for(const object of objects) {
    const source=object.geometry.clone().applyMatrix4(object.matrixWorld);
    const index=source.index;
    const length=index?.count??source.attributes.position.count;
    for(const [channel,[name,size]] of layout.entries()){
      const attribute=source.getAttribute(name),values=merged[channel];
      if(!attribute)continue;
      for(let i=0;i<length;i++) {
        const vertex=index?index.getX(i):i;
        for(let component=0;component<size;component++)values[(offset+i)*size+component]=attribute.getComponent(vertex,component);
      }
    }
    offset+=length;
    source.dispose();
  }
  for(const [channel,[name,size]] of layout.entries())geometry.setAttribute(name,new T.BufferAttribute(merged[channel],size));
  geometry.computeBoundingSphere();
  return geometry;
}

export function batchPark(root,actors) {
  root.updateMatrixWorld(true);
  const dynamic=new Map();
  for(const actor of actors) actor.traverse(object=>{if(object.isMesh)dynamic.set(object,actor);});
  const stationary=new Map();
  const moving=new Map();
  let original=0;
  root.traverse(object=>{
    if(!object.isMesh||object.isInstancedMesh||Array.isArray(object.material))return;
    const mat=object.material;
    if(mat.transparent||mat.isShaderMaterial||object.userData.unbatched)return;
    original++;
    if(dynamic.has(object)) {
      const key=object.userData.trafficPart
        ?[object.geometry.uuid,mat.userData.trafficLamp??mat.userData.trafficBatch??mat.uuid].join(':')
        :object.geometry.type+JSON.stringify(object.geometry.parameters)+mat.type+mat.roughness+mat.metalness;
      if(!moving.has(key))moving.set(key,[]);
      moving.get(key).push(object);
    } else {
      const position=new T.Vector3().setFromMatrixPosition(object.matrixWorld);
      const key=[mat.uuid,Math.floor(position.x/120),Math.floor(position.z/120),object.castShadow].join(':');
      if(!stationary.has(key))stationary.set(key,[]);
      stationary.get(key).push(object);
    }
  });
  const chunks=new Map(),bounds=new T.Sphere();
  const tileWidth=180;
  function indexScenery(object) {
    object.geometry.computeBoundingSphere();
    bounds.copy(object.geometry.boundingSphere).applyMatrix4(object.matrixWorld);
    if(bounds.radius>160)return;
    const x=Math.floor(bounds.center.x/tileWidth),z=Math.floor(bounds.center.z/tileWidth),key=x+':'+z;
    if(!chunks.has(key)) {
      const group=new T.Group(),chunk={group,x:(x+.5)*tileWidth,z:(z+.5)*tileWidth,radius:0};
      group.matrixAutoUpdate=false;root.add(group);chunks.set(key,chunk);
    }
    const chunk=chunks.get(key);
    chunk.radius=Math.max(chunk.radius,Math.hypot(bounds.center.x-chunk.x,bounds.center.y,bounds.center.z-chunk.z)+bounds.radius);
    chunk.group.attach(object);
    object.matrixAutoUpdate=false;
  }
  let stationaryBatches=0;
  for(const objects of stationary.values()) {
    if(objects.length<2){indexScenery(objects[0]);stationaryBatches++;continue;}
    const combined=new T.Mesh(mergeGeometry(objects),objects[0].material);
    combined.castShadow=objects[0].castShadow;combined.receiveShadow=true;
    root.add(combined);indexScenery(combined);stationaryBatches++;
    for(const object of objects){object.removeFromParent();object.geometry.dispose();}
  }
  const instances=[];
  for(const objects of moving.values()) {
    const surface=objects[0].material.clone();surface.color.set(0xffffff);
    const batch=new T.InstancedMesh(objects[0].geometry,surface,objects.length);
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
    batch.castShadow=objects[0].castShadow;batch.receiveShadow=true;
    // Moving pedestrians range around the track; per-batch bounds are updated below.
    batch.frustumCulled=false;
    objects.forEach((object,index)=>{object.visible=false;batch.setColorAt(index,object.material.color);});
    root.add(batch);instances.push({batch,objects,owners:objects.map(object=>dynamic.get(object))});
  }
  const tint=new T.Color();
  const nearby=new Set();
  const actorPosition=new T.Vector3();
  const inverseRoot=new T.Matrix4(),localMatrix=new T.Matrix4();
  function updateScenery(observer,frustum) {
    if(!observer)return;
    root.updateWorldMatrix(true,false);
    for(const chunk of chunks.values()){
      const distance=Math.hypot(observer.x-chunk.x,observer.z-chunk.z);
      bounds.center.set(chunk.x,0,chunk.z).applyMatrix4(root.matrixWorld);
      bounds.radius=chunk.radius;
      // Keep nearby offscreen casters and restore the full camera radius when using mirrors.
      const inView=distance<185+bounds.radius||(distance<1590+bounds.radius&&(!frustum||frustum.intersectsSphere(bounds)));
      if(inView&&!chunk.group.parent)root.add(chunk.group);
      else if(!inView&&chunk.group.parent)chunk.group.removeFromParent();
    }
  }
  function restoreScenery(){for(const {group} of chunks.values())if(!group.parent)root.add(group);}
  function update(observer,frustum) {
    if(observer)updateScenery(observer,frustum);
    else root.updateWorldMatrix(true,false);
    nearby.clear();
    inverseRoot.copy(root.matrixWorld).invert();
    for(const actor of actors){
      if(!actor.visible)continue;
      actor.updateWorldMatrix(true,false);
      actorPosition.setFromMatrixPosition(actor.matrixWorld).applyMatrix4(inverseRoot);
      // Keep distant actors outside the animation and instance update budget.
      if(observer&&(actorPosition.x-observer.x)**2+(actorPosition.z-observer.z)**2>970**2)continue;
      nearby.add(actor);actor.updateMatrixWorld(true);
    }
    for(const {batch,objects,owners} of instances) {
      let count=0;
      for(let i=0;i<objects.length;i++) {
        if(!nearby.has(owners[i]))continue;
        const object=objects[i],material=object.material;
        batch.setMatrixAt(count,localMatrix.multiplyMatrices(inverseRoot,object.matrixWorld));
        tint.copy(material.color);
        if(material.emissive?.getHex())tint.multiplyScalar(1+material.emissiveIntensity*3);
        batch.setColorAt(count++,tint);
      }
      batch.count=count;
      if(!count)continue;
      batch.instanceMatrix.clearUpdateRanges();
      batch.instanceMatrix.addUpdateRange(0,count*16);
      batch.instanceMatrix.needsUpdate=true;
      batch.instanceColor.clearUpdateRanges();
      batch.instanceColor.addUpdateRange(0,count*3);
      batch.instanceColor.needsUpdate=true;
    }
  }
  update();
  return {update,updateScenery,restoreScenery,stats:{original,batches:stationaryBatches+instances.length}};
}
