import {isTrafficGeometry} from './traffic-assets.js';
import * as T from './vendor/three.module.js';
import {createDriveSky,setSkyWeather} from './drive-sky.js';
import {createAsphalt,createVerge} from './drive-surfaces.js';
import {batchPark} from './scene-batching.js';
import {defaultDriveTheme,driveRoutes,makeDriveRoute,createRoadIndex} from './drive-routes.js';
import {createRegionalWorld} from './regional-world.js';
import {addRegionalTerrain} from './drive-terrain.js';
import {createPedestrianDetail,instanceStreetAsset,isSharedStreetAsset,pedestrianVariants} from './street-assets.js';

const up = new T.Vector3(0,1,0);
const dummy = new T.Object3D();
const material = (color,roughness=.85,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function mesh(parent,geometry,surface,position=[0,0,0]) {
  const object = new T.Mesh(geometry,surface);
  object.position.set(...position);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}
function beam(parent,a,b,radius,surface) {
  const start = new T.Vector3(...a);
  const end = new T.Vector3(...b);
  const object = mesh(parent,new T.CylinderGeometry(radius,radius,start.distanceTo(end),8),surface);
  object.position.copy(start).lerp(end,.5);
  object.quaternion.setFromUnitVectors(up,end.sub(start).normalize());
  return object;
}
function randomGenerator() {
  let seed = 231475;
  return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}
function canvasTexture(size,paint) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  paint(canvas.getContext('2d'),size);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
export function createPark(theme=defaultDriveTheme,onTexturesReady,connected,lighting) {
  if(!Object.hasOwn(driveRoutes,theme))theme=defaultDriveTheme;
  let finishTextures,rejectTextures;
  const texturesReady=new Promise((resolve,reject)=>{finishTextures=resolve;rejectTextures=reject;});
  texturesReady.catch(()=>{});
  const loader=new T.TextureLoader(new T.LoadingManager(()=>{
    finishTextures();onTexturesReady?.();
  },undefined,url=>rejectTextures(Error('Could not load '+url))));
  const texturesLoaded=new Map();
  function loadTexture(file,repeat,color=true) {
    const key=[file,...repeat,color].join('/');
    if(texturesLoaded.has(key))return texturesLoaded.get(key);
    const texture=loader.load('/assets/drive/'+file);
    texture.colorSpace=color?T.SRGBColorSpace:T.NoColorSpace;
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.repeat.set(...repeat);
    texture.anisotropy=8;
    texture.userData.asset=file;
    texturesLoaded.set(key,texture);
    return texture;
  }
  const highway=theme!=='park';
  const regional=['india','newyork','japan','germany'].includes(theme);
  const urban=theme==='newyork'||theme==='japan';
  const scale=regional?44:highway?18:1;
  const desert=theme==='desert',coast=theme==='coast';
  const segments=highway?2400:600;
  const roadHalfWidth=highway?10.5:6.5;
  const root = new T.Group();
  const random = randomGenerator();
  const {curve:route,profile:localProfile}=makeDriveRoute(theme);
  const profile=connected??localProfile;
  const samples=route.getSpacedPoints(segments);
  const roadDistance=createRoadIndex(samples);
  const asphalt=createAsphalt(loadTexture('asphalt.jpg',[1,1]),loadTexture('asphalt-normal.jpg',[1,1],false));
  const roadSurface=asphalt.material;
  const grassSurface = new T.MeshStandardMaterial({
    map:loadTexture(desert?'sand.jpg':'grass.jpg',regional?[1,1]:[72*scale,72*scale]),color:desert?0xe7cfac:0x95ab6f,roughness:.98
  });
  grassSurface.normalMap=loadTexture(desert?'sand-normal.jpg':'grass-normal.jpg',regional?[1,1]:[72*scale,72*scale],false);
  grassSurface.normalScale.set(.65,.65);
  const rockTexture=regional&&!urban?loadTexture('dark-rock-diff.jpg',[1,1]):null;
  const terrainHeight=regional?addRegionalTerrain(root,theme,samples,grassSurface,rockTexture,profile):null;
  if(!regional) {
    const terrain=new T.PlaneGeometry(700*scale,700*scale,80,80);
    const terrainPositions=terrain.attributes.position;
    for(let i=0;i<terrainPositions.count;i++) {
      const x=terrainPositions.getX(i),z=terrainPositions.getY(i);
      const rise=Math.max(0,Math.min(1,(Math.max(Math.abs(x),Math.abs(z))-185*scale)/(95*scale)));
      terrainPositions.setZ(i,rise*rise*(8+Math.sin(x*.018/scale)*5+Math.cos(z*.023/scale)*4)*Math.sqrt(scale));
    }
    terrain.computeVertexNormals();
    const ground=mesh(root,terrain,grassSurface,[0,-.025,0]);
    ground.rotation.x=-Math.PI/2;
    ground.castShadow=false;
  }
  const pavementMaps=urban?{
    map:loadTexture('concrete-pavement-02-diff.jpg',[.55,.55]),
    normalMap:loadTexture('concrete-pavement-02-normal.jpg',[.55,.55],false)
  }:undefined;
  const paving=createVerge(urban?0xd3cbc0:0x817a6a,urban?'concrete':'gravel',pavementMaps);
  const curb = material(0xbbb7ab,.82);
  const paint = createVerge(0xe3e1d9,'paint');
  const centrePaint = theme==='newyork'?createVerge(0xd8a845,'paint'):paint;
  const steel = material(0x353a3b,.42,.75);
  const wood = material(0x644b36,.9);
  const stone = material(0x777d79,.95);
  function pointAt(t,offset=0,height=0) {
    const progress=route.closed?(t%1+1)%1:T.MathUtils.clamp(t,0,1);
    const position = route.getPointAt(progress);
    const tangent = route.getTangentAt(progress);
    return position.add(new T.Vector3(tangent.z,0,-tangent.x).multiplyScalar(offset)).setY(height);
  }
  function ribbon(offset,width,height,surface,{lift=0,cutouts=[]}={}) {
    const points = [], uv = [], indices = [];
    const length=route.getLength();
    for(let i=0;i<=segments;i++) {
      const t = i/segments;
      for(const side of [-1,1]) points.push(...pointAt(t,offset+side*width/2,height+(side*offset>0?lift:0)).toArray());
      uv.push(0,t*length,width,t*length);
      if(i<segments&&!cutouts.some(junction=>Math.abs(junction.distance-(i+.5)*length/segments)<7)) {
        const a=i*2;
        indices.push(a,a+2,a+1,a+1,a+2,a+3);
      }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const object = mesh(root,geometry,surface);
    object.castShadow = false;
    return object;
  }
  ribbon(0,roadHalfWidth*2,.02,roadSurface);
  const region=regional?createRegionalWorld(root,route,profile,roadSurface,random,loadTexture,pavementMaps,lighting?.flash):null;
  const crossings=urban?region.network.junctions:[];
  for(const side of [-1,1]) {
    if(urban) {
      ribbon(side*(roadHalfWidth+.13),.26,.024,curb,{lift:.115,cutouts:crossings});
      ribbon(side*(roadHalfWidth+2.05),3.6,.139,paving,{cutouts:crossings});
      ribbon(side*(roadHalfWidth+4.0),.30,.018,paving,{lift:.121,cutouts:crossings});
    } else {
      if(!regional)ribbon(side*(roadHalfWidth+.18),.34,.10,curb);
      ribbon(side*(roadHalfWidth+1.65),3.3,.013,paving);
    }
    ribbon(side*(roadHalfWidth-.62),.095,.027,paint);
    if(highway)ribbon(side*(theme==='newyork'?.15:.60),.11,.03,centrePaint);
  }
  const dashCount=Math.round(route.getLength()/(highway?13:5));
  const offsets=highway?[-4.1,4.1]:[0];
  // Bounded strips keep offscreen lane markings out of each frame.
  for(let start=0;start<dashCount;start+=24) {
    const dashLength=highway?3.8:2.7;
    const dash=new T.PlaneGeometry(.13,dashLength),uv=dash.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.13,uv.getY(i)*dashLength);
    const batch=new T.InstancedMesh(dash,paint,Math.min(24,dashCount-start)*offsets.length);
    let index=0;
    for(let i=start;i<Math.min(start+24,dashCount);i++) {
      const tangent=route.getTangentAt(i/dashCount);
      for(const offset of offsets) {
        dummy.position.copy(pointAt(i/dashCount,offset,.032));
        dummy.rotation.set(-Math.PI/2,Math.atan2(tangent.x,tangent.z),0,"YXZ");dummy.scale.setScalar(1);dummy.updateMatrix();
        batch.setMatrixAt(index++,dummy.matrix);
      }
    }
    batch.receiveShadow=true;root.add(batch);
  }
  const railSamples=[];
  if(highway&&!urban) {
    const barrierSurface=material(0x9ba5ad,.44,.52);
    const length=route.getLength();
    function hasRail(t,offset) {
      if(!region)return true;
      const distance=t*length;
      if(distance<80||length-distance<80)return false;
      if(theme==='germany'&&offset===0)return true;
      const opening=theme==='germany'?108:46;
      return !region.network.junctions.some(j=>Math.abs(j.distance-distance)<opening);
    }
    function guardrail(offset) {
      const profile=[[-.075,.51],[-.105,.60],[-.042,.67],[-.105,.74],[-.075,.82],[.075,.82],[.075,.51]];
      for(let start=0;start<segments;) {
        if(!hasRail((start+.5)/segments,offset)){start++;continue;}
        let end=start+1;
        while(end<segments&&end-start<24&&hasRail((end+.5)/segments,offset))end++;
        const points=[],indices=[];
        for(let i=start;i<=end;i++) {
          railSamples.push(pointAt(i/segments,offset));
          for(const [x,y] of profile)points.push(...pointAt(i/segments,offset+x,y).toArray());
          if(i<end)for(let j=0;j<profile.length;j++) {
            const a=(i-start)*profile.length+j,b=(i-start)*profile.length+(j+1)%profile.length;
            indices.push(a,b,a+profile.length,b,b+profile.length,a+profile.length);
          }
        }
        const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));geometry.setIndex(indices);geometry.computeVertexNormals();
        const rail=mesh(root,geometry,barrierSurface);rail.castShadow=false;
        railSamples.push(null);start=end;
      }
    }
    const count=Math.round(route.getLength()/12);
    const posts=new T.InstancedMesh(new T.BoxGeometry(.10,.85,.10),barrierSurface,count*3);
    for(const [sideIndex,offset]of [-10.45,0,10.45].entries()) {
      guardrail(offset);
      for(let i=0;i<count;i++) {
        dummy.position.copy(pointAt(i/count,offset,.425));
        if(!hasRail(i/count,offset))dummy.position.y=-10;
        dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();
        posts.setMatrixAt(sideIndex*count+i,dummy.matrix);
      }
    }
    posts.castShadow=true;root.add(posts);
  }

  // Trees share geometry and materials while retaining irregular crowns and branch structure.
  const treePositions = [];
  const treeCount=desert?0:urban?240:highway?640:170;
  for(let attempt=0;attempt<1600&&treePositions.length<treeCount;attempt++) {
    let x,z;
    if(highway) {
      const point=pointAt(random(),(random()<.5?-1:1)*(22+random()*115),0);x=point.x;z=point.z;
    } else {x=(random()-.5)*330;z=(random()-.5)*270;}
    if(region?.network.onRoad(x,z)||region?.occupied(x,z)||region?.interaction({x,z}))continue;
    if(roadDistance(x,z)<(highway?23:15)||(!highway&&Math.abs(x)<35&&Math.abs(z)<29))continue;
    treePositions.push({x,z,height:7+random()*8,seed:random()});
  }
  if(theme==='newyork')for(let metres=31,index=0;metres<route.getLength()-25;metres+=44,index++) {
    if(crossings.some(j=>Math.abs(j.distance-metres)<19))continue;
    const t=metres/route.getLength(),side=index%2===0?-1:1;
    const point=pointAt(t,side*14.08);
    if(region.occupied(point.x,point.z,.65))continue;
    treePositions.push({x:point.x,z:point.z,height:5.3+(index%7)*.4,seed:(index*.618)%1,street:true});
  }
  const bark = canvasTexture(128,(ctx,size)=>{
    ctx.fillStyle='#4f4639';ctx.fillRect(0,0,size,size);
    for(let i=0;i<140;i++) {
      ctx.strokeStyle=i%2?'#302b24':'#6f6651';ctx.lineWidth=1+random()*2;
      const x=random()*size;ctx.beginPath();ctx.moveTo(x,0);ctx.bezierCurveTo(x+8,30,x-9,80,x+3,size);ctx.stroke();
    }
  });
  bark.wrapS=bark.wrapT=T.RepeatWrapping;
  bark.repeat.set(2,4);
  const trunkSurface = new T.MeshStandardMaterial({map:bark,roughness:1,color:0xaaa18a});
  const trunks = new T.InstancedMesh(new T.CylinderGeometry(.16,.31,1,7),trunkSurface,treePositions.length);
  const branches = new T.InstancedMesh(new T.CylinderGeometry(.06,.13,1,6),trunkSurface,treePositions.length*5);
  // Crossed leaf cards preserve individual leaf silhouettes, including in shadows.
  const leafPositions=[],leafNormals=[],leafUvs=[],leafIndices=[];
  for(let side=0;side<3;side++) {
    const angle=side*Math.PI/3;
    const x=Math.cos(angle),z=Math.sin(angle),base=side*4;
    leafPositions.push(-x,-1,-z,x,-1,z,-x,1,-z,x,1,z);
    for(let i=0;i<4;i++) leafNormals.push(-z,0,x);
    leafUvs.push(0,0,1,0,0,1,1,1);
    leafIndices.push(base,base+1,base+2,base+1,base+3,base+2);
  }
  const crownGeometry=new T.BufferGeometry();
  crownGeometry.setAttribute('position',new T.Float32BufferAttribute(leafPositions,3));
  crownGeometry.setAttribute('normal',new T.Float32BufferAttribute(leafNormals,3));
  crownGeometry.setAttribute('uv',new T.Float32BufferAttribute(leafUvs,2));
  crownGeometry.setIndex(leafIndices);
  const foliageTexture = canvasTexture(512,(ctx,size)=>{
    ctx.clearRect(0,0,size,size);
    for(let i=0;i<1400;i++) {
      const angle=random()*Math.PI*2,r=Math.sqrt(random())*.46;
      const x=(.5+Math.cos(angle)*r)*size,y=(.5+Math.sin(angle)*r*.9)*size;
      const length=7+random()*10,width=length*.42,rotation=random()*Math.PI*2;
      ctx.save();ctx.translate(x,y);ctx.rotate(rotation);
      ctx.fillStyle=['#264329','#3f6332','#608344','#789a51','#8da75c'][Math.floor(random()*5)];
      ctx.beginPath();ctx.moveTo(0,-length/2);ctx.bezierCurveTo(width,-length*.2,width,length*.28,0,length/2);ctx.bezierCurveTo(-width,length*.28,-width,-length*.2,0,-length/2);ctx.fill();
      ctx.strokeStyle='#b8bd7460';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(0,-length*.4);ctx.lineTo(0,length*.4);ctx.stroke();ctx.restore();
    }
  });
  const crownSurface = new T.MeshLambertMaterial({map:foliageTexture,color:0xffffff,emissive:0x14200a,emissiveIntensity:.12,alphaTest:.45,side:T.DoubleSide});
  const crowns = new T.InstancedMesh(crownGeometry,crownSurface,treePositions.length*8);
  treePositions.forEach((tree,index)=>{
    dummy.position.set(tree.x,tree.height*.3,tree.z);
    dummy.scale.set(1,tree.height*.6,1);
    dummy.rotation.set(0,tree.seed*6,.025);
    dummy.updateMatrix();trunks.setMatrixAt(index,dummy.matrix);
    for(let n=0;n<8;n++) {
      const angle=n*2.399+tree.seed*6;
      const spread=(n<5?1.75:.9)*tree.height/10;
      dummy.position.set(tree.x+Math.sin(angle)*spread,tree.height*(.56+(n%3)*.12),tree.z+Math.cos(angle)*spread);
      dummy.scale.set(2.35*tree.height/11,1.65*tree.height/11,2.1*tree.height/11);
      dummy.rotation.set(.1,angle,.05);dummy.updateMatrix();crowns.setMatrixAt(index*8+n,dummy.matrix);
      crowns.setColorAt(index*8+n,new T.Color().setRGB(.78+tree.seed*.2,.86+tree.seed*.14,.72+tree.seed*.25));
      if(n<5) {
        const start=new T.Vector3(tree.x,tree.height*.34,tree.z);
        const end=dummy.position.clone();
        dummy.position.copy(start).lerp(end,.5);
        const direction=end.sub(start);
        const length=direction.length();
        dummy.quaternion.setFromUnitVectors(up,direction.normalize());
        dummy.scale.set(1,length,1);dummy.updateMatrix();
        branches.setMatrixAt(index*5+n,dummy.matrix);
      }
    }
  });
  for(const object of [trunks,branches,crowns]) {object.castShadow=true;object.receiveShadow=true;root.add(object);}

  // Planting beds, rocks, and benches furnish the inner garden.
  if(!regional) {
  const flowers = new T.InstancedMesh(new T.IcosahedronGeometry(.095,1),material(0xe9b3ab),900);
  for(let i=0;i<900;i++) {
    const angle=random()*Math.PI*2;
    const radius=15+random()*2;
    dummy.position.set(Math.cos(angle)*radius,.15+random()*.25,Math.sin(angle)*radius*.68);
    dummy.rotation.set(random(),random(),random());dummy.scale.setScalar(.7+random()*.7);
    dummy.updateMatrix();flowers.setMatrixAt(i,dummy.matrix);
    flowers.setColorAt(i,new T.Color([0xd4b468,0xb65e73,0xe0ddbd,0x6c8d62][i%4]));
  }
  root.add(flowers);
  const waterMaterial = new T.MeshPhysicalMaterial({color:0x355e66,metalness:.62,roughness:.21,clearcoat:1});
  const pond = mesh(root,new T.CircleGeometry(12,80),waterMaterial,[0,.015,0]);
  pond.rotation.x=-Math.PI/2;pond.scale.y=.62;pond.castShadow=false;
  for(let i=0;i<36;i++) {
    const a=i*Math.PI/18;
    const rock=mesh(root,new T.IcosahedronGeometry(.65+random()*.4,1),stone,[Math.cos(a)*12.3,.18,Math.sin(a)*7.7]);
    rock.scale.set(1.3,.55,.85);rock.rotation.y=a;
  }
  }
  const lampCount=theme==='newyork'?168:urban?110:24;
  const lampPositions=[],benches=[];
  const streetLights=Array.from({length:urban?3:1},()=>new T.PointLight(0xffd9a1,0,38,2));
  for(const light of streetLights)light.name='street-light';
  const lampBulb=new T.MeshBasicMaterial({color:0xd6cfb6});
  const liveLamps=new Array(streetLights.length);
  const liveDistances=new Float64Array(streetLights.length);
  if(!lighting)for(const light of streetLights)root.add(light);
  const poolMap=canvasTexture(64,(ctx,size)=>{
    const glow=ctx.createRadialGradient(32,32,0,32,32,32);
    glow.addColorStop(0,'rgba(255,231,183,.60)');glow.addColorStop(.38,'rgba(255,218,154,.27)');
    glow.addColorStop(1,'rgba(255,211,146,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,size,size);
  });
  const lampPools=new T.InstancedMesh(new T.PlaneGeometry(12,11),new T.MeshBasicMaterial({
    map:poolMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.48,polygonOffset:true,polygonOffsetFactor:-1
  }),lampCount);
  lampPools.name='street-light-pools';
  root.add(lampPools);
  for(let i=0;i<lampCount;i++) {
    const length=route.getLength(),distance=(i+.46)*length/lampCount;
    const crossing=crossings.find(j=>Math.abs(j.distance-distance)<10);
    const t=(crossing?crossing.distance+(distance<crossing.distance?-11:11):distance)/length;
    if(!urban||i%5===0) {
      const p=pointAt(t,-(theme==='newyork'?13.9:highway?16.4:12.4),0);
      const tangent=route.getTangentAt(t);
      if(theme==='newyork')benches.push({x:p.x,z:p.z,y:.137,angle:Math.atan2(tangent.x,tangent.z)+Math.PI/2});
      else {
        const bench=new T.Group();bench.position.copy(p);bench.rotation.y=Math.atan2(tangent.x,tangent.z);
        for(let n=0;n<4;n++)mesh(bench,new T.BoxGeometry(.1,.075,2),wood,[n*.11-.15,.48,0]);
        for(const z of [-.72,.72]) {
          mesh(bench,new T.BoxGeometry(.13,.47,.12),steel,[.05,.235,z]);
          mesh(bench,new T.BoxGeometry(.12,.8,.12),steel,[-.25,.4,z]);
        }
        for(let n=0;n<3;n++)mesh(bench,new T.BoxGeometry(.08,.11,2),wood,[-.27,.68+n*.13,0]);
        root.add(bench);
      }
    }
    const lamp=new T.Group();lamp.position.copy(pointAt(t,highway?(i%2?-14:14):12.8,0));
    const roadSide=lamp.position.clone().sub(pointAt(t,0,0)).normalize().negate();
    lamp.rotation.y=Math.atan2(-roadSide.z,roadSide.x);
    const lampHeight=urban?6.4:4.8;
    mesh(lamp,new T.CylinderGeometry(.039,.071,lampHeight,10),steel,[0,lampHeight/2,0]);
    if(urban) {
      mesh(lamp,new T.CylinderGeometry(.10,.14,.50,10),steel,[0,.25,0]);
      beam(lamp,[0,lampHeight-.55,0],[1.42,lampHeight+.29,0],.047,steel);
    }
    const luminaire=urban?[1.55,lampHeight+.32,0]:[0,lampHeight+.03,0];
    mesh(lamp,new T.BoxGeometry(.45,.16,.30),steel,luminaire);
    const bulb=mesh(lamp,new T.BoxGeometry(.36,.036,.235),lampBulb,[luminaire[0],luminaire[1]-.09,0]);
    bulb.castShadow=false;
    dummy.position.copy(lamp.position).addScaledVector(roadSide,urban?2.35:1.45);
    dummy.position.y=.064;
    dummy.rotation.set(-Math.PI/2,lamp.rotation.y,0,'YXZ');dummy.scale.setScalar(1);dummy.updateMatrix();
    lampPools.setMatrixAt(i,dummy.matrix);
    lamp.updateMatrix();
    lampPositions.push(new T.Vector3(luminaire[0],luminaire[1]-.20,0).applyMatrix4(lamp.matrix));
    root.add(lamp);
  }

  const walkers=[];
  const skinColors=[0xb18463,0x805940,0xe0b99b,0x593927,0xc28d6c];
  const peopleColors=[0x41526c,0x8b675c,0xbba88a,0x5e6e59,0x3a3c41,0x976249,0xd2c7b2,0x6e7c8b];
  const trousersColors=[0x333941,0x4a4b49,0x343a52,0x6c6553];
  function person(index) {
    const group=new T.Group(),proxy=new T.Group();group.add(proxy);
    const skin=material(skinColors[index%skinColors.length],.88);
    const shirt=material(peopleColors[index%peopleColors.length]);
    const trousers=material(trousersColors[index%trousersColors.length]);
    const shoes=material(index%4===0?0xafaaa0:0x292525,.85),hair=material([0x33261e,0x222024,0x6d4d33,0x302526][index%4]);
    const build=.88+random()*.27,height=.89+random()*.24;
    const upper=new T.Group();upper.position.y=.875;proxy.add(upper);
    const head=mesh(upper,new T.SphereGeometry(1,12,10),skin,[0,.695,.016]);head.scale.set(.087,.117,.094);
    const hairstyle=mesh(upper,new T.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI*(index%3===0?.63:.46)),hair,[0,.725,.007]);
    hairstyle.scale.set(.093,.102,.093);
    const nose=mesh(upper,new T.SphereGeometry(1,8,6),skin,[0,.689,.106]);nose.scale.set(.024,.028,.025);
    for(const side of [-1,1]){
      const ear=mesh(upper,new T.SphereGeometry(1,8,6),skin,[side*.087,.681,.014]);ear.scale.set(.016,.028,.019);
    }
    mesh(upper,new T.CylinderGeometry(.040,.051,.10,8),skin,[0,.572,.010]);
    const torso=mesh(upper,new T.CapsuleGeometry(.148,.25,4,10),shirt,[0,.303,0]);torso.scale.set(1.19,.96,.61);
    const waist=mesh(upper,new T.CapsuleGeometry(.114,.10,3,8),trousers,[0,.044,0]);waist.scale.set(1.33,.78,.66);
    if(index%5===0) {
      const backpack=mesh(upper,new T.CapsuleGeometry(.124,.18,4,8),material(0x443d35),[0,.30,-.112]);
      backpack.scale.set(1,.92,.55);
    } else if(index%5===1) {
      const coat=mesh(upper,new T.CapsuleGeometry(.147,.27,3,8),shirt,[0,.10,0]);
      coat.scale.set(1.12,.79,.66);
    }
    const limbs=[];
    for(const side of [-1,1]) {
      const leg=new T.Group();leg.position.set(side*.086,.875,0);
      mesh(leg,new T.CapsuleGeometry(.061,.25,3,8),trousers,[0,-.19,0]);
      const shin=new T.Group();shin.position.y=-.423;leg.add(shin);
      mesh(shin,new T.CapsuleGeometry(.047,.27,3,8),trousers,[0,-.186,0]);
      const shoe=mesh(shin,new T.CapsuleGeometry(.047,.124,3,8),shoes,[0,-.393,.043]);
      shoe.rotation.x=Math.PI/2;shoe.scale.z=.76;
      const arm=new T.Group();arm.position.set(side*.174,.438,0);arm.rotation.z=side*.09;
      mesh(arm,new T.CapsuleGeometry(.047,.19,4,8),shirt,[side*.019,-.128,0]);
      const forearm=new T.Group();forearm.position.y=-.274;arm.add(forearm);
      mesh(forearm,new T.CapsuleGeometry(.033,.17,4,8),index%3===0?skin:shirt,[side*.027,-.104,.009]);
      mesh(forearm,new T.SphereGeometry(.033,8,6),skin,[side*.028,-.216,.025]);
      proxy.add(leg);upper.add(arm);limbs.push({leg,shin,arm,forearm,side});
    }
    proxy.scale.set(build,height,build);
    root.add(group);
    const width=urban?12.45+random()*1.28:highway?16.8:9.2;
    walkers.push({group,proxy,upper,limbs,variant:(index*11+5)%pedestrianVariants,lane:0,
      yaw:null,requested:false,t:regional?profile.start+(index*(theme==='newyork'?6.6:urban?8.6:25)-75)/route.getLength():index/11,
      offset:index%2?width:-width,speed:(.82+random()*.78)/route.getLength(),direction:index%3===0?-1:1,
      standing:urban&&index%11===0,pace:1,yieldOffset:0,phase:random()*6});
  }
  for(let i=0;i<(theme==='newyork'?48:urban?32:regional?6:desert?4:11);i++)person(i);

  const animals=[];
  for(let index=0;index<(regional?(theme==='india'?2:0):6);index++) {
    const group=new T.Group();
    const fur=material([0x9b7951,0x675245,0xd0b68b][index%3]);
    const body=mesh(group,new T.SphereGeometry(.25,14,10),fur,[0,.48,0]);body.scale.set(.7,.85,1.4);
    const neck=mesh(group,new T.SphereGeometry(.15,12,8),fur,[0,.64,.30]);neck.scale.set(.88,1.2,1);
    mesh(group,new T.SphereGeometry(.15,12,10),fur,[0,.78,.38]);
    mesh(group,new T.CapsuleGeometry(.065,.12,3,8),fur,[0,.72,.54]).rotation.x=Math.PI/2;
    const black=material(0x171515,.65);
    mesh(group,new T.SphereGeometry(.036,8,6),black,[0,.73,.64]);
    for(const side of [-1,1]) {
      const ear=mesh(group,new T.ConeGeometry(.07,.19,5),fur,[side*.102,.92,.37]);ear.rotation.z=-side*.27;
      mesh(group,new T.SphereGeometry(.015,7,6),black,[side*.125,.8,.45]);
    }
    const legs=[];
    for(const x of [-.12,.12]) for(const z of [-.23,.23]) {
      const leg=mesh(group,new T.CapsuleGeometry(.038,.30,3,7),fur,[x,.22,z]);legs.push(leg);
    }
    const tail=beam(group,[0,.55,-.3],[0,.78,-.68],.045,fur);
    root.add(group);
    animals.push({group,legs,tail,t:.1+index*.14,phase:random()*6});
  }

  if(highway&&!regional) {
    const hillShape=new T.SphereGeometry(1,34,20);
    const hillVertices=hillShape.attributes.position;
    for(let i=0;i<hillVertices.count;i++){
      const x=hillVertices.getX(i),y=hillVertices.getY(i),z=hillVertices.getZ(i);
      const roughness=.07*Math.sin(x*13+z*12)+.04*Math.cos(z*28+x*17);
      hillVertices.setY(i,y*(1+roughness));
    }
    hillShape.computeVertexNormals();
    const hills=new T.InstancedMesh(hillShape,material(desert?0xa97853:coast?0x667b70:0x4a633e,.98),72);
    for(let i=0;i<72;i++) {
      const point=pointAt(i/72,(i%2?1:-1)*(230+random()*250),0);
      dummy.position.copy(point);dummy.rotation.set(0,random()*6,0);
      dummy.scale.set(60+random()*100,18+random()*50,50+random()*100);dummy.updateMatrix();hills.setMatrixAt(i,dummy.matrix);
    }
    hills.receiveShadow=true;root.add(hills);
  }
  if(coast) {
    const seaNormal=new Uint8Array(128*128*4);
    for(let y=0;y<128;y++)for(let x=0;x<128;x++) {
      const i=(y*128+x)*4;seaNormal.set([128+Math.sin(x*.35+y*.18)*22,128+Math.cos(y*.4+x*.17)*18,249,255],i);
    }
    const waves=new T.DataTexture(seaNormal,128,128);waves.wrapS=waves.wrapT=T.RepeatWrapping;waves.repeat.set(110,160);waves.needsUpdate=true;
    const sea=mesh(root,new T.PlaneGeometry(5000,7700),new T.MeshPhysicalMaterial({color:0x216f83,normalMap:waves,normalScale:new T.Vector2(.45,.45),roughness:.26,metalness:.3,clearcoat:.8}),[3600,-.012,0]);
    sea.rotation.x=-Math.PI/2;sea.castShadow=false;
    const beach=mesh(root,new T.PlaneGeometry(320,7700),new T.MeshStandardMaterial({map:loadTexture('sand.jpg',[8,190]),color:0xc6b68e,roughness:1}),[1220,-.015,0]);beach.rotation.x=-Math.PI/2;
  }

  if(highway&&!regional) {
    const boardMap=canvasTexture(512,(ctx,size)=>{
      ctx.fillStyle=coast?'#174b62':'#21433c';ctx.fillRect(0,0,size,size);
      ctx.strokeStyle='#dce8de';ctx.lineWidth=9;ctx.strokeRect(18,135,476,242);
      ctx.fillStyle='#e8f0eb';ctx.textAlign='center';
      ctx.font='600 38px system-ui';ctx.fillText(profile.name.toUpperCase(),256,217,430);
      ctx.font='500 26px system-ui';ctx.fillText((route.getLength()/1000).toFixed(1)+' KM LOOP',256,278);
      ctx.font='42px system-ui';ctx.fillText('↑',256,331);
    });
    const board=new T.MeshStandardMaterial({map:boardMap,roughness:.92});
    // A roadside marker gives each route a landmark at the start.
    const t=profile.start+.009,p=pointAt(t,-15.5,0),direction=route.getTangentAt(t);
    const sign=new T.Group();sign.position.copy(p);sign.rotation.y=Math.atan2(-direction.x,-direction.z);
    mesh(sign,new T.BoxGeometry(3.8,1.9,.13),steel,[0,2.55,0]);
    const face=mesh(sign,new T.PlaneGeometry(3.76,1.88),board,[0,2.55,.071]);
    boardMap.repeat.set(1,.50);boardMap.offset.y=.25;face.castShadow=false;
    for(const x of [-1.24,1.24])mesh(sign,new T.BoxGeometry(.09,2,.09),steel,[x,1,0]);
    root.add(sign);
  }
  // Keep the light, reflected sky and visible solar disc on the same bearing.
  const daylight=new T.Vector3(-24,24,117);
  const moonlight=new T.Vector3(-55,69,101);
  const sky=createDriveSky(daylight);root.add(sky);
  const sun=new T.DirectionalLight(0xffeed4,2.5);sun.position.copy(daylight);
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.left=-42;sun.shadow.camera.right=42;sun.shadow.camera.top=42;sun.shadow.camera.bottom=-42;
  sun.shadow.camera.near=.1;sun.shadow.camera.far=220;sun.shadow.bias=-.00025;sun.shadow.normalBias=.055;
  root.add(sun,sun.target);
  const ambient=new T.HemisphereLight(0xb9d7f2,0x647352,1.7);root.add(ambient);
  const moon=mesh(root,new T.SphereGeometry(8,28,18),new T.MeshBasicMaterial({color:0xd8e1f5}),[-190,240,350]);
  moon.castShadow=false;
  const starsGeometry=new T.BufferGeometry();
  const starPositions=[];
  for(let i=0;i<900;i++) {
    const az=random()*Math.PI*2, elevation=random()*Math.PI*.5;
    starPositions.push(Math.cos(az)*Math.cos(elevation)*700,Math.sin(elevation)*700+50,Math.sin(az)*Math.cos(elevation)*700);
  }
  starsGeometry.setAttribute('position',new T.Float32BufferAttribute(starPositions,3));
  const stars=new T.Points(starsGeometry,new T.PointsMaterial({color:0xdce8fc,size:1.5,sizeAttenuation:true}));root.add(stars);
  const rainGeometry=new T.BufferGeometry();
  const rainPositions=new Float32Array(2300*6);
  for(let i=0;i<2300;i++) {
    const offset=i*6;const x=(random()-.5)*65,y=random()*40,z=(random()-.5)*65;
    rainPositions.set([x,y,z,x-.11,y-.7,z-.05],offset);
  }
  rainGeometry.setAttribute('position',new T.BufferAttribute(rainPositions,3));
  const rain=new T.LineSegments(rainGeometry,new T.LineBasicMaterial({color:0xb8cad8,transparent:true,opacity:.38,depthWrite:false}));root.add(rain);

  const batches=batchPark(root,walkers.map(actor=>actor.proxy).concat(animals.map(actor=>actor.group),region?.actors??[]));
  let detailedTrees=[];
  let foliageShadows=false,pedestrianDetailRange=76;
  let loadPedestrian,redrawPedestrians,disposed=false;
  function setPedestrianLoader(load,redraw) {
    loadPedestrian=load;redrawPedestrians=redraw;
  }
  function prepareCrowd(people) {
    for(const walker of walkers) {
      if(walker.detail)continue;
      walker.requested=true;
      walker.detail=createPedestrianDetail(people[walker.variant],walker.group,walker.phase);
      walker.detail.figure.removeFromParent();
    }
  }
  function requestPedestrian(walker) {
    walker.requested=true;
    loadPedestrian(walker.variant).then(person=>{
      if(disposed||walker.detail)return;
      walker.detail=createPedestrianDetail(person,walker.group,walker.phase);
      walker.detail.figure.removeFromParent();
      redrawPedestrians();
    }).catch(error=>console.warn('Pedestrian model unavailable',error));
  }
  function installProps([tree,bench,planter]) {
    const visibleTrees=theme==='newyork'?treePositions.filter(item=>item.street||item.seed<.48):treePositions.filter(item=>item.seed<.34);
    const replaced=new Set(visibleTrees);
    // Compact the original instances so replaced trees consume no draw or shadow work.
    const matrix=new T.Matrix4(),tint=new T.Color();
    for(const [mesh,parts] of [[trunks,1],[branches,5],[crowns,8]]) {
      let count=0;
      for(const [index,item] of treePositions.entries()) {
        if(replaced.has(item))continue;
        for(let i=0;i<parts;i++){
          const source=index*parts+i;
          mesh.getMatrixAt(source,matrix);
          mesh.setMatrixAt(count,matrix);
          if(mesh.instanceColor){mesh.getColorAt(source,tint);mesh.setColorAt(count,tint);}
          count++;
        }
      }
      mesh.count=count;mesh.visible=count>0;
      mesh.instanceMatrix.needsUpdate=true;
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
      mesh.computeBoundingSphere();
    }
    detailedTrees=instanceStreetAsset(root,tree,visibleTrees.map(item=>({...item,
      angle:item.seed*6.28,width:.91+item.seed*.16,tint:item.street?0xf0f4df:0xe7efd9,
      y:item.street?.135:0
    })),{castShadow:foliageShadows});
    if(theme==='newyork') {
      const cityBenches=benches.filter(item=>!region.occupied(item.x,item.z,.45));
      instanceStreetAsset(root,bench,cityBenches,{height:.88});
      const entryPlanters=[];
      for(let distance=42,index=0;distance<route.getLength()-35;distance+=78,index++) {
        if(crossings.some(j=>Math.abs(j.distance-distance)<16))continue;
        const t=distance/route.getLength(),point=pointAt(t,(index%2===0?-1:1)*14.05,.141);
        const tangent=route.getTangentAt(t);
        if(!region.occupied(point.x,point.z,.65))entryPlanters.push({x:point.x,y:point.y,z:point.z,angle:Math.atan2(tangent.x,tangent.z)+Math.PI/2});
      }
      instanceStreetAsset(root,planter,entryPlanters,{height:.61});
    }
  }
  let isNight=false,isRain=false,environmentActive=true;
  function setEnvironmentActive(active) {
    if(environmentActive===active)return;
    environmentActive=active;
    if(!active)region?.stopMedia();
    sky.visible=sun.visible=ambient.visible=active;
    moon.visible=stars.visible=active&&isNight;
    rain.visible=active&&isRain;
  }
  function weather(night,raining) {
    isNight=night;isRain=raining;
    region?.setNight(night);
    lampBulb.color.setHex(night?0xffcb76:0xd6cfb6).multiplyScalar(night?4.1:1);
    for(const light of streetLights){light.intensity=night?235:0;light.visible=night;}
    moon.visible=stars.visible=environmentActive&&night;
    setSkyWeather(sky,night,raining);
    rain.visible=environmentActive&&raining;lampPools.visible=night;lampPools.material.opacity=raining?.47:.36;
    asphalt.setRain(raining);
    sun.color.setHex(night?0x93b3ec:0xffeed4);
    sun.intensity=night?.32:raining?.72:2.65;
    ambient.intensity=night?(urban?.51:.39):raining?.85:urban?1.24:1.0;
    ambient.color.setHex(night?0x7492bc:raining?0x9ba8b4:0xc7d7ea);
    return new T.FogExp2(night?0x0d1726:raining?0x88949c:0xa6b9c5,raining?.0048:night?.0033:regional&&!urban?.00132:.0018);
  }

  const shadowRight=new T.Vector3(),shadowUp=new T.Vector3();
  const shadowAxes=[shadowRight,shadowUp];
  function update(time,delta,position,camera) {
    const step=Math.min(delta,.05);
    const sunDirection=isNight?moonlight:daylight;
    shadowRight.crossVectors(up,sunDirection).normalize();
    shadowUp.crossVectors(sunDirection,shadowRight).normalize();
    sun.target.position.set(position.x,0,position.z);
    const aim=sun.target.position,texel=84/sun.shadow.mapSize.x;
    // Snap the light-space projection so stationary surfaces keep stable shadows.
    for(const axis of shadowAxes){
      const projected=aim.dot(axis);
      aim.addScaledVector(axis,Math.round(projected/texel)*texel-projected);
    }
    sun.position.copy(aim).add(sunDirection);
    sky.position.copy(camera.position);
    sky.material.uniforms.cloudTime.value=time*.008;
    moon.position.copy(moonlight).multiplyScalar(3.4).add(camera.position);
    stars.position.set(position.x,0,position.z);
    if(isNight) {
      liveDistances.fill(Infinity);
      for(const lamp of lampPositions) {
        const distance=(lamp.x-position.x)**2+(lamp.z-position.z)**2;
        const rank=liveDistances.findIndex(value=>distance<value);
        if(rank<0)continue;
        for(let i=liveLamps.length-1;i>rank;i--) {
          liveLamps[i]=liveLamps[i-1];liveDistances[i]=liveDistances[i-1];
        }
        liveLamps[rank]=lamp;liveDistances[rank]=distance;
      }
      for(let i=0;i<streetLights.length;i++) {
        streetLights[i].position.copy(liveLamps[i]);
        streetLights[i].intensity=235*(1-T.MathUtils.smoothstep(Math.sqrt(liveDistances[i]),24,37));
        if(streetLights[i].intensity>0)lighting?.street(root,streetLights[i]);
      }
    }
    for(const walker of walkers) {
      const dx=walker.group.position.x-position.x,dz=walker.group.position.z-position.z;
      const along=dx*Math.sin(position.heading??0)+dz*Math.cos(position.heading??0);
      const across=dx*Math.cos(position.heading??0)-dz*Math.sin(position.heading??0);
      const speed=position.speed??0;
      const yielding=Math.abs(speed)>1&&along*Math.sign(speed)>-1&&Math.abs(along)<Math.min(19,3+Math.abs(speed)*1.2)&&Math.abs(across)<3.3;
      const smooth=1-Math.exp(-step*4);
      const junction=urban&&crossings.find(j=>Math.abs(j.t-walker.t)*route.getLength()<11);
      const distanceToCrossing=junction?(junction.t-walker.t)*walker.direction*route.getLength():Infinity;
      const crossingRed=junction&&(time+junction.t*20)%26<16&&distanceToCrossing>6.7;
      walker.pace+=((walker.standing||crossingRed?0:yielding?.18:1)-walker.pace)*smooth;
      walker.yieldOffset+=((yielding?1.35:0)-walker.yieldOffset)*smooth;
      walker.t+=step*walker.speed*walker.direction*walker.pace;
      if(!route.closed&&(walker.t<0||walker.t>1))walker.direction*=-1;
      walker.t=route.closed?(walker.t%1+1)%1:T.MathUtils.clamp(walker.t,0,1);
      const passing=urban&&!walker.standing&&walkers.some(other=>other.direction!==walker.direction
        &&Math.abs(other.offset-walker.offset)<.60
        &&(other.t-walker.t)*walker.direction>0&&Math.abs(other.t-walker.t)*route.getLength()<2.75);
      walker.lane+=((passing?-walker.direction*.29:0)-walker.lane)*(1-Math.exp(-step*3.5));
      const p=pointAt(walker.t,walker.offset+walker.lane+Math.sign(walker.offset)*walker.yieldOffset);
      if(urban&&!walker.standing&&Math.hypot(p.x-position.x,p.z-position.z)>440) {
        walker.t=T.MathUtils.clamp(region.progress+(walker.direction*(100+Math.abs(walker.offset)*10)+walker.phase%6*23)/route.getLength(),0,1);
        p.copy(pointAt(walker.t,walker.offset));
      }
      const direction=route.getTangentAt(walker.t);
      walker.phase+=step*walker.speed*route.getLength()*5.2*walker.pace;
      const wantedYaw=Math.atan2(direction.x,direction.z)+(walker.direction<0?Math.PI:0)
        +(walker.standing?Math.sign(walker.offset)*(.78+.20*Math.sin(time*.47+walker.phase)):passing?-.12:0);
      if(walker.yaw===null||step===0)walker.yaw=wantedYaw;
      else {
        const turn=Math.atan2(Math.sin(wantedYaw-walker.yaw),Math.cos(wantedYaw-walker.yaw));
        walker.yaw+=turn*(1-Math.exp(-step*8));
      }
      walker.group.position.copy(p);
      walker.group.rotation.y=walker.yaw;
      const swing=Math.sin(walker.phase)*walker.pace;
      const nearCrossing=junction?Math.abs(junction.t-walker.t)*route.getLength():100;
      const sidewalkHeight=urban?.133*T.MathUtils.smoothstep(nearCrossing,6.4,8.1):.014;
      walker.group.position.y=sidewalkHeight+Math.abs(swing)*.017;
      const distance=Math.hypot(p.x-position.x,p.z-position.z);
      if(loadPedestrian&&!walker.requested&&distance<pedestrianDetailRange+24)requestPedestrian(walker);
      if(walker.detail) {
        const nearby=distance<pedestrianDetailRange;
        const {figure}=walker.detail;
        figure.visible=nearby;walker.proxy.visible=!nearby;
        if(nearby) {
          if(!figure.parent)walker.group.add(figure);
          walker.group.position.y=sidewalkHeight;
          walker.detail.update(step,walker.pace,walker.speed*route.getLength());
        } else figure.removeFromParent();
      }
      walker.upper.rotation.y=swing*.09;
      walker.upper.rotation.z=swing*.043;
      for(const limb of walker.limbs) {
        const stride=swing*limb.side;
        limb.leg.rotation.x=stride*.42;
        limb.shin.rotation.x=Math.max(0,-stride)*.53;
        limb.arm.rotation.x=-stride*.31;
        limb.forearm.rotation.x=-.12-Math.max(0,stride)*.31;
      }
    }
    animals.forEach((animal,index)=>{
      const progress=animal.t+time*1.5/route.getLength();
      const back=!route.closed&&Math.floor(progress)%2===1;
      const t=back?1-progress%1:progress%1;
      animal.group.position.copy(pointAt(t,-(highway?23:17)-index%2*3,0));
      const tangent=route.getTangentAt((t%1+1)%1);
      animal.group.rotation.y=Math.atan2(tangent.x,tangent.z)+(back?Math.PI:0);
      animal.legs.forEach((leg,i)=>leg.rotation.x=Math.sin(time*6+animal.phase+i*Math.PI)*.23);
      animal.tail.rotation.z=Math.sin(time*4+animal.phase)*.19;
    });
    region?.update(time,step,position,camera.frustum);
    batches.update(position,camera.frustum);
    if(environmentActive&&isRain) {
      rain.position.set(position.x,0,position.z);
      for(let i=0;i<rainPositions.length;i+=6) {
        rainPositions[i+1]-=step*30;rainPositions[i+4]-=step*30;
        if(rainPositions[i+1]<.1) {rainPositions[i+1]+=40;rainPositions[i+4]+=40;}
      }
      rainGeometry.attributes.position.needsUpdate=true;
    }
  }

  const distanceToRail=createRoadIndex(railSamples);
  function collision(x,z) {
    if(railSamples.length&&distanceToRail(x,z)<1.03)return true;
    if(region) {
      if(region.collision(x,z)||terrainHeight(x,z)>.20)return true;
      for(const tree of treePositions)if((tree.x-x)**2+(tree.z-z)**2<2.2)return true;
      return false;
    }
    if(highway&&roadDistance(x,z)>roadHalfWidth-.12)return true;
    for(const tree of treePositions) if((tree.x-x)**2+(tree.z-z)**2<2.2) return true;
    for(const actor of [...walkers,...animals]) {
      if((actor.group.position.x-x)**2+(actor.group.position.z-z)**2<2.3) return true;
    }
    return Math.abs(x)>180*scale || Math.abs(z)>145*scale;
  }
  function walkingBlocked(x,z) {
    if(region?.occupied(x,z,.24)||region?.footDoorBlocked?.(x,z,true)||terrainHeight?.(x,z)>.2)return true;
    if(region?.footSite?.({x,z}))return false;
    return collision(x,z);
  }
  function quality(preset) {
    if(sun.shadow.mapSize.x!==preset.shadow) {
      sun.shadow.map?.dispose();sun.shadow.map=null;
      sun.shadow.mapSize.set(preset.shadow,preset.shadow);sun.shadow.needsUpdate=true;
    }
    pedestrianDetailRange=preset.shadow>1024?91:preset.shadow>512?76:58;
    foliageShadows=preset.foliageShadows;
    crowns.castShadow=foliageShadows;
    for(const tree of detailedTrees)tree.castShadow=foliageShadows;
    rainGeometry.setDrawRange(0,preset.rain);
    sky.material.uniforms.cloudOctaves.value=preset.shadow>1024?6:preset.shadow>512?5:4;
  }
  function spawn() {
    const point=pointAt(profile.start,highway?(profile.leftHand?6.2:-6.2):-3.1,0);
    const tangent=route.getTangentAt(profile.start);
    return {x:point.x,z:point.z,heading:Math.atan2(tangent.x,tangent.z)};
  }
  function dispose() {
    disposed=true;region?.stopMedia();batches.restoreScenery();
    for(const {group,detail} of walkers)if(detail&&!detail.figure.parent)group.add(detail.figure);
    const geometries=new Set(),materials=new Set(),textures=new Set(texturesLoaded.values());
    root.traverse(object=>{
      if(object.geometry&&!isSharedStreetAsset(object.geometry)&&!isTrafficGeometry(object.geometry))geometries.add(object.geometry);
      if(object.isSkinnedMesh)object.skeleton.dispose();
      if(object.isInstancedMesh)object.dispose();
      const list=Array.isArray(object.material)?object.material:[object.material];
      for(const material of list)if(material&&!isSharedStreetAsset(material)) {
        materials.add(material);
        for(const value of Object.values(material))if(value?.isTexture)textures.add(value);
      }
      object.shadow?.map?.dispose();
    });
    for(const geometry of geometries)geometry.dispose();
    for(const material of materials)material.dispose();
    for(const texture of textures)texture.dispose();
    root.removeFromParent();
  }
  weather(false,false);
  return {root,route,dispose,texturesReady,prepareCrowd,setPedestrianLoader,installProps,setEnvironmentActive,stopMedia:()=>region?.stopMedia(),daylight,roadDistance,onRoad:region?((x,z)=>region.network.onRoad(x,z)||!!region.interaction({x,z})):((x,z)=>roadDistance(x,z)<roadHalfWidth+.1),walkingBlocked,mapRoads:region?.mapRoads,shuttleStops:region?.shuttleStops,cameraBlocked:region?.occupied,footSite:region?.footSite,setPropertyAccess:region?.setPropertyAccess,interaction:region?.interaction,hitTraffic:region?.hitTraffic,trafficAt:region?.trafficAt,resetTraffic:region?.resetTraffic,update,updateScenery:batches.updateScenery,weather,spawn,collision,quality,roadHalfWidth,theme,length:route.getLength(),stats:batches.stats};
}
