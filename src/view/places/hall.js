// A long concrete hall with a single cut through its far wall. Lamps stand hidden behind every pillar
// and wash the bay behind it, so what you see is lit concrete and never a bare lamp.
import * as THREE from 'three';
import { COMMON, SHOW, U } from '../shared.js';

const IN = 7.6; // from the middle to the face of a pillar
const OUT = 9.6; // from the middle to the wall between pillars
const BEAM = 12.5;
const TOP = 14.4;
const PITCH = 7.2;
const DEEP = 1.5;
const FIRST = 2.2; // front of the first pillar
const BAYS = 9; // in front of the player
const BACK = 2; // behind the player
const END = FIRST - BAYS * PITCH;
const START = FIRST + BACK * PITCH + 3;

function build() {
  const pos = [], nor = [], lamp = [], kind = [];
  // lamp: the line this face is lit by, [x, z] for a standing lamp or [y, z] for one across the ceiling
  const quad = (p, n, l, k) => {
    const tri = [0, 1, 2, 0, 2, 3];
    const ax = p[1].map((v, i) => v - p[0][i]), bx = p[2].map((v, i) => v - p[0][i]);
    const c = [ax[1] * bx[2] - ax[2] * bx[1], ax[2] * bx[0] - ax[0] * bx[2], ax[0] * bx[1] - ax[1] * bx[0]];
    if (c[0] * n[0] + c[1] * n[1] + c[2] * n[2] < 0) p = [p[0], p[3], p[2], p[1]];
    for (const i of tri) { pos.push(...p[i]); nor.push(...n); lamp.push(...l); kind.push(...k); }
  };
  const none = [0, 0];
  for (let k = -BACK; k <= BAYS; k++) {
    const z0 = FIRST - k * PITCH; // front of pillar k
    const z1 = z0 - DEEP;
    const z2 = z0 - PITCH;
    const row = Math.max(0, k);
    const before = Math.max(0, k - 1);
    const lz = z1 - 0.28;
    const pz = z0 + PITCH - DEEP - 0.28;
    for (const s of [-1, 1]) {
      const g = s < 0 ? 0 : 1; // which group of lamps
      const lx = s * (IN + 0.75);
      if (k < BAYS || true) {
        quad([[s * IN, 0, z0], [s * OUT, 0, z0], [s * OUT, TOP, z0], [s * IN, TOP, z0]], [0, 0, 1], [lx, pz], [g, before]);
        quad([[s * IN, 0, z0], [s * IN, TOP, z0], [s * IN, TOP, z1], [s * IN, 0, z1]], [-s, 0, 0], none, [3, 0]);
      }
      if (k < BAYS) {
        quad([[s * OUT, 0, z1], [s * OUT, TOP, z1], [s * OUT, TOP, z2], [s * OUT, 0, z2]], [-s, 0, 0], [lx, lz], [g, row]);
        quad([[s * IN, 0, z1], [s * OUT, 0, z1], [s * OUT, TOP, z1], [s * IN, TOP, z1]], [0, 0, -1], [lx, lz], [g, row]);
      }
    }
    quad([[-IN, BEAM, z0], [IN, BEAM, z0], [IN, TOP, z0], [-IN, TOP, z0]], [0, 0, 1], [TOP - 0.5, pz], [2, before]);
    quad([[-IN, BEAM, z0], [IN, BEAM, z0], [IN, BEAM, z1], [-IN, BEAM, z1]], [0, -1, 0], none, [3, 0]);
    if (k < BAYS) quad([[-OUT, TOP, z1], [OUT, TOP, z1], [OUT, TOP, z2], [-OUT, TOP, z2]], [0, -1, 0], [TOP - 0.5, lz], [2, row]);
  }
  quad([[-OUT, 0, START], [OUT, 0, START], [OUT, TOP, START], [-OUT, TOP, START]], [0, 0, -1], none, [3, 0]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('lamp', new THREE.Float32BufferAttribute(lamp, 2));
  g.setAttribute('kind', new THREE.Float32BufferAttribute(kind, 2));
  return g;
}

// The cut: a slanted line through the far wall, given as distance.
const CUT = /* glsl */ `
  const vec2 CN = vec2(0.9397, 0.342); // across the cut
  float cutAt(vec2 p) { return dot(p - vec2(-0.2, 3.2), CN); }
  vec3 haze(vec3 c, float dist, vec3 glow) { float f = 1.0 - exp(-dist * 0.02); return mix(c, vec3(0.0085, 0.0095, 0.012) + glow * 0.09, f); }
`;

const CONCRETE = /* glsl */ `
  float concrete(vec2 u) {
    float c = texture2D(noise, u * 0.07).r * 0.6 + texture2D(noise, u * 0.31).r * 0.25 + texture2D(noise, u * 0.9).g * 0.15;
    c = 0.62 + 0.6 * c;
    // The boards it was cast in: seams, and the holes the ties left.
    vec2 b = vec2(2.4, 1.2);
    vec2 id = floor(u / b);
    vec2 q = (fract(u / b) - 0.5) * b;
    vec2 e = b * 0.5 - abs(q);
    float w = fwidth(u.x) + fwidth(u.y);
    float seam = smoothstep(0.012 + w, 0.0, min(e.x, e.y)) * min(1.0, 0.014 / w);
    c *= 0.93 + 0.14 * fract(sin(dot(id, vec2(12.99, 78.23))) * 43758.5);
    c *= 1.0 - 0.45 * seam;
    float hole = length(vec2(abs(q.x) - 0.8, q.y));
    c *= 1.0 - 0.7 * smoothstep(0.034 + w, 0.028, hole) * min(1.0, 0.03 / w);
    c *= 1.0 - 0.35 * texture2D(noise, u * 0.42).a;
    return c;
  }
`;

export class Hall {
  rest = 0.6;
  constructor(scene, mirror, lamps) {
    this.scene = scene;
    this.mirror = mirror;
    const u = { ...U, left: { value: lamps[2] }, right: { value: lamps[3] }, over: { value: lamps[1] }, end: { value: lamps[0][0] }, lane: { value: lamps[4] } };

    const walls = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: u,
      vertexShader: /* glsl */ `
        attribute vec2 lamp; attribute vec2 kind;
        uniform vec3 left[12]; uniform vec3 right[12]; uniform vec3 over[12];
        varying vec3 vP; varying vec3 vN; varying vec2 vL; varying vec3 vC; varying float vK; varying float vD; varying float vMirror;
        void main() {
          int i = int(kind.y);
          vC = kind.x < 0.5 ? left[i] : kind.x < 1.5 ? right[i] : kind.x < 2.5 ? over[i] : vec3(0.0);
          vK = kind.x; vP = position; vN = normal; vL = lamp; vMirror = modelMatrix[1][1];
          vec4 e = modelViewMatrix * vec4(position, 1.0);
          vD = length(e.xyz);
          gl_Position = projectionMatrix * e;
        }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec3 vP; varying vec3 vN; varying vec2 vL; varying vec3 vC; varying float vK; varying float vD; varying float vMirror;
        uniform vec3 end;
        ${COMMON}${CUT}${CONCRETE}
        void main() {
          vec3 n = normalize(vN);
          vec2 uv = abs(n.x) > 0.5 ? vP.zy : abs(n.z) > 0.5 ? vP.xy : vP.xz;
          float a = vMirror < 0.0 ? 0.92 : concrete(uv);
          vec3 light = vec3(0.012, 0.0125, 0.014) * (0.7 + 0.3 * n.y);
          if (vK < 2.5) {
            // A lamp as long as the pillar is high: its light falls off with distance, not with its square.
            vec3 d = vK < 1.5 ? vec3(vL.x - vP.x, 0.0, vL.y - vP.z) : vec3(0.0, vL.x - vP.y, vL.y - vP.z);
            float l = length(d);
            float e = max(dot(n, d) / l, 0.0) / (0.12 + l * l * 0.42);
            if (vK < 1.5) e *= smoothstep(-1.0, 1.2, vP.y) * smoothstep(${TOP.toFixed(1)}, 4.0, vP.y);
            else e *= smoothstep(9.0, 3.0, abs(vP.x)) * 0.8;
            light += vC * e * 4.3;
          }
          // The cut lights the hall from the far end.
          vec3 q = vec3(0.0, 5.0, ${END.toFixed(1)}) - vP;
          light += end * max(dot(n, normalize(q)) + 0.12, 0.0) * 5.0 / (12.0 + dot(q, q) * 0.09);
          vec3 c = light * a;
          c = haze(c, vD, end);
          if (vMirror < 0.0) c *= exp(-vP.y * 0.16);
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
        }`,
    });
    const g = build();
    const far = new THREE.ShaderMaterial({
      uniforms: u, depthWrite: false,
      vertexShader: 'varying vec2 vU; varying float vMirror; void main(){ vU = position.xy; vMirror = modelMatrix[1][1]; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        precision highp float; varying vec2 vU; varying float vMirror; uniform vec3 end;
        ${COMMON}${CUT}
        void main() {
          float d = cutAt(vU);
          float w = fwidth(d);
          float a = smoothstep(0.55 + w, 0.55 - w, abs(d));
          float over = max(abs(d) - 0.55, 0.0);
          vec3 c = vec3(0.0085, 0.0095, 0.012) + end * 0.05;
          c += end * (0.9 * exp(-over * 0.8) + 0.3 * exp(-over * 0.2));
          c = mix(c, end * 9.0 + 0.03, a);
          if (vMirror < 0.0) c *= exp(-vU.y * 0.16);
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
        }`,
    });
    const wall = new THREE.PlaneGeometry(OUT * 2, TOP).translate(0, TOP / 2, END - DEEP);
    this.solid = [];
    for (const parent of [scene, mirror]) {
      const f = new THREE.Mesh(wall, far);
      f.renderOrder = -5;
      const m = new THREE.Mesh(g, walls);
      m.renderOrder = 0;
      parent.add(f, m);
      this.solid.push([parent, f], [parent, m]);
    }

    // The floor lies over a mirror image of everything above it. It is drawn last and lets some of
    // that image through, more the flatter you look at it.
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(OUT * 2, START - END + DEEP).rotateX(-Math.PI / 2).translate(0, 0, (START + END - DEEP) / 2), new THREE.ShaderMaterial({
      uniforms: u,
      transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor,
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        precision highp float; varying vec3 vP; uniform vec3 left[12]; uniform vec3 right[12]; uniform vec3 end; uniform vec3 lane[12];
        ${COMMON}${CUT}
        // Light that comes out between two pillars and falls across the floor
        vec3 fan(float x, float z, vec3 a, vec3 b, float k) {
          vec3 sum = vec3(0.0);
          for (int j = 0; j < 2; j++) {
            float row = k - float(j);
            float zs = ${(FIRST - DEEP - 0.28).toFixed(2)} - row * ${PITCH.toFixed(1)};
            float t = ${(0.75).toFixed(2)} / max(${(IN + 0.75).toFixed(2)} - x, 0.05);
            float zc = mix(zs, z, min(t, 1.0));
            float open = smoothstep(${(-(PITCH - DEEP) + 0.2).toFixed(2)}, ${(-(PITCH - DEEP) + 0.75).toFixed(2)}, zc - zs) * smoothstep(0.0, -0.25, z - zs);
            float l = length(vec2(${(IN + 0.75).toFixed(2)} - x, z - zs));
            sum += (j == 0 ? a : b) * open / (0.5 + l * l * 0.3);
          }
          return sum;
        }
        void main() {
          vec3 V = cameraPosition - vP; float dist = length(V); V /= dist;
          float grain = texture2D(noise, vP.xz * 0.11).r;
          float fine = texture2D(noise, vP.xz * 0.9).g;
          float k = (${(FIRST - DEEP - 0.28).toFixed(2)} - vP.z) / ${PITCH.toFixed(1)};
          float row = floor(k);
          int i = int(clamp(row, 0.0, 11.0)); int j = int(clamp(row - 1.0, 0.0, 11.0));
          vec3 light = vec3(0.012) + fan(vP.x, vP.z, right[i], right[j], row) + fan(-vP.x, vP.z, left[i], left[j], row);
          light += end * 1.1 * exp(-abs(cutAt(vec2(vP.x, 0.0))) * 0.6) * exp((${END.toFixed(1)} - vP.z) * 0.06);
          light += bladeLight(vP, vec3(0.0, 1.0, 0.0)) * 0.12;
          float gloss = 1.0;
          float a = 0.16 + 0.1 * grain;
          // The lane is a strip of polished stone let into the floor, with a steel edge.
          float x = abs(vP.x);
          float w = fwidth(vP.x) + 0.0004;
          float on = smoothstep(1.24 + w, 1.24 - w, x) * smoothstep(0.62, 0.6, vP.z);
          a = mix(a, 0.05 + 0.03 * grain, on);
          gloss = mix(0.62 + 0.3 * grain, 1.0, on);
          vec3 c = light * a * (0.8 + 0.4 * fine);
          float line = min(abs(x - 0.6), x);
          c += vec3(0.05) * on * smoothstep(0.004 + w, 0.004, line) * min(1.0, 0.008 / w) * exp(-dist * 0.03);
          float edge = smoothstep(0.011 + w, 0.011 - w * 0.5, abs(x - 1.24)) * min(1.0, 0.022 / w) * smoothstep(0.62, 0.6, vP.z);
          int q = int(clamp(-vP.z / 5.0, 0.0, 11.0));
          c += edge * (lane[q] * 2.2 + 0.05);
          // Joints of the big slabs outside the lane
          vec2 s = abs(fract(vec2(vP.x / 3.2 + 0.5, vP.z / 3.6)) - 0.5) * vec2(3.2, 3.6);
          float wz = fwidth(vP.z);
          c *= 1.0 - 0.5 * (1.0 - on) * max(smoothstep(0.008 + w, 0.0, 1.6 - s.x) * min(1.0, 0.012 / w), smoothstep(0.008 + wz, 0.0, 1.8 - s.y) * min(1.0, 0.012 / wz));
          float r = 0.13 + 0.62 * pow(1.0 - max(V.y, 0.0), 4.0);
          r *= gloss * (0.86 + 0.14 * fine) * (1.0 - edge);
          c = haze(c, dist, end * 0.6);
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
          gl_FragColor.a = pow(r, 0.6);
        }`,
    }));
    floor.renderOrder = 1;
    scene.add(floor);
    this.solid.push([scene, floor]);
    this.solid.forEach(([, m]) => { m.frustumCulled = false; });
  }

  frame() {}

  dispose() { for (const [parent, m] of this.solid) { parent.remove(m); m.geometry.dispose(); m.material.dispose(); } }
}
