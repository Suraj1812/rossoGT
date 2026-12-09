import * as T from './vendor/three.module.js';
import {createBillboardNetwork} from './billboard-programming.js';

export function addTimesSquare({root,route,block,obstacle,broadway}) {
 const square=new T.Group();square.name='times-square';root.add(square);
 const structure=new T.MeshStandardMaterial({color:0x292e36,roughness:.58,metalness:.24});
 const limestone=new T.MeshStandardMaterial({color:0xafaa9f,roughness:.81});
 const red=new T.MeshStandardMaterial({color:0xab2635,roughness:.47});
 const paving=new T.MeshStandardMaterial({color:0x9eafb2,roughness:.86});
 const deck=new T.MeshStandardMaterial({color:0x60646a,roughness:.68});
 const screens=createBillboardNetwork();
 const storeGlass=new T.MeshStandardMaterial({color:0x6f8a91,roughness:.17,metalness:.32});
 const eveningGlass=new T.MeshStandardMaterial({color:0x454b4d,roughness:.24,metalness:.27,emissive:0xd88b53,emissiveIntensity:0});
 const retailMetal=new T.MeshStandardMaterial({color:0x282c2e,roughness:.53,metalness:.33});
 const lightColors=[0xdb5e86,0x588ce1,0xe8ac56,0x73daaa,0xa885e2,0xf4b376];
 const accents=[];
 const fill=Array.from({length:3},()=>new T.PointLight(0xffffff,0,38,2));square.add(...fill);
 let isNight=false;
 function districtGroup(distance,offset) {
  const group=new T.Group();
  const t=distance/route.getLength(),p=route.getPointAt(t),d=route.getTangentAt(t);
  group.position.copy(p).add(new T.Vector3(d.z*offset,0,-d.x*offset));
  group.rotation.y=Math.atan2(d.x,d.z);square.add(group);return group;
 }
 function panel(group,x,y,z,w,h,face,index) {
  const backing=block(group,[.54,h+.36,w+.30],[x,y,z],structure);
  const channel=screens.make(w,h);
  const display=new T.Mesh(new T.PlaneGeometry(w,h),channel.material);
  display.rotation.y=face*Math.PI/2;
  display.position.set(x+face*.278,y,z);
  display.name='led-billboard';group.add(display);channel.attach(display);
  return backing;
 }
 for(const [distance,offset,height,depth,index] of [[365,26,41,22,0],[401,-30,55,25,2],
  [468,31,58,30,3],[559,-37,60,29,1],[640,31,48,34,5],[662,-28,44,21,4]]) {
  const g=districtGroup(distance,offset);
  if(broadway(g.position.x,g.position.z)<18)continue;
  const face=-Math.sign(offset),width=22;
  block(g,[width,height,depth],[0,height/2,0],structure);
  block(g,[width+.55,4.2,depth+.55],[0,2.10,0],limestone);
  const arcade=block(g,[3.1,.21,depth*.94],[face*(width/2+1.02),3.22,0],retailMetal);
  arcade.receiveShadow=true;
  for(const faceZ of [-1,1]) {
   for(let i=0;i<5;i++){
    const x=(i-2)*width*.174;
    block(g,[width*.132,2.53,.14],[x,1.57,faceZ*(depth/2+.33)],i%2?storeGlass:eveningGlass);
    block(g,[.054,2.56,.17],[x,1.57,faceZ*(depth/2+.38)],retailMetal).castShadow=false;
    if(i<4)block(g,[.17,3.2,.26],[x+width*.102,1.75,faceZ*(depth/2+.38)],limestone);
   }
  }
  for(let i=0;i<6;i++){
   const z=(i-2.5)*depth*.153;
   block(g,[.13,2.75,depth*.13],[face*(width/2+.34),1.76,z],i%2?storeGlass:eveningGlass);
   block(g,[.17,.08,depth*.135],[face*(width/2+.43),2.33,z],retailMetal).castShadow=false;
   block(g,[.35,.18,depth*.14],[face*(width/2+.40),.34,z],deck).castShadow=false;
  }
  block(g,[2.8,.075,depth+.25],[face*(width/2+1.36),.084,0],paving).castShadow=false;
  accents.push({x:g.position.x+face*(width/2+2),z:g.position.z,color:lightColors[index]});
  block(g,[width*.71,height*.25,depth*.68],[face*-2,height*1.025,0],structure);
  for(let floor=8;floor<height-2;floor+=3.6) {
   block(g,[width+.10,.17,depth+.10],[0,floor,0],deck).castShadow=false;
   if(floor>34)for(const z of [-depth*.31,0,depth*.31]) {
    block(g,[.05,2.07,depth*.22],[face*(width/2+.06),floor+.84,z],storeGlass).castShadow=false;
   }
   for(const z of [-1,1])for(const x of [-width*.36,-width*.12,width*.12,width*.36])
    block(g,[width*.17,2.18,.055],[x,floor+.78,z*(depth/2+.07)],storeGlass).castShadow=false;
  }
  panel(g,face*(width/2+.42),15,0,depth*.92,21,face,index);
  panel(g,face*(width/2+.37),31,depth*.05,depth*.83,8.4,face,index+2);
  panel(g,face*(width/2+.30),5.9,0,depth*.98,2.65,face,index+1);
  for(const end of [-1,1]) {
   const corner=new T.Group();corner.rotation.y=-end*Math.PI/2;
   corner.position.z=end*(depth/2+.3);g.add(corner);
   panel(corner,0,19,0,width*.9,19,1,index+4);
  }
  obstacle(g,width,height,depth);
 }
 for(const side of [-1,1]) {
  const forecourt=districtGroup(495,side*17.4);
  boxAtSquare(forecourt,side);
 }
 function boxAtSquare(group,side) {
  const walkway=block(group,[6.0,.018,310],[0,.006,0],paving);
  walkway.castShadow=false;
  for(const z of [-122,-66,-18,43,94,134]) {
   block(group,[.75,.44,2.4],[side*2.62,.23,z],limestone);
  }
 }
 const plazaName=districtGroup(508,14.5);
 const signCanvas=document.createElement('canvas');signCanvas.width=384;signCanvas.height=108;
 const context=signCanvas.getContext('2d');
 context.fillStyle='#313e48';context.fillRect(0,0,384,108);
 context.fillStyle='#ffffff';context.textAlign='center';context.font='850 39px system-ui';
 context.fillText('TIMES SQUARE',192,65,350);
 const signMap=new T.CanvasTexture(signCanvas);signMap.colorSpace=T.SRGBColorSpace;
 const plate=new T.Mesh(new T.PlaneGeometry(3.5,.98),new T.MeshStandardMaterial({map:signMap,side:T.DoubleSide}));
 plate.position.set(0,2.05,0);plazaName.add(plate);
 for(const x of [-1.37,1.37])block(plazaName,[.08,2.02,.08],[x,1.01,0],retailMetal);
 const steps=districtGroup(493,-19.4);
 block(steps,[8.5,.075,27],[0,.08,0],paving).castShadow=false;
 for(let i=0;i<11;i++) {
  block(steps,[6.8,.22,11.0-i*.74],[0,.22+i*.22,-i*.37+2],red);
 }
 for(const end of [-1,1])for(const z of [-7,8]) {
  block(steps,[.24,.75,.24],[end*3.9,.48,z],structure);
  block(steps,[.37,.045,.37],[end*3.9,.83,z],limestone);
 }
 const frontage=districtGroup(513,17);
 block(frontage,[6,.12,24],[0,.075,0],paving).castShadow=false;
 for(const z of [-7.4,6.5])block(frontage,[3,.53,2.55],[.6,.37,z],limestone);
 for(const light of fill)light.visible=false;
 return {
  update(time,player,frustum) {
   if(Math.abs(player.z-steps.position.z)>580){screens.stop();return;}
   screens.update(time,frustum);
   if(!isNight)return;
   accents.sort((a,b)=>(player.x-a.x)**2+(player.z-a.z)**2-(player.x-b.x)**2-(player.z-b.z)**2);
   for(const [i,light] of fill.entries()){
    const near=accents[i];light.color.setHex(near.color);
    light.position.set(near.x,5,near.z);light.intensity=210;
   }
  },
  night(on){isNight=on;eveningGlass.emissiveIntensity=on?.49:0;for(const light of fill)light.visible=on;},
  stop:screens.stop
 };
}
