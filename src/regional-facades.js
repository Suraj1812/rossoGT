import {MeshStandardMaterial} from './vendor/three.module.js';

export const newYorkBuildings=[
 {name:'brownstone',atlas:'brick',color:0xa57961,trim:0xa78b75,width:17,depth:17,floors:[3,5],floor:3.2,base:1.1,roof:'cornice'},
 {name:'brick-loft',atlas:'brick',color:0xe8c7a4,trim:0xac9276,width:25,depth:27,floors:[5,9],floor:3.8,base:3.8,roof:'water-tower'},
 {name:'limestone-apartments',atlas:'stone',color:0xe1d1b5,trim:0xc0b5a2,width:24,depth:28,floors:[5,11],floor:3.1,base:3.7,roof:'cornice'},
 {name:'glass-office',color:0x557381,trim:0x52606b,width:25,depth:26,floors:[10,19],floor:3.45,base:4.4,roof:'setback'},
 {name:'setback-tower',atlas:'stone',color:0xd9c8ab,trim:0x9d8b74,width:27,depth:31,floors:[8,15],floor:3.4,base:4.6,roof:'setback'},
 {name:'concrete-midrise',atlas:'concrete',color:0xced1ca,trim:0x969786,width:23,depth:29,floors:[4,8],floor:3.3,base:3.2,roof:'mechanical'}
];

export function atlasFacade(map,type,color,night,normalMap) {
 const [u,v]={brick:[0,.5],concrete:[.5,.5],stucco:[0,0],stone:[.5,0]}[type];
 const material=new MeshStandardMaterial({map,color,normalMap,roughness:.86});
 if(normalMap)material.normalScale.setScalar(.32);
 material.onBeforeCompile=shader=>{
  shader.uniforms.nightWindows=night;
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>','#include <common>\nuniform float nightWindows;')
   .replace('#include <map_fragment>',`#ifdef USE_MAP
    vec2 facadeUv=fract(vMapUv)*.495+vec2(${u+.0025},${v+.0025});
    diffuseColor*=textureGrad(map,facadeUv,dFdx(vMapUv)*.495,dFdy(vMapUv)*.495);
  #endif`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    vec2 grid=vMapUv*vec2(4.,4.);
    vec2 glassCell=fract(grid);
    float windowLight=step(.74,fract(sin(dot(floor(grid),vec2(12.917,68.517)))*18731.7));
    float mask=smoothstep(.23,.31,glassCell.x)*(1.-smoothstep(.67,.75,glassCell.x));
    mask*=smoothstep(.30,.35,glassCell.y)*(1.-smoothstep(.68,.76,glassCell.y));
    float pane=1.-smoothstep(.10,.24,dot(diffuseColor.rgb,vec3(.28,.52,.20)));
    totalEmissiveRadiance+=vec3(.52,.29,.115)*mask*pane*windowLight*nightWindows;
   `);
 };
 material.customProgramCacheKey=()=>type+'-facade';
 return material;
}

export function curtainWall(night) {
 const material=new MeshStandardMaterial({color:0x7d97a3,roughness:.29,metalness:.52,envMapIntensity:.85});
 material.onBeforeCompile=shader=>{
  shader.uniforms.nightWindows=night;
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nvarying vec2 panelUv;')
   .replace('#include <uv_vertex>','#include <uv_vertex>\npanelUv=uv;');
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>','#include <common>\nvarying vec2 panelUv;\nuniform float nightWindows;')
   .replace('#include <color_fragment>',`#include <color_fragment>
    vec2 aa=max(fwidth(panelUv),vec2(.0001));
    vec2 frame=abs(fract(panelUv+.5)-.5);
    float panes=smoothstep(.021,.021+aa.x,frame.x)*smoothstep(.048,.048+aa.y,frame.y);
    float blind=fract(sin(dot(floor(panelUv),vec2(84.41,47.87)))*27466.73);
    float spandrel=smoothstep(.69,.71+aa.y,fract(panelUv.y));
    vec3 glazing=mix(diffuseColor.rgb*.38,diffuseColor.rgb*.91,blind);
    diffuseColor.rgb=mix(vec3(.10,.12,.13),glazing*(1.-spandrel*.57),panes);
   `)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.62,.20,panes*(1.-spandrel*.65));')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.44,.34,.20)*panes*(1.-spandrel)*step(.76,blind)*nightWindows;');
 };
 return material;
}
