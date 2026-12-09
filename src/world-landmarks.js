import * as T from './vendor/three.module.js';
import {animateTraffic} from './traffic-assets.js';
import {batchPark} from './scene-batching.js';
import {createAsphalt} from './drive-surfaces.js';
import {createRoadIndex} from './drive-routes.js';
import {instanceStreetAsset} from './street-assets.js';
import {createTrafficModels} from './traffic-models.js';
import {createTrafficDestruction} from './traffic-destruction.js';
import {overlaps} from './regional-world.js';
import {approachSpeed} from './traffic-speed.js';

const yAxis=new T.Vector3(0,1,0);
const box=new T.BoxGeometry();
const mat=(color,roughness=.82,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function boxAt(root,material,position,size,shadow=true) {
 const mesh=new T.Mesh(box,material);mesh.position.set(...position);mesh.scale.set(...size);
 mesh.castShadow=shadow;mesh.receiveShadow=true;root.add(mesh);return mesh;
}
function beam(root,material,start,end,radius) {
 const a=new T.Vector3(...start),b=new T.Vector3(...end),direction=b.clone().sub(a);
 const mesh=new T.Mesh(new T.CylinderGeometry(radius,radius,direction.length(),8),material);
 mesh.position.copy(a).lerp(b,.5);mesh.quaternion.setFromUnitVectors(yAxis,direction.normalize());
 mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);return mesh;
}

function strip(root,points,width,material,height) {
 const position=[],uv=[],indices=[];
 let distance=0;
 for(const [i,p] of points.entries()) {
  const direction=points[Math.min(i+1,points.length-1)].clone().sub(points[Math.max(0,i-1)]).normalize();
  if(i)distance+=p.distanceTo(points[i-1]);
  for(const side of [-1,1]) {
   position.push(p.x+direction.z*side*width/2,height,p.z-direction.x*side*width/2);
   uv.push((side+1)/2,distance);
  }
  if(i+1<points.length){const a=i*2;indices.push(a,a+2,a+1,a+1,a+2,a+3);}
 }
 const geometry=new T.BufferGeometry();
 geometry.setIndex(indices);
 geometry.setAttribute('position',new T.Float32BufferAttribute(position,3));
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.computeVertexNormals();
 const mesh=new T.Mesh(geometry,material);mesh.receiveShadow=true;root.add(mesh);
}

function makeSign(root,text,width,position,angle=0,color='#203c32') {
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=192;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle=color;ctx.fillRect(0,0,512,192);
 ctx.strokeStyle='#e5ddbd';ctx.lineWidth=5;ctx.strokeRect(9,9,494,174);
 ctx.font='bold 39px system-ui';ctx.textAlign='center';ctx.fillStyle='#f0e8ce';
 const lines=text.split('\n');
 lines.forEach((line,index)=>ctx.fillText(line,256,lines.length===1?109:77+65*index,470));
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const material=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.67});
 const mesh=new T.Mesh(new T.PlaneGeometry(width,width*.375),material);
 mesh.position.set(...position);mesh.rotation.y=angle;root.add(mesh);
}

function riverSurface(root,zone,profile,time) {
 const water=new T.PlaneGeometry(4800,180,180,52);
 const p=water.attributes.position;
 for(let i=0;i<p.count;i++) {
  const x=p.getX(i)+zone.middle.x;
  p.setXYZ(i,x,-6.2,profile.center(x)+p.getY(i));
 }
 // PlaneGeometry uses screen-down winding after mapping its Y axis to world Z.
 const index=water.index;
 for(let i=0;i<index.count;i+=3){const b=index.getX(i+1);index.setX(i+1,index.getX(i+2));index.setX(i+2,b);}
 water.computeVertexNormals();
 const mat=new T.MeshPhysicalMaterial({color:0x345c67,metalness:.37,roughness:.25,clearcoat:.84,clearcoatRoughness:.26,envMapIntensity:.8});
 mat.onBeforeCompile=shader=>{
  shader.uniforms.riverTime=time;
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nvarying vec2 riverPosition;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nriverPosition=position.xz;');
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>','#include <common>\nvarying vec2 riverPosition;\nuniform float riverTime;')
   .replace('#include <color_fragment>',`#include <color_fragment>
    vec2 p=riverPosition;
    float eddies=sin(p.x*.101-p.y*.235-riverTime*.52)+sin(p.x*.156+p.y*.19-riverTime*.31);
    diffuseColor.rgb*=1.+.09*eddies;
   `)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    vec2 p1=riverPosition;
    float ripples=sin(p1.x*.81-p1.y*1.39-riverTime*1.9)+sin(p1.x*.43+p1.y*1.12+riverTime*1.22);
    vec3 worldWave=vec3(eddies*.019,0.,ripples*.036);
    normal=normalize(normal+mat3(viewMatrix)*worldWave);
   `);
 };
 const mesh=new T.Mesh(water,mat);mesh.name='harbor-river';mesh.receiveShadow=true;root.add(mesh);
 return mesh;
}

function addRiverbanks(root,zone,river) {
 const shapes=new T.IcosahedronGeometry(1,1);
 const material=mat(0x75716a,.94);
 const rocks=new T.InstancedMesh(shapes,material,340);
 const placement=new T.Object3D(),tint=new T.Color();
 for(let i=0;i<rocks.count;i++) {
  const seed=(Math.sin(i*157.13)*54729.517)%1;
  const x=zone.middle.x+Math.floor(i/2)*6.9-585+seed*5.3,side=i%2===0?1:-1;
  const width=river.width(x)+8+Math.abs(seed)*12;
  const z=river.center(x)+side*width;
  const y=-.025-8*(1-T.MathUtils.smoothstep(width,river.width(x)-2,river.width(x)+41));
  placement.position.set(x,y+.09,z);
  placement.rotation.set(seed*.9,seed*7,seed);
  placement.scale.set(.70+Math.abs(seed)*1.5,.48+Math.abs(seed)*.94,.68+Math.abs(seed)*1.3);
  placement.updateMatrix();rocks.setMatrixAt(i,placement.matrix);
  rocks.setColorAt(i,tint.setScalar(.74+Math.abs(seed)*.28));
 }
 rocks.receiveShadow=true;root.add(rocks);
}

function riverTraffic(root,zone,river) {
 const white=mat(0xd4d9d4,.52),blue=mat(0x315667,.55,.21),glass=mat(0x698b94,.14,.55),rubber=mat(0x323831,.91);
 const wakeMap=document.createElement('canvas');wakeMap.width=128;wakeMap.height=64;
 const ctx=wakeMap.getContext('2d');ctx.clearRect(0,0,128,64);
 const fade=ctx.createLinearGradient(0,0,125,0);fade.addColorStop(0,'#fafbdeb0');fade.addColorStop(1,'#dffbff00');
 ctx.strokeStyle=fade;ctx.lineWidth=4;
 for(const side of [-1,1]) {
  ctx.beginPath();ctx.moveTo(4,32);ctx.bezierCurveTo(34,32+side*13,75,32+side*18,124,32+side*27);ctx.stroke();
 }
 const map=new T.CanvasTexture(wakeMap);map.colorSpace=T.SRGBColorSpace;
 const wakeMaterial=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.76});
 const boats=[0,1].map(index=>{
  const group=new T.Group();group.name='harbor-boat';root.add(group);
  const outline=new T.Shape();
  outline.moveTo(-4.8,-1.35);outline.lineTo(2.5,-1.35);outline.lineTo(5.8,0);
  outline.lineTo(2.5,1.35);outline.lineTo(-4.8,1.35);outline.closePath();
  const hull=new T.ExtrudeGeometry(outline,{depth:.87,bevelEnabled:true,bevelThickness:.12,bevelSize:.13,bevelSegments:2});
  hull.rotateX(Math.PI/2);
  const mesh=new T.Mesh(hull,index?blue:white);mesh.position.y=.98;mesh.castShadow=true;group.add(mesh);
  boxAt(group,white,[-.71,1.39,0],[4.05,1.2,1.97]);
  boxAt(group,blue,[-.73,2.02,0],[4.29,.14,2.05]);
  for(const side of [-1,1]){
   for(const x of [-2.14,-1.16,-.18,.82])
    boxAt(group,glass,[x,1.59,side*1.0],[.72,.44,.04],false);
   boxAt(group,rubber,[-.67,.63,side*1.39],[6.15,.14,.09]);
  }
  boxAt(group,glass,[1.35,1.59,0],[.051,.48,1.63],false);
  beam(group,rubber,[-.9,2.11,0],[-.9,2.73,0],.027);
  beam(group,white,[-1.2,2.56,0],[-.58,2.56,0],.034);
  const wake=new T.Mesh(new T.PlaneGeometry(23,7.5),wakeMaterial);
  wake.rotation.set(-Math.PI/2,0,Math.PI);wake.position.set(-14.9,-.015,0);group.add(wake);
  return group;
 });
 return time=>boats.forEach((boat,index)=>{
  const direction=index===0?1:-1;
  const x=zone.middle.x+direction*((time*(index?4.1:5.3)+380+index*230)%1480-740);
  boat.position.set(x,-6.13+Math.sin(time*1.6+index)*.095,river.center(x)+(index===0?21:-23));
  boat.rotation.set(Math.sin(time*1.21+index)*.024,direction===1?-.03:Math.PI-.03,Math.sin(time*1.77+index)*.014);
 });
}

function linkTraffic(root,zone,createVehicle,reportFlash) {
 const destruction=createTrafficDestruction(root,reportFlash),vehicles=[];
 const trafficRoot=new T.Group();
 root.add(trafficRoot);
 const distance=zone.curve.getLength();
 for(let i=0;i<10;i++){
  const car=createVehicle(i%4===0?'truck':'car',[0xb8afa4,0x535c6d,0xc9c8bc,0x85403b][i%4],false,i);
  const direction=i%2===0?1:-1;
  trafficRoot.add(car.group);
  vehicles.push({...car,direction,lane:-direction*4.6,preferred:i%4===0?15:21,progress:0,velocity:0,respawn:0});
 }
 function place(car) {
  const t=car.progress/distance,p=zone.curve.getPointAt(t),d=zone.curve.getTangentAt(t);
  car.group.position.set(p.x+d.z*car.lane,.02,p.z-d.x*car.lane);
  car.group.rotation.y=Math.atan2(d.x,d.z)+(car.direction<0?Math.PI:0);
 }
 function reset() {
  destruction.reset();
  for(const [i,car] of vehicles.entries()){
   car.progress=85+(distance-170)*(i+.5)/vehicles.length;
   car.velocity=car.preferred;car.group.visible=true;car.claimed=false;car.respawn=0;place(car);
  }
 }
 function update(dt,player) {
  if(!dt){batches.update(player);return;}
  for(const car of vehicles){
   if(car.claimed)continue;
   if(!car.group.visible){
    car.respawn-=dt;
    if(car.respawn>0)continue;
    car.progress=car.direction>0?22:distance-22;
    car.velocity=car.preferred;car.group.visible=true;
   }
   const forward=zone.curve.getTangentAt(car.progress/distance);
   const dx=player.x-car.group.position.x,dz=player.z-car.group.position.z;
   const ahead=(dx*forward.x+dz*forward.z)*car.direction;
   let speed=car.preferred;
   if(ahead>0&&Math.abs(dx*forward.z-dz*forward.x)<2.45) {
    speed=Math.min(speed,approachSpeed(ahead-car.halfLength-3.45,Math.max(0,player.speed*Math.cos(player.heading-car.group.rotation.y))));
   }
   const oldSpeed=car.velocity,oldHeading=car.group.rotation.y;
   car.velocity=T.MathUtils.clamp(speed,Math.max(0,car.velocity-5.1*dt),car.velocity+2*dt);
   car.progress+=dt*car.velocity*car.direction;
   if(car.progress>distance-8||car.progress<8){
    car.group.visible=false;car.respawn=3;
   }else place(car);
   car.brakeMaterial.emissiveIntensity=car.velocity<oldSpeed-.02?1.2:.14;
   animateTraffic(car,dt,oldSpeed,oldHeading,player);
  }
  destruction.update(dt);
  batches.update(player);
 }
 function hit(player,onContact) {
  let hits=0;
  for(const car of vehicles)if(car.group.visible){
   const {x,z}=car.group.position,dx=player.x-x,dz=player.z-z;
   if(dx*dx+dz*dz>64||!overlaps(car,player,dx,dz))continue;
   const heading=car.group.rotation.y,impact=onContact?.({x,z,heading,velocity:car.velocity,
    massRatio:car.halfLength>3.25?3.6:1.1,halfLength:car.halfLength,halfWidth:car.halfWidth})??0;
   if(impact<3)continue;
   destruction.explode(car,player);
   car.group.visible=false;car.respawn=8;hits++;
  }
  return hits;
 }
 reset();
 const batches=batchPark(trafficRoot,vehicles.map(car=>car.group));
 return {update,reset,hit,trafficAt:()=>vehicles};
}

function makeBridge(root,zone,supports,nightPoints) {
 const concrete=mat(0x9a9790),steel=mat(0x38535b,.52,.57),cable=mat(0x839091,.44,.56);
 const pivot=zone.curve.getTangentAt(.49);
 const bridge=new T.Group();bridge.name='harbor-river-bridge';bridge.position.copy(zone.middle);
 bridge.rotation.y=Math.atan2(pivot.x,pivot.z);root.add(bridge);
 const twist=new T.Matrix4().makeRotationY(bridge.rotation.y).setPosition(bridge.position);
 const at=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(twist);
 const curb=boxAt(bridge,concrete,[0,-.71,0],[25.6,1.43,222]);
 curb.position.y=-.746;
 const bolt=mat(0x53585a,.52,.44);
 for(const side of [-1,1]) {
  boxAt(bridge,steel,[side*10.6,-1.09,0],[1.2,1.34,220]);
  boxAt(bridge,concrete,[side*11.41,.093,0],[1.85,.22,219.5]);
  boxAt(bridge,steel,[side*12.42,.85,0],[.15,.11,220]);
  boxAt(bridge,steel,[side*12.42,.46,0],[.11,.09,220]);
  for(let z=-109;z<110;z+=3.1)boxAt(bridge,steel,[side*12.42,.46,z],[.11,.95,.11]);
  for(const z of [-45,45]) {
   boxAt(bridge,concrete,[side*11.55,10.3,z],[2.18,36.4,2.65]);
   boxAt(bridge,concrete,[side*11.55,-5.25,z],[5.4,5.8,6]);
   boxAt(bridge,steel,[side*11.55,27.4,z],[2.22,.53,2.70]);
   for(let i=0;i<6;i++)for(const direction of [-1,1]){
    const endpoint=z+direction*(11+i*(direction===Math.sign(z)?9:6.5));
    beam(bridge,cable,[side*11.53,13.3+i*2.1,z],[side*10.65,.42,endpoint],.047);
    boxAt(bridge,bolt,[side*10.65,.20,endpoint],[.35,.29,.53]);
   }
  }
  for(const z of [-94,-61,-26,10,45,80,112]) {
   beam(bridge,steel,[side*11.55,.12,z],[side*11.55,6.45,z],.065);
   beam(bridge,steel,[side*11.55,6.31,z],[side*9.60,6.62,z],.047);
   nightPoints.push({p:at(side*9.60,6.51,z),radius:35});
  }
  for(const z of [-110,110])supports.push({x:at(side*12.02,0,z).x,y:0,z:at(side*12.02,0,z).z,
   angle:bridge.rotation.y,height:.9});
 }
 for(const z of [-45,45])boxAt(bridge,concrete,[0,17.4,z],[24.5,1.05,1.6]);
 makeSign(bridge,'HARBOR RIVER\nBRIDGE',5,[13.7,2.52,-125],0,'#2e5269');
 return bridge;
}

function makeBase(root,zone,roadMaterial,nightPoints) {
 const base=new T.Group();base.name='frontier-army-base';base.position.copy(zone.basePoint);root.add(base);
 const olive=mat(0x596353),concrete=mat(0x929385),white=mat(0xb1ac9b),steel=mat(0x45524d,.48,.52);
 const trim=mat(0x99805a,.63,.27),glass=mat(0x597680,.21,.44);
 const obstacles=[],cratePositions=[];
 const minX=-73,maxX=86,minZ=-58,maxZ=66;
 function structure(material,x,z,width,height,depth) {
  boxAt(base,material,[x,height/2,z],[width,height,depth]);
  obstacles.push({x,z,w:width/2,d:depth/2});
 }
 const a=zone.baseEntrance.clone(),b=zone.basePoint.clone().add(new T.Vector3(-64,0,0));
 strip(root,[a,b],9.6,roadMaterial,.041);
 boxAt(base,roadMaterial,[4,.017,4],[159,.032,121],false);
 boxAt(base,mat(0xd19f53),[-58,.039,0],[18,.006,.09],false);
 const guardX=-62;
 structure(concrete,guardX,9,6.6,3.6,5.5);
 boxAt(base,olive,[guardX,3.62,9],[7.1,.27,6]);
 boxAt(base,glass,[guardX-3.36,2.33,9],[.12,1.11,4.2]);
 boxAt(base,glass,[guardX,2.33,6.19],[4.65,1.11,.12]);
 makeSign(base,'FRONTIER ARMY BASE\nCHECKPOINT',7,[-77,3.25,7],-Math.PI/2);
 for(const z of [4.58,9.42])beam(base,steel,[-76.93,0,z],[-76.93,2.50,z],.059);
 const barrier=new T.Group();
 barrier.position.set(-60,1.1,-4.8);base.add(barrier);
 boxAt(barrier,white,[0,0,4.85],[.13,.14,9.7]);
 const red=mat(0xb94635,.65);
 for(let z=.45;z<9.5;z+=1.13)boxAt(barrier,red,[0,0,z],[.15,.16,.46]);
 boxAt(base,trim,[-60,.6,-4.8],[.46,1.2,.43]);
 let gateAngle=0;
 for(const [x,z,width,depth] of [[43,29,46,47],[41,-27,39,34]]) {
  structure(olive,x,z,width,8.6,depth);
  boxAt(base,concrete,[x,8.73,z],[width+.65,.30,depth+.65]);
  boxAt(base,steel,[x-width*.5-.08,3.16,z],[.14,6.2,depth*.62]);
  for(let k=-3;k<=3;k++)boxAt(base,trim,[x-width*.5-.22,3.23,z+k*depth*.089],[.12,5.7,.12],false);
  for(let k=-2;k<=2;k++)boxAt(base,glass,[x-width*.5-.14,6.9,z+k*depth*.105],[.13,.81,depth*.083]);
  for(const side of [-1,1])boxAt(base,steel,[x,8.91,z+side*depth*.5],[width,.16,.17]);
 }
 structure(concrete,-9,42,33,5.1,13);
 boxAt(base,olive,[-9,5.2,42],[33.6,.25,13.5]);
 for(let i=-3;i<=3;i++)boxAt(base,glass,[-9+i*4.3,2.83,35.42],[2.62,1.19,.12]);
 makeSign(base,'LOGISTICS\nOPERATIONS',4,[-19,3.08,35.30],0);
 const mast=new T.Group();mast.position.set(12,0,52);base.add(mast);
 for(let side of [-1,1])for(let end of [-1,1])beam(mast,steel,[side*1.65,0,end*1.65],[side*.56,15,end*.56],.085);
 for(let y=2;y<15;y+=2.3)for(const side of [-1,1]) {
  const w=1.65-y*.072;
  beam(mast,steel,[-w,y,side*w],[w,y,side*w],.06);
  beam(mast,steel,[-w,y,side*w],[w*.88,y+2.1,side*w*.88],.045);
 }
 const radar=new T.Group();radar.position.y=15.5;mast.add(radar);
 boxAt(radar,concrete,[0,0,0],[1.52,.61,1.52]);
 boxAt(radar,white,[0,.54,0],[5.8,.65,.81]);
 boxAt(radar,olive,[0,.62,.45],[5.55,.42,.18]);
 beam(base,steel,[-38,0,-14],[-38,12,-14],.064);
 const windGeometry=new T.CylinderGeometry(.22,.46,3,16,14,true);
 windGeometry.rotateZ(Math.PI/2);windGeometry.translate(1.5,0,0);
 const colors=[];
 const windPosition=windGeometry.attributes.position;
 const rest=windPosition.array.slice();
 for(let i=0;i<windPosition.count;i++) {
  const color=new T.Color(Math.floor(windPosition.getX(i)*2)%2===0?0xd75b35:0xf1dfc4);
  colors.push(color.r,color.g,color.b);
 }
 windGeometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const windsock=new T.Mesh(windGeometry,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.68}));
 windsock.position.set(-38,11.63,-14);base.add(windsock);
 for(const x of [-53,-18,12,74])for(const z of [-47,55]) {
  beam(base,steel,[x,0,z],[x,7.5,z],.065);
  boxAt(base,white,[x,7.52,z],[.56,.18,.34],false);
  nightPoints.push({p:zone.basePoint.clone().add(new T.Vector3(x,7.2,z)),radius:35});
 }
 const segments=[[[minX,minZ],[maxX,minZ]],[[maxX,minZ],[maxX,maxZ]],[[maxX,maxZ],[minX,maxZ]],
  [[minX,maxZ],[minX,5.2]],[[minX,-5.2],[minX,minZ]]];
 const meshMap=document.createElement('canvas');meshMap.width=meshMap.height=32;
 const ctx=meshMap.getContext('2d');
 ctx.clearRect(0,0,32,32);ctx.strokeStyle='#a6aba2';ctx.lineWidth=1.5;
 for(const factor of [-32,0,32]) {
  ctx.beginPath();ctx.moveTo(factor,0);ctx.lineTo(factor+32,32);ctx.stroke();
  ctx.beginPath();ctx.moveTo(factor+32,0);ctx.lineTo(factor,32);ctx.stroke();
 }
 for(const [[x,z],[xx,zz]] of segments) {
  const length=Math.hypot(xx-x,zz-z);
  const meshTexture=new T.CanvasTexture(meshMap);meshTexture.wrapS=meshTexture.wrapT=T.RepeatWrapping;
  meshTexture.repeat.set(length*2.7,6);
  const fence=new T.Mesh(new T.PlaneGeometry(length,2.3),new T.MeshStandardMaterial({
   map:meshTexture,side:T.DoubleSide,alphaTest:.45,color:0xa2aaa0,roughness:.61,metalness:.26
  }));
  fence.position.set((x+xx)/2,1.19,(z+zz)/2);fence.rotation.y=Math.atan2(z-zz,xx-x);base.add(fence);
  for(let i=0,n=Math.ceil(length/4);i<=n;i++) {
   const t=i/n;
   beam(base,steel,[T.MathUtils.lerp(x,xx,t),0,T.MathUtils.lerp(z,zz,t)],
    [T.MathUtils.lerp(x,xx,t),2.43,T.MathUtils.lerp(z,zz,t)],.045);
  }
 }
 for(const [x,z] of [[15,22],[16,26],[12,22],[21,-14],[23,-14],[-3,-37],[-7,-37]]) {
  cratePositions.push({x:zone.basePoint.x+x,z:zone.basePoint.z+z,angle:(x%3)*.12,height:1.28});
  obstacles.push({x,z,w:.8,d:.8});
 }
 return {
  cratePositions,
  toggle(time,dt,player) {
   const x=player.x-zone.basePoint.x,z=player.z-zone.basePoint.z;
   const near=Math.abs(x+60)<25&&Math.abs(z)<9;
   const target=near&&(Math.abs(player.speed)<8||gateAngle>.9)?1.497:0;
   gateAngle=T.MathUtils.lerp(gateAngle,target,1-Math.exp(-dt*4.4));barrier.rotation.x=-gateAngle;
   radar.rotation.y=time*.43;
   windsock.rotation.y=.32+Math.sin(time*.39)*.42;
   for(let i=0;i<windPosition.count;i++) {
    const x=rest[i*3],wave=Math.sin(time*4.6-x*2.9);
    windPosition.setXYZ(i,x,rest[i*3+1]-.067*x*x+wave*.076*x,rest[i*3+2]+wave*.062*x);
   }
   windPosition.needsUpdate=true;
  },
  onRoad(x,z) {
   return (x>zone.baseEntrance.x-2&&x<zone.basePoint.x+maxX&&Math.abs(z-zone.basePoint.z)<4.8)
    ||(x>zone.basePoint.x-75&&x<zone.basePoint.x+83&&z>zone.basePoint.z-56&&z<zone.basePoint.z+64);
  },
  collision(x,z,padding=.75,checkGate=true) {
   x-=zone.basePoint.x;z-=zone.basePoint.z;
   if(checkGate&&gateAngle<1.06&&Math.abs(x+60)<.35+padding&&Math.abs(z)<4.9)return true;
   if((Math.abs(z-minZ)<padding||Math.abs(z-maxZ)<padding)&&x>=minX&&x<=maxX)return true;
   if(Math.abs(x-maxX)<padding&&z>=minZ&&z<=maxZ)return true;
   if(Math.abs(x-minX)<padding&&z>=minZ&&z<=maxZ&&Math.abs(z)>5.2-padding)return true;
   return obstacles.some(o=>Math.abs(x-o.x)<o.w+padding&&Math.abs(z-o.z)<o.d+padding);
  }
 };
}

export function createWorldLandmarks(root,zones,onLoad,reportFlash) {
 const group=new T.Group();root.add(group);
 let finishTextures,failTextures;
 const texturesReady=new Promise((resolve,reject)=>{finishTextures=resolve;failTextures=reject;});
 texturesReady.catch(()=>{});
 const loader=new T.TextureLoader(new T.LoadingManager(()=>{finishTextures();onLoad?.();},undefined,
  url=>failTextures(Error('Could not load '+url))));
 function texture(file,color=true) {
  const map=loader.load('/assets/drive/'+file);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.colorSpace=color?T.SRGBColorSpace:T.NoColorSpace;map.anisotropy=8;
  return map;
 }
 const asphalt=createAsphalt(texture('asphalt.jpg'),texture('asphalt-normal.jpg',false));
 const grass=new T.MeshStandardMaterial({color:0x97a47c,map:texture('grass.jpg'),normalMap:texture('grass-normal.jpg',false),roughness:.97});
 const gravel=mat(0x82796b),stripe=mat(0xe7d99d),white=mat(0xd9dad2),bridgeBulb=new T.MeshBasicMaterial({color:0xd5c49b});
 const clock={value:0},nightPoints=[],barriers=[];
 const lights=Array.from({length:3},()=>new T.PointLight(0xffd6a0,0,38,2));
 for(const light of lights)group.add(light);
 let base,baseZone,night=false;
 const entries=new Map(),createVehicle=createTrafficModels();
 for(const zone of zones) {
  if(zone.offset)continue;
  const local=new T.Group();local.name=zone.name;group.add(local);
  const points=zone.curve.getSpacedPoints(Math.ceil(zone.length/6));
  const before=zones[zones.indexOf(zone)-1],after=zones[zones.indexOf(zone)+1];
  const river=zone.river?{
   center:x=>zone.middle.z+11*Math.sin((x-zone.middle.x)*.006)+.024*(x-zone.middle.x),
   width:x=>63+7*Math.sin(x*.007)
  }:null;
  const geometry=new T.PlaneGeometry(4700,zone.length,128,Math.ceil(zone.length/10));
  geometry.rotateX(-Math.PI/2);
  const p=geometry.attributes.position,uv=geometry.attributes.uv;
  for(let i=0;i<p.count;i++){
   const z=zone.startZ+zone.length/2+p.getZ(i),t=(z-zone.startZ)/zone.length;
   const x=p.getX(i)+T.MathUtils.lerp(before.offset.x,after.offset.x,t);
   let y=-.025;
   if(river)y-=8.0*(1-T.MathUtils.smoothstep(Math.abs(z-river.center(x)),river.width(x)-2,river.width(x)+41));
   p.setXYZ(i,x,y,z);uv.setXY(i,x/9,z/9);
  }
  geometry.computeVertexNormals();
  const ground=new T.Mesh(geometry,grass);ground.receiveShadow=true;local.add(ground);
  strip(local,points,27,gravel,.011);
  strip(local,points,21,asphalt.material,.021);
  for(const side of [-1,1]){
   for(const [offset,width,material] of [[side*.15,.105,stripe],[side*9.92,.11,white]]) {
    const shifted=points.map((p,i)=>{
     const d=zone.curve.getTangentAt(i/(points.length-1));return p.clone().add(new T.Vector3(d.z*offset,0,-d.x*offset));
    });
    strip(local,shifted,width,material,.035);
   }
  }
  const paint=new T.InstancedMesh(new T.PlaneGeometry(.11,3.2),white,Math.floor(zone.length/13)*2);
  const dummy=new T.Object3D();
  for(let i=0;i<paint.count;i++){
   const t=(Math.floor(i/2)*13+5)/zone.length,d=zone.curve.getTangentAt(t),p=zone.curve.getPointAt(t);
   const offset=i%2?4.15:-4.15;
   dummy.position.set(p.x+d.z*offset,.036,p.z-d.x*offset);
   dummy.rotation.set(-Math.PI/2,Math.atan2(d.x,d.z),0,'YXZ');dummy.updateMatrix();paint.setMatrixAt(i,dummy.matrix);
  }
  paint.receiveShadow=true;local.add(paint);
  let boats;
  if(river){
   riverSurface(local,zone,river,clock);
   addRiverbanks(local,zone,river);
   boats=riverTraffic(local,zone,river);
   makeBridge(local,zone,barriers,nightPoints);
  }
  if(zone.base){base=makeBase(local,zone,asphalt.material,nightPoints);baseZone=zone;}
  const next=zones[zones.indexOf(zone)+1];
  for(const [progress,direction,label] of [[.19,1,next.name],[.82,-1,before.name]]) {
   const p=zone.curve.getPointAt(progress),d=zone.curve.getTangentAt(progress);
   const right=-direction*14;
   const x=p.x+d.z*right,z=p.z-d.x*right;
   beam(local,white,[x,0,z],[x,2.5,z],.045);
   makeSign(local,label.toUpperCase(),5.7,[x,3.15,z],Math.atan2(d.x,d.z));
  }
  entries.set(zone,{distance:createRoadIndex(points),river,local,boats,traffic:linkTraffic(local,zone,createVehicle,reportFlash)});
 }
 for(const {p} of nightPoints)boxAt(group,bridgeBulb,[p.x,p.y+.13,p.z],[.37,.15,.32],false);
 const orderedLights=new Array(nightPoints.length);
 function weather(isNight,raining) {
  night=isNight;asphalt.setRain(raining);
  bridgeBulb.color.setHex(night?0xffdc9c:0xc4bba5).multiplyScalar(night?3.5:1);
  for(const light of lights)light.visible=night;
 }
 function update(time,dt,player) {
  clock.value=time;
  if(Math.abs(player.z-baseZone.basePoint.z)<290)base.toggle(time,dt,player);
  for(const [zone,{local,traffic,boats}] of entries){
   const near=player.z>zone.startZ-1600&&player.z<zone.endZ+1600;
   local.visible=near;
   if(near){traffic.update(dt,player);boats?.(time);}
  }
  if(night) {
   for(let i=0;i<nightPoints.length;i++) {
    const light=nightPoints[i];
    light.distance=(player.x-light.p.x)**2+(player.z-light.p.z)**2;
    orderedLights[i]=light;
   }
   orderedLights.sort((a,b)=>a.distance-b.distance);
   for(const [i,light] of lights.entries()) {
    const nearest=orderedLights[i];light.position.copy(nearest.p);
    light.intensity=170*(1-T.MathUtils.smoothstep(Math.sqrt(nearest.distance),24,nearest.radius));
   }
  }
 }
 function installProps({crate,barrier}) {
  instanceStreetAsset(group,crate,base.cratePositions);
  instanceStreetAsset(group,barrier,barriers);
 }
 function onRoad(zone,x,z) {
  return entries.get(zone).distance(x,z)<10.5||zone.base&&base.onRoad(x,z);
 }
 function collision(zone,x,z) {
  const {river,distance}=entries.get(zone);
  if(zone.base&&base.collision(x,z))return true;
  if(river&&Math.abs(z-river.center(x))<river.width(x)+35)return distance(x,z)>11.85;
  return distance(x,z)>435&&!(zone.base&&base.onRoad(x,z));
 }
 function resetTraffic(){for(const {traffic} of entries.values())traffic.reset();}
 function hitTraffic(zone,state,onContact){return entries.get(zone).traffic.hit(state,onContact);}
 return {onRoad,collision,update,weather,installProps,hitTraffic,resetTraffic,texturesReady,
  trafficAt:zone=>entries.get(zone).traffic.trafficAt(),cameraBlocked:(zone,x,z,padding,height)=>
  Boolean(zone.base&&height<9&&base.collision(x,z,padding,false))};
}
