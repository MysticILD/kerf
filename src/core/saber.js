// A saber's recent path, and how much of a swing it amounts to.
import { angleBetween, clamp } from './vec.js';

const SIZE = 256;
const HISTORY = 0.4; // seconds of swing that count

export const PRE_ANGLE = 100;
export const POST_ANGLE = 60;
export const MIN_CUT_SPEED = 2;

const keep = (off) => 1 - clamp((off - 75) / 15, 0, 1);

export class Saber {
  constructor() {
    this.hx = new Float64Array(SIZE); this.hy = new Float64Array(SIZE); this.hz = new Float64Array(SIZE);
    this.tx = new Float64Array(SIZE); this.ty = new Float64Array(SIZE); this.tz = new Float64Array(SIZE);
    this.nx = new Float64Array(SIZE); this.ny = new Float64Array(SIZE); this.nz = new Float64Array(SIZE);
    this.ang = new Float64Array(SIZE);
    this.time = new Float64Array(SIZE);
    this.count = 0;
    this.cur = -1;
    this.speed = 0;
  }

  reset() { this.count = 0; this.cur = -1; this.speed = 0; }
  get prev() { return (this.cur + SIZE - 1) % SIZE; }

  add(time, hx, hy, hz, tx, ty, tz) {
    const p = this.cur;
    const c = (this.cur + 1) % SIZE;
    this.cur = c;
    this.hx[c] = hx; this.hy[c] = hy; this.hz[c] = hz;
    this.tx[c] = tx; this.ty[c] = ty; this.tz[c] = tz;
    this.time[c] = time;
    if (this.count === 0) {
      this.nx[c] = 0; this.ny[c] = 0; this.nz[c] = 0; this.ang[c] = 0; this.speed = 0;
    } else {
      const bx = tx - hx, by = ty - hy, bz = tz - hz;
      const mx = (this.hx[p] + this.tx[p]) / 2 - hx;
      const my = (this.hy[p] + this.ty[p]) / 2 - hy;
      const mz = (this.hz[p] + this.tz[p]) / 2 - hz;
      let nx = by * mz - bz * my;
      let ny = bz * mx - bx * mz;
      let nz = bx * my - by * mx;
      const m = Math.sqrt(nx * nx + ny * ny + nz * nz);
      if (m > 1e-9) { nx /= m; ny /= m; nz /= m; } else { nx = this.nx[p]; ny = this.ny[p]; nz = this.nz[p]; }
      this.nx[c] = nx; this.ny[c] = ny; this.nz[c] = nz;
      this.ang[c] = angleBetween(bx, by, bz, this.tx[p] - this.hx[p], this.ty[p] - this.hy[p], this.tz[p] - this.hz[p]);
      const dt = time - this.time[p];
      if (dt > 0) {
        const d = Math.hypot(tx - this.tx[p], ty - this.ty[p], tz - this.tz[p]);
        this.speed = d / dt;
      }
    }
    this.count = Math.min(SIZE, this.count + 1);
  }

  // Share of a full wind-up behind the newest sample, 0 to 1.
  preSwing(firstAngle) {
    if (this.count < 2) return 0;
    const c = this.cur;
    const t0 = this.time[c];
    let last = t0;
    let sum = (firstAngle === undefined ? this.ang[c] : firstAngle) / PRE_ANGLE;
    for (let k = 1; k < this.count - 1; k++) {
      if (t0 - last >= HISTORY) break;
      const i = (c - k + SIZE) % SIZE;
      const off = angleBetween(this.nx[i], this.ny[i], this.nz[i], this.nx[c], this.ny[c], this.nz[c]);
      if (off > 90) break;
      sum += (this.ang[i] * keep(off)) / PRE_ANGLE;
      last = this.time[i];
      if (sum >= 1) return 1;
    }
    return Math.min(1, sum);
  }
}

// Follows one cut until its follow-through is over.
export class Swing {
  constructor() { this.active = false; }

  start(saber, note, dist) {
    const c = saber.cur;
    this.saber = saber;
    this.note = note;
    this.active = true;
    this.crossed = false;
    this.nx = saber.nx[c]; this.ny = saber.ny[c]; this.nz = saber.nz[c];
    this.cutTime = saber.time[c];
    this.pre = saber.preSwing();
    this.post = 0;
    this.dist = dist;
    this.cx = note.pos[0]; this.cy = note.pos[1]; this.cz = note.pos[2];
    // The note's middle plane, square to the cut.
    const q = note.rot;
    const fx = 2 * (q[0] * q[2] + q[3] * q[1]);
    const fy = 2 * (q[1] * q[2] - q[3] * q[0]);
    const fz = 1 - 2 * (q[0] * q[0] + q[1] * q[1]);
    this.px = this.ny * fz - this.nz * fy;
    this.py = this.nz * fx - this.nx * fz;
    this.pz = this.nx * fy - this.ny * fx;
  }

  // Call once per frame after the saber got its new sample. Returns false when finished.
  update() {
    if (!this.active) return false;
    const s = this.saber;
    const c = s.cur;
    const p = s.prev;
    if (s.time[c] - this.cutTime > HISTORY) return (this.active = false);
    if (s.count < 2) return true;
    const side = (i) => this.px * (s.tx[i] - this.cx) + this.py * (s.ty[i] - this.cy) + this.pz * (s.tz[i] - this.cz);
    const a = side(p);
    const b = side(c);
    if (!this.crossed && a > 0 !== b > 0) {
      const k = a / (a - b);
      const tx = s.tx[p] + (s.tx[c] - s.tx[p]) * k - (s.hx[p] + s.hx[c]) / 2;
      const ty = s.ty[p] + (s.ty[c] - s.ty[p]) * k - (s.hy[p] + s.hy[c]) / 2;
      const tz = s.tz[p] + (s.tz[c] - s.tz[p]) * k - (s.hz[p] + s.hz[c]) / 2;
      const before = angleBetween(tx, ty, tz, s.tx[p] - s.hx[p], s.ty[p] - s.hy[p], s.tz[p] - s.hz[p]);
      const after = angleBetween(tx, ty, tz, s.tx[c] - s.hx[c], s.ty[c] - s.hy[c], s.tz[c] - s.hz[c]);
      this.cutTime = s.time[c];
      this.pre = s.preSwing(before);
      this.post = after / POST_ANGLE;
      this.crossed = true;
    } else {
      const off = angleBetween(s.nx[c], s.ny[c], s.nz[c], this.nx, this.ny, this.nz);
      if (off > 90) return (this.active = false);
      this.post += (s.ang[c] * keep(off)) / POST_ANGLE;
    }
    if (this.post >= 1) {
      this.post = 1;
      return (this.active = false);
    }
    return true;
  }
}
