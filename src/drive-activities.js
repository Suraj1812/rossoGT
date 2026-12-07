const courses={
 sprint:{spacing:[160,220,190,250],radius:10},
 shuttle:{spacing:[130,340],radius:7},
 precision:{spacing:[100,145,120],radius:4}
};
export function startActivity(mode,park,state,leftHand=false) {
 const course=courses[mode];
 if(!course)return null;
 const route=park.route,length=route.getLength(),samples=route.getSpacedPoints(Math.ceil(length/10));
 let nearest=0,best=Infinity;
 samples.forEach((point,i)=>{
  const distance=(point.x-state.x)**2+(point.z-state.z)**2;
  if(distance<best){best=distance;nearest=i;}
 });
 let along=length*nearest/(samples.length-1);
 const tangent=route.getTangentAt(along/length);
 let direction=tangent.x*Math.sin(state.heading)+tangent.z*Math.cos(state.heading)>=0?1:-1;
 const points=course.spacing.map(spacing=>{
  if(!route.closed&&(along+spacing*direction>length-10||along+spacing*direction<10))direction*=-1;
  along=(along+direction*spacing+length)%length;
  const t=along/length,p=route.getPointAt(t),d=route.getTangentAt(t);
  const lane=(leftHand?1:-1)*direction*(mode==='sprint'?4.5:6.7);
  p.x+=d.z*lane;p.z-=d.x*lane;
  return p;
 });
 if(mode==='shuttle'&&park.shuttleStops?.length>=2) {
  const stops=park.shuttleStops;
  let pickup=0;
  for(let i=1;i<stops.length;i++) {
   if(Math.hypot(stops[i].x-state.x,stops[i].z-state.z)<Math.hypot(stops[pickup].x-state.x,stops[pickup].z-state.z))pickup=i;
  }
  const next=pickup+direction;
  points.splice(0,points.length,stops[pickup],stops[next]??stops[pickup-direction]);
 }
 return {mode,points,index:0,elapsed:0,penalty:0,hold:0,radius:mode==='shuttle'&&park.shuttleStops?.length>=2?2.6:course.radius,comfort:100,complete:false,message:''};
}
export function advanceActivity(run,state,dt,acceleration,impact) {
 if(!run||run.complete)return;
 run.elapsed+=dt;
 if(impact){
  if(run.mode==='sprint')run.penalty+=3;
  run.comfort=Math.max(0,run.comfort-15);
 }
 const target=run.points[run.index],distance=Math.hypot(target.x-state.x,target.z-state.z);
 const label=run.mode==='sprint'?'Gate':run.mode==='precision'?'Stop':run.index===0?'Pick up passenger':'Drop off passenger';
 const stopped=Math.abs(state.speed)<.45;
 const inside=distance<=run.radius;
 if(run.mode==='shuttle'&&run.index>0) {
  const strain=Math.max(0,Math.abs(acceleration)-3.5)+Math.max(0,Math.abs((state.yawRate??0)*state.speed)-3);
  run.comfort=Math.max(0,run.comfort-strain*dt*.5);
 }
 run.hold=inside&&stopped?run.hold+dt:0;
 const holdTime=run.mode==='shuttle'?2:1;
 run.message=label+' '+(run.index+1)+'/'+run.points.length+' · '+Math.round(distance)+' m';
 if(run.mode==='sprint')run.message+=' · '+(run.elapsed+run.penalty).toFixed(1)+' s';
 else if(inside)run.message+=stopped?' · Hold '+Math.max(0,holdTime-run.hold).toFixed(1)+' s':' · Brake to a stop';
 else if(run.mode==='shuttle'&&run.index)run.message+=' · Comfort '+Math.round(run.comfort)+'%';
 if(!inside||(run.mode!=='sprint'&&run.hold<holdTime))return;
 if(run.mode==='precision')run.penalty+=distance;
 run.hold=0;
 if(++run.index<run.points.length)return;
 run.complete=true;
 if(run.mode==='shuttle')run.message='Passenger delivered · Comfort '+Math.round(run.comfort)+'%';
 if(run.mode==='sprint')run.message='Sprint finished · '+(run.elapsed+run.penalty).toFixed(1)+' s including '+run.penalty+' s penalty';
 if(run.mode==='precision')run.message='Stops complete · Average error '+(run.penalty/run.points.length).toFixed(1)+' m';
}
