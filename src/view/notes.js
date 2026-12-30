// Blocks, bombs and chain links, all drawn in a few instanced calls.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { ENV, COMMON, SCREEN, SHOW, U } from './shared.js';

export const BLOCK = 0.47;
const MAX = 256;
const HEAD = { h: 0.72, up: 0.14 };
const KIND = { arrow: 0, dot: 1, head: 2, link: 3 };

function shape(kind, segments) {
  const s = BLOCK;
  let g;
  if (kind === 'link') g = new RoundedBoxGeometry(s * 0.86, s * 0.21, s * 0.86, segments, s * 0.07);
  else g = new RoundedBoxGeometry(s, kind === 'head' ? s * HEAD.h : s, s, segments, s * 0.105);
  if (kind === 'head') g.translate(0, s * HEAD.up, 0);
  g.deleteAttribute('uv');
  g.clearGroups();
  return g;
}
export const buildShapes = (segments) => Object.fromEntries(Object.keys(KIND).map((k) => [k, shape(k, segments)]));
export { KIND };

// How a block is made. p and n are in the block's own space, N and V in the world.
const SURFACE = /* glsl */ `
  float tri(vec2 p, float w, float top, float low) {
    // a wedge with its wide side up, as distance
    p.x = abs(p.x);
    vec2 a = vec2(0.0, low), b = vec2(w, top);
    vec2 e = b - a, v = p - a;
    float side = (v.x * e.y - v.y * e.x) / length(e);
    float inside = max(side, p.y - top);
    vec2 c = v - e * clamp(dot(v, e) / dot(e, e), 0.0, 1.0);
    vec2 d = p - vec2(min(p.x, w), top);
    return inside < 0.0 ? inside : min(length(c), length(d));
  }
  float rbox(vec2 p, vec2 h, float r) { vec2 q = abs(p) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }

  // Distance to the bright mark, and to the edge of the sunken face it lies in.
  vec2 marks(vec2 p, float kind) {
    if (kind > 2.5) return vec2(rbox(p, vec2(0.075, 0.011), 0.011), rbox(p, vec2(0.16, 0.033), 0.02));
    vec2 c = kind > 1.5 ? vec2(0.0, ${(BLOCK * HEAD.up).toFixed(4)}) : vec2(0.0);
    vec2 h = vec2(0.188, kind > 1.5 ? ${(0.188 - (BLOCK * (1 - HEAD.h)) / 2).toFixed(4)} : 0.188);
    float face = rbox(p - c, h, 0.034);
    if (kind > 0.5 && kind < 1.5) return vec2(length(p) - 0.078, face);
    // The wedge shows where the blade goes in and points the way it runs.
    return vec2(tri(p, 0.142, 0.138, kind > 1.5 ? 0.02 : -0.004) - 0.016, face);
  }
`;
const LACQUER = /* glsl */ `
  vec3 surface(vec3 p, vec3 n, vec3 N, vec3 V, vec3 w, vec3 col, float kind) {
    vec2 m = marks(p.xy, kind);
    float mark = m.x, edge = m.y;
    float front = smoothstep(0.85, 0.95, n.z);
    float a = fwidth(p.x) + fwidth(p.y) + 0.0003;
    float sink = smoothstep(a, -a, edge) * front;
    float groove = smoothstep(0.005 + a, 0.005 - a, abs(edge)) * min(1.0, 0.009 / a) * front;
    // Satin paint: deep colour underneath, a clear coat that mirrors the lamps.
    float up = N.y * 0.5 + 0.5;
    float key = max(dot(N, vec3(-0.31, 0.62, 0.72)), 0.0);
    vec3 paint = col * mix(1.0, 0.72, sink);
    vec3 c = paint * (0.16 + 0.34 * up + 0.95 * key) + paint * bladeLight(w, N) * 0.055;
    float f = 0.045 + 0.75 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    c += env(reflect(-V, N), 0.07 + 0.3 * sink) * f * mix(1.0, 0.6, sink) * 1.3;
    c *= 1.0 - 0.8 * groove;
    // The mark is a lamp let into the face: it lights the paint around it.
    c += col * 0.8 * exp(-max(mark, 0.0) * 30.0) * sink;
    return mix(c, vec3(3.4) + col * 0.25, smoothstep(a * 0.7, -a * 0.7, mark) * front);
  }
`;
const GLASS = /* glsl */ `
  vec3 surface(vec3 p, vec3 n, vec3 N, vec3 V, vec3 w, vec3 col, float kind) {
    float mark = marks(p.xy, kind).x;
    float front = smoothstep(0.85, 0.95, n.z);
    float a = fwidth(p.x) + fwidth(p.y) + 0.0003;
    // Cast glass: the light goes through and comes out in the block's own colour.
    vec3 T = refract(-V, N, 0.68);
    float facing = max(dot(N, V), 0.0);
    vec3 deep = env(T, 0.25);
    float thick = clamp(0.5 - p.y / ${BLOCK.toFixed(2)}, 0.0, 1.0);
    vec3 c = col * (0.1 + 0.55 * dot(deep, vec3(0.4)) + 1.0 * thick * thick * thick);
    // Light gathers along the edges
    float rim = 1.0 - max(max(abs(n.x), abs(n.y)), abs(n.z));
    c += (col * 2.2 + 0.18) * smoothstep(0.0, 0.2, rim) * (0.6 + 0.4 * N.y);
    c += col * bladeLight(w, N) * 0.05;
    float f = 0.05 + 0.95 * pow(1.0 - facing, 5.0);
    c += env(reflect(-V, N), 0.03) * f * 1.2;
    // The mark is frosted into the face
    c += col * 0.7 * exp(-max(mark, 0.0) * 40.0) * front;
    c = mix(c, vec3(2.9, 2.8, 2.65) + col * 0.3, smoothstep(a * 0.7, -a * 0.7, mark) * front);
    return c;
  }
`;
export const surfaceCode = (look) => `${COMMON}${ENV[look]}${SURFACE}${look === 'hall' ? LACQUER : GLASS}`;

const VERT = /* glsl */ `
  attribute float hand;
  varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec3 vNW; varying vec3 vV; varying float vHand; varying float vMirror;
  void main() {
    vHand = hand;
    vP = position; vN = normal;
    vNW = mat3(instanceMatrix) * normal;
    vec4 w = instanceMatrix * vec4(position, 1.0);
    vW = w.xyz;
    // In the floor's mirror image the eye is under the floor.
    vMirror = modelMatrix[1][1];
    vV = vec3(cameraPosition.x, cameraPosition.y * vMirror, cameraPosition.z) - vW;
    gl_Position = projectionMatrix * modelViewMatrix * w;
  }
`;
const blockMaterial = (look, kind) => new THREE.ShaderMaterial({
  uniforms: { ...U, kind: { value: KIND[kind] } },
  vertexShader: VERT,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform float kind;
    varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec3 vNW; varying vec3 vV; varying float vHand; varying float vMirror;
    ${surfaceCode(look)}
    void main() {
      vec3 col = vHand < 0.5 ? hands[0] : hands[1];
      vec3 c = surface(vP, normalize(vN), normalize(vNW), normalize(vV), vW, col, kind);
      if (vMirror < 0.0) c *= exp(-vW.y * 0.55);
      gl_FragColor = vec4(c, 1.0);
      ${SHOW}
    }`,
});

// A black ball with blunt spikes, like a sea urchin cast in iron.
function bombGeometry() {
  const r = 0.17;
  const parts = [new THREE.IcosahedronGeometry(r, 3)];
  const at = new THREE.IcosahedronGeometry(1, 0).attributes.position;
  const seen = new Set();
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < at.count; i++) {
    const d = new THREE.Vector3().fromBufferAttribute(at, i).normalize();
    const key = d.toArray().map((x) => x.toFixed(2)).join();
    if (seen.has(key)) continue;
    seen.add(key);
    const c = new THREE.CylinderGeometry(0.008, 0.042, 0.13, 10, 1).toNonIndexed();
    c.translate(0, r + 0.05, 0);
    c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d));
    parts.push(c);
  }
  const g = new THREE.BufferGeometry();
  for (const k of ['position', 'normal']) {
    if (k === 'normal') { const b = parts[0]; for (let i = 0; i < b.attributes.position.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(b.attributes.position, i).normalize(); b.attributes.normal.setXYZ(i, v.x, v.y, v.z); } }
    g.setAttribute(k, new THREE.Float32BufferAttribute(parts.flatMap((p) => [...p.attributes[k].array]), 3));
  }
  return g;
}
const bombMaterial = (look) => new THREE.ShaderMaterial({
  uniforms: { ...U },
  vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vR; void main(){ vN = mat3(instanceMatrix) * normal; vR = length(position);
    vec4 w = instanceMatrix * vec4(position, 1.0); vW = w.xyz; vV = vec3(cameraPosition.x, cameraPosition.y * modelMatrix[1][1], cameraPosition.z) - vW;
    gl_Position = projectionMatrix * modelViewMatrix * w; }`,
  fragmentShader: `precision highp float; varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vR;
    ${COMMON}${ENV[look]}
    void main(){ vec3 N = normalize(vN), V = normalize(vV);
      float f = 0.2 + 0.8 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
      vec3 c = env(reflect(-V, N), 0.12) * f * vec3(1.0, 0.97, 0.93) + 0.012 + bladeLight(vW, N) * 0.03;
      // The tips are hot, so a bomb shows up in front of anything dark.
      c += vec3(2.6, 1.25, 0.35) * smoothstep(0.215, 0.285, vR);
      gl_FragColor = vec4(c, 1.0);
      ${SHOW}
    }`,
});

const m4 = new THREE.Matrix4();
const q4 = new THREE.Quaternion();
const p3 = new THREE.Vector3();
const s3 = new THREE.Vector3(1, 1, 1);
const spin = new THREE.Quaternion();
const spinAxis = new THREE.Vector3(0.3, 1, 0.1).normalize();

export class Notes {
  constructor(scene, mirror) {
    const shapes = buildShapes(2);
    this.sets = {};
    const add = (k, g, hand) => {
      const mat = new THREE.MeshBasicMaterial();
      const mesh = new THREE.InstancedMesh(g, mat, MAX);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      const twin = new THREE.InstancedMesh(g, mat, MAX);
      twin.instanceMatrix = mesh.instanceMatrix; // the same blocks, seen in the floor
      for (const m of [mesh, twin]) { m.frustumCulled = false; m.count = 0; }
      scene.add(mesh);
      mirror.add(twin);
      this.sets[k] = { mesh, twin, hand };
    };
    for (const [k, g] of Object.entries(shapes)) {
      const hand = new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('hand', hand);
      add(k, g, hand);
    }
    add('bomb', bombGeometry(), null);
    // Light each block throws on the floor under it.
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, -1, 0, -1], 3));
    this.spot = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('spot', this.spot);
    this.spots = new THREE.Mesh(g, new THREE.ShaderMaterial({
      ...SCREEN, uniforms: { ...U, power: { value: 1 } },
      vertexShader: `attribute vec4 spot; varying vec2 vU; varying float vH; varying float vK; void main(){ vU = position.xz; vH = spot.w; vK = 0.35 / (0.35 + spot.y * spot.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(spot.x + position.x * (0.55 + spot.y * 0.5), 0.006, spot.z + position.z * (0.55 + spot.y * 0.5), 1.0); }`,
      fragmentShader: `precision highp float; varying vec2 vU; varying float vH; varying float vK; uniform vec3 hands[2]; uniform float power;
        void main(){ float d = max(0.0, 1.0 - dot(vU, vU)); gl_FragColor = vec4((vH < 0.5 ? hands[0] : hands[1]) * d * d * d * vK * power, 1.0); ${SHOW} }`,
    }));
    this.spots.frustumCulled = false;
    this.spots.renderOrder = 2;
    scene.add(this.spots);
  }

  setLook(look) {
    for (const [k, s] of Object.entries(this.sets)) {
      s.mesh.material.dispose();
      s.mesh.material = s.twin.material = k === 'bomb' ? bombMaterial(look) : blockMaterial(look, k);
    }
    this.spots.material.uniforms.power.value = look === 'hall' ? 0.34 : 0.5;
  }

  update(active, t) {
    const S = this.sets;
    let n = 0;
    for (const k in S) S[k].mesh.count = 0;
    for (const o of active) {
      const set = o.kind === 'bomb' ? S.bomb : o.kind === 'link' ? S.link : o.chain ? S.head : o.dot ? S.dot : S.arrow;
      const { mesh, hand } = set;
      if (mesh.count >= MAX) continue;
      p3.set(o.pos[0], o.pos[1], o.pos[2]);
      q4.set(o.rot[0], o.rot[1], o.rot[2], o.rot[3]);
      if (o.kind === 'bomb') q4.multiply(spin.setFromAxisAngle(spinAxis, t * 1.3 + o.id));
      else if (o.kind !== 'link' && n < MAX) this.spot.setXYZW(n++, o.pos[0], o.pos[1], o.pos[2], o.c);
      m4.compose(p3, q4, s3);
      mesh.setMatrixAt(mesh.count, m4);
      if (hand) hand.array[mesh.count] = o.c;
      mesh.count++;
    }
    for (const k in S) {
      const { mesh, twin, hand } = S[k];
      twin.count = mesh.count;
      mesh.visible = twin.visible = mesh.count > 0;
      if (!mesh.count) continue;
      sendRange(mesh.instanceMatrix, mesh.count * 16);
      if (hand) sendRange(hand, mesh.count);
    }
    this.spots.geometry.instanceCount = n;
    this.spots.visible = n > 0;
    if (n) sendRange(this.spot, n * 4);
  }

  clear() {
    for (const k in this.sets) { const { mesh, twin } = this.sets[k]; mesh.count = twin.count = 0; mesh.visible = twin.visible = false; }
    this.spots.visible = false;
  }
}

export function sendRange(attr, n, from = 0) {
  attr.clearUpdateRanges();
  attr.addUpdateRange(from, n);
  attr.needsUpdate = true;
}
