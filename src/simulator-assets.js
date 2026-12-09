import {DefaultLoadingManager,Cache} from './vendor/three.module.js';

const media=new Map();
export const billboardFiles=['orbit-earth','orbit-aurora','orbit-solar','orbit-galileo','orbit-daybreak','orbit-plasma'];
const audioPath='/assets/drive/engine.wav';
export function preparedAsset(path) {return media.get(path)??path;}

export async function prepareMedia(progress) {
 const files=billboardFiles.map(name=>'/assets/drive/billboards/'+name+'.mp4').concat(audioPath);
 await Promise.all(files.map(async path=>{
  if(!media.has(path)){
   const response=await fetch(path);
   if(!response.ok)throw Error('Could not download '+path);
   media.set(path,URL.createObjectURL(await response.blob()));
  }
  progress();
 }));
}

export function trackModelLoads() {
 Cache.enabled=true;
 const manager=DefaultLoadingManager;
 const previous=manager.onError;
 const failed=[];
 manager.onError=url=>{failed.push(url);previous?.(url);};
 return ()=>{
  manager.onError=previous;
  if(failed.length)throw Error('Could not load '+failed[0]);
 };
}
