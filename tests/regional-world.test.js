// Geometry-only integration smoke check. No browser or renderer is launched.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pedestrianVariants} from '../src/street-assets.js';
import {creativeCount} from '../src/billboard-programming.js';
import {loadPropertyWallet,properties,savePropertyWallet,transactProperty} from '../src/world-properties.js';
import {createPark} from '../src/park.js';
import {makeDriveRoute} from '../src/drive-routes.js';
import {createRoadNetwork} from '../src/road-network.js';
import * as T from '../src/vendor/three.module.js';
const gradient={addColorStop(){}};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:()=>({width:40})},{get(target,key){return target[key]??(()=>{});},set(target,key,value){target[key]=value;return true;}});
globalThis.document={createElement:()=>({getContext:()=>ctx}),createElementNS:()=>({addEventListener(){},removeEventListener(){},set src(value){}})};
for(const id of ['india','newyork','japan','germany'])test(id+' builds finite geometry with a safe spawn and moving traffic',()=>{
 const world=createPark(id==='newyork'?undefined:id),spawn=world.spawn();
 assert.equal(world.theme,id);
 assert.equal(world.root.getObjectByName('road-monster'),undefined);
 const camera=new T.PerspectiveCamera();
 world.update(0,0,spawn,camera);
 const {curve,profile}=makeDriveRoute(id),network=createRoadNetwork(curve,profile);
 const station=network.at(network.junctions[profile.urban?3:0].t,profile.urban?-62:60);
 if(world.interaction(station)?.type!=='fuel'||!world.onRoad(station.x,station.z)||world.collision(station.x,station.z))throw Error(id+' fuel station is not accessible');
 if(id==='newyork') {
  for(const style of ['brownstone','brick-loft','limestone-apartments','glass-office','setback-tower','concrete-midrise'])
   assert(world.root.getObjectByName(style),style);
  const pools=world.root.getObjectByName('street-light-pools');
  const lights=world.root.children.filter(object=>object.name==='street-light');
  assert(lights.length>0);
  assert.equal(pools.visible,false);
  assert(lights.every(light=>light.intensity===0));
  world.weather(true,false);
  world.update(0,0,spawn,camera);
  assert.equal(pools.visible,true);
  assert(lights.some(light=>light.intensity>0&&light.position.y>5));
  world.weather(false,false);
  assert.equal(pools.visible,false);
  assert(lights.every(light=>light.intensity===0));
 } else {
  const ground=world.root.getObjectByName('regional-terrain');
  assert(ground.geometry.attributes.position.array.some((value,i)=>i%3===1&&value>50));
 }
 if(profile.urban) {
  const parking=network.at((network.junctions[0].distance-10)/curve.getLength(),62);
  if(world.interaction(parking)?.type!=='parking'||world.collision(parking.x,parking.z))throw Error(id+' parking area is blocked');
 }
 if(world.collision(spawn.x,spawn.z))throw Error(id+' spawn collides');
 if(!world.onRoad(spawn.x,spawn.z))throw Error(id+' spawn off road');
 let invalid=0;
 world.root.traverse(object=>{if(object.isMesh){const p=object.geometry.attributes.position;if(p)for(let i=0;i<p.array.length;i++)if(!Number.isFinite(p.array[i])){invalid++;break;}}});
 if(invalid)throw Error(id+' invalid geometry');
 for(let frame=1;frame<180;frame++)world.update(frame/60,1/60,spawn,camera);
 if(world.collision(spawn.x,spawn.z))throw Error(id+' traffic drives through parked player');

 world.dispose();
});

test('vehicle impacts remove traffic once, run debris, and restore on reset',()=>{
 const world=createPark('india');
 try {
  const bus=world.root.getObjectByName('traffic-bus');
  const camera=new T.PerspectiveCamera();
  const player={x:bus.position.x,z:bus.position.z,heading:bus.rotation.y,speed:28};
  if(world.collision(player.x,player.z))throw Error('traffic hitbox is still a solid obstacle');
  if(world.hitTraffic({...player,x:player.x+4})!==0)throw Error('adjacent lane triggered a crash');
  if(world.hitTraffic(player)!==1||bus.visible||world.hitTraffic(player)!==0)throw Error('impact did not uniquely remove the bus');
  world.update(.05,.05,player,camera);
  const impact=world.root.getObjectByName('traffic-impact');
  const [shards,wheels,sparks]=impact.children;
  if(!impact.visible||shards.count!==240||wheels.count!==4||!sparks.visible)throw Error('impact effects were not created');
  const before=new T.Matrix4(),after=new T.Matrix4();
  shards.getMatrixAt(0,before);
  world.update(.1,.05,player,camera);
  shards.getMatrixAt(0,after);
  if(before.equals(after)||!after.elements.every(Number.isFinite))throw Error('debris did not move');
  if(!impact.children.slice(3).some(sprite=>sprite.visible))throw Error('smoke did not appear');
  for(let i=3;i<166;i++)world.update(i*.05,.05,player,camera);
  if(impact.visible||!bus.visible||bus.position.distanceTo(new T.Vector3(player.x,0,player.z))<150)throw Error('effects or traffic did not recover');
  world.resetTraffic();
  if(bus.position.distanceTo(new T.Vector3(player.x,0,player.z))>.01)throw Error('reset did not restore original traffic');
 } finally {
  world.dispose();
 }
});

test('Autobahn shoulder rails follow the mesh and leave the exit accessible',()=>{
 const world=createPark('germany');
 try {
  const {curve,profile}=makeDriveRoute('germany'),network=createRoadNetwork(curve,profile);
  const junction=network.junctions[1].distance,length=curve.getLength();
  for(const [metres,offset,blocked] of [[junction-220,10.45,true],[junction-65,10.45,false],[junction,0,true],[30,0,false]]){
   const p=network.at(metres/length,offset);
   if(world.collision(p.x,p.z)!==blocked)throw Error('unexpected rail at '+metres+' / '+offset);
  }
 }finally{world.dispose();}
});

test('city traffic waits behind the red stop line, then proceeds on green',()=>{
 const world=createPark('newyork');
 try {
  const {curve,profile}=makeDriveRoute('newyork'),network=createRoadNetwork(curve,profile);
  const start=profile.start*curve.getLength()+152;
  const initial=network.at(start/curve.getLength(),-6.2);
  const car=world.root.children.find(o=>o.name==='traffic-car'&&o.position.distanceTo(initial)<.1);
  if(!car)throw Error('test traffic vehicle missing');
  const junction=network.junctions.find(j=>j.distance>start);
  const line=network.at(junction.t,-6.2).z-10;
  const camera=new T.PerspectiveCamera(),player=world.spawn();
  for(let i=0;i<600;i++)world.update(20-junction.t*20,.05,player,camera);
  if(car.position.z>line-2||car.position.z<line-5)throw Error('car did not stop with its nose behind the crossing');
  for(let i=0;i<120;i++)world.update(4-junction.t*20,.05,player,camera);
  if(car.position.z<line+5)throw Error('car stayed stopped on green');
 }finally{world.dispose();}
});

test('New York has 28 rigged pedestrian variants with idle and captured walking clips',async()=>{
 assert.equal(pedestrianVariants,28);
 const files=await Promise.all(Array.from({length:pedestrianVariants},(_,i)=>{
  const id=String(i+1).padStart(2,'0');
  return readFile(new URL('../dist/assets/drive/person-'+id+'.glb',import.meta.url));
 }));
 for(const [index,glb] of files.entries()){
  const name='pedestrian '+(index+1);
  assert.equal(glb.toString('ascii',0,4),'glTF',name);
  const chunkLength=glb.readUInt32LE(12);
  const metadata=JSON.parse(glb.toString('utf8',20,20+chunkLength));
  assert(metadata.skins[0].joints.length>=20,name);
  assert.deepEqual(metadata.animations.map(clip=>clip.name).sort(),['Idle','Walk'],name);
  const speed=metadata.extras.streetWalkSpeed;
  assert(speed>=.85&&speed<=1.74,name);
  for(const image of metadata.images) {
   const view=metadata.bufferViews[image.bufferView];
   const offset=28+chunkLength+(view.byteOffset??0);
   const signature=image.mimeType==='image/png'?'89504e47':'ffd8ff';
   assert.equal(glb.subarray(offset,offset+signature.length/2).toString('hex'),signature,`${name} texture ${image.name}`);
  }
 }
});

test('one simulator world joins every district and keeps within-world landmark collisions',async()=>{
 const {createSimulatorWorld}=await import('../src/simulator-world.js');
 const world=createSimulatorWorld();
 try {
  const districts=world.zones.filter(zone=>zone.offset);
  assert.equal(districts.length,4);
  assert(world.length>65_000);
  assert(districts.every(zone=>!zone.profile.leftHand));
  for(const [i,zone] of world.zones.entries()){
   const previous=world.zones[i-1];
   if(previous){
    assert(previous.curve.getPointAt(1).distanceTo(zone.curve.getPointAt(0))<1e-7);
    assert(previous.curve.getTangentAt(1).dot(zone.curve.getTangentAt(0))>.999);
   }
   for(const t of [.0003,.015,.4,.83,.984,.9997]){
    const point=zone.curve.getPointAt(t),direction=zone.curve.getTangentAt(t);
    const lane={x:point.x-direction.z*6.2,z:point.z+direction.x*6.2};
    assert(world.onRoad(lane.x,lane.z),zone.name+' missing road at '+t);
    assert(!world.collision(lane.x,lane.z),zone.name+' blocks the through lane at '+t);
   }
  }
  const square=world.landmarks.find(landmark=>landmark.id==='times-square');
  assert.equal(world.locationAt(square.point),'Times Square');
  assert(world.root.getObjectByName('led-billboard'));
  assert.equal(creativeCount,100);
  for(const property of properties) {
   const t=property.distance/districts[0].curve.getLength();
   const point=districts[0].curve.getPointAt(t);
   const x=point.x+property.offset-Math.sign(property.offset)*10.7;
   assert.equal(world.footSite({x,z:point.z})?.id,property.id);
   assert(!world.walkingBlocked(x,point.z),property.name+' entrance is blocked');
  }
  const hostel=properties[0],roomX=hostel.offset+2.8;
  const roomZ=districts[0].startZ+hostel.distance;
  const resident={x:roomX-1,z:roomZ,heading:Math.PI/2,speed:0};
  const doorCamera=new T.PerspectiveCamera();
  assert(world.walkingBlocked(roomX,roomZ),'Unbooked hostel rooms should stay locked');
  world.setPropertyAccess(true);
  for(let frame=0;frame<24;frame++)world.update(frame*.05,.05,resident,doorCamera);
  assert(!world.walkingBlocked(roomX,roomZ),'Booked hostel rooms should open on approach');
  assert(world.collision(roomX,roomZ),'Keep vehicles out of hostel rooms');
  const bridge=world.zones.find(zone=>zone.river);
  assert(world.root.getObjectByName('harbor-river-bridge'));
  assert(world.collision(bridge.middle.x+45,bridge.middle.z));
  assert(!world.collision(bridge.middle.x,bridge.middle.z));
  const frontier=world.zones.find(zone=>zone.base).basePoint;
  assert(world.root.getObjectByName('frontier-army-base'));
  assert(world.collision(frontier.x-60,frontier.z));
  const camera=new T.PerspectiveCamera();
  const player={x:frontier.x-75,z:frontier.z,speed:2,heading:Math.PI/2};
  for(let i=0;i<45;i++)world.update(i*.05,.05,player,camera);
  assert(!world.collision(frontier.x-60,frontier.z));
  assert(world.onRoad(frontier.x-53,frontier.z));
  assert(world.collision(frontier.x-73,frontier.z+16));
 }finally{world.dispose();}
});

test('property purchases and services use an in-game wallet and survive a reload',()=>{
 const data=new Map();
 const storage={getItem:key=>data.get(key),setItem:(key,value)=>data.set(key,value)};
 const wallet=loadPropertyWallet(storage);
 const [hostel,market]=properties;
 assert.equal(transactProperty(wallet,hostel,'buy').changed,true);
 assert.equal(transactProperty(wallet,hostel,'buy').changed,false);
 assert.equal(transactProperty(wallet,hostel,'service').changed,true);
 assert.equal(transactProperty(wallet,market,'service').changed,true);
 assert.equal(transactProperty(wallet,market,'buy').changed,true);
 assert.equal(wallet.cash,180000-hostel.price-market.price-market.servicePrice);
 assert(savePropertyWallet(storage,wallet));
 assert.deepEqual(loadPropertyWallet(storage),wallet);
 assert.deepEqual(wallet.owned,[hostel.id,market.id]);
 assert.equal(wallet.stays,1);
 assert.equal(wallet.water,1);
});
