import {createTrafficCabin} from './traffic-cabin.js';
import {poseTrafficWheels} from './traffic-assets.js';
import {Group,Vector3} from './vendor/three.module.js';
import {prepareFleetDetail,updateVehicleDetail} from './vehicle-render-detail.js';

export function trafficVehicle(car) {
 const rig=car.group.clone(true);
 const live=[],copies=[];
 car.group.traverse(node=>live.push(node));rig.traverse(node=>copies.push(node));
 for(const node of copies)if(node.isMesh)node.visible=true;
 const wheels=car.wheels.map(wheel=>copies[live.indexOf(wheel)]);
 if(car.seats){
  const body=rig.getObjectByName('traffic-body');
  body.rotation.set(0,0,0);
  const brake=rig.getObjectByName('traffic-brake');
  if(brake)brake.material=brake.material.clone();
  return {rig,parts:[],seats:car.seats,wheelbase:car.wheelbase,halfLength:car.halfLength,halfWidth:car.halfWidth,height:car.height,
   ...createTrafficCabin(car,rig),
   spin(angle,steering=0){poseTrafficWheels(wheels,angle*.37/car.radius,steering);}
  };
 }
 const rests=wheels.map(wheel=>wheel.quaternion.clone());
 return {
  rig,parts:[],seats:{driverX:.43,eyeHeight:car.height*.77,eyeDepth:car.halfLength*.22},
  spin(angle){
   wheels.forEach((wheel,i)=>{wheel.quaternion.copy(rests[i]);wheel.rotateY(-angle*.37/car.radius);});
  }
 };
}

export function cloneWorldVehicle(source) {
 const rig=source.rig.clone(true);
 const originals=[],copies=[];
 source.rig.traverse(node=>originals.push(node));rig.traverse(node=>copies.push(node));
 const counterpart=node=>copies[originals.indexOf(node)];
 const steering=source.steering&&{...source.steering,wheel:counterpart(source.steering.wheel)};
 const parts=source.parts.map(part=>({...part,group:counterpart(part.group)}));
 const attachments=new Set([source.driver?.rig,source.cabinLighting?.root]);
 for(const node of originals) {
  if(node.isLight||node.isReflector||attachments.has(node))counterpart(node).removeFromParent();
 }
 return {rig,seats:source.seats,steering,parts};
}

export function createWorldVehicles(park,members,starter) {
 const root=new Group();root.name='player-vehicle-fleet';park.root.add(root);
 const parked=[],moving=[];
 const start=park.spawn();
 const first=park.zones[0].curve,length=first.getLength();
 const make=(member,along,side,driving)=>{
  const model=cloneWorldVehicle(member.model);
  const {rig}=model;
  rig.visible=true;
  for(const part of model.parts){
   part.group.position.copy(part.center);part.group.quaternion.identity();part.group.scale.setScalar(1);
  }
  root.add(rig);
  const slot={...member,source:member.model,model,along,side,driving};
  if(driving)moving.push(slot);else parked.push(slot);
  return slot;
 };
 for(const [i,member] of members.entries()){
  if(member.model!==starter)make(member,13+i*8,i%2?-14.9:15.2,false);
  make(member,154+i*69,i%2?-6.2:6.2,true);
 }
 const parkedLocation=(slot)=>{
  const t=(length*.06+slot.along)/length, p=first.getPointAt(t),d=first.getTangentAt(t);
  p.addScaledVector(new Vector3(d.z,0,-d.x),slot.side);
  slot.model.rig.position.copy(p);
  slot.model.rig.rotation.y=Math.atan2(d.x,d.z);
 };
 for(const slot of parked){
  parkedLocation(slot);
  for(let attempt=0;attempt<7&&park.collision(slot.model.rig.position.x,slot.model.rig.position.z);attempt++){
   slot.along+=4.4;parkedLocation(slot);
  }
 }

 function update(dt,player,camera,pixelHeight,active) {
  for(const slot of moving){
   const {rig}=slot.model;
   if(!slot.driving)continue;
   const p=first.getPointAt((length*.06+slot.along)/length),d=first.getTangentAt((length*.06+slot.along)/length);
   const x=p.x+d.z*slot.side,z=p.z-d.x*slot.side;
   const direction=slot.side<0?1:-1;
   const ahead=(player.x-x)*d.x*direction+(player.z-z)*d.z*direction;
   slot.speed=ahead>0&&ahead<14&&Math.abs(player.x-x)<2.4?0:12;
   slot.along+=slot.speed*dt*direction;
   if(slot.along>1980||slot.along<-170)slot.along=direction>0?-150:1960;
   rig.position.set(x,0,z);rig.rotation.y=Math.atan2(d.x,d.z)+(direction<0?Math.PI:0);
   for(const part of slot.model.parts)if(part.name.startsWith('wheel_'))part.group.rotateX(slot.speed*dt/.37);
  }
  if(camera)for(const {model} of [...parked,...moving]){
   const position=model.rig.position;
   const distance=model===active?0:Math.min(position.distanceTo(camera.position),Math.hypot(player.x-position.x,player.z-position.z));
   updateVehicleDetail(model,distance,camera,pixelHeight);
  }
 }
 update(0,start);
 function blocked(x,z,active) {
  return [...parked,...moving].some(({model})=>{
   if(model===active||!model.rig.visible)return false;
   const {position,rotation}=model.rig,dx=x-position.x,dz=z-position.z;
   const halfLength=model.halfLength??2.45,halfWidth=model.halfWidth??1.75;
   if(dx*dx+dz*dz>(halfLength+halfWidth)**2)return false;
   const sine=Math.sin(rotation.y),cosine=Math.cos(rotation.y);
   return Math.abs(dx*cosine-dz*sine)<halfWidth&&Math.abs(dx*sine+dz*cosine)<halfLength;
  });
 }
 return {root,parked,moving,update,blocked,prepareDetail:progress=>prepareFleetDetail([...parked,...moving],progress),nearby(player,active){
  return [...parked,...moving].filter(slot=>slot.model!==active&&slot.model.rig.visible&&(!slot.driving||slot.speed<=2.8))
   .map(slot=>({slot,x:slot.model.rig.position.x,z:slot.model.rig.position.z}));
 }};
}
