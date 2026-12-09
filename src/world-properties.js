import * as T from './vendor/three.module.js';

export const properties=[
 {id:'crossing-hostel',name:'The Crossing Hostel',kind:'hostel',price:96000,service:'Rent a room for $80',servicePrice:80,
  ownedService:'Use your room',done:'Room booked. Step inside to look around.',ownedDone:'Your room is ready.',distance:342,offset:24},
 {id:'corner-market',name:'Seventh Avenue Market',kind:'market',price:46000,service:'Buy a water bottle for $3',servicePrice:3,
  ownedService:'Take a water bottle from stock',done:'Added one water bottle.',ownedDone:'Added one water bottle.',distance:372,offset:-23}
];
const walletDefaults={cash:180000,owned:[],stays:0,water:0};
const walletKey='apex-world-wallet-v1';
export function loadPropertyWallet(storage) {
 try {
  const saved=JSON.parse(storage.getItem(walletKey)??'null');
  if(saved&&Number.isFinite(saved.cash)&&saved.cash>=0&&Array.isArray(saved.owned)
    &&Number.isInteger(saved.stays)&&saved.stays>=0&&Number.isInteger(saved.water)&&saved.water>=0)return saved;
 } catch {}
 return {...walletDefaults,owned:[]};
}

export function transactProperty(wallet,property,action) {
 const owned=wallet.owned.includes(property.id);
 if(action==='buy') {
  if(owned)return {message:'You already own this property.',changed:false};
  if(wallet.cash<property.price)return {message:'Insufficient in-game funds.',changed:false};
  wallet.cash-=property.price;wallet.owned.push(property.id);
  return {message:property.name+' is now yours.',changed:true};
 }
 if(action!=='service')return {message:'',changed:false};
 const price=owned?0:property.servicePrice;
 if(wallet.cash<price)return {message:'Insufficient in-game funds.',changed:false};
 wallet.cash-=price;
 if(property.kind==='hostel')wallet.stays++;
 else wallet.water++;
 return {message:owned?property.ownedDone:property.done,changed:true};
}

export function savePropertyWallet(storage,wallet) {
 try {storage.setItem(walletKey,JSON.stringify(wallet));return true;} catch {return false;}
}

function label(name) {
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=100;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#263a3d';ctx.fillRect(0,0,512,100);
 ctx.strokeStyle='#eebd85';ctx.lineWidth=4;ctx.strokeRect(7,7,498,86);
 ctx.fillStyle='#fff0db';ctx.textAlign='center';ctx.font='750 38px system-ui';
 ctx.fillText(name.toUpperCase(),256,62,470);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.6,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.12});
}
const finish=color=>new T.MeshStandardMaterial({color,roughness:.82});
export function addCityProperties({root,route,block,obstacle,loadTexture}) {
 const brick=finish(0x765c4e),plaster=finish(0xc5b8a7),wood=finish(0x725746),tile=finish(0x9b9e99),iron=finish(0x3b4341);
 const fabric=finish(0x7c9998),sheets=finish(0xe3d9bf);
 const floorMaterial=new T.MeshStandardMaterial({color:0xa8a69e,map:loadTexture('concrete-pavement-02-diff.jpg',[7,5]),roughness:.82});
 const refrigerator=new T.MeshStandardMaterial({color:0x37474b,roughness:.18,metalness:.35});
 const productLabel=label('DAILY GOODS'),shelfTrim=finish(0xcbb898);
 const glass=new T.MeshPhysicalMaterial({color:0x6c9399,roughness:.14,metalness:.18,transparent:true,opacity:.25,depthWrite:false});
 const lit=new T.MeshBasicMaterial({color:0xffe3b4});
 const pots=[0xd4a86e,0x4b605a,0xcc623f,0x798a53,0xdbd4bd,0x8b6756].map(finish);
 const locations=[],doors=[];
 let hostelAccess=false;
 for(const property of properties) {
  const p=route.getPointAt(property.distance/route.getLength());
  const g=new T.Group();g.position.set(p.x+property.offset,0,p.z);g.name=property.id;root.add(g);
  const sign=-Math.sign(property.offset),depth=property.kind==='hostel'?12.4:12.0,width=19,front=sign*width/2;
  function slidingDoor(x,width,locked=false) {
   const panels=[];
   for(const side of [-1,1]){
    const panel=new T.Group();panel.position.set(x,0,side*width*.245);g.add(panel);
    block(panel,[.12,2.51,width*.48],[0,1.38,0],glass).castShadow=false;
    for(const z of [-1,1])block(panel,[.16,2.55,.061],[0,1.4,z*width*.233],iron);
    for(const y of [.14,2.67])block(panel,[.16,.072,width*.48],[0,y,0],iron);
    panel.traverse(object=>{object.userData.unbatched=true;});
    panels.push(panel);
   }
   doors.push({x:g.position.x+x,z:g.position.z,panels,width,locked,progress:0});
  }
  const insideX=-sign*.9;
   const light=new T.PointLight(0xffebcb,27,14,2);light.position.set(insideX,2.55,-3.2);g.add(light);
   const fill=new T.PointLight(0xffe6bf,24,12,2);fill.position.set(insideX+sign*2.2,2.5,3.1);g.add(fill);
  function wall(x,z,w,d,h=3.35,material=plaster) {
   block(g,[w,h,d],[x,h/2,z],material);
   obstacle(g,w,h,d,[x,z]);
  }
  wall(-front,0,.3,depth,3.64,brick);
  for(const z of [-depth/2,depth/2])wall(0,z,width,.29,3.64,brick);
  for(const z of [-1,1]) {
   wall(front,z*(depth/2-.35),.40,.77,3.64,brick);
   const paneDepth=depth*.5-2.05;
   // Glass above a low sill leaves a clear sightline into the shop from the pavement.
   block(g,[.13,2.0,paneDepth],[front,1.79,z*(1.64+paneDepth/2)],glass).castShadow=false;
   block(g,[.36,.65,paneDepth],[front,.345,z*(1.64+paneDepth/2)],wood);
   obstacle(g,.44,3.64,paneDepth,[front,z*(1.64+paneDepth/2)]);
   block(g,[.17,.055,paneDepth],[front+sign*.09,2.39,z*(1.64+paneDepth/2)],iron).castShadow=false;
  }
  block(g,[width+.36,.16,depth+.4],[0,.05,0],floorMaterial).castShadow=false;
  block(g,[width+.45,.23,depth+.59],[0,3.73,0],brick);
  block(g,[.23,.67,depth],[front,3.20,0],plaster);
  const signFace=new T.Mesh(new T.PlaneGeometry(depth*.91,.73),label(property.name));
  signFace.rotation.y=sign*Math.PI/2;signFace.position.set(front+sign*.24,3.22,0);g.add(signFace);
  block(g,[1.80,.16,depth+.35],[front+sign*.69,2.68,0],property.kind==='hostel'?wood:iron).rotation.z=sign*.10;
  for(const z of [-4.0,4.0])block(g,[2.7,.031,3.8],[front+sign*1.16,.061,z],tile).castShadow=false;
  slidingDoor(front+.028*sign,3.18);
  const entrance=new T.Vector3(g.position.x+front+sign*1.2,0,g.position.z);
  locations.push({...property,entrance,center:g.position.clone()});
  for(const x of [-5.8,0,5.8])for(const z of [-3.2,3.2])block(g,[1.42,.065,.21],[x,3.62,z],lit).castShadow=false;
  if(property.kind==='hostel') {
   wall(-sign*2.8,-3.98,.24,4.5);
   block(g,[.06,1.15,2.1],[-front+sign*.18,2.18,-2.1],fabric).castShadow=false;
   block(g,[1.75,.45,.71],[sign*-.4,.46,4.85],fabric);
   block(g,[.13,.65,1.71],[sign*-.4,.76,5.20],wood);
   block(g,[.09,1.64,.09],[sign*2.55,.93,5.15],iron);
   block(g,[.38,.21,.38],[sign*2.55,1.82,5.15],lit).castShadow=false;
   wall(-sign*2.8,3.98,.24,4.5);
   slidingDoor(-sign*2.8,3.42,true);
   for(const z of [-3.35,3.35]){
    block(g,[2.15,.31,1.12],[-sign*6.2,.22,z],wood);
    block(g,[2.12,.18,1.17],[-sign*6.15,.41,z],sheets);
    block(g,[1.47,.075,1.17],[-sign*5.89,.534,z],fabric);
    block(g,[.34,.11,.68],[-sign*6.86,.54,z],sheets);
    obstacle(g,2.21,.57,1.23,[-sign*6.2,z]);
   }
   block(g,[.88,1.08,2.25],[sign*3.25,.54,-2.91],wood);
   block(g,[1.12,.085,2.42],[sign*3.25,1.12,-2.91],plaster);
   obstacle(g,1.12,1.17,2.43,[sign*3.25,-2.91]);
  } else {
   for(const [x,z] of [[-sign*4.8,1.68],[-sign*4.8,-2.15],[sign*1.12,2.62]]) {
    for(const y of [.3,.69,1.08,1.49])block(g,[1.05,.068,3.1],[x,y,z],shelfTrim);
    for(const end of [-1,1])block(g,[.08,1.53,.07],[x+end*.49,.76,z-1.49],iron);
    for(const y of [.58,.97,1.35])for(let i=0;i<9;i++){
     const material=pots[T.MathUtils.euclideanModulo(i+Math.floor(y*8)+Math.floor(x),pots.length)];
     block(g,[.28,.15+(i%3)*.044,.22],[x+.31,y,z-1.22+i*.30],material).castShadow=false;
     if(i%3!==0)block(g,[.25,.18,.21],[x-.27,y,z-1.22+i*.30],material).castShadow=false;
    }
    obstacle(g,1.10,1.55,3.18,[x,z]);
   }
   block(g,[1.02,2.19,5.65],[-front+sign*.76,1.13,.45],refrigerator);
   for(const z of [-1.42,.22,1.86]){
    block(g,[.065,1.62,1.50],[-front+sign*1.30,1.29,z],glass).castShadow=false;
    for(const y of [.74,1.12,1.48])for(const n of [-.49,-.24,0,.24,.49])
     block(g,[.15,.17,.11],[-front+sign*1.345,y,z+n],pots[Math.round((y+n+1)*4)%pots.length]).castShadow=false;
   }
   obstacle(g,1.14,2.26,5.75,[-front+sign*.76,.45]);
   block(g,[1.22,1.06,2.85],[sign*4.95,.54,-3.4],wood);
   block(g,[1.35,.085,2.95],[sign*4.95,1.10,-3.4],shelfTrim);
   block(g,[.31,.26,.49],[sign*4.95,1.31,-2.85],iron).castShadow=false;
   obstacle(g,1.35,1.15,2.95,[sign*4.95,-3.4]);
   const goods=new T.Mesh(new T.PlaneGeometry(3.25,.53),productLabel);
   goods.position.set(-front+sign*.19,2.87,.42);goods.rotation.y=sign*Math.PI/2;g.add(goods);

  }
 }
 return {
  at({x,z}) {
   return locations.find(site=>Math.hypot(x-site.entrance.x,z-site.entrance.z)<2.8
    ||Math.abs(x-site.center.x)<9.1&&Math.abs(z-site.center.z)<(site.kind==='hostel'?5.8:5.6));
  },
  setAccess(allowed){hostelAccess=allowed;},
  update(dt,player) {
   for(const door of doors) {
    const near=Math.abs(player.x-door.x)<2.7&&Math.abs(player.z-door.z)<door.width*.59;
    const open=near&&(!door.locked||hostelAccess);
    const step=dt>0?1-Math.exp(-dt*6):0;
    door.progress=T.MathUtils.lerp(door.progress,open?1:0,step);
    for(const [i,panel] of door.panels.entries())panel.position.z=(i===0?-1:1)*door.width*(.245+.44*door.progress);
   }
  },
  blocked(x,z,pedestrian) {
   return doors.some(door=>Math.abs(x-door.x)<(pedestrian?.24:.88)
    &&Math.abs(z-door.z)<door.width*.48
    &&(!pedestrian||door.locked&&!hostelAccess||Math.abs(z-door.z)>.42*door.width*door.progress-.14));
  }
 };
}
