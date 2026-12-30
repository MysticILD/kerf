// The two sabers, the ribbon each leaves behind, and the pointer used in menus.
import * as THREE from 'three';
import { HANDS } from './colors.js';
import { COMMON, ENV, SCREEN, SHOW, U } from './shared.js';

const SAMPLES = 40;
const SEG = 3; // ribbon pieces between two samples
const ACROSS = 4;
const TRAIL = 0.13; // seconds
const ROWS = SAMPLES * SEG;

const v = new THREE.Vector3();
const w = new THREE.Vector3();
const m = new THREE.Matrix4();
const X = new THREE.Vector3();
const Y = new THREE.Vector3();
const Z = new THREE.Vector3();

class Ribbon {
  constructor(scene, color) {
    this.h = new Float32Array(SAMPLES * 3);
    this.t = new Float32Array(SAMPLES * 3);
    this.time = new Float32Array(SAMPLES);
    this.n = 0;
    const g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(ROWS * (ACROSS + 1) * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.uv = new THREE.BufferAttribute(new Float32Array(ROWS * (ACROSS + 1) * 2), 2).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.pos);
    g.setAttribute('uv', this.uv);
    const idx = [];
    for (let i = 0; i + 1 < ROWS; i++) {
      for (let j = 0; j < ACROSS; j++) {
        const a = i * (ACROSS + 1) + j;
        idx.push(a, a + 1, a + ACROSS + 1, a + 1, a + ACROSS + 2, a + ACROSS + 1);
      }
    }
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, ...SCREEN,
      uniforms: { col: { value: color } },
      vertexShader: 'varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 e = modelViewMatrix * vec4(position, 1.0); vD = length(e.xyz); gl_Position = projectionMatrix * e; }',
      fragmentShader: /* glsl */ `
        precision highp float; uniform vec3 col; varying vec2 vU; varying float vD;
        void main() {
          float k = 1.0 - vU.x;
          // Strongest where the blade is fastest, gone before it reaches the hand.
          float body = smoothstep(0.35, 1.0, vU.y);
          float lip = smoothstep(0.84, 0.99, vU.y);
          vec3 c = col * (k * k * body * body * 0.22 + k * k * lip * 0.75) + vec3(1.0) * k * k * k * k * lip * 0.15;
          // Close to the eye it would only be a sheet of colour in the way.
          c *= 0.25 + 0.75 * smoothstep(0.5, 1.3, vD);
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
        }`,
    }));
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }

  push(time, p) {
    const { h, t } = this;
    h.copyWithin(3, 0, (SAMPLES - 1) * 3);
    t.copyWithin(3, 0, (SAMPLES - 1) * 3);
    this.time.copyWithin(1, 0, SAMPLES - 1);
    for (let i = 0; i < 3; i++) { h[i] = p[i]; t[i] = p[i + 3]; }
    this.time[0] = time;
    this.n = Math.min(SAMPLES, this.n + 1);
    this.build(time);
  }

  build(now) {
    let used = 0;
    while (used < this.n && now - this.time[used] <= TRAIL) used++;
    if (used < this.n && used < SAMPLES) used++;
    const P = this.pos.array;
    const U = this.uv.array;
    const rows = Math.max(0, (used - 1) * SEG + 1);
    const at = (a, i, c) => a[Math.min(used - 1, Math.max(0, i)) * 3 + c];
    for (let r = 0; r < rows; r++) {
      const i = Math.floor(r / SEG);
      const f = r / SEG - i;
      const t0 = this.time[i];
      const t1 = this.time[Math.min(used - 1, i + 1)];
      const age = Math.min(1, (now - (t0 + (t1 - t0) * f)) / TRAIL);
      for (let j = 0; j <= ACROSS; j++) {
        const k = 0.12 + (0.88 * j) / ACROSS;
        const o = (r * (ACROSS + 1) + j) * 3;
        for (let c = 0; c < 3; c++) {
          const a = curve(at(this.h, i - 1, c), at(this.h, i, c), at(this.h, i + 1, c), at(this.h, i + 2, c), f);
          const b = curve(at(this.t, i - 1, c), at(this.t, i, c), at(this.t, i + 1, c), at(this.t, i + 2, c), f);
          P[o + c] = a + (b - a) * k;
        }
        U[(r * (ACROSS + 1) + j) * 2] = age;
        U[(r * (ACROSS + 1) + j) * 2 + 1] = k;
      }
    }
    const count = Math.max(0, rows - 1) * ACROSS * 6;
    this.mesh.geometry.setDrawRange(0, count);
    this.mesh.visible = count > 0;
    if (count) {
      this.pos.clearUpdateRanges(); this.pos.addUpdateRange(0, rows * (ACROSS + 1) * 3); this.pos.needsUpdate = true;
      this.uv.clearUpdateRanges(); this.uv.addUpdateRange(0, rows * (ACROSS + 1) * 2); this.uv.needsUpdate = true;
    }
  }

  clear() { this.n = 0; this.mesh.visible = false; }
}

// A smooth line through four samples, evaluated between the middle two.
function curve(a, b, c, d, t) {
  return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
}

// The hilt, turned on a lathe: [distance along the hand, radius, material]. 0 steel, 1 grip, 2 colour.
const HILTS = {
  hall: [
    [-0.028, 0.0095, 0], [-0.026, 0.0165, 0], [-0.012, 0.0185, 0], [-0.004, 0.0185, 0], [-0.003, 0.0145, 0], [0.004, 0.0145, 0], [0.005, 0.0172, 2], [0.011, 0.0172, 2], [0.012, 0.0145, 0], [0.018, 0.0145, 0],
    [0.02, 0.0158, 1], [0.118, 0.0148, 1], [0.12, 0.0165, 0], [0.128, 0.0178, 0], [0.142, 0.0178, 0], [0.148, 0.015, 0], [0.15, 0.0, 0],
  ],
  shore: [
    [-0.022, 0.0088, 2], [-0.02, 0.012, 2], [-0.016, 0.0135, 0], [0.0, 0.0168, 0], [0.02, 0.0172, 1], [0.075, 0.0152, 1], [0.13, 0.0172, 1], [0.134, 0.0174, 0], [0.152, 0.0168, 0], [0.162, 0.011, 0], [0.164, 0.0, 0],
  ],
};
function lathe(rows) {
  const N = 24;
  const pos = [], nor = [], mat = [];
  for (let i = 0; i + 1 < rows.length; i++) {
    const [z0, r0, m] = rows[i], [z1, r1, m1] = rows[i + 1];
    const l = Math.hypot(z1 - z0, r1 - r0) || 1;
    const nr = (z1 - z0) / l, nz = -(r1 - r0) / l;
    for (let j = 0; j < N; j++) {
      const p = [];
      for (const [a, z, r] of [[j, z0, r0], [j + 1, z0, r0], [j + 1, z1, r1], [j, z1, r1]]) {
        const t = (a / N) * Math.PI * 2;
        p.push([[Math.cos(t) * r, Math.sin(t) * r, z], [Math.cos(t) * nr, Math.sin(t) * nr, nz]]);
      }
      for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(...p[k][0]); nor.push(...p[k][1]); mat.push(m === m1 ? m : Math.min(m, m1)); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('mat', new THREE.Float32BufferAttribute(mat, 1));
  return g;
}

function buildSaber(color, look) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(lathe(HILTS[look]), new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...U, col: { value: color } },
    vertexShader: 'attribute float mat; varying vec3 vN; varying vec3 vP; varying vec3 vV; varying float vM; void main(){ vP = position; vM = mat; vec4 w = modelMatrix * vec4(position, 1.0); vV = cameraPosition - w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */ `
      precision highp float; varying vec3 vN; varying vec3 vP; varying vec3 vV; varying float vM; uniform vec3 col;
      ${COMMON}${ENV[look]}
      void main() {
        vec3 N = normalize(vN), V = normalize(vV);
        float f = pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 c;
        float around = atan(vP.y, vP.x) / 6.2831853;
        if (vM < 0.5) c = env(reflect(-V, N), 0.06) * mix(${look === 'hall' ? 'vec3(0.62, 0.61, 0.6)' : 'vec3(0.78, 0.62, 0.4)'}, vec3(1.0), f) + 0.01;
        else if (vM < 1.5) {
          ${look === 'hall' ? `
          // Rubber with a diamond pattern
          vec2 q = vec2(around * 16.0 + vP.z * 105.0, around * 16.0 - vP.z * 105.0);
          vec2 e = abs(fract(q) - 0.5);
          float cut = smoothstep(0.36, 0.46, max(e.x, e.y));
          c = vec3(0.018) * (0.6 + 0.4 * N.y) * (1.0 - 0.7 * cut) + env(reflect(-V, N), 0.5) * (0.035 + f * 0.3) * (1.0 - cut);` : `
          // Cord wound around the handle
          float s = vP.z * 150.0 + around;
          float r = abs(fract(s) - 0.5) * 2.0;
          c = vec3(0.34, 0.31, 0.27) * (0.22 + 0.5 * max(dot(N, normalize(vec3(-0.3, 0.8, 0.5))), 0.0)) * (1.0 - 0.75 * r * r) + env(reflect(-V, N), 0.6) * 0.02;`}
        } else c = col * 2.0;
        // Its own blade lights the end of the handle
        c += col * 0.35 * smoothstep(0.03, -0.028, vP.z) * step(vM, 0.5);
        gl_FragColor = vec4(c, 1.0);
        ${SHOW}
      }`,
  })));
  const blade = new THREE.Group();
  g.add(blade);
  // The blade is one solid rod: white in the middle, turning into its colour towards the edge.
  const rod = new THREE.CylinderGeometry(0.0075, 0.0088, 0.97, 14, 1, true);
  rod.rotateX(-Math.PI / 2);
  rod.translate(0, 0, -0.505);
  const tip = new THREE.SphereGeometry(0.0075, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  tip.rotateX(-Math.PI / 2);
  tip.translate(0, 0, -0.99);
  const glow = new THREE.ShaderMaterial({
    uniforms: { col: { value: color } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 e = modelViewMatrix * vec4(position, 1.0); vV = -e.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * e; }',
    fragmentShader: `precision highp float; uniform vec3 col; varying vec3 vN; varying vec3 vV;
      void main(){ float k = max(dot(normalize(vN), normalize(vV)), 0.0); gl_FragColor = vec4(mix(col * 2.6, vec3(4.2) + col, smoothstep(0.35, 0.85, k)), 1.0); ${SHOW} }`,
  });
  blade.add(new THREE.Mesh(rod, glow), new THREE.Mesh(tip, glow));
  // Light around the blade: a quad that always turns its flat side to the eye.
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 1), new THREE.ShaderMaterial({
    ...SCREEN, side: THREE.DoubleSide, uniforms: { col: { value: color } },
    vertexShader: /* glsl */ `
      varying vec2 vU;
      void main() {
        vec4 a = modelViewMatrix * vec4(0.0, 0.0, 0.04, 1.0);
        vec4 b = modelViewMatrix * vec4(0.0, 0.0, -1.06, 1.0);
        vec3 side = normalize(cross(b.xyz - a.xyz, (a.xyz + b.xyz) * 0.5));
        vU = vec2(position.x, position.y + 0.5);
        gl_Position = projectionMatrix * vec4(mix(a.xyz, b.xyz, vU.y) + side * position.x * 0.05, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      precision highp float; uniform vec3 col; varying vec2 vU;
      void main() {
        // distance to the blade in units of the quad's half width
        float y = max(max(0.06 - vU.y, vU.y - 0.94), 0.0) * 21.0;
        float d = min(length(vec2(vU.x, y)), 1.0);
        float k = 0.02 / (0.02 + d * d) - 0.0196;
        gl_FragColor = vec4(col * k * 0.6, 1.0);
        ${SHOW}
      }`,
  }));
  quad.renderOrder = 7;
  blade.add(quad);
  g.userData.blade = blade;
  g.traverse((o) => { o.frustumCulled = false; });
  return g;
}

export class Sabers {
  constructor(scene) {
    this.scene = scene;
    this.models = [];
    this.ribbons = HANDS.map((c) => new Ribbon(scene, c));
    this.rays = HANDS.map(() => {
      const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.06, 0, 0, -1], 3));
      const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: '#8d8f94' }));
      l.visible = false; l.frustumCulled = false; l.matrixAutoUpdate = false;
      scene.add(l);
      return l;
    });
    this.dot = new THREE.Mesh(new THREE.CircleGeometry(0.009, 20), new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: false }));
    this.dot.renderOrder = 20;
    this.dot.visible = false;
    scene.add(this.dot);
  }

  setLook(look) {
    for (const g of this.models) { this.scene.remove(g); g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); }
    this.models = HANDS.map((c) => { const g = buildSaber(c, look); g.matrixAutoUpdate = false; g.visible = false; this.scene.add(g); return g; });
  }

  // p = [hilt, tip]; up is any vector that is not along the blade.
  pose(i, p, up, time, trail) {
    const g = this.models[i];
    g.visible = true;
    Z.set(p[0] - p[3], p[1] - p[4], p[2] - p[5]).normalize();
    X.copy(up).cross(Z).normalize();
    Y.copy(Z).cross(X);
    m.makeBasis(X, Y, Z).setPosition(p[0], p[1], p[2]);
    g.matrix.copy(m);
    g.matrixWorldNeedsUpdate = true;
    U.blade.value[i * 2].set(p[0], p[1], p[2]);
    U.blade.value[i * 2 + 1].set(p[3], p[4], p[5]);
    U.bladeOn.value.setComponent(i, 1);
    if (trail) this.ribbons[i].push(time, p);
    else this.ribbons[i].clear();
  }

  hide(i) { if (this.models[i]) this.models[i].visible = false; U.bladeOn.value.setComponent(i, 0); this.ribbons[i].clear(); }

  ray(i, origin, dir, length, from = 0) {
    const l = this.rays[i];
    l.visible = length > from;
    if (!l.visible) return;
    v.copy(origin).addScaledVector(dir, length);
    m.lookAt(origin, v, w.set(0, 1, 0)).setPosition(w.copy(origin).addScaledVector(dir, from)).scale(w.set(1, 1, length - from));
    l.matrix.copy(m);
    l.matrixWorldNeedsUpdate = true;
  }

  noRays() { this.rays.forEach((r) => { r.visible = false; }); this.dot.visible = false; }
}
