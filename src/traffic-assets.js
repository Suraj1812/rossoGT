import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';

const profiles={
 sedan:{halfWidth:.96,halfLength:2.27,height:1.55,radius:.34,axles:[-1.21,1.12],eye:[.38,1.19,.07]},
 suv:{halfWidth:.98,halfLength:2.43,height:1.73,radius:.38,axles:[-.99,1.35],eye:[.40,1.34,.21]},
 taxi:{halfWidth:.96,halfLength:2.28,height:1.79,radius:.34,axles:[-1.27,1.20],eye:[.38,1.19,.21]},
 delivery:{halfWidth:1.20,halfLength:3.70,height:3.17,radius:.47,axles:[-1.42,2.20],eye:[.58,2.01,1.97]},
 bus:{halfWidth:1.23,halfLength:4.79,height:3.25,radius:.46,axles:[-2.82,2.53],eye:[.53,2.23,3.73]}
};

const geometry=new Map(),sharedGeometry=new WeakSet();
const paintColors=new Map();
let loading,materials;

export function isTrafficGeometry(asset){return sharedGeometry.has(asset);}

export function loadTrafficAssets() {
 loading??=new GLTFLoader().loadAsync('/assets/drive/traffic.glb').then(asset=>{
  asset.scene.traverse(mesh=>{
   if(!mesh.isMesh)return;
   geometry.set(mesh.name,mesh.geometry);
   sharedGeometry.add(mesh.geometry);
   mesh.material.dispose();
  });
  for(const name of ['sedan-trim','suv-trim','taxi-trim','delivery-trim','bus-trim','wheel-default-wheel','wheel-truck-wheel']){
   if(!geometry.has(name))throw Error('Traffic model is incomplete: '+name);
  }
  materials={
   trim:new T.MeshStandardMaterial({vertexColors:true,roughness:.60,metalness:.28}),
   glass:new T.MeshStandardMaterial({color:0x273a43,roughness:.20,metalness:.34,side:T.DoubleSide}),
   wheel:new T.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:.18})
  };
 }).catch(error=>{loading=undefined;geometry.clear();throw error;});
 return loading;
}

export function createImportedTraffic(kind,color,taxi,variant) {
 if(!materials)return;
 const skin=kind==='bus'?'bus':kind==='truck'?'delivery':taxi?'taxi':variant%3===1?'suv':'sedan';
 const profile=profiles[skin],{halfWidth,halfLength,height,radius,axles,eye}=profile;
 const group=new T.Group(),body=new T.Group(),wheels=[];
 group.name='traffic-'+kind;body.name='traffic-body';
 group.add(body);
 const brakeMaterial=new T.MeshStandardMaterial({name:'Traffic brake',color:0x941f20,roughness:.28,
  emissive:0xf9301e,emissiveIntensity:.14});
 brakeMaterial.userData.trafficLamp='brake';
 if(!paintColors.has(color)){
  const paint=new T.MeshStandardMaterial({color,metalness:.40,roughness:.33});
  paint.userData.trafficBatch='paint';
  paintColors.set(color,paint);
 }
 function part(parent,meshName,material,name) {
  const shape=geometry.get(meshName);
  if(!shape)return;
  const mesh=new T.Mesh(shape,material);
  mesh.name=name;
  mesh.castShadow=name!=='traffic-glass';mesh.receiveShadow=true;mesh.userData.trafficPart=true;
  parent.add(mesh);
  return mesh;
 }
 for(const [name,material] of Object.entries({trim:materials.trim,paint:paintColors.get(color),glass:materials.glass,brake:brakeMaterial})){
  part(body,skin+'-'+name,material,'traffic-'+name);
 }
 const heavy=kind!=='car';
 for(const side of [-1,1])for(const [index,z] of axles.entries()){
  const pivot=new T.Group(),wheel=new T.Group();
  pivot.position.set(side*(halfWidth-(heavy?.23:.22)),radius,z);
  group.add(pivot);pivot.add(wheel);
  const mesh=part(wheel,(heavy?'wheel-truck':'wheel-default')+'-wheel',materials.wheel,'traffic-wheel');
  mesh.scale.setScalar(radius/.3);
  wheel.name=index===0?'rear-wheel':'front-wheel';
  wheels.push(wheel);
 }
 return {type:kind,group,body,wheels,brakeMaterial,color,halfWidth,halfLength,height,radius,axles,
  seats:{driverX:eye[0],eyeHeight:eye[1],eyeDepth:eye[2]},skin, wheelbase:axles.at(-1)-axles[0]};
}

export function animateTraffic(car,dt,previousSpeed,previousHeading,player) {
 const gap=(car.group.position.x-player.x)**2+(car.group.position.z-player.z)**2;
 if(!dt||gap>300**2)return;
 if(!car.body){
  for(const wheel of car.wheels)wheel.rotateY(-car.velocity*dt/car.radius);
  return;
 }
 const delta=car.group.rotation.y-previousHeading;
 const yaw=Math.atan2(Math.sin(delta),Math.cos(delta))/dt;
 const acceleration=(car.velocity-previousSpeed)/dt;
 const steering=T.MathUtils.clamp(Math.atan2(car.wheelbase*yaw,Math.max(2,car.velocity)),-.42,.42);
 const blend=1-Math.exp(-dt*7);
 car.body.rotation.x=T.MathUtils.lerp(car.body.rotation.x,T.MathUtils.clamp(-acceleration*.008,-.035,.035),blend);
 car.body.rotation.z=T.MathUtils.lerp(car.body.rotation.z,T.MathUtils.clamp(yaw*car.velocity*.008,-.055,.055),blend);
 car.wheelAngle=((car.wheelAngle??0)+car.velocity*dt/car.radius)%(2*Math.PI);
 poseTrafficWheels(car.wheels,car.wheelAngle,steering,blend);
}

export function poseTrafficWheels(wheels,angle,steering,blend=1) {
 for(const wheel of wheels){
  if(wheel.name==='front-wheel')wheel.parent.rotation.y=T.MathUtils.lerp(wheel.parent.rotation.y,steering,blend);
  wheel.rotation.x=angle;
 }
}
