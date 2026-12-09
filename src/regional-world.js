import {approachSpeed} from './traffic-speed.js';
import {roadsideShelter,roadsideLandmark} from './road-encounters.js';
import * as T from './vendor/three.module.js';
import {createRoadNetwork} from './road-network.js';
import {createVerge} from './drive-surfaces.js';
import {atlasFacade,curtainWall,newYorkBuildings} from './regional-facades.js';
import {addTimesSquare} from './times-square.js';
import {addCityProperties} from './world-properties.js';
import {animateTraffic} from './traffic-assets.js';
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
function storefrontTexture(kind) {
 const canvas=document.createElement('canvas');canvas.width=192;canvas.height=160;
 const ctx=canvas.getContext('2d');
 const light=ctx.createLinearGradient(0,0,0,160);
 light.addColorStop(0,'#51473b');light.addColorStop(.54,'#383d3b');light.addColorStop(1,'#20272a');
 ctx.fillStyle=light;ctx.fillRect(0,0,192,160);
 if(kind===0) {
  for(let aisle=0;aisle<3;aisle++) {
   const x=15+aisle*61;
   for(let row=0;row<4;row++) {
    const y=44+row*24;ctx.fillStyle='#91836f';ctx.fillRect(x,y,48,2);
    for(let n=0;n<7;n++) {
     const h=6+(n*7+row*3)%13;
     ctx.fillStyle=['#9d8c72','#554d43','#b88768','#666c52','#c2ad86'][(n+row+aisle)%5];
     ctx.fillRect(x+3+n*6,y-h,4.4,h);
    }
   }
  }
 } else if(kind===1) {
  for(let x=24;x<180;x+=62) {
   ctx.fillStyle='#382e26';ctx.fillRect(x+9,0,2,28);
   ctx.fillStyle='#e5c98b';ctx.fillRect(x,28,21,5);
   ctx.fillStyle='#806654';ctx.fillRect(x-13,106,46,4);
   ctx.fillStyle='#56463f';ctx.fillRect(x+9,110,3,27);
   ctx.fillRect(x-11,118,13,4);ctx.fillRect(x+23,120,12,4);
  }
 } else if(kind===2) {
  ctx.fillStyle='#8d8d7e';ctx.fillRect(17,9,158,136);
  for(let y=11;y<143;y+=5) {
   ctx.fillStyle=y%2?'#5b5b52':'#717166';ctx.fillRect(17,y,158,1);
  }
 } else {
  ctx.fillStyle='#747068';ctx.fillRect(37,8,9,137);ctx.fillRect(146,8,9,137);
  ctx.fillStyle='#a29d84';ctx.fillRect(49,13,92,3);
  ctx.fillStyle='#656560';ctx.fillRect(52,105,88,41);
 }
 ctx.fillStyle='#bec4bd25';ctx.beginPath();ctx.moveTo(48,0);ctx.lineTo(85,0);ctx.lineTo(19,160);ctx.lineTo(0,160);ctx.closePath();ctx.fill();
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
 return texture;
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
export function createRegionalWorld(root,route,profile,roadSurface,random,loadTexture,pavementMaps,reportFlash) {
 const network=createRoadNetwork(route,profile),region=profile.region,urban=!!profile.urban;
 const obstacles=[],shuttleStops=[],actors=[],signals=[],traffic=[],places=[],gates=[];
 const sidewalk=createVerge(urban?0xc1b9ab:0x817a69,urban?'concrete':'gravel',pavementMaps);
 const kerb=surface(0xc2bbaa),paint=surface(0xe2ddd0);
 const panes=[0x536064,0x3f4746,0x5a594f].map(color=>new T.MeshStandardMaterial({
  color,roughness:.26,metalness:.18,envMapIntensity:.65
 }));
 const glass=panes[0];
 const storefronts=urban?Array.from({length:4},(_,i)=>{
  const map=storefrontTexture(i);
  return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0x766d57,emissiveIntensity:.22,
   roughness:.27,metalness:.15,envMapIntensity:.41});
 }):[];
 const footing=surface(0x706f65),sill=surface(0xbab4a7),frame=surface(0x3b3c37,.52,.25);
 const plasterMaps=urban?undefined:{
  map:loadTexture('painted-plaster-wall-diff.jpg',[.23,.23]),
  normalMap:loadTexture('painted-plaster-wall-normal.jpg',[.23,.23],false)
 };
 const plaster=(region==='india'?[0xf1c983,0xc8c6a7,0xe9ab87,0xa4b8a3]:[0xe6d6bf,0xe3d6ca,0xbfb6a3,0xd8d7c8])
  .map(color=>createVerge(color,'plaster',plasterMaps));
 const roofTile=createVerge(region==='germany'?0xbf9c86:0xa9a5a0,'gravel',!urban||region==='japan'?{
  map:loadTexture('clay-roof-tiles-03-diff.jpg',[.55,.55]),
  normalMap:loadTexture('clay-roof-tiles-03-normal.jpg',[.55,.55],false)
 }:undefined);
 if(network.broadwayPoints)streetStrip(root,network.broadwayPoints,10.4,sidewalk,.018);
 for(const road of network.roads) {
  streetStrip(root,road.points,road.halfWidth*2,roadSurface);
  // Small kerb margins, rather than barriers enclosing every street.
  streetStrip(root,road.points,road.halfWidth*2+(urban?3:1.6),sidewalk,.016);
 }
 // Turnaround forecourts make finite route endings visible and navigable.
 for(const t of [0,1]) {
  if(t===0?profile.startConnected:profile.endConnected)continue;
  const pad=new T.Mesh(new T.CircleGeometry(27,48),roadSurface);pad.rotation.x=-Math.PI/2;pad.position.copy(network.at(t,0));pad.position.y=.04;pad.receiveShadow=true;root.add(pad);
  const end=oriented(t,t===0?18:-18);
  sign(end,'ROUTE END\nTURN AROUND',[0,2,0],3.5,'#535b55').rotation.y=t===0?0:Math.PI;
 }
 const cityStyles=region==='newyork'?newYorkBuildings:[
  {name:'shop-house',atlas:'stucco',color:0xeee2d0,trim:0x99958b,width:15,depth:16,floors:[2,3],floor:2.9,base:2.9,roof:'gable'},
  {name:'apartments',atlas:'concrete',color:0xd8d2c5,trim:0x8c8b83,width:23,depth:24,floors:[3,6],floor:3.0,base:3.2,roof:'balconies'},
  {name:'station-quarter',atlas:'stone',color:0xeee5dd,trim:0xb1a59a,width:21,depth:23,floors:[3,5],floor:3.1,base:3.5,roof:'mechanical'}
 ];
 const facades=new Map(),nightWindows={value:0};
 if(urban) {
  const atlas=loadTexture('regional-facades.jpg',[1,1]);
  const brickNormal=region==='newyork'?loadTexture('red-bricks-04-normal.jpg',[6,5],false):null;
  for(const style of cityStyles)facades.set(style,style.atlas
   ?atlasFacade(atlas,style.atlas,style.color,nightWindows,style.atlas==='brick'?brickNormal:null):curtainWall(nightWindows));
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
  if(h>2) {
   block(g,[.075,.05,w],[x+side*.105,y+h*.28,z],frame).castShadow=false;
   if(w<3)block(g,[.10,.036,.26],[x+side*.13,y-.36,z+w*.28],sill).castShadow=false;
  }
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
   const uv=tile.geometry.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.hypot(run,run*slope),uv.getY(i)*(depth+.85));
   block(g,[.18,.17,depth+.87],[side*run,height-.44*slope,0],surface(0x454543,.46,.45));
  }
  block(g,[.23,.21,depth+.9],[0,height+rise+.06,0],roofTile);
 }

 function facadeBlock(g,width,height,depth,x,y,z,mat,bayWidth,floorHeight) {
  const shell=block(g,[width,height,depth],[x,y,z],mat),uv=shell.geometry.attributes.uv;
  for(let i=0;i<uv.count;i++) {
   const span=i<8?depth:width;
   uv.setXY(i,uv.getX(i)*(i>=8&&i<16?width:Math.max(1,Math.round(span/bayWidth))),
    uv.getY(i)*(i>=8&&i<16?depth:height/floorHeight));
  }
  uv.needsUpdate=true;
  return shell;
 }

 function building(t,offset,width,depth,height,index,style,{turn=0,side=-Math.sign(offset)}={}) {
  const g=oriented(t,offset),front=side*width/2;
  g.rotation.y+=turn;
  const palette=index%4,base=style?.base??.28;
  const wall=facades.get(style)??plaster[palette];
  const glassTower=style?.name==='glass-office',brownstone=style?.name==='brownstone';
  const bayWidth=glassTower?1.65:brownstone?8.8:12;
  const tileHeight=style?style.floor*(glassTower?1:4):1;
  g.name=style?.name??(region==='germany'?'farmhouse':'roadside-house');
  if(urban)facadeBlock(g,width,height-base,depth,0,(height+base)/2,0,wall,bayWidth,tileHeight);
  else {
   const shell=block(g,[width,height-base,depth],[0,(height+base)/2,0],wall),uv=shell.geometry.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(i<8?depth:width),uv.getY(i)*height);
   uv.needsUpdate=true;
  }
  const coping=style?surface(style.trim):footing;
  block(g,[width+.035,base,depth+.035],[0,base/2,0],brownstone?coping:urban?surface(0x524c44):footing);
  registerObstacle(g,width,height,depth);

  if(urban) {
   const roof=style.roof,parapet=surface(0x66625a);
   block(g,[width+.38,.33,depth+.38],[0,height+.02,0],coping);
   if(roof==='gable')pitchedRoof(g,width,depth,height,Math.min(3,width*.18));
   else if(roof==='setback') {
    // Shorter upper volumes leave the lower cornice visible from the street.
    const upper=style.floor*2;
    facadeBlock(g,width*.76,upper,depth*.70,-side*width*.065,height+upper/2,0,wall,bayWidth,tileHeight);
    block(g,[width*.77,.27,depth*.71],[-side*width*.065,height+upper,0],coping);
    block(g,[width*.43,1.8,depth*.38],[-side*width*.09,height+upper+.9,0],parapet);
    if(!glassTower)block(g,[.13,3.7,.13],[-side*width*.09,height+upper+3.25,0],frame);
   } else {
    for(const x of [-width/2,width/2])block(g,[.23,.65,depth],[x,height+.47,0],coping);
    for(const z of [-depth/2,depth/2])block(g,[width,.65,.23],[0,height+.47,z],coping);
    if(roof==='water-tower') {
     const tank=new T.Group();tank.position.set(-side*width*.22,height,-depth*.21);g.add(tank);
     roadsideLandmark(tank,'newyork');tank.scale.setScalar(.64);
    } else if(roof==='mechanical'||roof==='balconies') {
     block(g,[width*.32,1.75,depth*.28],[-side*width*.19,height+.88,-depth*.17],coping);
     block(g,[width*.36,.19,depth*.31],[-side*width*.19,height+1.83,-depth*.17],parapet);
    }
   }
   block(g,[width+.18,.22,depth+.42],[0,base+.05,0],coping);
   if(brownstone) {
    for(let n=0;n<3;n++)block(g,[.36+n*.30,.16,.98],[front+side*(.22+n*.14),.42-n*.16,0],coping);
    block(g,[.17,2.05,1.03],[front+side*.07,1.38,0],frame);
    block(g,[.28,.24,1.54],[front+side*.08,2.65,0],coping);
    block(g,[width+.52,.25,depth+.56],[0,height-.55,0],coping);
   } else {
    const bays=Math.max(3,Math.round(depth/(glassTower?2.7:4.5))),bay=depth/bays;
    for(let n=0;n<bays;n++)streetWindow(g,front,base*.48,(n+.5)*bay-depth/2,side,bay*.72,base*.65,storefronts[glassTower?3:(index+Math.floor(n/2))%4]);
   }
   if(roof==='balconies')for(let y=base+2;y<height;y+=style.floor) {
    block(g,[1.62,.17,depth*.62],[front+side*.62,y,0],coping);
    block(g,[.073,.62,depth*.62],[front+side*1.39,y+.39,0],panes[0]).castShadow=false;
   }
   if(region==='newyork'&&!brownstone&&Math.abs(offset)<75) {
    for(const end of [-1,1]) {
     const sideWall=new T.Group();
     sideWall.position.z=end*depth/2;sideWall.rotation.y=-end*Math.PI/2;g.add(sideWall);
     for(const n of [-.31,0,.31])streetWindow(sideWall,0,base*.46,width*n,1,width*.21,base*.59,
      storefronts[glassTower?3:(index+2)%4]);
    }
   }
   const setback=Math.abs(offset)-width/2-14.3;
   if(turn===0&&setback>0&&setback<18) {
    const forecourt=block(g,[setback,.025,depth+.5],[front+side*setback/2,.031,0],sidewalk);
    const slabUv=forecourt.geometry.attributes.uv;
    for(let i=8;i<12;i++)slabUv.setXY(i,slabUv.getX(i)*setback,slabUv.getY(i)*(depth+.5));
    slabUv.needsUpdate=true;forecourt.castShadow=false;
   }
   if(style.name==='brick-loft') {
    const iron=surface(0x30363a,.54,.64);
    for(let y=5.4;y<Math.min(height,25);y+=style.floor) {
     block(g,[width*.38,.15,.95],[0,y,-depth/2-.46],iron);
     block(g,[width*.38,.075,.07],[0,y+.86,-depth/2-.92],iron);
     for(const x of [-width*.18,0,width*.18])block(g,[.05,.86,.05],[x,y+.43,-depth/2-.92],iron);
     block(g,[1.4,.08,3.8],[width*.10,y+1.75,-depth/2-.55],iron).rotation.x=1.18;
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
   if(region==='germany') {
    const timber=surface(0x503f31);
    for(const z of [-depth*.44,-depth*.15,depth*.15,depth*.44])
     block(g,[.13,height,.18],[front+side*.063,height/2,z],timber);
    block(g,[.14,.20,depth],[front+side*.07,2.94,0],timber);
    block(g,[.14,.20,depth],[front+side*.07,height-.22,0],timber);
    for(const z of [-depth*.36,depth*.36])
     block(g,[.13,2.65,.15],[front+side*.076,4.25,z],timber).rotation.x=Math.sign(z)*.73;
    block(g,[1.03,1.4,1.15],[-width*.18,height+1.25,depth*.24],footing);
   } else if(index%3!==1) {
    const porchDepth=2.25,porchWidth=Math.min(depth*.74,9);
    block(g,[porchDepth,.17,porchWidth],[front+side*.92,2.67,0],roofTile).rotation.z=-side*.08;
    block(g,[porchDepth,.21,porchWidth],[front+side*.86,.10,0],sill);
    for(const z of [-porchWidth*.42,porchWidth*.42])
     block(g,[.18,2.52,.18],[front+side*1.88,1.37,z],plaster[palette]);
   }
  }
  if(index%4===0&&region!=='germany'&&!brownstone) {
   const names=region==='newyork'?['DELI · COFFEE','WESTSIDE MARKET','PHARMACY','CORNER BOOKS','FRESH FLOWERS','BAKERY']:region==='japan'?['喫茶 · COFFEE','ラーメン','コンビニ']:['ढाबा · DHABA','TYRE SERVICE','चाय · TEA'];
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
 const timesSquare=network.broadway?addTimesSquare({root,route,block,obstacle:registerObstacle,broadway:network.broadway}):null;
 const businesses=timesSquare?addCityProperties({root,route,block,loadTexture,obstacle:registerObstacle}):null;
 const stride=urban?(region==='newyork'?40:70):180;
 const plazaStone=surface(0xbab2a0),plazaPlant=surface(0x566846);
 function pocketPark(t,side) {
  const park=oriented(t,side*29.5);
  block(park,[29,.075,28],[0,.034,0],sidewalk).castShadow=false;
  block(park,[8.0,.54,8],[-side*3.4,.30,-3.4],plazaStone);
  block(park,[7.45,.13,7.45],[-side*3.4,.60,-3.4],plazaPlant);
  block(park,[.45,.54,24],[-side*13.1,.27,0],plazaStone);
  for(const z of [-10,10])block(park,[16,.5,.45],[-side*5,.25,z],plazaStone);
  registerObstacle(park,8,.65,8,[-side*3.4,-3.4]);
 }
 for(let distance=50,index=0;distance<length-60;distance+=stride,index++) {
  const t=distance/length;
  if(network.junctions.some(j=>Math.abs(j.distance-distance)<(urban?25:65)))continue;
  for(const side of [-1,1]) {
   if(urban) {
    if(timesSquare&&distance>322&&distance<697) {
     if(index%2===0) {
      const background=cityStyles[(index+(side===1?2:0))%cityStyles.length];
      building(t,side*(145+random()*19),background.width,background.depth,
       background.base+background.floor*(background.floors[0]+2),index,background);
     } else {
      const midrise=cityStyles[(index+(side===1?2:0))%3];
      building(t,side*(68+random()*5),Math.min(22,midrise.width),Math.min(23,midrise.depth),
       midrise.base+midrise.floor*(midrise.floors[0]+1),index,midrise);
     }
     continue;
    }
    if(region==='newyork'&&index%18===9&&side===-1) {pocketPark(t,side);continue;}
    const district=Math.floor(distance/(region==='newyork'?420:610));
    const n=(index+district+(side===1?2:0))%cityStyles.length;
    const style=cityStyles[n];
    const width=style.width*(.86+random()*.24),depth=style.depth*(.86+random()*.22);
    const floors=style.floors[0]+Math.floor(random()*(style.floors[1]-style.floors[0]+1));
    const height=style.base+floors*style.floor;
    const streetEdge=(style.name==='brownstone'?17.5:15.6)+random()*4;
    building(t,side*(streetEdge+width/2),width,depth,height,index+(side>0?1:0),style);
    if(index%2===0) {
     const background=cityStyles[(n+2)%cityStyles.length];
     building(t,side*(132+random()*27),background.width,background.depth,
      background.base+background.floor*background.floors[1],index+1,background);
    }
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
 if(region==='newyork')for(const [index,junction] of network.junctions.entries()) {
  if(timesSquare&&junction.distance>334&&junction.distance<702)continue;
  for(const bank of [-1,1])for(const offset of [-178,-59,58,176]) {
   // Keep side-street parking and the fuel station clear of the new lots.
   if(Math.abs(offset)<60&&index%3===0)continue;
   const style=cityStyles[(index+(bank===1?2:0)+Math.abs(offset))%cityStyles.length];
   const width=Math.min(style.width,19),depth=Math.min(style.depth,23);
   const t=(junction.distance+bank*(width*.50+9.4))/length;
   if(t<=0||t>=1)continue;
   building(t,offset,width,depth,style.base+style.floor*(style.floors[0]+1),index,style,{turn:Math.PI/2,side:bank});
  }
 }
 const straw=surface(0x9b8761,.98);
 const cropMaterials=urban?[]:[0x676a39,0x8b8854,0x6f7a4c,0x8a755a].map(color=>createVerge(color,'field'));
 if(!urban)for(let distance=350,index=0;distance<length;distance+=430,index++) {
  for(const side of [-1,1]) {
   const field=oriented(distance/length,side*(117+index%3*12));
   const width=105+index%3*15,depth=160+index%4*28;
   const soil=block(field,[width,.02,depth],[0,-.006,0],cropMaterials[(index+(side>0?1:0))%4]);
   const uv=soil.geometry.attributes.uv;
   for(let i=8;i<12;i++)uv.setXY(i,uv.getX(i)*width,uv.getY(i)*depth);
   soil.castShadow=false;
   if(region==='germany'&&index%3===1) {
    for(const z of [-29,-14,1,15,34]) {
     const bale=new T.Mesh(cylinder,straw);
     bale.scale.set(.66,1.4,.66);bale.rotation.z=Math.PI/2;
     bale.position.set(side*(15+Math.sin(z)*8),.65,z);
     bale.castShadow=bale.receiveShadow=true;field.add(bale);
    }
   }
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
    const signal=new T.Group();signal.position.set((region==='newyork'?-side:side)*12,0,side*13);g.add(signal);
    signal.rotation.y=side<0?Math.PI:0;
    const mast=region==='newyork';
    pole(signal,0,0,0,mast?5.9:4.8);
    if(mast) {
     block(signal,[10,.10,.15],[4.9,5.63,0],surface(0x575a57,.65,.35));
     block(signal,[.065,.9,.065],[.46,5.66,0],surface(0x575a57,.65,.35)).rotation.z=-.79;
     const street=sign(signal,index%3===0?'WESTSIDE AVE':'W '+(36+index)+' ST',[2.5,5.47,-.16],2.6,'#35614c');
     street.scale.y=.48;street.castShadow=false;
    }
    const lamps=[],housing=surface(mast?0x987638:0x24292c);
    for(const x of mast?[4.9,8.6]:[0]) {
     const y=mast?5.05:4.2;
     block(signal,[.38,1.05,.30],[x,y,0],housing);
     for(let i=0;i<3;i++) {
      const lensY=y+.32-i*.31;
      block(signal,[.31,.06,.17],[x,lensY+.108,-.17],housing);
      const lamp=new T.Mesh(new T.SphereGeometry(.101,8,6),new T.MeshBasicMaterial({color:0x242b2b,toneMapped:false}));
      lamp.scale.z=.42;lamp.position.set(x,lensY,-.165);signal.add(lamp);lamps.push(lamp);
     }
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
 if(region==='newyork') {
  const red=surface(0xa93729,.58,.30),dark=surface(0x3d4745,.64,.32),blue=surface(0x315665,.64,.23);
  const bin=new T.CylinderGeometry(.31,.24,.70,12);
  for(let metres=28,index=0;metres<length-30;metres+=24,index++) {
   const side=index%2===0?-1:1;
   if(network.junctions.some(j=>Math.abs(j.distance-metres)<13))continue;
   const fixture=oriented(metres/length,side*(11.55+index%2*.5));
   if(index%3===0) {
    const hydrant=new T.Mesh(cylinder,red);
    hydrant.scale.set(.13,.52,.13);hydrant.position.set(0,.43,0);hydrant.castShadow=true;fixture.add(hydrant);
    block(fixture,[.26,.09,.26],[0,.735,0],red);
    block(fixture,[.39,.16,.17],[0,.49,0],red);
    block(fixture,[.30,.07,.30],[0,.177,0],dark);
   } else if(index%3===1) {
    const litter=new T.Mesh(bin,dark);litter.position.y=.52;litter.castShadow=true;fixture.add(litter);
    block(fixture,[.47,.04,.47],[0,.88,0],blue);
    const bag=new T.Mesh(new T.IcosahedronGeometry(.185,1),surface(0x252526,.85));
    bag.scale.set(1.2,.85,.89);bag.position.set(side*.33,.28,.24);fixture.add(bag);
   } else {
    block(fixture,[.44,.78,.58],[0,.68,0],blue);
    block(fixture,[.48,.12,.61],[0,1.12,0],blue);
    block(fixture,[.042,.10,.39],[-side*.233,.94,0],dark);
    for(const z of [-.20,.20])block(fixture,[.34,.16,.09],[0,.23,z],dark);
   }
  }
 }
 // Roadside delineators give highways a useful sense of speed and scale.
 if(!urban)for(let d=25;d<length;d+=50)for(const side of [-1,1]) {
  const g=oriented(d/length,side*12.1);
  block(g,[.13,1,.13],[0,.5,0],surface(0xe5e2d6));block(g,[.16,.2,.15],[0,.78,0],surface(0x303839));
 }
 const buildVehicle=createTrafficModels(),destruction=createTrafficDestruction(root,reportFlash);
 const parkedVehicles=[];
 const bodyColors=[0xc1c6c4,0x465564,0x8c3a31,0x858b8e,0xe3d9b8];
 function vehicle(index,parked) {
  const bus=!parked&&(region==='india'&&index%9===0||urban&&index%11===0);
  const truck=!parked&&!bus&&index%7===0;
  const taxi=region==='newyork'&&index%3===0&&!bus;
  const type=bus?'bus':truck?'truck':'car';
  const car=Object.assign(buildVehicle(type,taxi?0xd8ac32:bus?0x9c6741:bodyColors[index%bodyColors.length],taxi,index),{type,occupied:!parked});
  root.add(car.group);
  actors.push(car.group);
  car.velocity=0;car.massRatio=bus?4.4:truck?3.6:1.10;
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
 for(let i=0;i<(urban?38:42);i++)vehicle(i);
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
 function update(time,dt,player,frustum) {
  timesSquare?.update(time,player,frustum);
  businesses?.update(dt,player);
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
  for(const car of traffic) {
   if(car.claimed)continue;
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
   const oldSpeed=car.velocity,oldHeading=car.group.rotation.y;
   car.velocity=T.MathUtils.clamp(target,Math.max(0,oldSpeed-dt*4.8),oldSpeed+dt*2);
   if(dt>0)car.velocity=Math.min(car.velocity,Math.max(0,clearance)/dt);
   const speed=car.velocity;
   car.brakeMaterial.emissiveIntensity=speed<oldSpeed-.02||target<.15?1.2:.14;
   car.distance=T.MathUtils.clamp(car.distance+speed*dt*car.direction,1,length-1);
   placeCar(car);
   animateTraffic(car,dt,oldSpeed,oldHeading,player);
  }
  destruction.update(dt);
  for(const signal of signals) {
   const phase=(time+network.junctions[signal.index].t*20)%26;
   const active=phase>16?0:phase>13?1:2;
   signal.lamps.forEach((lamp,i)=>lamp.material.color.setHex(i%3===active?[0xe55842,0xe7b355,0x65bb83][i%3]:0x242b2b));
  }
 }
 function registerObstacle(group,width,height,depth,[x=0,z=0]=[]) {
  const c=Math.cos(group.rotation.y),s=Math.sin(group.rotation.y);
  obstacles.push({x:group.position.x+x*c+z*s,z:group.position.z-x*s+z*c,c,s,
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
  if(occupied(x,z,1)||businesses?.blocked(x,z,false))return true;
  const b=network.bounds;
  return x<b.minX-120||x>b.maxX+120||(!profile.startConnected&&z<b.minZ-28)||(!profile.endConnected&&z>b.maxZ+28);
 }
 function hitTraffic(player,onContact) {
  let hits=0;
  for(const car of traffic)hits+=hit(car,player,onContact);
  for(const car of parkedVehicles)hits+=hit(car,player,onContact);
  return hits;
 }
 function hit(car,player,onContact) {
  if(!car.group.visible)return 0;
  const {x,z}=car.group.position,dx=player.x-x,dz=player.z-z;
  if(dx*dx+dz*dz>64||!overlaps(car,player,dx,dz))return 0;
  const heading=car.group.rotation.y,velocity=car.velocity;
  const incoming=Math.hypot(Math.sin(player.heading)*player.speed+(player.slideX??0)-Math.sin(heading)*velocity,
   Math.cos(player.heading)*player.speed+(player.slideZ??0)-Math.cos(heading)*velocity);
  if(incoming>=9) {
   car.group.visible=false;
   car.respawn=8;
   destruction.explode(car,player);
  }
  const impulse=onContact?.({x,z,heading,velocity,massRatio:car.massRatio,halfWidth:car.halfWidth,halfLength:car.halfLength});
  if(incoming<9&&impulse>.12) {
   car.velocity*=.38;
   // Separate a low-speed bump so the next substep starts outside the other vehicle.
   const length=Math.hypot(dx,dz)||1;
   player.x+=dx/length*.26;player.z+=dz/length*.26;
  }
  return incoming>=9?1:0;
 }
 function resetTraffic() {
  destruction.reset();
  for(const [i,car] of traffic.entries()) {
   car.group.visible=true;car.claimed=false;
   car.distance=profile.start*length+110+i*42;
   car.velocity=car.respawn=0;
   placeCar(car);
  }
  for(const car of parkedVehicles){car.group.visible=true;car.claimed=false;}
 }
 resetTraffic();
 return {network,actors,update,collision,hitTraffic,trafficAt:()=>[...traffic,...parkedVehicles],resetTraffic,mapRoads:network.roads,
  occupied,shuttleStops,footSite:businesses?.at,footDoorBlocked:businesses?.blocked,setPropertyAccess:businesses?.setAccess,stopMedia(){timesSquare?.stop();},setNight(night){nightWindows.value=Number(night);timesSquare?.night(night);},get progress(){return playerDistance/length;},
  interaction:player=>places.find(place=>Math.hypot(place.position.x-player.x,place.position.z-player.z)<place.radius)
 };
}

// Separating-axis test for the player and traffic footprints.
export function overlaps(car,player,dx,dz) {
 const a=car.group.rotation.y,b=player.heading;
 const sin=Math.sin(b-a),cos=Math.cos(b-a);
 const s=Math.abs(sin),c=Math.abs(cos);
 const width=player.halfWidth??1,length=player.halfLength??2.35;
 return Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<=car.halfWidth+width*c+length*s
  &&Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<=car.halfLength+width*s+length*c
  &&Math.abs(dx*Math.cos(b)-dz*Math.sin(b))<=width+car.halfWidth*c+car.halfLength*s
  &&Math.abs(dx*Math.sin(b)+dz*Math.cos(b))<=length+car.halfWidth*s+car.halfLength*c;
}
