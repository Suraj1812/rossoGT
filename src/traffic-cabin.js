import * as T from './vendor/three.module.js';
import {liveInstrument} from './cockpit.js';

let finishes;
function cabinMaterials(){
 if(finishes)return finishes;
 const screen=liveInstrument(256,96,(ctx,w,h,{speed,gear,revs,brake})=>{
  ctx.fillStyle='#0b171b';ctx.fillRect(0,0,w,h);
  ctx.fillStyle='#506971';ctx.fillRect(14,12,w-28,4);
  ctx.fillStyle='#83ccef';ctx.fillRect(14,12,(w-28)*revs,4);
  ctx.font='600 50px monospace';ctx.fillStyle='#e4f2f4';ctx.fillText(String(speed).padStart(3,'0'),13,69);
  ctx.font='600 15px system-ui';ctx.fillText('km/h',117,68);
  ctx.font='600 32px monospace';ctx.fillStyle='#ffd496';ctx.fillText(gear,214,65);
  ctx.fillStyle=brake?'#f87962':'#364b50';ctx.fillRect(218,75,11,4);
 });
 screen.update({speed:0,gear:'N',revs:.12,brake:false});
 finishes={
  screen,
  display:new T.MeshBasicMaterial({map:screen.map,toneMapped:false}),
  dash:new T.MeshStandardMaterial({color:0x3d484d,emissive:0x3d484d,emissiveIntensity:.24,roughness:.80}),
  dark:new T.MeshStandardMaterial({color:0x232b30,emissive:0x232b30,emissiveIntensity:.20,roughness:.86}),
  trim:new T.MeshStandardMaterial({color:0x6b777a,metalness:.56,roughness:.36}),
  fabric:new T.MeshStandardMaterial({color:0x394956,roughness:.94}),
  vinyl:new T.MeshStandardMaterial({color:0x243630,roughness:.83}),
  yellow:new T.MeshStandardMaterial({color:0xd4a44f,roughness:.56}),
  windshield:new T.MeshStandardMaterial({color:0x8eb2c5,roughness:.22,metalness:.17,
   transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
 };
 return finishes;
}

const box=new T.BoxGeometry();
const column=new T.CylinderGeometry(1,1,1,10);
const panel=new T.PlaneGeometry();
const steeringRims=new Map();

export function createTrafficCabin(car,rig){
 const {driverX:x,eyeHeight:y,eyeDepth:z}=car.seats;
 const bus=car.skin==='bus',truck=car.skin==='delivery',heavy=bus||truck;
 const paint=cabinMaterials(),interior=new T.Group(),wheel=new T.Group();
 interior.name='traffic-cabin';
 interior.visible=false;rig.add(interior);
 const add=(parent,shape,material,size,position)=>{
  const mesh=new T.Mesh(shape,material);
  mesh.scale.set(...size);mesh.position.set(...position);
  parent.add(mesh);return mesh;
 };
 const block=(material,size,position)=>add(interior,box,material,size,position);
 const width=car.halfWidth*1.68,deck=y-(heavy?1.35:.97);
 const dashZ=z+(bus?.60:.54),dashY=y-(heavy?.36:.30);
 block(paint.dash,[width,.17,.41],[0,dashY,dashZ]);
 block(paint.dark,[width*.90,.18,.27],[0,dashY-.14,dashZ-.025]);
 block(paint.trim,[width*.88,.022,.018],[0,dashY-.029,dashZ-.214]);
 block(paint.dark,[.33,.218,.18],[x,dashY+.174,dashZ-.105]);
 const screen=add(interior,panel,paint.display,[.287,.108,1],[x,dashY+.203,dashZ-.197]);
 screen.rotation.y=Math.PI;screen.name='traffic-instruments';
 for(const side of [-1,1]){
  const ventX=side*(car.halfWidth-.22);
  block(paint.dark,[.17,.073,.018],[ventX,dashY-.016,dashZ-.219]);
  for(let i=0;i<3;i++)block(paint.trim,[.128,.005,.005],[ventX,dashY-.037+i*.019,dashZ-.23]);
  block(paint.dash,[.075,.33,1.08],[side*(car.halfWidth-.23),dashY-.174,z-.18]);
  block(paint.trim,[.02,.027,.17],[side*(car.halfWidth-.28),dashY-.12,z+.16]);
 }
 for(const seatX of [x,-x]){
  if(bus&&seatX<0)continue;
  const cushion=deck+(heavy?.54:.33);
  const surface=bus?paint.vinyl:paint.fabric;
  block(paint.dark,[.38,.15,.38],[seatX,cushion-.12,z-.18]);
  block(surface,[.46,.104,.48],[seatX,cushion,z-.15]);
  block(surface,[.43,.51,.11],[seatX,cushion+.27,z-.39]).rotation.x=-.10;
  block(surface,[.235,.16,.095],[seatX,cushion+.57,z-.43]);
 }
 if(bus) {
  block(paint.dark,[.23,.54,.27],[-.23,deck+.80,z+.20]);
  block(paint.trim,[.19,.072,.22],[-.23,deck+1.11,z+.20]);
  add(interior,column,paint.yellow,[.019,1.75,.019],[-.66,deck+.92,z+.16]);
  block(paint.vinyl,[.46,.45,.52],[-.53,deck+.43,z-.91]);
 } else {
  block(paint.dark,[.21,.31,.40],[0,dashY-.30,z+.14]);
  block(paint.trim,[.035,.14,.038],[.02,dashY-.07,z+.15]).rotation.x=.25;
  block(paint.dark,[.069,.052,.065],[.02,dashY+.004,z+.165]);
 }
 const radius=bus?.232:truck?.202:.163;
 const pivot=new T.Vector3(x,y-(heavy?.36:.31),z+(heavy?.27:.26));
 const tilt=heavy?.60:.34;
 const axis=new T.Vector3(0,-tilt,1).normalize();
 const rimMount=new T.Group();
 rimMount.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),axis);
 wheel.add(rimMount);
 if(!steeringRims.has(radius))steeringRims.set(radius,new T.TorusGeometry(radius,.024,10,36));
 add(rimMount,steeringRims.get(radius),paint.dark,[1,1,1],[0,0,0]);
 add(rimMount,box,paint.dash,[radius*1.72,.062,.036],[0,.013,0]);
 add(rimMount,box,paint.dash,[.052,radius,.033],[0,-radius*.44,0]);
 add(rimMount,box,paint.trim,[.105,.070,.039],[0,0,-.015]);
 for(const side of [-1,1])add(rimMount,box,paint.trim,[.041,.032,.016],[side*radius*.62,.015,-.019]);
 wheel.position.copy(pivot);interior.add(wheel);
 const glazing=rig.getObjectByName('traffic-glass'),exteriorGlass=glazing?.material;
 return {
  steering:{wheel,axis,radius,pivot},
  updateInstruments:paint.screen.update,
  setCabinView(enabled) {
   interior.visible=enabled;
   if(glazing)glazing.material=enabled?paint.windshield:exteriorGlass;
  }
 };
}
