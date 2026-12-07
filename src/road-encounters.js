// SPDX-License-Identifier: CC0-1.0
// Original procedural creature, animation and roadside props.
import * as T from './vendor/three.module.js';

const material=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const skin=material(0x304943),scute=material(0x29383d,.36,.32),horn=material(0xe2cba2,.43);
const ember=material(0xffac47,.32);
ember.emissive.setHex(0xff6509);
ember.emissiveIntensity=1.6;
const sphere=new T.SphereGeometry(1,18,14),cone=new T.ConeGeometry(1,1,10),box=new T.BoxGeometry();
function part(parent,shape,mat,x,y,z,w,h,d) {
 const mesh=new T.Mesh(shape,mat);
 mesh.position.set(x,y,z);mesh.scale.set(w,h,d);
 mesh.castShadow=mesh.receiveShadow=true;
 parent.add(mesh);
 return mesh;
}
function joint(parent,x,y,z) {
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
}
export function createRoadMonster(root,route,network,profile) {
 const rig=joint(root,0,0,0),body=joint(rig,0,1.68,0);
 rig.name='road-monster';
 part(body,sphere,skin,0,0,0,.87,.77,1.69);
 const head=joint(body,0,.34,1.12);
 part(head,sphere,scute,0,.12,.52,.67,.5,.84);
 part(head,sphere,skin,0,-.18,1,.48,.23,.63);
 for(const side of [-1,1]) {
  part(head,cone,horn,side*.54,.52,.28,.16,.97,.19).rotation.x=-.83;
  part(head,sphere,ember,side*.57,.21,.86,.095,.086,.16);
  for(let n=0;n<4;n++)part(head,cone,horn,side*(.43-n*.021),-.19,.78+n*.18,.057,.22,.061).rotation.z=Math.PI;
  for(let n=0;n<7;n++) {
   const z=-1.27+n*.4;
   part(body,sphere,scute,side*(.46+.24*Math.cos(z)),.26,z,.23,.4,.33).rotation.z=-side*.45;
  }
 }
 for(let n=0;n<9;n++){
  const z=-1.45+n*.34;
  part(body,cone,horn,0,.74+.13*Math.cos(z*1.4),z,.18,.57+.18*Math.cos(z),.25).rotation.x=-.5;
 }
 const legs=[];
 for(const side of [-1,1])for(const end of [-1,1]){
  const hip=joint(body,side*.63,-.04,end*.95),knee=joint(hip,0,-.72,.18);
  part(hip,sphere,skin,0,-.31,.08,.33,.54,.4);
  part(knee,sphere,scute,0,-.31,-.09,.19,.47,.21);
  part(knee,sphere,skin,0,-.71,.03,.24,.16,.38);
  for(const toe of [-1,0,1])part(knee,cone,horn,toe*.14,-.72,.35,.063,.3,.072).rotation.x=1.4;
  legs.push({hip,knee,phase:side*end<0?Math.PI:0});
 }
 const tail=[];
 let base=joint(body,0,-.02,-1.16);
 for(let i=0;i<8;i++){
  base=joint(base,0,0,-.29);
  const radius=.34-i*.035;
  part(base,sphere,scute,0,0,-.12,radius,radius,.35);
  tail.push(base);
 }
 const length=route.getLength(),lane=profile.leftHand?5.8:-5.8;
 let distance=profile.start*length+36,phase=0,direction=1;
 function update(dt,playerDistance) {
  if(Math.abs(distance-playerDistance)>240)distance=T.MathUtils.clamp(playerDistance+direction*83,12,length-12);
  if(distance>length-11)direction=-1;
  if(distance<11)direction=1;
  distance+=direction*dt*9.2;phase+=dt*8.7;
  rig.position.copy(network.at(distance/length,lane+Math.sin(distance*.029)*.75));
  const tangent=route.getTangentAt(distance/length);
  rig.rotation.y=Math.atan2(tangent.x,tangent.z)+(direction<0?Math.PI:0);
  body.position.y=1.63+.13*Math.cos(phase*2);
  body.rotation.x=.064*Math.sin(phase*2);
  head.rotation.x=-body.rotation.x*.72;
  for(const {hip,knee,phase:offset} of legs){
   hip.rotation.x=.76*Math.sin(phase+offset);
   knee.rotation.x=-.79*Math.max(0,Math.cos(phase+offset));
  }
  tail.forEach((segment,i)=>{segment.rotation.y=.11*Math.sin(phase*.54-i*.43);segment.rotation.x=.035*Math.cos(phase-i*.38);});
 }
 return {rig,update};
}

export function roadsideShelter(parent,region) {
 const wood=material(0x947452),steel=material(0x535f63,.41,.62);
 const finish=material(({india:0xae6639,japan:0x7c343a,newyork:0x336b61,germany:0x476083})[region]);
 const slab=(mat,x,y,z,w,h,d)=>part(parent,box,mat,x,y,z,w,h,d);
 slab(steel,0,.09,0,4.4,.18,7.1);
 for(const x of [-1.82,1.82])for(const z of [-2.95,2.95])slab(steel,x,1.52,z,.105,2.9,.105);
 const roof=slab(finish,0,3.03,0,4.56,.16,7.36);roof.rotation.z=.055;
 for(let i=0;i<17;i++)slab(wood,1.86,1.54,-2.84+i*.35,.13,2.45,.115);
 for(let i=0;i<4;i++)slab(wood,.67+i*.14,.72,.36,.12,.095,3.58);
 for(const z of [-1.1,1.83])slab(steel,.91,.39,z,.42,.64,.14);
 slab(finish,.86,1.04,-2.26,.95,1.78,.72);
 slab(steel,.36,1.22,-2.26,.05,.72,.56);
 for(let n=0;n<3;n++)slab(horn,.32,1.43-n*.18,-2.27,.03,.049,.41);
 for(let i=0;i<3;i++)slab(ember,-.34,2.86,-2+i*2,.34,.046,.65);
}

export function roadsideLandmark(parent,region) {
 const stone=material(0xb4ab96),iron=material(0x454a4b,.52,.52),timber=material(0x865e41),red=material(0xa7432c);
 const post=(mat,x,y,z,w,h,d)=>part(parent,box,mat,x,y,z,w,h,d);
 if(region==='newyork') {
  for(const x of [-1.6,1.6])for(const z of [-1.6,1.6]){
   post(iron,x,2.7,z,.19,5.4,.19);
   post(iron,x,2.74,0,.1,4.2,.1).rotation.x=.86;
  }
  part(parent,new T.CylinderGeometry(2.36,2.24,3.8,32),timber,0,7.22,0,1,1,1);
  for(let i=0;i<5;i++)part(parent,new T.CylinderGeometry(2.38,2.38,.08,32),iron,0,5.56+i*.82,0,1,1,1);
  part(parent,new T.ConeGeometry(2.65,1.55,32),iron,0,9.89,0,1,1,1);
 } else if(region==='japan') {
  for(const z of [-2.8,2.8]){
   part(parent,new T.CylinderGeometry(.29,.37,5.9,20),red,0,2.95,z,1,1,1);
   post(stone,0,.24,z,.94,.48,.94);
  }
  post(red,0,4.37,0,.38,.26,7.3);
  post(red,0,5.63,0,.54,.47,8.5);
  for(let n=-3;n<=3;n++)post(iron,0,5.92+.018*n*n,n*1.23,.71,.19,1.29).rotation.x=-n*.025;
 } else if(region==='india') {
  for(let n=0;n<3;n++)post(stone,0,.14+n*.27,0,7-n*.6,.28,7-n*.6);
  for(const x of [-2.35,2.35])for(const z of [-2.35,2.35]){
   part(parent,new T.CylinderGeometry(.2,.27,3,14),stone,x,2.27,z,1,1,1);
   post(red,x,3.65,z,.78,.35,.78);
  }
  post(red,0,3.94,0,6.53,.39,6.53);
  part(parent,sphere,stone,0,4.14,0,2.65,1.76,2.65);
  part(parent,cone,red,0,6.10,0,.29,.79,.29);
 } else {
  post(stone,0,2.82,0,4.5,5.64,4.5);
  for(const side of [-1,1])for(const z of [-2,0,2]){
   post(timber,side*2.27,2.84,z,.1,5.63,.19);
   if(z<2)post(timber,side*2.30,3.68,z+1,.1,2.94,.16).rotation.x=-.72;
  }
  for(const y of [1.1,2.75,5.4])post(timber,0,y,0,4.66,.16,4.66);
  part(parent,new T.ConeGeometry(3.78,3.9,4),red,0,7.59,0,1,1,1).rotation.y=Math.PI/4;
 }
}
