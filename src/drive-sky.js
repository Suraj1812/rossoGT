import {BackSide,BoxGeometry,Mesh,ShaderMaterial} from './vendor/three.module.js';

const atmosphere = /* glsl */`
varying vec3 skyRay;
uniform vec3 sunDirection;
uniform float overcast;
uniform float nightSky;
uniform float cloudTime;
uniform int cloudOctaves;

float hashCloud(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float cloudNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hashCloud(cell), hashCloud(cell + vec2(1., 0.)), f.x),
    mix(hashCloud(cell + vec2(0., 1.)), hashCloud(cell + 1.), f.x), f.y);
}

float cloudMass(vec2 p) {
  float mass = cloudNoise(p) * .57 + cloudNoise(p * 2.07 + 17.) * .27;
  return mass + cloudNoise(p * 4.23 - 13.) * .11;
}

vec3 daylightClouds(vec3 view, vec3 sky, vec3 sun, float alignment) {
  float horizon = smoothstep(.015, .13, view.y);
  vec3 ground = mix(vec3(.11, .10, .078), vec3(.40, .51, .59), smoothstep(-.44, 0., view.y));
  if (view.y <= .015) return mix(sky, ground, 1. - smoothstep(-.024, .015, view.y));

  // Sample broad masses on a horizontal layer and use a sunward sample to shade their edges.
  vec2 uv = view.xz * (1.75 / (view.y + .13)) + vec2(12.4 + cloudTime, 9.8);
  uv += vec2(cloudNoise(uv * 1.51), cloudNoise(uv * 1.38 + 23.)) * .2;
  float body = cloudMass(uv);
  float threshold = mix(.535, .27, overcast);
  float density = body + cloudNoise(uv * 9.1) * .092;
  if (cloudOctaves >= 5) density += cloudNoise(uv * 19.3) * .036;
  if (cloudOctaves >= 6) density += cloudNoise(uv * 39.1) * .014;
  float coverage = smoothstep(threshold, threshold + .115, density) * horizon;
  float shade = smoothstep(threshold - .015, threshold + .22, cloudMass(uv + sun.xz * .21));
  vec3 cloud = mix(vec3(1.38, 1.26, 1.13), vec3(.34, .41, .53), shade);
  float rim = exp2(-33. * max(0., 1. - alignment)) * (1. - shade);
  cloud += vec3(.72, .55, .38) * rim * (1. - overcast);
  cloud = mix(cloud, vec3(.23, .28, .33) * (1.15 - .44 * shade), overcast);
  float veil = smoothstep(.59, .81, cloudNoise(uv * .66 + 11.) * .7 + cloudNoise(uv * 3.1) * .3);
  sky = mix(sky, mix(vec3(.66, .73, .80), vec3(.29, .35, .41), overcast), veil * .32 * horizon);
  return mix(sky, cloud, coverage);
}
void main() {
  vec3 direction = normalize(skyRay);
  float elevation = max(0., direction.y);
  float alignment = dot(direction, sunDirection);
  float sunDistance = max(0., 1. - alignment);
  float skyDepth = 1. - exp2(-elevation * 5.4);
  vec3 horizon = mix(vec3(.49, .65, .81), vec3(.46, .54, .61), overcast);
  vec3 zenith = mix(vec3(.063, .224, .56), vec3(.23, .31, .43), overcast);
  vec3 day = mix(horizon, zenith, skyDepth);

  // Keep the sun's photosphere sharp under its wider atmospheric glare.
  float pixel = clamp(fwidth(alignment), .000001, .000024);
  float disc = 1. - smoothstep(.000023 - pixel, .000023 + pixel, sunDistance);
  vec3 sunlight = vec3(1., .75, .46);
  float glare = .38 * exp2(-sunDistance * 48.) + 1.65 * exp2(-sunDistance * 520.);
  day += sunlight * (disc * 36. + glare) * (1. - overcast);
  vec3 color = nightSky > .5
    ? mix(vec3(.008, .014, .024), vec3(.018, .029, .050), exp2(-abs(direction.y) * 6.))
    : daylightClouds(direction, day, sunDirection, alignment);
  gl_FragColor = vec4(color, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export function createDriveSky(direction) {
  const sky = new Mesh(new BoxGeometry(1,1,1),new ShaderMaterial({
    side:BackSide,depthWrite:false,
    uniforms:{
      sunDirection:{value:direction.clone().normalize()},
      overcast:{value:0},nightSky:{value:0},cloudTime:{value:0},cloudOctaves:{value:6}
    },
    vertexShader: /* glsl */`
      varying vec3 skyRay;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.);
        skyRay = worldPosition.xyz - cameraPosition;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_Position.z = gl_Position.w;
      }
    `,
    fragmentShader:atmosphere
  }));
  sky.scale.setScalar(10000);
  sky.frustumCulled = false;
  return sky;
}

export function setSkyWeather(sky, night, raining) {
  const {uniforms} = sky.material;
  uniforms.overcast.value = Number(raining);
  uniforms.nightSky.value = Number(night);
}
