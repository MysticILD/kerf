// The two sabers, the ribbon each leaves behind, and the pointer used in menus.
import * as THREE from 'three';
import { HANDS } from './colors.js';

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
      side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { col: { value: color } },
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        precision mediump float; uniform vec3 col; varying vec2 vU;
        void main() {
          float k = 1.0 - vU.x;
          float tip = vU.y;
          float a = k * k * (0.12 + 0.55 * tip * tip);
          vec3 c = mix(col, vec3(1.0), k * k * k * k * smoothstep(0.55, 1.0, tip) * 0.85);
          gl_FragColor = vec4(c * a, 1.0);
          #include <colorspace_fragment>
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

function buildSaber(color) {
  const g = new THREE.Group();
  const grip = new THREE.MeshBasicMaterial({ color: '#202124' });
  const steel = new THREE.MeshBasicMaterial({ color: '#c9ccd1' });
  const tint = new THREE.MeshBasicMaterial({ color });
  const add = (geo, mat, z) => {
    geo.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.z = z;
    g.add(mesh);
    return mesh;
  };
  // The hilt runs behind the hand; the blade starts at the origin and points along -z.
  add(new THREE.CylinderGeometry(0.0135, 0.0135, 0.13, 8), grip, 0.075);
  add(new THREE.CylinderGeometry(0.0165, 0.0165, 0.014, 8), steel, 0.146);
  add(new THREE.CylinderGeometry(0.0165, 0.0165, 0.012, 8), tint, 0.01);
  for (let i = 0; i < 3; i++) add(new THREE.CylinderGeometry(0.0152, 0.0152, 0.006, 8), steel, 0.045 + i * 0.03);
  const blade = new THREE.Group();
  g.add(blade);
  const core = new THREE.CylinderGeometry(0.0052, 0.0078, 0.985, 8);
  core.rotateX(-Math.PI / 2);
  core.translate(0, 0, -0.495);
  blade.add(new THREE.Mesh(core, new THREE.MeshBasicMaterial({ color: '#ffffff' })));
  const shell = new THREE.CylinderGeometry(0.0095, 0.0135, 1, 10, 1, true);
  shell.rotateX(-Math.PI / 2);
  shell.translate(0, 0, -0.5);
  blade.add(new THREE.Mesh(shell, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { col: { value: color } },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision mediump float; uniform vec3 col; varying vec3 vN;
      void main(){ gl_FragColor = vec4(col * (0.35 + 0.75 * abs(vN.z)), 1.0);
      #include <colorspace_fragment>
      }`,
  })));
  // Light around the blade: one quad that always turns its flat side to the eye.
  const halo = new THREE.PlaneGeometry(2, 1);
  const quad = new THREE.Mesh(halo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { col: { value: color } },
    vertexShader: /* glsl */ `
      varying vec2 vU;
      void main() {
        vec4 a = modelViewMatrix * vec4(0.0, 0.0, 0.05, 1.0);
        vec4 b = modelViewMatrix * vec4(0.0, 0.0, -1.05, 1.0);
        vec3 side = normalize(cross(b.xyz - a.xyz, (a.xyz + b.xyz) * 0.5));
        vU = vec2(position.x, position.y + 0.5);
        vec3 p = mix(a.xyz, b.xyz, vU.y) + side * position.x * 0.075;
        gl_Position = projectionMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      precision mediump float; uniform vec3 col; varying vec2 vU;
      void main() {
        float d = 1.0 - abs(vU.x);
        float ends = smoothstep(0.0, 0.06, vU.y) * smoothstep(1.0, 0.94, vU.y);
        gl_FragColor = vec4(col * d * d * d * 0.5 * ends, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  quad.frustumCulled = false;
  blade.add(quad);
  g.userData.blade = blade;
  g.traverse((o) => { o.frustumCulled = false; });
  return g;
}

export class Sabers {
  constructor(scene) {
    this.models = HANDS.map((c) => { const g = buildSaber(c); g.matrixAutoUpdate = false; g.visible = false; scene.add(g); return g; });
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
    if (trail) this.ribbons[i].push(time, p);
    else this.ribbons[i].clear();
  }

  hide(i) { this.models[i].visible = false; this.ribbons[i].clear(); }

  ray(i, origin, dir, length) {
    const l = this.rays[i];
    l.visible = length > 0;
    if (!l.visible) return;
    v.copy(origin).addScaledVector(dir, length);
    m.lookAt(origin, v, w.set(0, 1, 0)).setPosition(origin).scale(w.set(1, 1, length));
    l.matrix.copy(m);
    l.matrixWorldNeedsUpdate = true;
  }

  noRays() { this.rays.forEach((r) => { r.visible = false; }); this.dot.visible = false; }
}
