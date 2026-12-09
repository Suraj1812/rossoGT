import {CatmullRomCurve3,CubicBezierCurve3,CurvePath,Vector3} from './vendor/three.module.js';
import {driveRoutes,makeDriveRoute} from './drive-routes.js';
import {createRoadNetwork} from './road-network.js';

const districts=[
 ['newyork','Westside',0],
 ['japan','Sakura District',420],
 ['india','Market Plains',-620],
 ['germany','Alpine Corridor',560]
];
const links=[
 {name:'Harbor River Crossing',length:1370,river:true},
 {name:'Frontier Road',length:1620,base:true},
 {name:'Foothill Parkway',length:1380}
];

export function districtProfile(id,{startConnected,endConnected}) {
 return {...driveRoutes[id],leftHand:false,startConnected,endConnected};
}

function connect(a,b) {
 const from=a.curve.getPointAt(1),to=b.curve.getPointAt(0);
 const startDirection=a.curve.getTangentAt(1),endDirection=b.curve.getTangentAt(0);
 const handle=(to.z-from.z)*.39;
 return new CubicBezierCurve3(from,from.clone().addScaledVector(startDirection,handle),
  to.clone().addScaledVector(endDirection,-handle),to);
}

class WorldRoute extends CurvePath {
 // CurvePath already evaluates its children by distance.
 getPointAt(t,target) {
  const point=this.getPoint(t);
  return target?target.copy(point):point;
 }
 getTangentAt(t,target) {return this.getTangent(t,target);}
}

export function createWorldLayout() {
 const route=new WorldRoute(),zones=[],mapRoads=[],landmarks=[];
 let previous;
 for(const [index,[id,name,x]] of districts.entries()) {
  const {curve:local}=makeDriveRoute(id);
  const startConnected=index>0,endConnected=index<districts.length-1;
  const profile=districtProfile(id,{startConnected,endConnected});
  const z=startConnected?previous.endZ+links[index-1].length-local.getPointAt(0).z:0;
  const offset=new Vector3(x,0,z);
  const curve=new CatmullRomCurve3(local.points.map(p=>p.clone().add(offset)),false,'centripetal');
  curve.arcLengthDivisions=local.arcLengthDivisions;
  const district={id,name,curve,offset,startConnected,endConnected,profile,
   startZ:curve.getPointAt(0).z,endZ:curve.getPointAt(1).z};
  if(previous) {
   const connection=connect(previous,district);
   const link={...links[index-1],id:'link-'+index,curve:connection,startZ:previous.endZ,endZ:district.startZ};
   link.middle=connection.getPointAt(.49);
   if(link.river)landmarks.push({id:'bridge',name:'Harbor River Bridge',icon:'bridge',point:link.middle.clone()});
   if(link.base) {
    const entrance=connection.getPointAt(.61);
    link.basePoint=new Vector3(entrance.x+98,0,entrance.z);
    link.baseEntrance=entrance;
    landmarks.push({id:'base',name:'Frontier Army Base',icon:'base',point:link.basePoint.clone().add(new Vector3(-54,0,-13))});
    mapRoads.push({points:[entrance.clone(),link.basePoint.clone()],halfWidth:5});
   }
   route.add(connection);zones.push(link);
  }
  zones.push(district);route.add(curve);
  const network=createRoadNetwork(curve,profile);
  mapRoads.push(...network.roads);
  landmarks.push({id,name,icon:profile.icon,point:curve.getPointAt(Math.max(.07,profile.start))});
  if(id==='newyork')landmarks.push({id:'times-square',name:'Times Square',icon:'city',
   point:curve.getPointAt(460/curve.getLength())});
  previous=district;
 }
 return {route,zones,mapRoads,landmarks,length:route.getLength()};
}
