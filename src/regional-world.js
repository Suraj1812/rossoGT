import {approachSpeed} from './traffic-speed.js';
import {createRoadMonster,roadsideShelter,roadsideLandmark} from './road-encounters.js';
import * as T from './vendor/three.module.js';
import {createRoadNetwork} from './road-network.js';
import {createVerge} from './drive-surfaces.js';
import {createTrafficModels} from './traffic-models.js';
import {createTrafficDestruction} from './traffic-destruction.js';

const box=new T.BoxGeometry(1,1,1);
const cylinder=new T.CylinderGeometry(1,1,1,10);
const surfaces=new Map();
const surface=(color,roughness=.8,metalness=0)=>{
 const key=[color,roughness,metalness].join();
 if(!surfaces.has(key))surfaces.set(key,new T.MeshStandardMaterial({color,roughness,metalness}));
 return surfaces.get(key);
};
function block(parent,size,position,mat) {
 const object=new T.Mesh(box.clone(),mat);object.scale.set(...size);object.position.set(...position);
 object.castShadow=true;object.receiveShadow=true;parent.add(object);return object;
}
function pole(parent,x,y,z,height=8) {
 const mesh=new T.Mesh(cylinder.clone(),surface(0x424b50,.55,.5));mesh.scale.set(.075,height,.075);mesh.position.set(x,y+height/2,z);parent.add(mesh);return mesh;
}
function labelTexture(text,background='#174c36',foreground='#f2efe4',width=512) {
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=256;
 const ctx=canvas.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,width,256);
 ctx.strokeStyle=foreground;ctx.lineWidth=5;ctx.strokeRect(10,10,width-20,236);
 ctx.fillStyle=foreground;ctx.textAlign='center';ctx.font='600 45px system-ui';
 const lines=text.split('\n');lines.forEach((line,i)=>ctx.fillText(line,width/2,lines.length===1?145:92+i*82,width-45));
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map;
}
const signs=new Map();
function sign(parent,text,position,width=5,background) {
 const key=text+':'+background;
 if(!signs.has(key))signs.set(key,new T.MeshStandardMaterial({map:labelTexture(text,background),roughness:.8,side:T.DoubleSide}));
 const mat=signs.get(key);
 const face=block(parent,[width,width*.5,.08],position,mat);return face;
}
function streetStrip(parent,points,width,mat,height=.036) {
 const vertices=[],uv=[],indices=[];
 let travelled=0;
 points.forEach((p,i)=>{
  const d=points[Math.min(points.length-1,i+1)].clone().sub(points[Math.max(0,i-1)]).normalize();
  for(const side of [-1,1])vertices.push(p.x+d.z*side*width/2,height,p.z-d.x*side*width/2);
  if(i)travelled+=p.distanceTo(points[i-1]);
  uv.push(0,travelled,width,travelled);
  if(i<points.length-1){const a=i*2;indices.push(a,a+2,a+1,a+1,a+2,a+3);}
 });
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
 const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;parent.add(mesh);
}
function facade(map,region,seed) {
 const quadrant=({newyork:[0,.5],japan:[.5,.5],india:[0,0],germany:[.5,0]})[region];
 const material=new T.MeshStandardMaterial({map,color:[0xffffff,0xddd9d0,0xcbd0ce,0xeee7dd][seed%4],roughness:.88});
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#ifdef USE_MAP
    vec2 facadeUv=fract(vMapUv)*0.495+vec2(${quadrant[0]+.0025},${quadrant[1]+.0025});
    diffuseColor*=texture2D(map,facadeUv);
  #endif`);
 };
 material.customProgramCacheKey=()=>region+'-facade';
 return material;
}

export function createRegionalWorld(root,route,profile,roadSurface,random,loader) {
 const network=createRoadNetwork(route,profile),region=profile.region,urban=!!profile.urban;
 const obstacles=[],shuttleStops=[],actors=[],signals=[],traffic=[],places=[],gates=[];
 const sidewalk=createVerge(urban?0xa09d95:0x817a69,urban?'concrete':'gravel');
 const kerb=surface(0xc2bbaa),paint=surface(0xe2ddd0);
 const panes=[0x536064,0x3f4746,0x5a594f].map(color=>new T.MeshStandardMaterial({
  color,roughness:.26,metalness:.18,envMapIntensity:.65
 }));
 const glass=panes[0];
 const footing=surface(0x706f65),sill=surface(0xbab4a7),frame=surface(0x3b3c37,.52,.25);
 const plaster=[0xb8a684,0xbbad98,0xaa9c87,0xbdb9ab].map(color=>createVerge(color,'plaster'));
 const roofTile=createVerge(region==='germany'?0x854a3a:0x665c4e,'gravel');
 for(const road of network.roads) {
  streetStrip(root,road.points,road.halfWidth*2,roadSurface);
  // Small kerb margins, rather than barriers enclosing every street.
  streetStrip(root,road.points,road.halfWidth*2+(urban?3:1.6),sidewalk,.016);
 }
 // Turnaround forecourts make finite route endings visible and navigable.
 for(const t of [0,1]) {
  const pad=new T.Mesh(new T.CircleGeometry(27,48),roadSurface);pad.rotation.x=-Math.PI/2;pad.position.copy(network.at(t,0));pad.position.y=.04;pad.receiveShadow=true;root.add(pad);
  const end=oriented(t,t===0?18:-18);
  sign(end,'ROUTE END\nTURN AROUND',[0,2,0],3.5,'#535b55').rotation.y=t===0?0:Math.PI;
 }
 const facades=[];
 if(urban) {
  const atlas=loader.load('/assets/drive/regional-facades.jpg');
  atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8;
  for(let i=0;i<4;i++)facades.push(facade(atlas,region,i));
 }
 const length=route.getLength();
 const rotors=[];
 function oriented(t,offset) {
  const g=new T.Group(),p=network.at(t,offset),d=route.getTangentAt(t);
  g.position.copy(p);g.rotation.y=Math.atan2(d.x,d.z);root.add(g);return g;
 }
 function streetWindow(g,x,y,z,side,w,h,pane=glass) {
  block(g,[.14,h+.16,w+.16],[x,y,z],frame);
  block(g,[.035,h,w],[x+side*.08,y,z],pane).castShadow=false;
  block(g,[.075,h,.045],[x+side*.105,y,z],frame).castShadow=false;
  if(h>2)block(g,[.075,.05,w],[x+side*.105,y+h*.28,z],frame).castShadow=false;
  block(g,[.33,.105,w+.22],[x,y-h/2-.055,z],sill);
 }

 function pitchedRoof(g,width,depth,height,rise) {
  const attic=new T.Shape();
  attic.moveTo(-width/2,0);attic.lineTo(width/2,0);attic.lineTo(0,rise);attic.closePath();
  const geometry=new T.ExtrudeGeometry(attic,{depth,bevelEnabled:false});
  const gables=new T.Mesh(geometry,footing);
  gables.position.set(0,height,-depth/2);gables.castShadow=true;gables.receiveShadow=true;g.add(gables);
  const run=width/2+.44,slope=rise/(width/2);
  for(const side of [-1,1]) {
   const tile=block(g,[Math.hypot(run,run*slope),.17,depth+.85],[side*run/2,height+rise-run*slope/2,0],roofTile);
   tile.rotation.z=-side*Math.atan(slope);
   block(g,[.18,.17,depth+.87],[side*run,height-.44*slope,0],surface(0x454543,.46,.45));
  }
  block(g,[.23,.21,depth+.9],[0,height+rise+.06,0],roofTile);
 }

 function building(t,offset,width,depth,height,index) {
  const g=oriented(t,offset),side=-Math.sign(offset),front=side*width/2;
  const palette=index%4;
  const podium=urban?3.5:.28;
  const shell=block(g,[width,height-podium,depth],[0,(height+podium)/2,0],urban?facades[palette]:plaster[palette]);
  const uv=shell.geometry.attributes.uv;
  // Scale each wall by its own span so brick and window proportions stay consistent.
  for(let i=0;i<uv.count;i++) {
   const wallSpan=i<8?depth:width;
   const tileWidth=urban?Math.max(1,Math.round(wallSpan/12)):wallSpan;
   const tileHeight=urban?(height-podium)/13.6:height-podium;
   uv.setXY(i,uv.getX(i)*tileWidth,uv.getY(i)*tileHeight);
  }
  uv.needsUpdate=true;
  block(g,[width+.035,podium,depth+.035],[0,podium/2,0],urban?surface(0x524c44):footing);
  registerObstacle(g,width,height,depth);

  if(urban) {
   const coping=region==='newyork'?surface(0x8b8173):surface(0x96938b);
   block(g,[width+.38,.33,depth+.38],[0,height+.02,0],coping);
   const parapet=surface(0x66625a);
   for(const x of [-width/2,width/2])block(g,[.24,.75,depth],[x,height+.52,0],parapet);
   for(const z of [-depth/2,depth/2])block(g,[width,.75,.24],[0,height+.52,z],parapet);
   if(index%3!==1) {
    block(g,[width*.36,1.8,depth*.33],[width*.13,height+.9,-depth*.15],coping);
    block(g,[width*.38,.19,depth*.35],[width*.13,height+1.85,-depth*.15],parapet);
   }
   block(g,[width+.18,.22,depth+.42],[0,podium+.05,0],coping);
   const bays=Math.max(3,Math.round(depth/4.5)),bay=depth/bays;
   for(let n=0;n<bays;n++)streetWindow(g,front,1.64,(n+.5)*bay-depth/2,side,bay*.72,2.18,panes[(n+index)%3]);
   const setback=Math.abs(offset)-width/2-14.3;
   if(setback>0&&setback<18) {
    const forecourt=block(g,[setback,.025,depth+.5],[front+side*setback/2,.031,0],sidewalk);
    const slabUv=forecourt.geometry.attributes.uv;
    for(let i=8;i<12;i++)slabUv.setXY(i,slabUv.getX(i)*setback,slabUv.getY(i)*(depth+.5));
    slabUv.needsUpdate=true;forecourt.castShadow=false;
   }
   if(region==='newyork'&&index%3===0) {
    const iron=surface(0x30363a,.54,.64);
    for(let y=5.4;y<Math.min(height,25);y+=3.4) {
     block(g,[width*.38,.15,.95],[0,y,-depth/2-.46],iron);
     block(g,[width*.38,.075,.07],[0,y+.86,-depth/2-.92],iron);
     for(const x of [-width*.18,0,width*.18])block(g,[.05,.86,.05],[x,y+.43,-depth/2-.92],iron);
    }
   }
  } else {
   if(region==='germany'||index%3===1)pitchedRoof(g,width,depth,height,Math.min(4.5,width*.20));
   else {
    block(g,[width+.48,.24,depth+.48],[0,height,0],roofTile);
    for(const x of [-width/2,width/2])block(g,[.22,.58,depth],[x,height+.38,0],plaster[palette]);
    for(const z of [-depth/2,depth/2])block(g,[width,.58,.22],[0,height+.38,z],plaster[palette]);
    if(index%2===0)block(g,[1.1,.85,1.1],[width*.24,height+.5,depth*.2],surface(0x414a4f,.5,.26));
   }
   for(let y=1.68;y<height-.8;y+=2.85) {
    for(const z of [-depth*.31,depth*.31])streetWindow(g,front,y,z,side,1.55,1.28);
    if(y>2)streetWindow(g,front,y,0,side,1.55,1.28);
   }
   for(const z of [-depth/2,depth/2]) {
    const signZ=Math.sign(z);
    for(const x of [-width*.27,width*.27]) {
     block(g,[1.52,1.25,.14],[x,1.76,z],frame);
     block(g,[1.35,1.08,.038],[x,1.76,z+signZ*.081],panes[1]).castShadow=false;
     block(g,[1.62,.10,.31],[x,1.14,z],sill);
    }
   }
   block(g,[.13,2.15,1.42],[front+side*.06,1.18,0],frame);
   block(g,[.11,1.95,1.19],[front+side*.131,1.12,0],surface(0x614e3d,.85));
   block(g,[.49,.16,1.72],[front+side*.12,.08,0],sill);
   if(index%3===0)block(g,[1.45,.13,3.25],[front+side*.62,2.56,0],roofTile).rotation.z=-side*.10;
  }
  if(index%4===0&&region!=='germany') {
   const names=region==='newyork'?['DELI · COFFEE','WESTSIDE MARKET','PHARMACY']:region==='japan'?['喫茶 · COFFEE','ラーメン','コンビニ']:['ढाबा · DHABA','TYRE SERVICE','चाय · TEA'];
   const shop=sign(g,names[index%names.length],[front+side*.2,urban?3.05:3.15,0],Math.min(depth-1,6),region==='japan'?'#a34135':'#3a574e');
   shop.rotation.y=side*Math.PI/2;shop.scale.y=.6;
   if(urban) {
    const canopy=block(g,[1.75,.16,Math.min(depth-1,6.6)],[front+side*.81,2.68,0],
     surface(region==='japan'?0x6c392c:0x46564d));
    canopy.rotation.z=-side*.11;
   }
  }
 }
 // Streets have blocks and varied setbacks. Highways move between villages,
 // services and farmland, rather than copying a skyline around a circuit.
 const stride=urban?(region==='newyork'?40:70):180;
 for(let distance=50,index=0;distance<length-60;distance+=stride,index++) {
  const t=distance/length;
  if(network.junctions.some(j=>Math.abs(j.distance-distance)<(urban?25:65)))continue;
  for(const side of [-1,1]) {
   if(urban) {
    const h=region==='newyork'?18+random()*65:7+random()*15;
    building(t,side*(29+random()*8),20+random()*10,22+random()*9,h,index);
    if(index%2===0)building(t,side*(145+random()*15),28,34,h*.8,index+1);
   } else if(region==='india'&&(index<12||index%9<5))building(t,side*(48+random()*12),12+random()*12,14,4+random()*6,index);
   else if(region==='germany'&&index%16===0)building(t,side*58,36,24,9,index);
  }
  if(region==='india'&&index%5===0) {
   const g=oriented(t,49);pole(g,0,0,0,9);
   block(g,[2.4,.10,.14],[0,8.8,0],surface(0x4b4940));
   // Utility wires along the service road, safely away from the carriageway.
   const wire=new T.Mesh(new T.CylinderGeometry(.012,.012,Math.min(stride*5,700),4),surface(0x292b2b));
   wire.rotation.x=Math.PI/2;wire.position.set(0,8.5,Math.min(stride*5,700)/2);g.add(wire);
  }
 }
 if(!urban)for(let distance=350,index=0;distance<length;distance+=550,index++) {
  for(const side of [-1,1]) {
   const field=oriented(distance/length,side*165);
   block(field,[180,.035,340],[0,.003,0],surface([0x66734d,0x8c885b,0x7b8550,0x92856a][index%4]));
  }
  if(region==='germany'&&index%5===0) {
   const turbine=oriented(distance/length,220);pole(turbine,0,0,0,42);
   const rotor=new T.Group();rotor.position.set(0,42,0);turbine.add(rotor);
   for(let blade=0;blade<3;blade++) {
    const arm=new T.Group();arm.rotation.z=blade*Math.PI*2/3;rotor.add(arm);
    block(arm,[.7,19,.22],[0,9,0],surface(0xc9cfca));
   }
   actors.push(rotor);rotors.push(rotor);
  }
 }
 for(const [index,junction] of network.junctions.entries()) {
  const g=oriented(junction.t,0);
  if(urban) {
   for(const side of [-1,1]) {
    // Zebra crossings are part of the road geometry and can be driven over.
    for(let x=-9;x<10;x+=1.5)block(g,[.75,.01,3],[x,.055,side*10],paint).castShadow=false;
    const signal=new T.Group();signal.position.set(side*12,0,side*13);g.add(signal);
    signal.rotation.y=side<0?Math.PI:0;
    pole(signal,0,0,0,4.6);block(signal,[.38,1.05,.3],[0,4.2,0],surface(0x24292c));
    const lamps=[];
    for(let i=0;i<3;i++) {
     const lamp=new T.Mesh(new T.SphereGeometry(.115,8,6),new T.MeshBasicMaterial({color:[0xe55842,0xe7b355,0x65bb83][i],toneMapped:false}));
     lamp.position.set(0,4.52-i*.31,-.16);signal.add(lamp);lamps.push(lamp);
    }
    signals.push({lamps,index});
   }
   if(index%2===0) {
    const curbT=junction.t+.002;
    const stop=oriented(curbT,17);
    shuttleStops.push(network.at(curbT,8.85));
    block(stop,[1.5,2.5,4],[0,1.25,0],glass);block(stop,[2,.16,4.5],[0,2.6,0],kerb);
    pole(stop,-1,0,3,3);sign(stop,region==='japan'?'バス · BUS':'BUS STOP',[0,2.8,3],1.6,'#224e62');
   }
  } else {
   const gantry=oriented(junction.t-.003,0);
   for(const side of [-1,1])pole(gantry,side*12,0,0,7);
   block(gantry,[24,.22,.22],[0,7,0],surface(0x707b80,.5,.6));
   const names=region==='india'?['NH 44 · दिल्ली / DELHI','NH 44 · आगरा / AGRA','SERVICES · 500 m']:['A7 · HAMBURG','A7 · HANNOVER','RASTSTÄTTE · 500 m'];
   const board=sign(gantry,names[index%3]+'\n↑ THROUGH     ↗ EXIT',[0,6.1,0],10,region==='germany'?'#20517e':'#1f6047');
   board.rotation.y=Math.PI;
   // Service forecourt with pumps and a canopy, reachable via side roads.
   const service=oriented(junction.t,60);
   block(service,[32,.04,42],[0,0,0],surface(0x777b79));
   block(service,[20,.45,12],[0,4.5,0],surface(region==='india'?0x85704e:0x30506a));
   for(const x of [-7,7])for(const z of [-4,4])pole(service,x,0,z,4.4);
   for(const x of [-5,5])block(service,[1.1,1.8,.8],[x,.9,0],surface(0xd6d2bf));
   places.push({type:'fuel',position:service.position.clone(),radius:17});
   shuttleStops.push(network.at(junction.t,49));
  }
 }
 // Stormwater inlets sit just inside the city curb, clear of junctions.
 if(urban)for(let metres=32;metres<length-20;metres+=29) {
  if(network.junctions.some(junction=>Math.abs(junction.distance-metres)<14))continue;
  for(const side of [-1,1]) {
   const drain=oriented(metres/length,side*10.21);
   block(drain,[.34,.012,.65],[0,.039,0],surface(0x323737,.51,.45)).castShadow=false;
   for(let slot=-2;slot<=2;slot++)block(drain,[.26,.005,.038],[0,.047,slot*.106],surface(0x111416)).castShadow=false;
  }
 }
 // Roadside delineators give highways a useful sense of speed and scale.
 if(!urban)for(let d=25;d<length;d+=50)for(const side of [-1,1]) {
  const g=oriented(d/length,side*12.1);
  block(g,[.13,1,.13],[0,.5,0],surface(0xe5e2d6));block(g,[.16,.2,.15],[0,.78,0],surface(0x303839));
 }
 const buildVehicle=createTrafficModels(),destruction=createTrafficDestruction(root);
 const parkedVehicles=[];
 const bodyColors=[0xc1c6c4,0x465564,0x8c3a31,0x858b8e,0xe3d9b8];
 function vehicle(index,parked) {
  const bus=!parked&&(region==='india'&&index%9===0||urban&&index%11===0);
  const truck=!parked&&!bus&&!urban&&index%7===0;
  const taxi=region==='newyork'&&index%3===0&&!bus;
  const car=buildVehicle(bus?'bus':truck?'truck':'car',taxi?0xd8ac32:bus?0x9c6741:bodyColors[index%bodyColors.length],taxi);
  root.add(car.group);
  actors.push(car.group);
  car.velocity=0;
  if(parked) {
   car.group.position.copy(parked.position);
   car.group.rotation.y=parked.heading;
   parkedVehicles.push(car);
   return;
  }
  const direction=index%3===0?-1:1;
  const lane=(profile.leftHand?1:-1)*direction*(index%2?6.2:2.6);
  const distance=profile.start*length+110+index*42;
  traffic.push(Object.assign(car,{direction,lane,distance,respawn:0,speed:bus?14:truck?17:urban?10+index%4*2:23+index%6}));
 }
 for(let i=0;i<30;i++)vehicle(i);
 if(urban)for(const [i,j]of network.junctions.entries())if(i%3===0) {
  const lot=oriented(j.t,62);
  block(lot,[32,.025,34],[0,.018,0],roadSurface);
  for(let n=0;n<5;n++) {
   block(lot,[.09,.015,5],[n*5-10,.047,12],paint).castShadow=false;
   if(n!==2)vehicle(i+n,{position:network.at((j.distance+12)/length,52+n*5),heading:lot.rotation.y});
  }
  const point=network.at((j.distance-10)/length,62);
  places.push({type:'parking',position:point,radius:7});
  sign(lot,'P',[0,2,-15],1.8,'#234e76');
 }
 if(region==='india') {
  const t=profile.start+240/length;
  const toll=oriented(t,0);
  for(const x of [-12,12])pole(toll,x,0,0,5.3);
  block(toll,[26,.4,7],[0,5.4,0],surface(0x7d8c7d));
  sign(toll,'FASTag · टोल PLAZA',[0,6,0],10,'#295f45').rotation.y=Math.PI;
  for(const lane of [-6.2,-2.6,2.6,6.2]) {
   block(toll,[.8,2.3,2],[lane-2,1.15,0],surface(0x8b9489));
   const arm=new T.Group();arm.position.set(lane-2,1.15,-2);toll.add(arm);
   block(arm,[3.7,.09,.1],[1.85,0,0],surface(0xe1cfad));
   for(let n=0;n<4;n++)block(arm,[.30,.105,.11],[n*.85+.4,0,0],surface(0xba4b3a));
   actors.push(arm);gates.push({arm,position:network.at(t,lane),angle:0});
  }
 }
 // Fill stations on the city outskirts without obstructing their cross streets.
 if(urban) {
  const j=network.junctions[3],g=oriented(j.t,-62);
  block(g,[28,.025,30],[0,.02,0],roadSurface);block(g,[16,.4,10],[0,4.3,0],surface(0x47685c));
  for(const x of [-6,6])pole(g,x,0,0,4.1);
  for(const x of [-4,4])block(g,[.8,1.6,.7],[x,.8,0],surface(0xcec7b6));
  sign(g,'FUEL',[0,5,0],3,'#35594b');
  places.push({type:'fuel',position:g.position.clone(),radius:12});
 }

 const monster=createRoadMonster(root,route,network,profile);
 actors.push(monster.rig);
 let shelterCount=0;
 for(let distance=profile.start*length+65;distance<length-60;distance+=urban?510:950) {
  if(network.junctions.some(j=>Math.abs(j.distance-distance)<38))continue;
  const shelter=oriented(distance/length,urban?17:20);
  roadsideShelter(shelter,region);
  if(shelterCount++%3===0) {
   const landmark=oriented((distance+20)/length,urban?-17:-23);
   roadsideLandmark(landmark,region);
   registerObstacle(landmark,5.5,5,5.5);
  }
  registerObstacle(shelter,4.4,3.2,7.1);
 }
 let playerDistance=profile.start*length;
 const navSamples=route.getSpacedPoints(320);
 function placeCar(car) {
  car.group.position.copy(network.at(car.distance/length,car.lane));
  const tangent=route.getTangentAt(car.distance/length);
  car.group.rotation.y=Math.atan2(tangent.x,tangent.z)+(car.direction<0?Math.PI:0);
 }
 function update(time,dt,player) {
  for(const rotor of rotors)rotor.rotation.z+=dt*.23;
  for(const gate of gates) {
   const open=Math.hypot(player.x-gate.position.x,player.z-gate.position.z)<70||traffic.some(car=>car.group.visible&&car.group.position.distanceTo(gate.position)<40);
   gate.angle=T.MathUtils.lerp(gate.angle,open?1.5:0,1-Math.exp(-dt*5));gate.arm.rotation.z=gate.angle;
  }
  // Reuse traffic around the current neighbourhood; no ever-growing actors.
  // Nearest main-road sample is cheap at 60 Hz (and works while on side roads).
  let closest=Infinity;
  for(let i=0;i<navSamples.length;i++) {
   const p=navSamples[i],d=(p.x-player.x)**2+(p.z-player.z)**2;
   if(d<closest){closest=d;playerDistance=i/(navSamples.length-1)*length;}
  }
  monster.update(dt,playerDistance);
  for(const car of traffic) {
   if(!car.group.visible) {
    car.respawn-=dt;
    if(car.respawn>0)continue;
    const offset=440+random()*500;
    const distance=playerDistance+(playerDistance+offset<length-30?offset:-offset);
    car.distance=T.MathUtils.clamp(distance,30,length-30);
    placeCar(car);
    car.velocity=0;
    car.group.visible=true;
   }
   if(Math.abs(car.distance-playerDistance)>1350)car.distance=T.MathUtils.clamp(playerDistance+car.direction*(300+random()*800),30,length-30);
   let target=car.speed,clearance=Infinity;
   const tangent=route.getTangentAt(car.distance/length);
   const dx=player.x-car.group.position.x,dz=player.z-car.group.position.z;
   const ahead=(dx*tangent.x+dz*tangent.z)*car.direction;
   if(ahead>0&&Math.abs(dx*tangent.z-dz*tangent.x)<2.35) {
    const leadSpeed=(player.speed??0)*Math.cos((player.heading??0)-car.group.rotation.y);
    const room=ahead-car.halfLength-2.35-1.4;
    clearance=Math.min(clearance,room);
    target=Math.min(target,approachSpeed(room,Math.max(0,leadSpeed)));
   }
   for(const other of traffic)if(other!==car&&other.group.visible&&other.direction===car.direction&&other.lane===car.lane) {
    const gap=(other.distance-car.distance)*car.direction;
    if(gap<=0)continue;
    const room=gap-car.halfLength-other.halfLength-1.6;
    clearance=Math.min(clearance,room);
    target=Math.min(target,approachSpeed(room,other.velocity));
   }
   if(urban)for(const junction of network.junctions){
    const gap=(junction.distance-car.distance)*car.direction-10-car.halfLength;
    if(gap<-.1||gap>90)continue;
    const phase=(time+junction.t*20)%26;
    if(phase>16||(phase>13&&gap>car.velocity**2/9.6)) {
     clearance=Math.min(clearance,gap);
     target=Math.min(target,approachSpeed(gap));
    }
   }
   const toEnd=(car.direction===1?length-car.distance:car.distance)-10;
   target=Math.min(target,approachSpeed(toEnd));
   const oldSpeed=car.velocity;
   car.velocity=T.MathUtils.clamp(target,Math.max(0,oldSpeed-dt*4.8),oldSpeed+dt*2);
   if(dt>0)car.velocity=Math.min(car.velocity,Math.max(0,clearance)/dt);
   const speed=car.velocity;
   car.brakeMaterial.emissiveIntensity=speed<oldSpeed-.02||target<.15?1.2:.14;
   car.distance=T.MathUtils.clamp(car.distance+speed*dt*car.direction,1,length-1);
   placeCar(car);
   for(const wheel of car.wheels)wheel.rotateY(-speed*dt/car.radius);
  }
  destruction.update(dt);
  for(const signal of signals) {
   const phase=(time+network.junctions[signal.index].t*20)%26;
   const active=phase>16?0:phase>13?1:2;
   signal.lamps.forEach((lamp,i)=>lamp.material.color.setHex(i===active?[0xe55842,0xe7b355,0x65bb83][i]:0x242b2b));
  }
 }
 function registerObstacle(group,width,height,depth) {
  obstacles.push({x:group.position.x,z:group.position.z,c:Math.cos(group.rotation.y),s:Math.sin(group.rotation.y),
   w:width/2,d:depth/2,height});
 }
 const obstacleCells=new Map();
 for(const o of obstacles){
  const radius=Math.hypot(o.w,o.d)+2;
  for(let i=Math.floor((o.x-radius)/48);i<=Math.floor((o.x+radius)/48);i++)
   for(let j=Math.floor((o.z-radius)/48);j<=Math.floor((o.z+radius)/48);j++){
    const key=i+','+j;
    if(!obstacleCells.has(key))obstacleCells.set(key,[]);
    obstacleCells.get(key).push(o);
   }
 }
 function occupied(x,z,padding=2,height=0) {
  const cell=obstacleCells.get(Math.floor(x/48)+','+Math.floor(z/48));
  return !!cell?.some(o=>{
   const dx=x-o.x,dz=z-o.z;
   return height<o.height&&Math.abs(dx*o.c-dz*o.s)<o.w+padding&&Math.abs(dx*o.s+dz*o.c)<o.d+padding;
  });
 }
 function collision(x,z) {
  if(occupied(x,z,1))return true;
  const b=network.bounds;
  return x<b.minX-120||x>b.maxX+120||z<b.minZ-28||z>b.maxZ+28;
 }
 function hitTraffic(player) {
  let hits=0;
  for(const car of traffic)hits+=hit(car,player);
  for(const car of parkedVehicles)hits+=hit(car,player);
  return hits;
 }
 function hit(car,player) {
  if(!car.group.visible)return 0;
  const {x,z}=car.group.position,dx=player.x-x,dz=player.z-z;
  if(dx*dx+dz*dz>64||!overlaps(car,player,dx,dz))return 0;
  car.group.visible=false;
  car.respawn=8;
  destruction.explode(car,player);
  return 1;
 }
 function resetTraffic() {
  destruction.reset();
  for(const [i,car] of traffic.entries()) {
   car.group.visible=true;
   car.distance=profile.start*length+110+i*42;
   car.velocity=car.respawn=0;
   placeCar(car);
  }
  for(const car of parkedVehicles)car.group.visible=true;
 }
 resetTraffic();
 return {network,actors,update,collision,hitTraffic,resetTraffic,mapRoads:network.roads,
  occupied,shuttleStops,
  interaction:player=>places.find(place=>Math.hypot(place.position.x-player.x,place.position.z-player.z)<place.radius)
 };
}

// Separating-axis test for the player and traffic footprints.
function overlaps(car,player,dx,dz) {
 const a=car.group.rotation.y,b=player.heading;
 const sin=Math.sin(b-a),cos=Math.cos(b-a);
 const s=Math.abs(sin),c=Math.abs(cos);
 const width=player.halfWidth??1,length=player.halfLength??2.35;
 return Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<=car.halfWidth+width*c+length*s
  &&Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<=car.halfLength+width*s+length*c
  &&Math.abs(dx*Math.cos(b)-dz*Math.sin(b))<=width+car.halfWidth*c+car.halfLength*s
  &&Math.abs(dx*Math.sin(b)+dz*Math.cos(b))<=length+car.halfWidth*s+car.halfLength*c;
}
