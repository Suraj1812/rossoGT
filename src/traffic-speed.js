// A moving leader contributes its own braking distance. Reserve a reaction
// interval before solving for the speed that can stop in the available gap.
export function approachSpeed(clearance,leadSpeed=0) {
 const brake=4.8,reaction=.8;
 return Math.max(0,Math.sqrt((brake*reaction)**2+leadSpeed**2+2*brake*Math.max(0,clearance))-brake*reaction);
}
