// What every material shares: the picture of grain, the light the sabers give off, and the way a
// colour is turned into what the display shows.
import * as THREE from 'three';
import { HANDS } from './colors.js';

const SIZE = 512;

// Seamless noise. Red: soft clouds. Green: fine grain. Blue: long streaks along x. Alpha: pores.
function makeNoise() {
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const layer = (nx, ny) => {
    const g = Float32Array.from({ length: nx * ny }, rnd);
    return (u, v) => {
      const x = u * nx, y = v * ny;
      const i = Math.floor(x), j = Math.floor(y);
      let a = x - i, b = y - j;
      a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
      const at = (p, q) => g[(q % ny) * nx + (p % nx)];
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
    };
  };
  const soft = [[4, 4], [8, 8], [16, 16], [32, 32], [64, 64]].map(([a, b]) => layer(a, b));
  const fine = [[128, 128], [256, 256]].map(([a, b]) => layer(a, b));
  const long = [[2, 32], [4, 64], [8, 128], [16, 256]].map(([a, b]) => layer(a, b));
  const d = new Uint8Array(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const u = x / SIZE, v = y / SIZE;
      let s = 0, k = 0.5, sum = 0;
      for (const f of soft) { s += f(u, v) * k; sum += k; k *= 0.55; }
      const i = (y * SIZE + x) * 4;
      d[i] = 255 * Math.min(1, Math.max(0, (s / sum - 0.5) * 1.7 + 0.5));
      d[i + 1] = 255 * (fine[0](u, v) * 0.5 + fine[1](u, v) * 0.5);
      let l = 0; k = 0.5; sum = 0;
      for (const f of long) { l += f(u, v) * k; sum += k; k *= 0.8; }
      d[i + 2] = (255 * l) / sum;
      d[i + 3] = 0;
    }
  }
  // Pores: small round pits, as in cast concrete.
  for (let n = 0; n < 420; n++) {
    const cx = rnd() * SIZE, cy = rnd() * SIZE, r = 0.8 + rnd() ** 4 * 3.2;
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) {
      const a = Math.max(0, Math.min(1, r - Math.hypot(x, y) + 0.5));
      const i = (((Math.floor(cy) + y + SIZE) % SIZE) * SIZE + ((Math.floor(cx) + x + SIZE) % SIZE)) * 4 + 3;
      d[i] = Math.max(d[i], a * 255);
    }
  }
  const t = new THREE.DataTexture(d, SIZE, SIZE, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

export const PROBE = new THREE.WebGLCubeRenderTarget(512, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });

// One set of values, handed to every material by reference.
export const U = {
  noise: { value: makeNoise() },
  time: { value: 0 },
  hands: { value: HANDS },
  blade: { value: [0, 1, 2, 3].map(() => new THREE.Vector3(0, -9, 0)) }, // hilt and tip, left then right
  bladeOn: { value: new THREE.Vector2() },
  sideL: { value: new THREE.Color() }, // light of the place as seen in reflections
  sideR: { value: new THREE.Color() },
  back: { value: new THREE.Color() },
  over: { value: new THREE.Color() },
  probe: { value: PROBE.texture },
};

export const COMMON = /* glsl */ `
  uniform sampler2D noise;
  uniform float time;
  uniform vec3 hands[2];
  uniform vec3 blade[4];
  uniform vec2 bladeOn;
  uniform vec3 sideL; uniform vec3 sideR; uniform vec3 back;

  // Light that both sabers throw on a surface.
  vec3 bladeLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 2; i++) {
      vec3 a = blade[i * 2]; vec3 ab = blade[i * 2 + 1] - a;
      vec3 d = a + ab * clamp(dot(p - a, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0) - p;
      float l = dot(d, d);
      sum += hands[i] * (bladeOn[i] * max(dot(n, d), 0.0) / (sqrt(l) * (0.06 + l)));
    }
    return sum;
  }
`;

// Bright parts roll off, and a little noise hides the steps in dark gradients.
export const SHOW = /* glsl */ `
  gl_FragColor.rgb = 1.0 - exp(-gl_FragColor.rgb);
  {
    // sRGB with square roots only, which is much cheaper than the exact curve and at most 1% off, in the very darkest parts
    vec3 s1 = sqrt(gl_FragColor.rgb), s2 = sqrt(s1), s3 = sqrt(s2);
    gl_FragColor.rgb = max(0.662002687 * s1 + 0.684122060 * s2 - 0.323583601 * s3 - 0.0225411470 * gl_FragColor.rgb, 0.0);
  }
  gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * gl_FragColor.rgb * (3.0 - 2.0 * gl_FragColor.rgb), 0.6);
  gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 200.0;
`;

// What a shiny thing mirrors in each place, by direction. r is how blurred the mirror is.
const box = 'float soft(float a, float h, float r) { return smoothstep(h + r, h - r, abs(a)); }';
export const ENV = {
  // The quarry itself, looked at once from where the blocks go by: a layer for each group of lamps,
  // so that what the glass bends and mirrors changes colour together with the place.
  hall: /* glsl */ `
    uniform samplerCube probe; uniform vec3 over;
    vec3 env(vec3 d, float r) {
      vec4 g = textureLod(probe, d, sqrt(r) * 6.0);
      g *= g * 12.0;
      return back * g.r + sideL * g.g + sideR * g.b + over * g.a;
    }`,
  shore: /* glsl */ `
    ${box}
    vec3 env(vec3 d, float r) {
      float h = abs(d.y);
      float west = smoothstep(-0.6, 1.0, -d.z);
      vec3 low = mix(vec3(0.16, 0.2, 0.22), vec3(1.5, 0.78, 0.4), west);
      vec3 c = mix(low, vec3(0.055, 0.1, 0.13), smoothstep(0.0, 0.42 + r * 0.4, h));
      c = mix(c, vec3(0.012, 0.02, 0.028), smoothstep(0.35, 1.0, h) * 0.6);
      if (d.y < 0.0) c *= 0.45;
      c += vec3(0.5, 0.52, 0.55) * soft(d.x + 0.35, 0.3, 0.3 + r) * soft(d.y - 0.72, 0.14, 0.12 + r) * step(0.0, d.z);
      c += (sideL * soft(d.x + 1.0, 0.4, 0.2 + r) + sideR * soft(d.x - 1.0, 0.4, 0.2 + r)) * 0.7;
      c += back * smoothstep(0.7, 1.0, -d.z) * smoothstep(0.3, 0.0, h) * 0.5;
      return c;
    }`,
};

// Light laid over a picture without ever burning out what is behind it.
export const SCREEN = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcColorFactor };

// The place always lies behind whatever moves. Charts may send blocks in from any side, through what
// would be solid rock, and they must never be hidden by it. So the place gets the far half of the depth.
export function behind(mesh) {
  mesh.onBeforeRender = (r) => r.getContext().depthRange(0.5, 1);
  mesh.onAfterRender = (r) => r.getContext().depthRange(0, 0.5);
  return mesh;
}
