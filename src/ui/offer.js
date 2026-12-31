// The block that floats beside the slab in the menu. Cutting it starts the song, resumes it or plays it again.
import * as THREE from 'three';
import { SHOW } from '../view/shared.js';

const SIZE = 0.47;
const Q = new THREE.Quaternion();
const E = new THREE.Euler();
const a = new THREE.Vector3();
const b = new THREE.Vector3();
const c = new THREE.Vector3();
const n = new THREE.Vector3();

export class Offer {
  constructor(scene) {
    this.block = { kind: 'note', dot: false, chain: false, c: 1, id: 0, pos: [0, 0, 0], rot: [0, 0, 0, 1] };
    this.list = [];
    this.act = null;
    this.gone = 0;
    this.was = [new Float64Array(6), new Float64Array(6)];
    this.sphere = new THREE.Sphere(new THREE.Vector3(), SIZE * 0.68);
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512; this.canvas.height = 112;
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.NoColorSpace;
    this.word = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.1575), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { map: { value: this.tex } },
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision highp float; varying vec2 vU; uniform sampler2D map; void main(){ float k = texture2D(map, vU).a; gl_FragColor = vec4(vec3(2.4), k); ${SHOW} }`,
    }));
    this.word.renderOrder = 6;
    this.word.visible = false;
    scene.add(this.word);
  }

  hide() { this.list.length = 0; this.act = null; this.word.visible = false; }

  letter(label) {
    if (label === this.label) return;
    this.label = label;
    const g = this.canvas.getContext('2d');
    g.clearRect(0, 0, 512, 112);
    g.font = '800 96px "Big Shoulders Stencil"';
    g.textAlign = 'center';
    g.fillText(label, 256, 88);
    this.tex.needsUpdate = true;
  }

  /** Shows the block for `o` ([label, action]) and returns how a saber cut it, if one just did. */
  frame(o, app, dt) {
    if (this.gone > 0) {
      this.gone -= dt;
      this.list.length = 0;
      this.word.visible = false;
      if (this.gone <= 0) { this.gone = 0; const act = this.taken; this.taken = null; act?.(); }
      return null;
    }
    this.act = o?.[1] || null;
    this.word.visible = !!o;
    this.list.length = o ? 1 : 0;
    if (!o) return null;
    this.list[0] = this.block;
    this.letter(o[0]);
    const B = this.block;
    const vr = !!app.session;
    B.c = vr ? app.pointer.hand : 1;
    const s = B.c ? 1 : -1;
    const t = app.now;
    if (app.phone) app.phone.offerSpot(B, t);
    else if (vr) { B.pos[0] = 0.8 * s; B.pos[1] = Math.max(0.75, app.head[1] * 0.66) + Math.sin(t * 1.3) * 0.012; B.pos[2] = -1.05; }
    else { B.pos[0] = 1.98; B.pos[1] = 1.16 + Math.sin(t * 1.3) * 0.012; B.pos[2] = -2.2; }
    if (app.phone) E.set(0.1, -0.22 + Math.sin(t * 0.7) * 0.05, 0, 'YXZ');
    else E.set(vr ? -0.35 : 0.06, -Math.atan2(B.pos[0], -B.pos[2]) * (vr ? 0.9 : 0.55) + Math.sin(t * 0.7) * 0.05, 0, 'YXZ');
    Q.setFromEuler(E);
    B.rot[0] = Q.x; B.rot[1] = Q.y; B.rot[2] = Q.z; B.rot[3] = Q.w;
    this.sphere.center.set(...B.pos);
    this.word.position.set(B.pos[0], B.pos[1] + (vr ? 0.36 : app.phone ? -0.42 : -0.36), B.pos[2]);
    if (app.phone) this.word.quaternion.identity(); else this.word.quaternion.copy(Q);
    let cut = null;
    for (let i = 0; i < 2; i++) {
      const p = app.poses[i], w = this.was[i];
      if (vr && app.live[i] && dt > 0) {
        // Closest point of the blade to the middle of the block, and how fast it moved there
        a.set(p[0], p[1], p[2]); b.set(p[3], p[4], p[5]).sub(a); c.copy(this.sphere.center).sub(a);
        const k = Math.min(1, Math.max(0, c.dot(b) / b.lengthSq()));
        const near = c.addScaledVector(b, -k).length();
        n.set(p[0] - w[0], p[1] - w[1], p[2] - w[2]).multiplyScalar(1 - k).addScaledVector(a.set(p[3] - w[3], p[4] - w[4], p[5] - w[5]), k).divideScalar(dt);
        const speed = n.length();
        if (near < SIZE * 0.42 && speed > 3 && speed < 60) {
          const d = n.clone().divideScalar(speed);
          const side = b.clone().normalize().cross(d).normalize();
          cut = { nx: side.x, ny: side.y, nz: side.z, side: 0, dx: d.x, dy: d.y, dz: d.z, speed, hand: i };
        }
      }
      w.set(p);
    }
    return cut;
  }

  take() { this.taken = this.act; this.act = null; this.gone = 0.28; }

  /** Where a ray meets the block, or null. */
  meet(ray) {
    if (!this.list.length || this.gone) return null;
    const p = ray.intersectSphere(this.sphere, a.clone());
    return p ? { point: p, dist: p.distanceTo(ray.origin) } : null;
  }
}
