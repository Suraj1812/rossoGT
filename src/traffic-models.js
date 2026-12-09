import * as T from './vendor/three.module.js';
import {createImportedTraffic} from './traffic-assets.js';

// Cross sections run from the rear to the nose. Each section describes the
// sill, shoulder and roof widths, allowing the glass and sheet metal to taper.
function shell(sections) {
  const vertices=[], uv=[], faces=[];
  for(const [z,bottom,top,width,roof] of sections) {
    const bevel=Math.min(.11,(top-bottom)*.28);
    const ring=[
      [-width+bevel,bottom],[-width,bottom+bevel],[-width,top-bevel],[-roof,top],
      [roof,top],[width,top-bevel],[width,bottom+bevel],[width-bevel,bottom]
    ];
    ring.forEach(([x,y],i)=>{vertices.push(x,y,z);uv.push(i/7,z/3);});
  }
  for(let row=0;row<sections.length-1;row++)for(let i=0;i<8;i++) {
    const a=row*8+i,b=row*8+(i+1)%8;
    faces.push(a,a+8,b,b,a+8,b+8);
  }
  const last=(sections.length-1)*8;
  for(let i=1;i<7;i++)faces.push(0,i,i+1,last,last+i+1,last+i);
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

function microtexture(pattern) {
  const size=64,data=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++) {
    const value=pattern(x,y);
    data.set([value,value,value,255],(y*size+x)*4);
  }
  const texture=new T.DataTexture(data,size,size);
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.magFilter=T.LinearFilter;
  texture.minFilter=T.LinearMipmapLinearFilter;
  texture.generateMipmaps=true;
  texture.anisotropy=4;
  texture.needsUpdate=true;
  return texture;
}

export function createTrafficModels() {
  const standard=(color,roughness,metalness=0,properties={})=>new T.MeshStandardMaterial({color,roughness,metalness,...properties});
  const grain=microtexture((x,y)=>210+((x*37^y*67^x*y*13)&31));
  const tread=microtexture((x,y)=>((y+Math.floor(Math.abs(x-32)*.55))%16<4||x%16<3)?62:182);
  const ribs=microtexture(x=>x%8<2?100:224);
  const rubber=standard(0x23252a,.92,0,{bumpMap:tread,bumpScale:.027});
  const plastic=standard(0x20262b,.76,0,{bumpMap:grain,bumpScale:.008});
  const chrome=standard(0xadb7bf,.27,.76);
  const grille=standard(0x1b2227,.51,.35,{map:ribs,bumpMap:ribs,bumpScale:.021});
  const cargo=standard(0xb8bdc0,.52,.47,{map:ribs,bumpMap:ribs,bumpScale:.038});
  const glass=new T.MeshPhysicalMaterial({color:0x253b49,metalness:.28,roughness:.14,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.6});
  const headlamp=standard(0xd8edff,.21,.15,{emissive:0xd8eaff,emissiveIntensity:.46});
  const marker=standard(0xd98428,.28,.1,{emissive:0xe99220,emissiveIntensity:.4});
  const plate=standard(0xe1dfce,.55,.18);
  const busStripe=standard(0xcdbda2,.44,.24);
  const lampTrim=standard(0x383d42,.31,.35);
  const paints=new Map();
  const unitBox=new T.BoxGeometry();
  const tyreShapes=new Map(), rimShapes=new Map();
  const shapes={
    car:shell([[-2.23,.39,.81,.81,.67],[-1.89,.33,.98,.94,.77],[.73,.33,1.02,.94,.79],[1.83,.35,.89,.9,.75],[2.23,.42,.73,.77,.65]]),
    canopy:shell([[-1.60,.85,.99,.78,.68],[-.89,.91,1.45,.76,.59],[.33,.94,1.49,.76,.61],[1.06,.92,1.01,.79,.68]]),
    roof:shell([[-.99,1.401,1.45,.62,.57],[-.81,1.42,1.49,.65,.60],[.27,1.45,1.53,.66,.6],[.46,1.425,1.49,.63,.56]]),
    bus:shell([[-4.75,.5,2.04,1.04,.97],[-4.5,.46,2.13,1.19,1.07],[4.43,.46,2.13,1.19,1.07],[4.75,.51,2.04,1.07,.99]]),
    busRoof:shell([[-4.73,2.97,3.10,1.04,.92],[-4.44,2.96,3.23,1.18,1.02],[4.33,2.96,3.23,1.18,1.02],[4.72,2.97,3.10,1.05,.91]]),
    busGlass:shell([[-4.72,2.02,2.99,1.02,.96],[-4.5,2.02,3.02,1.14,1.07],[4.44,2.02,3.02,1.14,1.07],[4.72,2.02,2.98,1.05,.97]]),
    truck:shell([[1.92,.59,2.39,1.03,.98],[2.12,.54,2.55,1.16,1.03],[4.13,.54,2.55,1.16,1],[4.49,.63,2.23,1.02,.89]]),
  };
  function part(group,geometry,material,x,y,z) {
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x,y,z);
    mesh.castShadow=true;
    mesh.receiveShadow=true;
    mesh.userData.trafficPart=true;
    group.add(mesh);
    return mesh;
  }
  function block(group,material,x,y,z,width,height,length) {
    const mesh=part(group,unitBox,material,x,y,z);
    mesh.scale.set(width,height,length);
    return mesh;
  }
  return function buildVehicle(kind,color,taxi,variant=0) {
    const imported=createImportedTraffic(kind,color,taxi,variant);
    if(imported)return imported;
    if(!paints.has(color))paints.set(color,new T.MeshPhysicalMaterial({
      color,metalness:.39,roughness:.31,clearcoat:.92,clearcoatRoughness:.17,
      envMapIntensity:1.45,roughnessMap:grain
    }));
    const paint=paints.get(color);
    const group=new T.Group();
    group.name='traffic-'+kind;
    const car=kind==='car',bus=kind==='bus';
    const halfWidth=car?.97:1.2,halfLength=car?2.27:bus?4.77:4.55,height=car?1.53:bus?3.23:3.54;
    const radius=car?.34:.48;
    const axles=car?[-1.39,1.34]:bus?[-2.84,2.94]:[-3.04,-1.83,3.3];
    block(group,plastic,0,.51,0,halfWidth*1.8,.22,halfLength*1.9);
    part(group,shapes[kind],paint,0,0,0);
    if(car) {
      part(group,shapes.canopy,glass,0,0,0);
      part(group,shapes.roof,paint,0,0,0);
      if(taxi)block(group,headlamp,0,1.62,-.19,.49,.16,.26);
    } else if(bus) {
      part(group,shapes.busGlass,glass,0,0,0);
      part(group,shapes.busRoof,paint,0,0,0);
      block(group,plastic,0,2.87,4.734,1.33,.18,.04);
      block(group,marker,0,2.86,4.76,1.09,.047,.022);
      block(group,plastic,0,3.25,-.72,1.25,.16,2.05);
      block(group,chrome,0,3.34,-1.3,.89,.03,.53);
      block(group,busStripe,0,1.57,-4.757,1.76,.13,.023);
    } else {
      block(group,cargo,0,2.08,-1.23,2.32,2.82,6.5);
      block(group,glass,0,2.044,4.487,1.81,.50,.046).rotation.x=-.24;
      block(group,paint,0,2.338,4.429,1.92,.08,.065).rotation.x=-.24;
      block(group,glass,0,2.016,2.21,2.33,.48,.9);
      block(group,chrome,0,3.51,-1.23,2.34,.06,6.52);
      block(group,chrome,0,.68,-1.23,2.34,.08,6.52);
      for(const x of [-.83,.83])block(group,chrome,x,2.04,-4.495,.037,2.68,.045);
    }
    for(const side of [-1,1]) {
      const x=side*halfWidth;
      block(group,plastic,x*.98,car?.49:bus?1.04:.53,car?0:bus?0:2.9,.061,.12,car?3.05:bus?8.95:2.1);
      block(group,plastic,x*1.1,car?1.04:2.17,car?.74:bus?4.19:3.87,car?.26:.25,car?.13:.43,.19);
      if(bus) {
        for(const z of [-3.37,-2.04,-.71,.62,1.95,3.28])block(group,plastic,x*.956,2.50,z,.035,.88,.075);
        block(group,busStripe,x,1.57,0,.025,.16,8.91);
        block(group,plastic,x,1.25,3.39,.046,1.77,.028);
        block(group,plastic,x,1.25,4.31,.046,1.77,.028);
      }
      if(!car&&!bus) {
        block(group,chrome,x*.984,1.47,3.32,.043,.045,.19);
        block(group,plastic,x*1.02,.66,2.92,.21,.11,.62);
      }
      if(car) {
        block(group,plastic,x*.785,1.20,-.39,.032,.46,.105).rotation.x=.1;
        for(const z of [-.59,.24])block(group,chrome,x*.995,.84,z,.04,.036,.17);
      }
      if(!car)for(const z of [-3.83,-.8,1.42])block(group,marker,x, .74,z,.035,.061,.12);
    }
    const grilleY=car?.58:bus?.90:1.24;
    const grilleWidth=halfWidth*(car?1.03:1.15);
    block(group,grille,0,grilleY,halfLength-.025,grilleWidth,car?.21:bus?.33:.71,.15);
    for(const y of car?[.61]:bus?[.86,.96]:[1.01,1.14,1.27,1.4,1.53]) {
      block(group,chrome,0,y,halfLength+.057,grilleWidth*.95,.018,.029);
    }
    if(!car)for(const side of [-1,1]) {
      const wiper=block(group,plastic,side*.42,bus?2.31:1.92,bus?4.758:4.537,.47,.027,.029);
      wiper.rotation.z=side*.41;
    }
    block(group,plastic,0,car?.41:.57,-halfLength+.03,halfWidth*1.74,.15,.17);
    block(group,plate,0,car?.62:.82,-halfLength-.044,car?.43:.51,.13,.026);
    block(group,plate,0,car?.53:.77,halfLength+.05,.43,.12,.03);
    const brakeMaterial=standard(0x9c2e25,.26,.12,{emissive:0xf62612,emissiveIntensity:.14});
    brakeMaterial.userData.trafficLamp="brake";
    for(const side of [-1,1]) {
      const x=side*halfWidth*.70,y=car?.74:.98;
      block(group,lampTrim,x,y,halfLength-.019,car?.41:.48,car?.16:.244,.149).rotation.y=side*.14;
      block(group,headlamp,x,y,halfLength+.034,car?.29:.32,car?.077:.115,.071).rotation.y=side*.14;
      block(group,marker,x+side*.177,y-.014,halfLength+.02,.059,.064,.056).rotation.y=side*.14;
      block(group,brakeMaterial,side*halfWidth*.75,car?.72:1.12,-halfLength-.013,car?.35:.22,car?.12:.34,.10);
    }
    if(!tyreShapes.has(radius)) {
      tyreShapes.set(radius,new T.CylinderGeometry(radius,radius,car?.235:.32,24));
      rimShapes.set(radius,new T.CylinderGeometry(radius*.65,radius*.65,car?.244:.33,20));
    }
    const wheels=[];
    for(const side of [-1,1])for(const z of axles) {
      const wheel=new T.Group();
      wheel.position.set(side*(halfWidth-.073),radius,z);
      wheel.rotation.z=Math.PI/2;
      group.add(wheel);
      part(wheel,tyreShapes.get(radius),rubber,0,0,0);
      part(wheel,rimShapes.get(radius),chrome,0,0,0);
      for(let i=0;i<5;i++) {
        const a=i*Math.PI*2/5;
        block(wheel,plastic,Math.sin(a)*radius*.38,-side*(car?.125:.168),Math.cos(a)*radius*.38,.049,.014,.073).rotation.y=a;
      }
      wheels.push(wheel);
    }
    return {type:kind,group,wheels,brakeMaterial,color,halfWidth,halfLength,height,radius,axles};
  };
}
