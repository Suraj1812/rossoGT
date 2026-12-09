import * as T from './vendor/three.module.js';

const surfaceNoise = /* glsl */`
float surfaceHash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float surfaceNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = smoothstep(0., 1., fract(p));
  return mix(mix(surfaceHash(i), surfaceHash(i + vec2(1., 0.)), f.x),
    mix(surfaceHash(i + vec2(0., 1.)), surfaceHash(i + 1.), f.x), f.y);
}
`;

export function createAsphalt(map, normalMap) {
  const material = new T.MeshStandardMaterial({map,normalMap,color:0x969899,roughness:.88});
  const wet = {value:0};
  material.normalScale.setScalar(.53);
  material.onBeforeCompile = shader => {
    shader.uniforms.wetRoad = wet;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 surfacePosition;')
      .replace('#include <uv_vertex>', /* glsl */`
        #include <uv_vertex>
        surfacePosition = (modelMatrix * vec4(position, 1.)).xz;
        // Road ribbons, turnarounds and service lots share the same metres per tile.
        vMapUv = surfacePosition / 8.;
        vNormalMapUv = vMapUv;
      `);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 surfacePosition;\nuniform float wetRoad;\n' + surfaceNoise)
      .replace('#include <map_fragment>', /* glsl */`
        #include <map_fragment>
        float aging = surfaceNoise(surfacePosition * .075);
        float repair = smoothstep(.65, .82, surfaceNoise(surfacePosition * vec2(.73, .29)));
        float runoff = smoothstep(.33, .66, surfaceNoise(surfacePosition * .38));
        diffuseColor.rgb *= (mix(.83, 1.18, aging) - repair * .20) * mix(1., .68, wetRoad);
      `)
      .replace('#include <roughnessmap_fragment>', /* glsl */`
        #include <roughnessmap_fragment>
        roughnessFactor = mix(.78 + aging * .19, mix(.22, .48, runoff), wetRoad);
      `);
  };
  return {
    material,
    setRain(raining) {
      wet.value = Number(raining);
      material.normalScale.setScalar(raining ? .29 : .53);
    }
  };
}

export function createVerge(color, kind, maps={}) {
  const material = new T.MeshStandardMaterial({color,roughness:.94,...maps});
  if(maps.normalMap)material.normalScale.setScalar(.53);
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vergeUv;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvergeUv = uv;');
    const joints = kind !== 'concrete' || maps.map ? '' : /* glsl */`
      float slab = surfaceHash(vec2(floor(vergeUv.y / 1.85), floor(vergeUv.x / 1.4)));
      vec2 joint = abs(fract(vergeUv / vec2(1.4, 1.85) + .5) - .5);
      vec2 aa = fwidth(vergeUv) / vec2(1.4, 1.85);
      vec2 seams = 1. - smoothstep(vec2(.008), vec2(.012) + aa, joint);
      finish *= mix(.84, 1.12, slab) * (1. - max(seams.x, seams.y) * .37);
    `;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vergeUv;\n' + surfaceNoise)
      .replace('#include <color_fragment>', /* glsl */`
        #include <color_fragment>
        float grain = surfaceNoise(vergeUv * 74.);
        grain = mix(grain, .5, smoothstep(.2, 1.5, length(fwidth(vergeUv * 74.))));
        float finish = ${kind === 'plaster'
          ? 'mix(.85, 1.09, grain) * mix(.86, 1.06, surfaceNoise(vergeUv * 1.2))'
          : 'mix(.69, 1.19, grain) * mix(.74, 1.10, surfaceNoise(vergeUv * 2.4))'};
        ${joints}
        ${maps.map ? 'finish=mix(1.,finish,.42);' : ''}
        ${kind === 'field' ? `
          float furrow=sin(vergeUv.x * 5.2 + surfaceNoise(vergeUv.yx*.039)*.31);
          float rowDetail=1.-smoothstep(.7,2.8,fwidth(vergeUv.x)*5.2);
          finish*=mix(.96,.86+furrow*.20,rowDetail)*mix(.76,1.16,surfaceNoise(vergeUv*.081));
        ` : ''}
        diffuseColor.rgb *= finish;
      `);
  };
  material.customProgramCacheKey = () => 'verge-' + kind + Boolean(maps.map);
  return material;
}
