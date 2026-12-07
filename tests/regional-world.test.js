// Geometry-only integration smoke check. No browser or renderer is launched.
import test from 'node:test';
import {createPark} from '../src/park.js';
import {makeDriveRoute} from '../src/drive-routes.js';
import {createRoadNetwork} from '../src/road-network.js';
import * as T from '../src/vendor/three.module.js';
const gradient={addColorStop(){}};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:()=>({width:40})},{get(target,key){return target[key]??(()=>{});},set(target,key,value){target[key]=value;return true;}});
globalThis.document={createElement:()=>({getContext:()=>ctx}),createElementNS:()=>({addEventListener(){},removeEventListener(){},set src(value){}})};
for(const id of ['india','newyork','japan','germany'])test(id+' builds finite geometry with a safe spawn and moving traffic',()=>{
 const world=createPark(id),spawn=world.spawn();
 const camera=new T.PerspectiveCamera();
 world.update(0,0,spawn,camera);
 const {curve,profile}=makeDriveRoute(id),network=createRoadNetwork(curve,profile);
 const station=network.at(network.junctions[profile.urban?3:0].t,profile.urban?-62:60);
 if(world.interaction(station)?.type!=='fuel'||!world.onRoad(station.x,station.z)||world.collision(station.x,station.z))throw Error(id+' fuel station is not accessible');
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
