// Walls to dodge and the arcs that guide a hand from one block to the next.
import * as THREE from 'three';
import { HANDS } from './colors.js';
import { COMMON, ENV, SHOW, U } from './shared.js';
import { CUT_PLANE } from '../core/jump.js';
import { rowOffset } from '../core/chart.js';

const MAX = 96;
const M = new THREE.Matrix4();
const P = new THREE.Vector3();
const Q = new THREE.Quaternion();
const S = new THREE.Vector3();

// A wall is a slab of smoked glass as thick as it is long. You see through its faces, while the edges are
// left rough from the saw and hold the light.
const pane = (look) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.FrontSide,
  blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  uniforms: { ...U },
  vertexShader: /* glsl */ `
    varying vec3 vP; varying vec3 vS; varying vec3 vN; varying vec3 vO; varying vec3 vV;
    void main() {
      vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      vP = position * vS; vO = abs(normal);
      vN = mat3(instanceMatrix) * (normal / (vS * vS)) * vS;
      vec4 w = instanceMatrix * vec4(position, 1.0);
      vV = cameraPosition - w.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * w;
    }`,
  fragmentShader: /* glsl */ `
    precision highp float; varying vec3 vP; varying vec3 vS; varying vec3 vN; varying vec3 vO; varying vec3 vV;
    ${COMMON}${ENV[look]}
    void main() {
      float dist = length(vV);
      vec3 V = vV / dist, N = normalize(vN);
      vec3 e = vS * 0.5 - abs(vP);
      float edge = min(min(vO.x > 0.5 ? 9.0 : e.x, vO.y > 0.5 ? 9.0 : e.y), vO.z > 0.5 ? 9.0 : e.z);
      vec2 q = vO.z > 0.5 ? vP.xy : vO.x > 0.5 ? vP.zy : vP.xz;
      float rough = texture2D(noise, q * vec2(0.35, 1.3)).b;
      float w = fwidth(edge) + 0.0005;
      // The frosted band runs out unevenly into the clear glass
      float band = smoothstep(0.075 + 0.05 * rough + w, 0.02, edge) * min(1.0, 0.07 / w);
      float rim = smoothstep(0.012 + w, 0.004, edge) * min(1.0, 0.018 / w);
      float f = 0.04 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
      vec3 ice = ${look === 'hall' ? 'vec3(0.8, 0.95, 1.0)' : 'vec3(1.0, 0.9, 0.76)'};
      float top = vO.y > 0.5 ? 1.0 : 0.55;
      vec3 c = env(reflect(-V, N), 0.1) * f * 0.6 + ice * (0.012 + 0.2 * band * (0.4 + rough) * top + 0.75 * rim * top);
      gl_FragColor = vec4(c, 1.0);
      ${SHOW}
      gl_FragColor.a = clamp(0.34 + 0.4 * band + rim, 0.0, 1.0);
    }`,
});

export class Walls {
  constructor(scene) {
    const box = new THREE.BoxGeometry(1, 1, 1);
    this.mesh = new THREE.InstancedMesh(box, new THREE.MeshBasicMaterial(), MAX);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.count = 0;
    this.mesh.renderOrder = 5;
    scene.add(this.mesh);
  }

  setLook(look) { this.mesh.material.dispose(); this.mesh.material = pane(look); }

  update(walls) {
    let n = 0;
    for (const w of walls) {
      const b = w.box;
      if (n >= MAX || b[5] < -4) continue;
      const near = Math.max(b[4], -4);
      const depth = Math.max(0.02, Math.min(b[5], 90) - near);
      Q.set(w.turnQ[0], w.turnQ[1], w.turnQ[2], w.turnQ[3]);
      P.set((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, -(near + depth / 2)).applyQuaternion(Q);
      S.set(b[1] - b[0], b[3] - b[2], depth);
      this.mesh.setMatrixAt(n++, M.compose(P, Q, S));
    }
    this.mesh.count = n;
    this.mesh.visible = n > 0;
    this.mesh.instanceMatrix.needsUpdate = n > 0;
  }
}

const STEPS = 36;

export class Arcs {
  setLook() {}
  constructor(scene) {
    this.scene = new THREE.Group();
    this.scale = this.scene.scale;
    this.position = this.scene.position;
    scene.add(this.scene);
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: {
        t: { value: 0 }, njs: { value: 10 }, seen: { value: 1 }, headZ: { value: 0 }, lift: { value: 0 },
        colA: { value: HANDS[0] }, colB: { value: HANDS[1] }, held: { value: new THREE.Vector2() },
      },
      vertexShader: /* glsl */ `
        uniform float t; uniform float njs; uniform float seen; uniform float headZ; uniform float lift; uniform vec2 held;
        attribute vec4 info; // hand, across, along, turn
        varying vec2 vU; varying float vHand; varying float vNear; varying float vHeld;
        void main() {
          float d = position.z - t; // seconds until this point meets the player
          float ahead = ${CUT_PLANE.toFixed(2)} + headZ + d * njs;
          vHand = info.x; vU = vec2(info.y, info.z);
          vNear = clamp(1.0 - d / (seen * 0.85), 0.0, 1.0) * step(-0.02, d);
          vHeld = info.x < 0.5 ? held.x : held.y;
          vec3 p = vec3(position.x, position.y + lift, -ahead);
          float c = cos(info.w), s = sin(info.w);
          p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        precision highp float; uniform vec3 colA; uniform vec3 colB;
        varying vec2 vU; varying float vHand; varying float vNear; varying float vHeld;
        void main() {
          vec3 c = vHand < 0.5 ? colA : colB;
          float ends = smoothstep(0.0, 0.06, vU.y) * smoothstep(1.0, 0.94, vU.y);
          gl_FragColor = vec4(c * ends * vNear * (0.4 + 1.1 * vHeld), 1.0);
          ${SHOW}
        }`,
    });
    this.mesh = null;
  }

  load(chart, njs) {
    if (this.mesh) { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh = null; }
    this.list = chart.arcs;
    if (!chart.arcs.length) return;
    const pos = [];
    const info = [];
    const idx = [];
    const R = 0.028;
    for (const a of chart.arcs) {
      const line = arcLine(a, njs);
      const base = pos.length / 3;
      a.first = idx.length;
      line.forEach(([x, y, s], i) => {
        // Two crossed ribbons, so that the arc has width from every side.
        for (const [ox, oy] of [[-R, 0], [R, 0], [0, -R], [0, R]]) {
          pos.push(x + ox, y + oy, s);
          info.push(a.c, 0, i / (line.length - 1), -(a.turn || 0) * Math.PI / 180);
        }
        if (i) {
          const p = base + (i - 1) * 4;
          const q = base + i * 4;
          idx.push(p, p + 1, q, p + 1, q + 1, q, p + 2, p + 3, q + 2, p + 3, q + 3, q + 2);
        }
      });
      a.count = idx.length - a.first;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('info', new THREE.Float32BufferAttribute(info, 4));
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    this.scene.add(this.mesh);
  }

  update(t, jump, head, lift, held) {
    if (!this.mesh) return;
    let a = -1;
    let b = 0;
    for (const arc of this.list) {
      if (arc.end < t - 0.05) continue;
      if (arc.t > t + jump.half + 0.1) break;
      if (a < 0) a = arc.first;
      b = Math.max(b, arc.first + arc.count);
    }
    this.mesh.visible = a >= 0;
    if (a < 0) return;
    this.mesh.geometry.setDrawRange(a, b - a);
    const u = this.mat.uniforms;
    u.t.value = t; u.njs.value = jump.njs; u.seen.value = jump.half; u.headZ.value = -head[2]; u.lift.value = lift;
    u.held.value.set(held[0], held[1]);
  }
}

function arcLine(a, njs) {
  const y0 = 0.85 + rowOffset(a.row0);
  const y1 = 0.85 + rowOffset(a.row1);
  const len = (a.end - a.t) * njs;
  const p0 = [a.x0, y0, 0];
  const p3 = [a.x1, y1, len];
  const p1 = [p0[0] + a.v0[0] * a.m0 * 2.5, p0[1] + a.v0[1] * a.m0 * 2.5, 0];
  const p2 = [p3[0] - a.v1[0] * a.m1 * 2.5, p3[1] - a.v1[1] * a.m1 * 2.5, len];
  const bez = (A, B, C, D, t) => A.map((_, i) => (1 - t) ** 3 * A[i] + 3 * (1 - t) ** 2 * t * B[i] + 3 * (1 - t) * t * t * C[i] + t ** 3 * D[i]);
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
  const out = [];
  if (a.mid && a.sameLine) {
    // The hand circles once between the two blocks.
    const r = ((a.a0 + (a.mid === 1 ? -90 : 90)) * Math.PI) / 180;
    const c = [(p0[0] + p3[0]) / 2 + Math.sin(r) * 2.5, (p0[1] + p3[1]) / 2 - Math.cos(r) * 2.5, len / 2];
    const dx = (Math.abs(p1[0] - c[0]) + Math.abs(p2[0] - c[0])) * 0.25 * (p1[0] < p2[0] ? -1 : 1) * (Math.abs(p1[0] - p2[0]) < 0.01 ? 0 : 1);
    const dy = (Math.abs(p1[1] - c[1]) + Math.abs(p2[1] - c[1])) * 0.25 * (p1[1] < p2[1] ? -1 : 1) * (Math.abs(p1[1] - p2[1]) < 0.01 ? 0 : 1);
    const dz = len * 0.15;
    const c0 = [c[0] + dx, c[1] + dy, c[2] - dz];
    const c1 = [c[0] - dx, c[1] - dy, c[2] + dz];
    for (let i = 0; i < STEPS; i++) out.push(bez(p0, p1, c0, c, ease(i / STEPS)));
    for (let i = 0; i <= STEPS; i++) out.push(bez(c, c1, p2, p3, ease(i / STEPS)));
  } else for (let i = 0; i <= STEPS; i++) out.push(bez(p0, p1, p2, p3, ease(i / STEPS)));
  return out.map((p) => [p[0], p[1], a.t + (len ? p[2] / njs : 0)]);
}
