import test from 'node:test';
import assert from 'node:assert/strict';
import {startActivity,advanceActivity} from '../src/drive-activities.js';
import {makeDriveRoute} from '../src/drive-routes.js';

for(const mode of ['sprint','shuttle','precision'])test(mode+' guides the player through all stops in order',()=>{
 const {curve,profile}=makeDriveRoute('india');
 const player={...curve.getPointAt(profile.start),heading:0,speed:15};
 const activity=startActivity(mode,{route:curve},player,true);
 for(const point of activity.points){
  Object.assign(player,{x:point.x,z:point.z,speed:15});
  const previous=activity.index;
  advanceActivity(activity,player,.05,0,true);
  if(mode!=='sprint'){
   assert.equal(activity.index,previous);
   player.speed=0;
   for(let i=0;i<45&&activity.index===previous;i++)advanceActivity(activity,player,.05,0,false);
  }
  assert.equal(activity.index,previous+1);
 }
 assert.equal(activity.complete,true);
 if(mode==='sprint')assert.equal(activity.penalty,12);
 if(mode==='precision')assert.equal(activity.penalty,0);
 if(mode==='shuttle')assert.ok(activity.comfort<100);
});
