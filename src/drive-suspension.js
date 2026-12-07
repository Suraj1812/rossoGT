// Linear spring/damper response in metres and radians. Short substeps keep the
// response consistent across the frame-rate range used by the driving loop.
function spring(axis,target,dt,frequency) {
 const count=Math.ceil(dt/.01);
 for(let i=0;i<count;i++){
  axis.velocity+=((target-axis.value)*frequency*frequency-1.54*frequency*axis.velocity)*dt/count;
  axis.value+=axis.velocity*dt/count;
 }
}
function roadHeight(x,z,amplitude) {
 return amplitude*(Math.sin(z*1.37+x*.47)*.55+Math.cos(x*2.73-z*.81)*.31+Math.sin(x*4.11+z*3.23)*.14);
}
export function createSuspension(){
 const axis=()=>({value:0,velocity:0});
 return {pitch:axis(),roll:axis(),heave:axis(),heights:[0,0,0,0]};
}
export function stepSuspension(s,state,acceleration,onRoad,dt){
 const span=(state.spec?.wheelbase??2.7)/2,track=.8;
 const sin=Math.sin(state.heading),cos=Math.cos(state.heading);
 for(let i=0;i<4;i++){
  const x=i%2?-track:track,z=i<2?span:-span;
  s.heights[i]=roadHeight(state.x+x*cos+z*sin,state.z-x*sin+z*cos,onRoad?.006:.038);
 }
 const [fl,fr,rl,rr]=s.heights;
 const longitudinal=Math.max(-16,Math.min(12,acceleration));
 const lateral=Math.max(-11,Math.min(11,(state.yawRate??0)*state.speed));
 spring(s.heave,(fl+fr+rl+rr)/4,dt,14);
 spring(s.pitch,(rl+rr-fl-fr)/(4*span)-longitudinal*.0024,dt,12);
 spring(s.roll,(fl+rl-fr-rr)/(4*track)+lateral*.0038,dt,13);
}
