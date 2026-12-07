import {driveSpecs} from './drive-specs.js';

export function stepVehicle(state,input,delta,onRoad,traction=1) {
  const dt=Math.min(Math.max(delta,0),.05);
  // Cars face +Z; the driver's right is -X.
  const target=input.steer??input.left-input.right;
  const steeringLimit=.52/(1+Math.pow(Math.abs(state.speed)/15,1.5));
  const steeringTarget=Math.max(-1,Math.min(1,target))*steeringLimit;
  state.steering+=(steeringTarget-state.steering)*(1-Math.exp(-dt*(target===0?9:6)));
  const grip=(onRoad?1:.55)*traction;
  const throttle=input.brake?0:input.forward-input.reverse;
  const direction=Math.sign(state.speed);
  const spec = state.spec ?? driveSpecs.ferrari;
  const topSpeed = spec.topKmh / 3.6;
  const speedFraction = Math.min(1, Math.abs(state.speed) / topSpeed);
  const resistance = direction * (.38 + state.speed ** 2 * .00012 + (onRoad ? 0 : 3.7));
  const reversing=throttle!==0&&direction!==0&&Math.sign(throttle)!==direction;
  // Available wheel force drops as the transmission shifts into taller gears.
  const engineForce = spec.launchAcceleration / (1 + 3.2 * speedFraction ** 2);
  const acceleration=throttle*(reversing?13:engineForce)*grip-resistance;
  let nextSpeed=state.speed+acceleration*dt;
  if(input.brake) {
    nextSpeed=Math.sign(nextSpeed)*Math.max(0,Math.abs(nextSpeed)-13.5*grip*dt);
  } else if(throttle===0&&direction!==0&&Math.sign(nextSpeed)!==direction)nextSpeed=0;
  // Scrub speed progressively when a fast car crosses the verge.
  const surfaceLimit=onRoad?topSpeed:Math.max(12,state.speed-6.5*dt);
  state.speed=Math.max(-7,Math.min(surfaceLimit,nextSpeed));
  if(Math.abs(state.speed)<.035&&throttle===0)state.speed=0;
  const requestedYaw=state.speed/(spec.wheelbase??2.8)*Math.tan(state.steering);
  // Braking and cornering share the available tyre grip.
  const longitudinalLoad=input.brake?.78:Math.min(.6,Math.abs(throttle*engineForce)/16);
  const lateralLimit=8.5*grip*Math.sqrt(1-longitudinalLoad**2)/Math.max(3,Math.abs(state.speed));
  const desiredYaw=Math.max(-lateralLimit,Math.min(lateralLimit,requestedYaw));
  const response=1-Math.exp(-dt*grip*(8+8/(1+Math.abs(state.speed)*.12)));
  state.yawRate=Math.max(-lateralLimit,Math.min(lateralLimit,(state.yawRate??0)+(desiredYaw-(state.yawRate??0))*response));
  if(Math.abs(state.speed)<.035)state.yawRate=0;
  state.heading+=state.yawRate*dt;
  state.x+=Math.sin(state.heading)*state.speed*dt;
  state.z+=Math.cos(state.heading)*state.speed*dt;
  state.wheelRotation+=state.speed*dt/.37;
  return state;
}

// Probe both sides of the incoming path. A shallow contact can carry the
// tangential component along a barrier. A blocked nose loses forward speed.
export function resolveSceneryContact(state,previous,blocked) {
 const dx=state.x-previous.x,dz=state.z-previous.z,travel=Math.hypot(dx,dz);
 state.x=previous.x;state.z=previous.z;
 if(travel>.0001&&Math.abs(state.speed)>2) {
  const incoming=Math.atan2(dx,dz),probe=Math.max(.55,travel);
  for(let degrees=8;degrees<=40;degrees+=8)for(const sign of [-1,1]) {
   const deflection=sign*degrees*Math.PI/180,angle=incoming+deflection;
   const x=Math.sin(angle),z=Math.cos(angle),retained=Math.cos(deflection)*.96;
   const endX=state.x+x*travel*retained,endZ=state.z+z*travel*retained;
   if(blocked(state.x+x*probe,state.z+z*probe)||blocked(endX,endZ))continue;
   state.x=endX;state.z=endZ;
   state.heading+=deflection;
   state.speed*=retained;
   state.yawRate=0;
   return;
  }
 }
 state.speed=0;state.yawRate=0;
}
