// SPDX-License-Identifier: CC0-1.0
// Original procedural roadside props.
import * as T from './vendor/three.module.js';

const material=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const horn=material(0xe2cba2,.43);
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
