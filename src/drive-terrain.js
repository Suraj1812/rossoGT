import {Color,MathUtils,Mesh,PlaneGeometry} from './vendor/three.module.js';

const profiles={
 india:{clear:233,relief:1.16,color:0x998b67,stone:0x938573},
 japan:{clear:337,relief:1.48,color:0x87926f,stone:0x81797a},
 germany:{clear:220,relief:.82,color:0x9ba778,stone:0x8b8b7b},
 newyork:{clear:Infinity,relief:0,color:0x8c9980,stone:0x898983}
};

function hash(x,z) {
 const bits=Math.imul(x,0x7feb352d)^Math.imul(z,0x846ca68b);
 return (Math.imul(bits^(bits>>>15),0x2c1b3c6d)>>>0)/4294967296;
}

function noise(x,z) {
 const i=Math.floor(x),j=Math.floor(z);
 const u=MathUtils.smoothstep(x-i,0,1),v=MathUtils.smoothstep(z-j,0,1);
 return MathUtils.lerp(MathUtils.lerp(hash(i,j),hash(i+1,j),u),
  MathUtils.lerp(hash(i,j+1),hash(i+1,j+1),u),v);
}

function terrainSurface(material,profile,rockMap) {
 const tint=new Color(profile.stone);
 material.onBeforeCompile=shader=>{
  shader.uniforms.rockTint={value:tint};
  shader.uniforms.rockMap={value:rockMap};
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nvarying vec3 groundPosition;\nvarying float groundSlope;')
   .replace('#include <worldpos_vertex>',`
    #include <worldpos_vertex>
    groundPosition=(modelMatrix*vec4(transformed,1.)).xyz;
    groundSlope=1.-abs(normalize(mat3(modelMatrix)*objectNormal).y);
   `);
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>',`#include <common>
    uniform vec3 rockTint;
    uniform sampler2D rockMap;
    varying vec3 groundPosition;
    varying float groundSlope;
    float groundVariation(vec2 p) {
      vec2 cell=floor(p),f=smoothstep(0.,1.,fract(p));
      vec4 h=fract(sin(vec4(dot(cell,vec2(27.19,59.17)))+vec4(0.,27.19,59.17,86.36))*16273.819);
      return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
    }`)
   .replace('#include <map_fragment>',`#include <map_fragment>
    vec2 field=groundPosition.xz;
    float vegetation=groundVariation(field*.010)+groundVariation(field*.044)*.38;
    float strata=groundVariation(vec2(field.x*.012+field.y*.005,groundPosition.y*.23));
    diffuseColor.rgb*=mix(vec3(.78,.83,.74),vec3(1.16,1.09,.91),vegetation*.7);
    float exposed=smoothstep(.11,.31,groundSlope+(strata-.5)*.15)*smoothstep(10.,50.,groundPosition.y);
    ${rockMap ? `vec3 rock=texture2D(rockMap,vec2(field.x+field.y*.44,groundPosition.y)*.22).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,rockTint*mix(vec3(.38),rock,.78)*mix(.64,1.12,strata),exposed*.88);` : ''}

   `);
 };
 material.customProgramCacheKey=()=>rockMap?'terrain-rock':'terrain-plain';
}

export function addRegionalTerrain(root,theme,samples,material,rockMap,{startConnected=false,endConnected=false}={}) {
 const profile=profiles[theme];
 material.color.setHex(profile.color);
 terrainSurface(material,profile,rockMap);
 const start=samples[0].z,end=samples.at(-1).z;
 function centerAt(z) {
  let low=0,high=samples.length-1;
  while(high-low>1) {
   const mid=(low+high)>>1;
   if(z<samples[mid].z)high=mid;else low=mid;
  }
  const a=samples[low],b=samples[high];
  return MathUtils.lerp(a.x,b.x,MathUtils.clamp((z-a.z)/(b.z-a.z),0,1));
 }
 function heightAt(x,z,center=centerAt(z)) {
  const distance=Math.abs(x-center);
  if(distance<=profile.clear)return 0;
  const foothill=MathUtils.smoothstep(distance,profile.clear,profile.clear+350);
  const w=x*.0031+noise(z*.002,x*.001)*.85,v=z*.0027;
  const spine=1-Math.abs(2*noise(w,v)-1);
  const ravines=.67*noise(w*2.44+12,v*2.32)+.25*noise(w*5.3,v*4.8)+.08*noise(w*12.3,v*11.2);
  const crest=24+140*spine**2+100*ravines;
  const range=1-.42*MathUtils.smoothstep(distance,980,2200);
  const fadeIn=startConnected?MathUtils.smoothstep(z,start,start+475):1;
  const fadeOut=endConnected?1-MathUtils.smoothstep(z,end-475,end):1;
  return foothill*profile.relief*range*crest*(.54+.46*noise(x*.001,z*.0009))*fadeIn*fadeOut;
 }
 const flat=profile.relief===0;
 const south=start-(startConnected?0:1700),north=end+(endConnected?0:1700);
 const rowCount=Math.ceil((north-south)/(flat?72:21));
 const rowStep=(north-south)/rowCount,halfWidth=2350,columns=flat?36:192;
 const step=halfWidth*2/columns;
 for(let first=0;first<rowCount;first+=60) {
  const rows=Math.min(60,rowCount-first);
  const geometry=new PlaneGeometry(halfWidth*2,rows*rowStep,columns,rows);
  geometry.rotateX(-Math.PI/2);
  const position=geometry.attributes.position,uv=geometry.attributes.uv,normal=geometry.attributes.normal;
  const originZ=south+(first+rows/2)*rowStep;
  const stride=columns+3,heights=new Float32Array((rows+3)*stride);
  if(!flat)for(let row=-1;row<=rows+1;row++) {
   const z=south+(first+row)*rowStep,center=centerAt(z);
   for(let col=-1;col<=columns+1;col++)
    heights[(row+1)*stride+col+1]=heightAt((col-columns/2)*step,z,center);
  }
  for(let row=0;row<=rows;row++) {
   const z=south+(first+row)*rowStep;
   for(let col=0;col<=columns;col++) {
    const i=row*(columns+1)+col,x=(col-columns/2)*step,k=(row+1)*stride+col+1;
    position.setXYZ(i,x,heights[k],z-originZ);
    uv.setXY(i,x/9,z/9);
    const nx=(heights[k-1]-heights[k+1])/(step*2);
    const nz=(heights[k-stride]-heights[k+stride])/(rowStep*2);
    const length=Math.hypot(nx,1,nz);
    normal.setXYZ(i,nx/length,1/length,nz/length);
   }
  }
  const ground=new Mesh(geometry,material);
  ground.name='regional-terrain';
  ground.position.set(0,-.025,originZ);
  ground.receiveShadow=true;
  root.add(ground);
 }
 return heightAt;
}
