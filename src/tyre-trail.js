import * as T from './vendor/three.module.js';

// A single batch for the short-lived mist or dust leaving the contact patches.
export function createTyreTrail(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
 const ctx=canvas.getContext('2d');
 for(let i=0;i<12;i++){
  const a=i*2.4,r=4*Math.sqrt(i),x=32+Math.cos(a)*r,y=32+Math.sin(a)*r;
  const fade=ctx.createRadialGradient(x,y,0,x,y,16);
  fade.addColorStop(0,'rgba(255,255,255,.38)');fade.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=fade;ctx.fillRect(x-16,y-16,32,32);
 }
 const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,opacity:.45});
 const capacity=64,mesh=new T.InstancedMesh(new T.PlaneGeometry(),material,capacity);
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 const puffs=Array.from({length:capacity},()=>({p:new T.Vector3(),v:new T.Vector3(),t:0,life:0,color:new T.Color()}));
 const pose=new T.Object3D();
 let next=0,credit=0;
 function reset(){for(const p of puffs)p.life=0;mesh.count=0;credit=0;}
 function update(dt,state,wet,onRoad,camera){
  const speed=Math.abs(state.speed);
  if((wet||!onRoad)&&speed>4){
   credit+=dt*Math.min(38,speed*1.4);
   const sin=Math.sin(state.heading),cos=Math.cos(state.heading);
   while(credit>=1){
    credit--;
    for(const side of [-1,1]){
     const p=puffs[next];next=(next+1)%capacity;
     const axle=-Math.sign(state.speed)*(state.spec.wheelbase*.5);
     p.p.set(state.x+sin*axle+cos*side*.82,.15,state.z+cos*axle-sin*side*.82);
     p.v.set(sin*state.speed*.17+cos*side*.8,1+Math.random()*.9,cos*state.speed*.17-sin*side*.8);
     p.t=0;p.life=.47+Math.random()*.31;p.color.setHex(onRoad?0xb9cbd2:0x998266);
    }
   }
  }else credit=0;
  let count=0;
  pose.quaternion.copy(camera.quaternion);
  for(const p of puffs){
   p.t+=dt;if(p.t>=p.life)continue;
   const age=p.t/p.life;
   p.p.addScaledVector(p.v,dt);p.v.multiplyScalar(Math.exp(-dt*2.4));
   pose.position.copy(p.p);pose.scale.setScalar((.24+1.8*age)*Math.min(1,(1-age)*4));
   pose.updateMatrix();mesh.setMatrixAt(count,pose.matrix);mesh.setColorAt(count++,p.color);
  }
  mesh.count=count;mesh.visible=count>0;
  mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
 }
 reset();return {mesh,reset,update};
}
