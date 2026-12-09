import * as T from './vendor/three.module.js';
import {createWorldLayout} from './world-layout.js';
import {createPark} from './park.js';
import {createWorldLandmarks} from './world-landmarks.js';
import {isSharedStreetAsset} from './street-assets.js';

export function createSimulatorWorld({onAssetsReady,streetAssets,landmarkAssets,schedule}={}) {
 const root=new T.Group(),layout=createWorldLayout();
 root.name='simulator-world';
 const districts=layout.zones.filter(zone=>zone.offset);
 const worlds=new Map(),buildSequence=new Set();
 const localCamera={position:new T.Vector3()};
 const localPlayer={};
 let preset,night=false,raining=false,active,disposed=false;
 const landmarks=createWorldLandmarks(root,layout.zones,onAssetsReady);
 if(landmarkAssets)landmarkAssets.then(props=>{
  if(disposed)return;
  landmarks.installProps(props);onAssetsReady?.();
 }).catch(error=>console.warn('Landmark models unavailable',error));
 function zoneAt(z) {
  return layout.zones.find(zone=>z<=zone.endZ)??layout.zones.at(-1);
 }
 function nearbyDistrict(zone,z) {
  if(zone.offset)return zone;
  const index=layout.zones.indexOf(zone);
  return z-zone.startZ<zone.endZ-z?layout.zones[index-1]:layout.zones[index+1];
 }
 function makeDistrict(district) {
  if(disposed||worlds.has(district.id))return worlds.get(district.id);
  const park=createPark(district.id,onAssetsReady,district.profile);
  park.root.position.copy(district.offset);park.root.name='district-'+district.id;
  park.setEnvironmentActive(false);
  park.root.visible=false;root.add(park.root);
  park.weather(night,raining);
  if(preset)park.quality(preset);
  if(streetAssets) {
   park.setPedestrianLoader(streetAssets.person,onAssetsReady??(()=>{}));
   streetAssets.props.then(props=>{
    if(disposed)return;
    park.installProps(props);onAssetsReady?.();
   }).catch(error=>console.warn('Street models unavailable',error));
  }
  worlds.set(district.id,park);
  return park;
 }
 function prefetch(district) {
  if(!schedule||buildSequence.has(district.id)||worlds.has(district.id))return;
  buildSequence.add(district.id);
  schedule(()=>{makeDistrict(district);});
 }
 const first=makeDistrict(districts[0]);
 active=first;
 active.root.visible=true;active.setEnvironmentActive(true);
 function spawn() {
  const position=first.spawn(),offset=districts[0].offset;
  position.x+=offset.x;position.z+=offset.z;
  return position;
 }
 function resetTraffic() {
  for(const park of worlds.values())park.resetTraffic();
  landmarks.resetTraffic?.();
 }
 function weather(nextNight,nextRain) {
  night=nextNight;raining=nextRain;
  let fog;
  for(const park of worlds.values()){
   const districtFog=park.weather(night,raining);
   if(park===active)fog=districtFog;
  }
  landmarks.weather(night,raining);
  // The same atmosphere spans the full world so weather does not jump at district borders.
  fog.density=raining?.0044:night?.0030:.00126;
  return fog;
 }
 function update(time,dt,state,camera) {
  const zone=zoneAt(state.z),district=nearbyDistrict(zone,state.z),selected=makeDistrict(district);
  if(selected!==active){active.setEnvironmentActive(false);active=selected;active.setEnvironmentActive(true);}
  for(const district of districts) {
   const edgeDistance=Math.max(district.startZ-state.z,state.z-district.endZ,0);
   if(edgeDistance<4200)prefetch(district);
   const park=worlds.get(district.id);
   if(!park)continue;
   park.root.visible=park===active||edgeDistance<1660;
   if(!park.root.visible)continue;
   if(park===active||edgeDistance<580) {
    localCamera.position.copy(camera.position).sub(district.offset);
    Object.assign(localPlayer,{x:state.x-district.offset.x,z:state.z-district.offset.z,
     heading:state.heading,speed:state.speed});
    park.update(time,dt,localPlayer,localCamera);
   }
  }
  landmarks.update(time,dt,state,zone);
 }
 function onRoad(x,z) {
  const zone=zoneAt(z);
  return zone.offset?makeDistrict(zone).onRoad(x-zone.offset.x,z-zone.offset.z):landmarks.onRoad(zone,x,z);
 }
 function collision(x,z) {
  const zone=zoneAt(z);
  return zone.offset?makeDistrict(zone).collision(x-zone.offset.x,z-zone.offset.z):landmarks.collision(zone,x,z);
 }
 function cameraBlocked(x,z,padding,height) {
  const zone=zoneAt(z);
  return zone.offset?makeDistrict(zone).cameraBlocked(x-zone.offset.x,z-zone.offset.z,padding,height):
   landmarks.cameraBlocked(zone,x,z,padding,height);
 }
 function interaction(state) {
  const zone=zoneAt(state.z);
  if(!zone.offset)return landmarks.interaction?.(state);
  const place=makeDistrict(zone).interaction({x:state.x-zone.offset.x,z:state.z-zone.offset.z});
  return place&&{...place,position:place.position.clone().add(zone.offset)};
 }
 function footSite(state) {
  const zone=zoneAt(state.z);
  if(!zone.offset)return undefined;
  return makeDistrict(zone).footSite?.({x:state.x-zone.offset.x,z:state.z-zone.offset.z});
 }
 function walkingBlocked(x,z) {
  const zone=zoneAt(z);
  return zone.offset?makeDistrict(zone).walkingBlocked(x-zone.offset.x,z-zone.offset.z):landmarks.collision(zone,x,z);
 }
 function hitTraffic(state,onContact) {
  const zone=zoneAt(state.z);
  if(!zone.offset)return landmarks.hitTraffic?.(zone,state,onContact);
  const local={...state,x:state.x-zone.offset.x,z:state.z-zone.offset.z};
  const hit=makeDistrict(zone).hitTraffic(local,contact=>onContact?.({...contact,x:contact.x+zone.offset.x,z:contact.z+zone.offset.z}));
  state.x=local.x+zone.offset.x;state.z=local.z+zone.offset.z;
  return hit;
 }
 function locationAt(state) {
  const district=zoneAt(state.z);
  const square=layout.landmarks.find(item=>item.id==='times-square');
  if(district.id==='newyork'&&Math.abs(state.z-square.point.z)<150&&Math.abs(state.x-square.point.x)<172)return 'Times Square';
  if(district.base&&state.x>district.baseEntrance.x+12&&Math.abs(state.z-district.basePoint.z)<73)return 'Frontier Army Base';
  return district.name;
 }
 function quality(next) {
  preset=next;
  for(const park of worlds.values())park.quality(preset);
 }
 function stopMedia(){for(const park of worlds.values())park.stopMedia();}
 function dispose() {
  disposed=true;
  for(const park of worlds.values())park.dispose();
  const materials=new Set(),geometries=new Set(),textures=new Set();
  root.traverse(object=>{
   if(object.geometry&&!isSharedStreetAsset(object.geometry))geometries.add(object.geometry);
   if(object.isInstancedMesh)object.dispose();
   if(object.material&&!isSharedStreetAsset(object.material))materials.add(object.material);
  });
  for(const material of materials)for(const value of Object.values(material))if(value?.isTexture)textures.add(value);
  for(const geometry of geometries)geometry.dispose();
  for(const material of materials)material.dispose();
  for(const texture of textures)texture.dispose();
  root.removeFromParent();
 }
 return {root,spawn,quality,weather,update,resetTraffic,onRoad,collision,cameraBlocked,interaction,hitTraffic,
  stopMedia,locationAt,footSite,walkingBlocked,dispose,daylight:first.daylight,...layout};
}
