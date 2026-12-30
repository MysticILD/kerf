// Blocks, bombs and chain links, all drawn in a few instanced calls.
import * as THREE from 'three';
import { HANDS } from './colors.js';

export const BLOCK = 0.47;
const MAX = 256;

// A block with its edges planed off. Written by hand so that every face is flat.
export function chamferBox(w, h, d, c) {
  const x = w / 2, y = h / 2, z = d / 2;
  const pos = [];
  const tri = (a, b, e) => pos.push(...a, ...b, ...e);
  const quad = (a, b, e, f) => { tri(a, b, e); tri(a, e, f); };
  const X = x - c, Y = y - c, Z = z - c;
  for (const s of [1, -1]) {
    const flip = (p) => (s > 0 ? p : [p[1], p[0], p[3], p[2]]);
    quad(...flip([[-X, -Y, s * z], [X, -Y, s * z], [X, Y, s * z], [-X, Y, s * z]]));
    quad(...flip([[s * x, -Y, Z], [s * x, -Y, -Z], [s * x, Y, -Z], [s * x, Y, Z]]));
    quad(...flip([[-X, s * y, Z], [X, s * y, Z], [X, s * y, -Z], [-X, s * y, -Z]]));
  }
  for (const sx of [1, -1]) {
    for (const sy of [1, -1]) {
      const e = (q) => (sx * sy > 0 ? quad(q[0], q[1], q[2], q[3]) : quad(q[1], q[0], q[3], q[2]));
      e([[sx * x, sy * Y, Z], [sx * x, sy * Y, -Z], [sx * X, sy * y, -Z], [sx * X, sy * y, Z]]);
      const f = (q) => (sx * sy > 0 ? quad(q[0], q[1], q[2], q[3]) : quad(q[1], q[0], q[3], q[2]));
      f([[X, sx * y, sy * Z], [-X, sx * y, sy * Z], [-X, sx * Y, sy * z], [X, sx * Y, sy * z]].reverse());
      f([[sx * x, Y, sy * Z], [sx * x, -Y, sy * Z], [sx * X, -Y, sy * z], [sx * X, Y, sy * z]]);
      for (const sz of [1, -1]) {
        const t = [[sx * x, sy * Y, sz * Z], [sx * X, sy * y, sz * Z], [sx * X, sy * Y, sz * z]];
        if (sx * sy * sz > 0) tri(...t); else tri(t[1], t[0], t[2]);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(fixWinding(pos), 3));
  g.computeVertexNormals();
  return g;
}

// All shapes here are convex around the origin, so every face must look outward.
function fixWinding(p) {
  for (let i = 0; i < p.length; i += 9) {
    const ax = p[i + 3] - p[i], ay = p[i + 4] - p[i + 1], az = p[i + 5] - p[i + 2];
    const bx = p[i + 6] - p[i], by = p[i + 7] - p[i + 1], bz = p[i + 8] - p[i + 2];
    const n = [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
    const m = [p[i] + p[i + 3] + p[i + 6], p[i + 1] + p[i + 4] + p[i + 7], p[i + 2] + p[i + 5] + p[i + 8]];
    if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) {
      for (let k = 0; k < 3; k++) [p[i + 3 + k], p[i + 6 + k]] = [p[i + 6 + k], p[i + 3 + k]];
    }
  }
  return p;
}

function withMark(body, shape, z) {
  const mark = new THREE.ShapeGeometry(shape, 24).toNonIndexed();
  mark.translate(0, 0, z);
  const a = body.toNonIndexed ? body.index ? body.toNonIndexed() : body : body;
  const n = a.attributes.position.count;
  const m = mark.attributes.position.count;
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array((n + m) * 3);
  const nor = new Float32Array((n + m) * 3);
  const part = new Float32Array(n + m);
  pos.set(a.attributes.position.array); pos.set(mark.attributes.position.array, n * 3);
  nor.set(a.attributes.normal.array); nor.set(mark.attributes.normal.array, n * 3);
  part.fill(1, n);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('part', new THREE.BufferAttribute(part, 1));
  return g;
}

function poly(points) {
  const s = new THREE.Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}

export function buildShapes() {
  const s = BLOCK;
  const body = () => chamferBox(s, s, s, s * 0.09);
  const f = s / 2 + 0.002;
  const w = s * 0.4;
  // The mark is a wedge: its wide side is where the blade goes in.
  const wedge = poly([[-w, w], [w, w], [w, w * 0.62], [0, -w * 0.12], [-w, w * 0.62]]);
  const ring = new THREE.Shape().absarc(0, 0, w * 0.5, 0, Math.PI * 2);
  const headBody = chamferBox(s, s * 0.72, s, s * 0.09);
  headBody.translate(0, s * 0.14, 0);
  const linkBody = chamferBox(s * 0.86, s * 0.2, s * 0.86, s * 0.06);
  const bar = poly([[-w * 0.45, 0.012], [w * 0.45, 0.012], [w * 0.45, -0.012], [-w * 0.45, -0.012]]);
  return {
    arrow: withMark(body(), wedge, f),
    dot: withMark(body(), ring, f),
    head: withMark(headBody, wedge, f),
    link: withMark(linkBody, bar, s * 0.43 + 0.002),
  };
}

const VERT = /* glsl */ `
  attribute float part;
  attribute float hand;
  varying vec3 vN;
  varying float vPart;
  varying float vHand;
  void main() {
    vPart = part;
    vHand = hand;
    vN = normalize(mat3(instanceMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  uniform vec3 colA;
  uniform vec3 colB;
  varying vec3 vN;
  varying float vPart;
  varying float vHand;
  void main() {
    vec3 c = vHand < 0.5 ? colA : colB;
    float l = 0.58 + 0.42 * max(0.0, dot(vN, vec3(0.12, 0.62, 0.77)));
    vec3 body = c * l * l;
    gl_FragColor = vec4(vPart > 0.5 ? vec3(1.0) : body, 1.0);
    #include <colorspace_fragment>
  }
`;

function starGeometry(r) {
  // Two crossed pyramids: nothing else in the game has points.
  const a = new THREE.TetrahedronGeometry(r).toNonIndexed();
  const b = a.clone();
  b.scale(-1, -1, -1);
  const pos = [...a.attributes.position.array];
  const q = b.attributes.position.array;
  for (let i = 0; i < q.length; i += 9) pos.push(q[i], q[i + 1], q[i + 2], q[i + 6], q[i + 7], q[i + 8], q[i + 3], q[i + 4], q[i + 5]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

const m4 = new THREE.Matrix4();
const q4 = new THREE.Quaternion();
const p3 = new THREE.Vector3();
const s3 = new THREE.Vector3(1, 1, 1);
const spin = new THREE.Quaternion();
const spinAxis = new THREE.Vector3(0.3, 1, 0.1).normalize();

export class Notes {
  constructor(scene) {
    this.shapes = buildShapes();
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, uniforms: { colA: { value: HANDS[0] }, colB: { value: HANDS[1] } },
    });
    this.sets = {};
    for (const [k, g] of Object.entries(this.shapes)) {
      const mesh = new THREE.InstancedMesh(g, mat, MAX);
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      const hand = new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('hand', hand);
      mesh.count = 0;
      scene.add(mesh);
      this.sets[k] = { mesh, hand };
    }
    const bomb = new THREE.InstancedMesh(starGeometry(0.27), new THREE.ShaderMaterial({
      vertexShader: `varying vec3 vN; varying vec3 vP; void main(){ vP = position; vN = normalize(mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,
      fragmentShader: `precision mediump float; varying vec3 vN; varying vec3 vP;
        void main(){ float l = 0.16 + 0.5 * max(0.0, dot(vN, vec3(0.12, 0.62, 0.77)));
          float tip = smoothstep(0.17, 0.2, length(vP));
          gl_FragColor = vec4(mix(vec3(l), vec3(1.0, 0.76, 0.12), tip), 1.0);
          #include <colorspace_fragment>
        }`,
    }), MAX);
    bomb.frustumCulled = false;
    bomb.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    bomb.count = 0;
    scene.add(bomb);
    this.sets.bomb = { mesh: bomb };
  }

  update(active, t) {
    const S = this.sets;
    for (const k in S) S[k].mesh.count = 0;
    for (const o of active) {
      const set = o.kind === 'bomb' ? S.bomb : o.kind === 'link' ? S.link : o.chain ? S.head : o.dot ? S.dot : S.arrow;
      const { mesh, hand } = set;
      if (mesh.count >= MAX) continue;
      p3.set(o.pos[0], o.pos[1], o.pos[2]);
      q4.set(o.rot[0], o.rot[1], o.rot[2], o.rot[3]);
      if (o.kind === 'bomb') q4.multiply(spin.setFromAxisAngle(spinAxis, t * 1.3 + o.id));
      m4.compose(p3, q4, s3);
      mesh.setMatrixAt(mesh.count, m4);
      if (hand) hand.array[mesh.count] = o.c;
      mesh.count++;
    }
    for (const k in S) {
      const { mesh, hand } = S[k];
      mesh.visible = mesh.count > 0;
      if (!mesh.count) continue;
      sendRange(mesh.instanceMatrix, mesh.count * 16);
      if (hand) sendRange(hand, mesh.count);
    }
  }

  clear() { for (const k in this.sets) { this.sets[k].mesh.count = 0; this.sets[k].mesh.visible = false; } }
}

export function sendRange(attr, n, from = 0) {
  attr.clearUpdateRanges();
  attr.addUpdateRange(from, n);
  attr.needsUpdate = true;
}
