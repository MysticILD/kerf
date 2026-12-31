// The streak a finger leaves on the glass: a thin bright edge that runs out to nothing.
import * as THREE from 'three';
import { HANDS } from '../view/colors.js';

const MAX = 900; // corners
const LIFE = 0.12; // seconds
const WIDE = 7; // pixels to either side at the finger

export class Trails {
  constructor(scene) {
    const g = this.geo = new THREE.BufferGeometry();
    const at = (n, s) => { const a = new THREE.BufferAttribute(new Float32Array(MAX * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.p = at('position', 3);
    this.e = at('edge', 2);
    this.c = at('tint', 3);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'attribute vec2 edge; attribute vec3 tint; varying vec2 vE; varying vec3 vC; void main(){ vE = edge; vC = tint; gl_Position = vec4(position, 1.0); }',
      fragmentShader: `precision mediump float; varying vec2 vE; varying vec3 vC;
        void main(){ float d = abs(vE.x); float core = smoothstep(0.62, 0.34, d); gl_FragColor = vec4(mix(vC, vec3(1.0), core), smoothstep(1.0, 0.72, d) * (1.0 - vE.y * vE.y)); }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 30;
    scene.add(this.mesh);
    this.list = [];
  }

  /** fingers: { px, py, pt (page ms), color }; now in ms. */
  frame(fingers, now, w, h) {
    let n = 0;
    const put = (x, y, side, age, c) => {
      this.p.setXYZ(n, (x / w) * 2 - 1, 1 - (y / h) * 2, 0);
      this.e.setXY(n, side, age);
      this.c.setXYZ(n, c.r, c.g, c.b);
      n++;
    };
    for (const f of fingers) {
      const { px, py, pt } = f;
      const c = f.color < 0 ? PLAIN : HANDS[f.color];
      const m = px.length;
      let last = null;
      for (let i = m - 1; i >= 0; i--) {
        const age = (now - pt[i]) / 1000 / LIFE;
        const a = Math.max(0, i - 1), b = Math.min(m - 1, i + 1);
        let nx = -(py[b] - py[a]), ny = px[b] - px[a];
        const l = Math.hypot(nx, ny);
        if (l < 0.01) continue;
        const r = (WIDE * Math.max(0, 1 - age)) / l;
        nx *= r; ny *= r;
        const cur = [px[i] + nx, py[i] + ny, px[i] - nx, py[i] - ny, Math.min(1, Math.max(0, age))];
        if (last && n + 6 <= MAX) {
          put(last[0], last[1], 1, last[4], c); put(last[2], last[3], -1, last[4], c); put(cur[0], cur[1], 1, cur[4], c);
          put(cur[0], cur[1], 1, cur[4], c); put(last[2], last[3], -1, last[4], c); put(cur[2], cur[3], -1, cur[4], c);
        }
        last = cur;
        if (age > 1) break;
      }
    }
    this.geo.setDrawRange(0, n);
    this.mesh.visible = n > 0;
    if (n) { this.p.needsUpdate = this.e.needsUpdate = this.c.needsUpdate = true; }
  }
}
const PLAIN = new THREE.Color('#ffffff');
