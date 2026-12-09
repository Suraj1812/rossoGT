import * as T from './vendor/three.module.js';

const SHARDS=240;
const SPARKS=72;
const MAX_CRASHES=4;

export function createTrafficDestruction(root,reportFlash) {
  const shardShape=new T.DodecahedronGeometry(1);
  const wheelShape=new T.CylinderGeometry(1,1,1,18);
  const shardMaterial=new T.MeshStandardMaterial({metalness:.36,roughness:.46,vertexColors:false});
  const wheelMaterial=new T.MeshStandardMaterial({color:0x252528,roughness:.87});
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');
  for(let i=0;i<17;i++) {
    const angle=i*2.39996,r=i===0?0:Math.sqrt(i/16)*37;
    const x=64+Math.cos(angle)*r,y=64+Math.sin(angle)*r;
    const size=i===0?48:17+(i%5)*3;
    const gradient=ctx.createRadialGradient(x,y,0,x,y,size);
    gradient.addColorStop(0,'rgba(255,255,255,.42)');
    gradient.addColorStop(.55,'rgba(255,255,255,.16)');
    gradient.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=gradient;
    ctx.fillRect(x-size,y-size,size*2,size*2);
  }
  const smokeMap=new T.CanvasTexture(canvas);
  const sparkMaterial=new T.LineBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false});
  const light=new T.PointLight(0xff9d43,0,15,2);
  if(!reportFlash)root.add(light);
  const impacts=[];
  const dummy=new T.Object3D(),color=new T.Color();

  function batch(geometry,material,count,group) {
    const mesh=new T.InstancedMesh(geometry,material,count);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled=false;
    group.add(mesh);
    return mesh;
  }
  function createImpact() {
    const group=new T.Group();
    group.name='traffic-impact';
    root.add(group);
    const shards=batch(shardShape,shardMaterial,SHARDS,group);
    const wheels=batch(wheelShape,wheelMaterial,6,group);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(SPARKS*6),3).setUsage(T.DynamicDrawUsage));
    geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(SPARKS*6),3).setUsage(T.DynamicDrawUsage));
    const streaks=new T.LineSegments(geometry,sparkMaterial);
    streaks.frustumCulled=false;
    group.add(streaks);
    const smoke=Array.from({length:15},()=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:smokeMap,transparent:true,depthWrite:false}));
      group.add(sprite);
      return sprite;
    });
    return {group,shards,wheels,streaks,smoke,age:0};
  }

  function body(position,velocity,scale,radius,life,bounce) {
    return {
      position,velocity,scale,radius,life,bounce,
      rotation:new T.Euler(Math.random()*6,Math.random()*6,Math.random()*6),
      spin:new T.Vector3().randomDirection().multiplyScalar(2+Math.random()*15)
    };
  }

  function explode(car,player) {
    const impact=impacts.find(entry=>!entry.group.visible)??(impacts.length<MAX_CRASHES
      ?createImpact():impacts.reduce((oldest,entry)=>entry.age>oldest.age?entry:oldest));
    if(!impacts.includes(impact))impacts.push(impact);
    impact.age=0;
    impact.group.visible=true;
    impact.group.position.copy(car.group.position);
    const angle=car.group.rotation.y,sin=Math.sin(angle),cos=Math.cos(angle);
    const local=(x,y,z)=>new T.Vector3(x*cos+z*sin,y,z*cos-x*sin);
    const inherited=local(0,0,car.velocity);
    const direction=new T.Vector3(Math.sin(player.heading),0,Math.cos(player.heading)).multiplyScalar(Math.sign(player.speed));
    const force=T.MathUtils.clamp(Math.abs(player.speed)*.2+car.velocity*.15,5,20);
    const blast=direction.multiplyScalar(force*.56).addScaledVector(inherited,.48);
    const offset=new T.Vector3(player.x-car.group.position.x,0,player.z-car.group.position.z);
    const contact=local(T.MathUtils.clamp(offset.dot(local(1,0,0)),-car.halfWidth,car.halfWidth),.66,
      T.MathUtils.clamp(offset.dot(local(0,0,1)),-car.halfLength,car.halfLength));
    impact.contact=contact;
    impact.fragments=Array.from({length:SHARDS},(_,i)=>{
      const large=i<22,glass=i>=22&&i<89,metal=i>=89&&i<180;
      const x=(Math.random()*2-1)*car.halfWidth,z=(Math.random()*2-1)*car.halfLength;
      const y=glass?car.height*(.68+Math.random()*.29):.45+Math.random()*(car.height-.45);
      const p=local(i%3===0?Math.sign(x)*car.halfWidth:x,y,z);
      const outward=p.clone().sub(contact);
      outward.y=Math.abs(outward.y)+.5;
      const v=outward.normalize().multiplyScalar(force*(.2+Math.random()*.73)).add(blast);
      const size=large?.19+Math.random()*.36:.033+Math.random()*.13;
      color.setHex(glass?0x7394a2:metal?0x899090:i%4===0?0x303138:car.color);
      impact.shards.setColorAt(i,color.multiplyScalar(.62+Math.random()*.42));
      return body(p,v,new T.Vector3(size*(1+Math.random()),size*(metal?.58:.23),size),
        size*.56,2.5+Math.random()*2.5,glass?.26:.38);
    });
    impact.shards.instanceColor.needsUpdate=true;
    impact.tyres=[];
    for(const side of [-1,1])for(const axle of car.axles) {
      const p=local(side*car.halfWidth,car.radius,axle);
      const v=local(side*(1.6+Math.random()*3),3+Math.random()*3,axle*.55).add(blast);
      impact.tyres.push(body(p,v,new T.Vector3(car.radius,car.radius*.72,car.radius),car.radius,5.3,.55));
    }
    impact.wheels.count=impact.tyres.length;
    impact.sparks=Array.from({length:SPARKS},()=>{
      const v=new T.Vector3().randomDirection().multiplyScalar(force*(.6+Math.random()*1.35));
      v.y=Math.abs(v.y)*.68+1;
      return {position:contact.clone(),velocity:v.addScaledVector(blast,.4),life:.19+Math.random()*.49};
    });
    impact.plumes=impact.smoke.map((sprite,i)=>{
      sprite.material.color.setHex(i<4?0x876f57:0x4b4a47);
      sprite.material.rotation=Math.random()*6;
      sprite.visible=false;
      return {origin:contact.clone().lerp(local(0,car.height*.7,0),Math.random()),drift:blast.clone().multiplyScalar(.14),
        delay:i*.052,life:2.1+Math.random()*1.9,scale:1+Math.random()*1.1};
    });
  }

  function updateBodies(mesh,bodies,age,dt) {
    const start=dt>0?Math.exp(-dt*.24):1;
    bodies.forEach((piece,index)=>{
      const {position,velocity,spin,rotation,scale,radius}=piece;
      if(age>=piece.life) {
        dummy.scale.setScalar(0);
      } else {
        velocity.y-=9.81*dt;
        velocity.x*=start;
        velocity.z*=start;
        position.addScaledVector(velocity,dt);
        if(position.y<radius+.05) {
          position.y=radius+.05;
          velocity.y=velocity.y<-.8?-velocity.y*piece.bounce:0;
          const friction=Math.exp(-dt*7);
          velocity.x*=friction;
          velocity.z*=friction;
          spin.multiplyScalar(friction);
        }
        rotation.set(rotation.x+spin.x*dt,rotation.y+spin.y*dt,rotation.z+spin.z*dt);
        dummy.scale.copy(scale).multiplyScalar(Math.min(1,(piece.life-age)*2));
      }
      dummy.position.copy(position);
      dummy.rotation.copy(rotation);
      dummy.updateMatrix();
      mesh.setMatrixAt(index,dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate=true;
  }

  function update(dt) {
    light.intensity=0;
    for(const effect of impacts) {
      if(!effect.group.visible)continue;
      effect.age+=dt;
      const {age}=effect;
      if(age>=5.4) {
        effect.group.visible=false;
        continue;
      }
      const flash=Math.max(0,1-age/.24)*105;
      if(flash>light.intensity) {
        light.intensity=flash;
        light.position.copy(effect.group.position).add(effect.contact);
      }
      updateBodies(effect.shards,effect.fragments,age,dt);
      updateBodies(effect.wheels,effect.tyres,age,dt);
      const {position,color}=effect.streaks.geometry.attributes;
      effect.streaks.visible=age<.68;
      if(effect.streaks.visible)effect.sparks.forEach((spark,i)=>{
        const p=spark.position,v=spark.velocity;
        v.y-=16*dt;
        p.addScaledVector(v,dt);
        if(p.y<.075){p.y=.075;v.y=Math.abs(v.y)*.42;v.x*=.79;v.z*=.79;}
        const fade=Math.max(0,1-age/spark.life);
        position.setXYZ(i*2,p.x,p.y,p.z);
        position.setXYZ(i*2+1,p.x-v.x*.025*fade,Math.max(.075,p.y-v.y*.025*fade),p.z-v.z*.025*fade);
        color.setXYZ(i*2,fade,fade*.64,fade*.24);
        color.setXYZ(i*2+1,fade*.44,fade*.12,0);
      });
      position.needsUpdate=color.needsUpdate=true;
      effect.smoke.forEach((sprite,i)=>{
        const plume=effect.plumes[i],time=age-plume.delay;
        sprite.visible=time>=0&&time<plume.life;
        if(!sprite.visible)return;
        const progress=time/plume.life;
        sprite.position.copy(plume.origin).addScaledVector(plume.drift,time);
        sprite.position.x+=Math.sin(i*2.4+time)*time*.41;
        sprite.position.y+=time*(.92+i%3*.24);
        sprite.position.z+=Math.cos(i*2.4+time)*time*.41;
        sprite.scale.setScalar(plume.scale*(.55+2.5*progress));
        sprite.material.opacity=Math.min(1,time*12)*(1-progress)**1.55*(i<4?.68:.80);
      });
    }
    if(light.intensity>0)reportFlash?.(root,light);
  }

  function reset() {
    light.intensity=0;
    for(const impact of impacts)impact.group.visible=false;
  }
  if(reportFlash) {
    const impact=createImpact();
    impact.group.visible=false;
    impacts.push(impact);
  }
  return {explode,update,reset};
}
