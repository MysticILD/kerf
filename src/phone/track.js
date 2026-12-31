// Where is the phone in the room? Works it out from small grey camera pictures and the gyro.
//
// The gyro already tells how the phone is turned, so only three numbers are left to find, and small spots
// in the picture give them: a near spot slides past a far one when the phone moves. Each spot keeps the
// little picture it had when it was first seen and a guess of how far away it is, and both are used again
// whenever it comes back into view, so the place doesn't creep away over a song.
// Nothing here touches the page: it takes numbers and gives numbers, and also runs inside a worker.

const LEVELS = 3;
const R = 4; // half a patch, so 9 by 9
const N = 2 * R + 1;
const BIG = 8; // half of the stored picture around a spot, larger so that it can be turned and scaled
const BN = 2 * BIG + 1;
const USE = 64; // spots looked for in each picture
const KEEP = 260; // spots remembered
const NOISE = 0.8; // how well a spot can be pointed at, in pixels
const FAR = 0.5; // first guess: things are 2 m away

const patch = new Float32Array(N * N);
const gx = new Float32Array(N * N);
const gy = new Float32Array(N * N);
const wide = new Float32Array((N + 2) * (N + 2));

function shrink(src, w, h, dst) {
  const W = w >> 1;
  const H = h >> 1;
  for (let y = 0; y < H; y++) {
    let a = 2 * y * w;
    let b = a + w;
    const o = y * W;
    for (let x = 0; x < W; x++, a += 2, b += 2) dst[o + x] = (src[a] + src[a + 1] + src[b] + src[b + 1] + 2) >> 2;
  }
}

/** Turns by a small rotation vector (x, y, z) in radians: out = exp(v) * m, 3 by 3, row by row. */
export function turnBy(out, v, m) {
  const a = Math.hypot(v[0], v[1], v[2]);
  const s = a < 1e-9 ? 1 : Math.sin(a) / a;
  const c = a < 1e-9 ? 0.5 : (1 - Math.cos(a)) / (a * a);
  const [x, y, z] = v;
  const e0 = 1 - c * (y * y + z * z), e1 = c * x * y - s * z, e2 = c * x * z + s * y;
  const e3 = c * x * y + s * z, e4 = 1 - c * (x * x + z * z), e5 = c * y * z - s * x;
  const e6 = c * x * z - s * y, e7 = c * y * z + s * x, e8 = 1 - c * (x * x + y * y);
  for (let i = 0; i < 3; i++) {
    const p = m[i], q = m[3 + i], r = m[6 + i];
    TMP[i] = e0 * p + e1 * q + e2 * r;
    TMP[3 + i] = e3 * p + e4 * q + e5 * r;
    TMP[6 + i] = e6 * p + e7 * q + e8 * r;
  }
  out.set(TMP);
  return out;
}
const TMP = new Float64Array(9);

export class Tracker {
  /** @param f focal length in pixels, a guess is enough */
  constructor(w, h, f) {
    this.w = w; this.h = h;
    this.f = f;
    this.f0 = f;
    this.fInfo = 1 / (f * 0.08) ** 2;
    this.pyr = [];
    for (let l = 0, a = w, b = h; l < LEVELS; l++, a >>= 1, b >>= 1) this.pyr.push({ w: a, h: b, d: new Uint8Array(a * b) });
    this.score = new Float32Array((w >> 1) * (h >> 1));
    this.reset();
  }

  reset() {
    this.spots = [];
    this.p = new Float64Array(3);
    this.v = new Float64Array(3);
    this.fix = new Float64Array([1, 0, 0, 0, 1, 0, 0, 0, 1]); // between the gyro's world and the spots'
    this.time = -1;
    this.good = 0;
    this.lost = 0;
    this.n = 0;
  }

  /**
   * One picture. d: grey bytes, Rg: how the camera was turned (camera to world, x right, y down, z ahead),
   * t: when, in seconds. Afterwards p holds the place in metres, more or less, and ok says whether to trust it.
   */
  frame(d, Rg, t) {
    const { pyr, p, v } = this;
    pyr[0].d.set(d);
    for (let l = 1; l < LEVELS; l++) shrink(pyr[l - 1].d, pyr[l - 1].w, pyr[l - 1].h, pyr[l].d);
    const dt = this.time < 0 ? 0 : Math.min(0.2, Math.max(0.001, t - this.time));
    this.time = t;
    this.n++;
    const Rw = this.Rw || (this.Rw = new Float64Array(9));
    mul(Rw, this.fix, Rg);

    if (!this.spots.length) { this.add(Rw); this.ok = false; return this; }

    // Look where each spot should be now
    const q = this.q || (this.q = new Float64Array(3));
    for (let i = 0; i < 3; i++) q[i] = p[i] + v[i] * dt * 0.85;
    const seen = this.look(Rw, q);
    const fitOk = seen.length >= 8 && this.solve(Rw, q, seen);
    const inl = seen.filter((s) => s.in);
    this.ok = fitOk && inl.length >= Math.max(8, seen.length * 0.45);
    this.used = inl.length;
    if (this.ok) {
      this.lost = 0;
      this.good++;
      for (let i = 0; i < 3; i++) {
        const nv = dt ? (q[i] - p[i]) / dt : 0;
        v[i] += (nv - v[i]) * 0.5;
        p[i] = q[i];
      }
      for (const s of seen) this.learn(s, Rw, p);
    } else {
      this.lost++;
      this.good = 0;
      v.fill(0);
      // Nothing fits any more. Start again from here, without a jump.
      if (this.lost > 20) { this.spots = []; this.lost = 0; this.add(Rw); }
      return this;
    }
    this.spots = this.spots.filter((s) => s.bad < 4 && !(s.age > 30 && s.hits < s.age * 0.35));
    if (inl.length < USE * 0.75 || this.n % 10 === 0) this.add(Rw);
    return this;
  }

  // Where a spot shows for a camera at c turned by Rw. Fills s.u, s.w (pixels), s.z.
  see(s, Rw, c) {
    const r = 1 / s.rho;
    const x = s.c[0] + s.d[0] * r - c[0], y = s.c[1] + s.d[1] * r - c[1], z = s.c[2] + s.d[2] * r - c[2];
    const a = Rw[0] * x + Rw[3] * y + Rw[6] * z;
    const b = Rw[1] * x + Rw[4] * y + Rw[7] * z;
    const e = Rw[2] * x + Rw[5] * y + Rw[8] * z;
    s.cx = a; s.cy = b; s.cz = e;
    if (e < 0.05) return false;
    s.u = (this.f * a) / e + this.w / 2 - 0.5;
    s.v = (this.f * b) / e + this.h / 2 - 0.5;
    return true;
  }

  look(Rw, c) {
    const list = [];
    const m = 10;
    for (const s of this.spots) {
      if (this.see(s, Rw, c) && s.u > m && s.v > m && s.u < this.w - m && s.v < this.h - m) list.push(s);
    }
    // The ones that are known best come first, but spread over the picture.
    const cells = this.cells || (this.cells = new Uint8Array(48));
    cells.fill(0);
    for (const s of list) s.rank = s.sd / s.rho + (s.hits ? 0 : 1);
    list.sort((a, b) => a.rank - b.rank);
    const pick = [];
    for (const s of list) {
      const k = ((s.v * 6) / this.h | 0) * 8 + ((s.u * 8) / this.w | 0);
      if (cells[k] >= 3) continue;
      cells[k]++;
      pick.push(s);
      if (pick.length >= USE) break;
    }
    const seen = [];
    for (const s of pick) {
      s.age++;
      if (this.find(s, Rw)) seen.push(s);
      else s.bad += 0.34;
    }
    return seen;
  }

  // Slides the spot's own picture around near where it should be until it fits.
  find(s, Rw) {
    // How the stored picture looks from here: a 2 by 2 stretch between the two views.
    const z = s.cz * s.rho; // how much farther it is now
    const m = this.M || (this.M = new Float64Array(9));
    mulT(m, Rw, s.R); // from the first view to this one
    const px = (s.u0 - this.w / 2 + 0.5) / this.f, py = (s.v0 - this.h / 2 + 0.5) / this.f;
    const qx = s.cx / s.cz, qy = s.cy / s.cz;
    const k = 1 / z;
    const a = (m[0] - qx * m[6]) * k, b = (m[1] - qx * m[7]) * k;
    const c = (m[3] - qy * m[6]) * k, d = (m[4] - qy * m[7]) * k;
    void px; void py;
    const det = a * d - b * c;
    if (det < 0.35 || det > 2.8) return false;
    const ia = d / det, ib = -b / det, ic = -c / det, id = a / det;
    let u = s.u, v = s.v;
    for (let l = LEVELS - 1; l >= 0; l--) {
      const I = this.pyr[l];
      const k2 = 1 / (1 << l);
      const T = s.img[l];
      // the stored picture as it should look now, one pixel wider all round for its slopes
      let sum = 0;
      for (let y = -R - 1, i = 0; y <= R + 1; y++) {
        for (let x = -R - 1; x <= R + 1; x++, i++) {
          const X = ia * x + ib * y + BIG, Y = ic * x + id * y + BIG;
          if (X < 0 || Y < 0 || X >= BN - 1 || Y >= BN - 1) return false;
          const xi = X | 0, yi = Y | 0, fx = X - xi, fy = Y - yi, o = yi * BN + xi;
          wide[i] = (T[o] * (1 - fx) + T[o + 1] * fx) * (1 - fy) + (T[o + BN] * (1 - fx) + T[o + BN + 1] * fx) * fy;
        }
      }
      const WN = N + 2;
      let hxx = 0, hxy = 0, hyy = 0, gX = 0, gY = 0;
      for (let y = 0, i = 0; y < N; y++) {
        for (let x = 0; x < N; x++, i++) {
          const o = (y + 1) * WN + x + 1;
          patch[i] = wide[o];
          sum += wide[o];
          const dx = (wide[o + 1] - wide[o - 1]) / 2, dy = (wide[o + WN] - wide[o - WN]) / 2;
          gx[i] = dx; gy[i] = dy; gX += dx; gY += dy;
        }
      }
      const NN = N * N;
      gX /= NN; gY /= NN;
      const mean = sum / NN;
      let vt = 0;
      for (let i = 0; i < NN; i++) {
        gx[i] -= gX; gy[i] -= gY; patch[i] -= mean;
        vt += patch[i] * patch[i];
        hxx += gx[i] * gx[i]; hxy += gx[i] * gy[i]; hyy += gy[i] * gy[i];
      }
      const D = hxx * hyy - hxy * hxy;
      if (D < 1e3 || vt < 400) return false;
      let U = (u + 0.5) * k2 - 0.5, V = (v + 0.5) * k2 - 0.5;
      let ncc = 0;
      const steps = l ? 6 : 8;
      for (let it = 0; it < steps; it++) {
        const xi = Math.floor(U), yi = Math.floor(V);
        if (xi < R + 1 || yi < R + 1 || xi >= I.w - R - 2 || yi >= I.h - R - 2) return false;
        const fx = U - xi, fy = V - yi;
        const w00 = (1 - fx) * (1 - fy), w01 = fx * (1 - fy), w10 = (1 - fx) * fy, w11 = fx * fy;
        let si = 0, sii = 0, sit = 0, bx = 0, by = 0;
        for (let y = 0, i = 0; y < N; y++) {
          let o = (yi - R + y) * I.w + xi - R;
          for (let x = 0; x < N; x++, i++, o++) {
            const g = I.d[o] * w00 + I.d[o + 1] * w01 + I.d[o + I.w] * w10 + I.d[o + I.w + 1] * w11;
            si += g; sii += g * g; sit += g * patch[i];
            bx += g * gx[i]; by += g * gy[i];
          }
        }
        const vi = sii - (si * si) / NN;
        ncc = sit / Math.sqrt(vi * vt + 1e-6);
        const gain = Math.sqrt(vt / (vi + 1e-6));
        // brightness and contrast may have changed, so both are taken out
        let ex = bx * gain, ey = by * gain;
        for (let i = 0; i < NN; i++) { ex -= patch[i] * gx[i]; ey -= patch[i] * gy[i]; }
        const su = (hyy * ex - hxy * ey) / D, sv = (hxx * ey - hxy * ex) / D;
        U -= su; V -= sv;
        if (Math.abs(su) + Math.abs(sv) < 0.03) break;
      }
      u = (U + 0.5) / k2 - 0.5; v = (V + 0.5) / k2 - 0.5;
      if (l === 0 && ncc < 0.8) return false;
      if (l && ncc < 0.4) return false;
    }
    if (Math.hypot(u - s.u, v - s.v) > 26) return false;
    s.mu = u; s.mv = v;
    return true;
  }

  // Finds the place (and a small correction of the turn and the lens) that explains where the spots were seen.
  solve(Rw, c, seen) {
    const { f, w, h } = this;
    const f0 = f;
    const A = this.A || (this.A = new Float64Array(49));
    const b = this.B || (this.B = new Float64Array(7));
    const rot = [0, 0, 0];
    const R0 = Float64Array.from(Rw);
    const back = Float64Array.from(c);
    const rInfo = 1 / 0.012 ** 2; // the gyro's own word on the turn, about 0.7 degrees
    for (let it = 0; it < 7; it++) {
      A.fill(0); b.fill(0);
      const cut = it < 2 ? 6 : it < 4 ? 3.5 : 2.5;
      for (const s of seen) {
        if (!this.see(s, Rw, c)) { s.in = false; continue; }
        const iz = 1 / s.cz;
        const x = s.cx * iz, y = s.cy * iz;
        const ru = s.mu - s.u, rv = s.mv - s.v;
        // how the picture moves when the guess of the distance changes
        const F = this.f * iz;
        const k = -1 / (s.rho * s.rho);
        const dx = (Rw[0] * s.d[0] + Rw[3] * s.d[1] + Rw[6] * s.d[2]) * k;
        const dy = (Rw[1] * s.d[0] + Rw[4] * s.d[1] + Rw[7] * s.d[2]) * k;
        const dz = (Rw[2] * s.d[0] + Rw[5] * s.d[1] + Rw[8] * s.d[2]) * k;
        const ju = F * (dx - x * dz), jv = F * (dy - y * dz);
        const n2 = NOISE * NOISE, q = s.sd * s.sd;
        const s00 = n2 + ju * ju * q, s01 = ju * jv * q, s11 = n2 + jv * jv * q;
        const D = s00 * s11 - s01 * s01;
        const i00 = s11 / D, i01 = -s01 / D, i11 = s00 / D;
        const e2 = ru * ru * i00 + 2 * ru * rv * i01 + rv * rv * i11;
        const e = Math.sqrt(e2);
        s.err = e;
        s.in = e < cut * 1.6;
        const wt = e < cut ? (1 - (e / cut) ** 2) ** 2 : 0;
        if (!wt) continue;
        // columns: place x y z in the world, turn x y z in the camera, lens
        for (let i = 0; i < 3; i++) {
          JU[i] = -F * (Rw[i * 3] - x * Rw[i * 3 + 2]);
          JV[i] = -F * (Rw[i * 3 + 1] - y * Rw[i * 3 + 2]);
        }
        const g = this.f;
        JU[3] = -g * -x * y; JU[4] = -g * (1 + x * x); JU[5] = g * y;
        JV[3] = g * (1 + y * y); JV[4] = -g * x * y; JV[5] = -g * x;
        JU[6] = x; JV[6] = y;
        for (let i = 0; i < 7; i++) {
          const a0 = wt * (JU[i] * i00 + JV[i] * i01), a1 = wt * (JU[i] * i01 + JV[i] * i11);
          b[i] += a0 * ru + a1 * rv;
          for (let j = i; j < 7; j++) A[i * 7 + j] += a0 * JU[j] + a1 * JV[j];
        }
      }
      for (let i = 3; i < 6; i++) { A[i * 8] += rInfo; b[i] -= rInfo * rot[i - 3]; }
      A[48] += this.fInfo; b[6] -= this.fInfo * (this.f - f0);
      for (let i = 0; i < 3; i++) { A[i * 8] += 4; b[i] -= 4 * (c[i] - back[i]); } // a hint of standing still
      const lens = A[48];
      if (!chol(A, b, 7)) { this.f = f0; return false; }
      for (let i = 0; i < 3; i++) { c[i] += b[i]; rot[i] += b[3 + i]; }
      this.f = Math.min(this.f0 * 1.35, Math.max(this.f0 * 0.75, this.f + b[6]));
      this.lens = lens;
      // The turn is in the camera's own axes: new = old * exp(turn)
      transpose(TR, Rw);
      turnBy(TR, [-b[3], -b[4], -b[5]], TR);
      transpose(Rw, TR);
      if (Math.abs(b[0]) + Math.abs(b[1]) + Math.abs(b[2]) < 1e-4 && it > 3) break;
    }
    this.rot = rot;
    const far = Math.hypot(c[0] - back[0], c[1] - back[1], c[2] - back[2]);
    if (!(far < 0.6)) { this.f = f0; Rw.set(R0); return false; }
    // Learn the lens slowly, and let the correction of the turn settle.
    this.fInfo = Math.min(1 / (0.004 * this.f0) ** 2, this.fInfo * 0.999 + (this.lens - this.fInfo) * 0.02);
    transpose(TR, R0);
    mul(TW, Rw, TR); // what was added, seen from the world
    const g = 0.25;
    const vx = ((TW[7] - TW[5]) / 2) * g, vy = ((TW[2] - TW[6]) / 2) * g, vz = ((TW[3] - TW[1]) / 2) * g;
    turnBy(this.fix, [vx, vy, vz], this.fix);
    void w; void h;
    return true;
  }

  // A spot was seen from a new place: that says something about how far away it is.
  learn(s, Rw, c) {
    if (!s.in) { s.bad++; return; }
    if (!this.see(s, Rw, c)) return;
    const iz = 1 / s.cz, x = s.cx * iz, y = s.cy * iz, F = this.f * iz;
    const k = -1 / (s.rho * s.rho);
    const dx = (Rw[0] * s.d[0] + Rw[3] * s.d[1] + Rw[6] * s.d[2]) * k;
    const dy = (Rw[1] * s.d[0] + Rw[4] * s.d[1] + Rw[7] * s.d[2]) * k;
    const dz = (Rw[2] * s.d[0] + Rw[5] * s.d[1] + Rw[8] * s.d[2]) * k;
    const ju = F * (dx - x * dz), jv = F * (dy - y * dz);
    const n2 = (NOISE * 2.2) ** 2; // the place itself is only known so well
    const info = 1 / (s.sd * s.sd) + (ju * ju + jv * jv) / n2;
    const step = (ju * (s.mu - s.u) + jv * (s.mv - s.v)) / n2 / info;
    s.rho = Math.min(6, Math.max(0.03, s.rho + step));
    s.sd = Math.max(0.004, Math.sqrt(1 / info) * 1.002);
    s.hits++;
    s.bad = Math.max(0, s.bad - 0.5);
  }

  // Picks new spots where the picture has corners and none are known yet.
  add(Rw) {
    const I = this.pyr[1];
    const { w, h, d } = I;
    const cols = 8, rows = 6;
    const have = new Uint8Array(cols * rows);
    let known = 0, sum = 0;
    const near = [];
    for (const s of this.spots) {
      if (!this.see(s, Rw, this.p) || s.u < 0 || s.v < 0 || s.u >= this.w || s.v >= this.h) continue;
      have[((s.v * rows) / this.h | 0) * cols + ((s.u * cols) / this.w | 0)]++;
      near.push(s);
      if (s.hits > 5) { known++; sum += s.cz; }
    }
    const depth = known > 6 ? sum / known : 1 / FAR;
    const cw = w / cols, ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (have[r * cols + c] >= 2) continue;
        let best = 90, bx = 0, by = 0;
        const x0 = Math.max(BIG + 2, Math.ceil(c * cw)), x1 = Math.min(w - BIG - 3, (c + 1) * cw);
        const y0 = Math.max(BIG + 2, Math.ceil(r * ch)), y1 = Math.min(h - BIG - 3, (r + 1) * ch);
        for (let y = y0; y < y1; y += 2) {
          for (let x = x0; x < x1; x += 2) {
            const o = y * w + x;
            const q = Math.abs(d[o + 2] - d[o]) + Math.abs(d[o - 2] - d[o]) + Math.abs(d[o + 2 * w] - d[o]) + Math.abs(d[o - 2 * w] - d[o]);
            if (q < 24) continue;
            const e = corner(d, w, x, y);
            if (e > best) { best = e; bx = x; by = y; }
          }
        }
        if (!bx) continue;
        const u = bx * 2 + 0.5, v = by * 2 + 0.5;
        if (near.some((s) => Math.abs(s.u - u) + Math.abs(s.v - v) < 9)) continue;
        this.keep(Math.round(u), Math.round(v), Rw, depth);
      }
    }
    if (this.spots.length > KEEP) {
      this.spots.sort((a, b) => b.hits - a.hits + (b.born - a.born) * 0.02);
      this.spots.length = KEEP;
    }
  }

  keep(u, v, Rw, depth) {
    const img = [];
    for (let l = 0; l < LEVELS; l++) {
      const I = this.pyr[l];
      const k = 1 / (1 << l);
      const U = (u + 0.5) * k - 0.5, V = (v + 0.5) * k - 0.5;
      const xi = Math.floor(U) - BIG, yi = Math.floor(V) - BIG;
      const fx = U - Math.floor(U), fy = V - Math.floor(V);
      const t = new Float32Array(BN * BN);
      for (let y = 0; y < BN; y++) {
        for (let x = 0; x < BN; x++) {
          const X = Math.min(I.w - 2, Math.max(0, xi + x)), Y = Math.min(I.h - 2, Math.max(0, yi + y)), o = Y * I.w + X;
          t[y * BN + x] = (I.d[o] * (1 - fx) + I.d[o + 1] * fx) * (1 - fy) + (I.d[o + I.w] * (1 - fx) + I.d[o + I.w + 1] * fx) * fy;
        }
      }
      img.push(t);
    }
    const x = (u - this.w / 2 + 0.5) / this.f, y = (v - this.h / 2 + 0.5) / this.f;
    this.spots.push({
      u0: u, v0: v, img, R: Float64Array.from(Rw), c: Float64Array.from(this.p),
      d: [Rw[0] * x + Rw[1] * y + Rw[2], Rw[3] * x + Rw[4] * y + Rw[5], Rw[6] * x + Rw[7] * y + Rw[8]],
      rho: 1 / depth, sd: 0.5 / depth, hits: 0, bad: 0, age: 0, born: this.n, u: 0, v: 0,
    });
  }
}

const JU = new Float64Array(7);
const JV = new Float64Array(7);
const TR = new Float64Array(9);
const TW = new Float64Array(9);

function corner(d, w, x, y) {
  let a = 0, b = 0, c = 0;
  for (let j = -2; j <= 2; j++) {
    for (let i = -2; i <= 2; i++) {
      const o = (y + j) * w + x + i;
      const gX = d[o + 1] - d[o - 1], gY = d[o + w] - d[o - w];
      a += gX * gX; b += gX * gY; c += gY * gY;
    }
  }
  a /= 25; b /= 25; c /= 25;
  return (a + c) / 2 - Math.sqrt(((a - c) / 2) ** 2 + b * b);
}

function mul(o, a, b) {
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) MT[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
  o.set(MT);
}
// a' * b
function mulT(o, a, b) {
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) MT[r * 3 + c] = a[r] * b[c] + a[3 + r] * b[3 + c] + a[6 + r] * b[6 + c];
  o.set(MT);
}
const MT = new Float64Array(9);
function transpose(o, a) { MT[0] = a[0]; MT[1] = a[3]; MT[2] = a[6]; MT[3] = a[1]; MT[4] = a[4]; MT[5] = a[7]; MT[6] = a[2]; MT[7] = a[5]; MT[8] = a[8]; o.set(MT); }

// Solves A x = b for a symmetric A given by its upper half. b becomes x.
function chol(A, b, n) {
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      let s = A[i * n + j];
      for (let k = 0; k < i; k++) s -= A[k * n + i] * A[k * n + j];
      if (i === j) { if (s <= 1e-12) return false; A[i * n + i] = Math.sqrt(s); } else A[i * n + j] = s / A[i * n + i];
    }
  }
  for (let i = 0; i < n; i++) { let s = b[i]; for (let k = 0; k < i; k++) s -= A[k * n + i] * b[k]; b[i] = s / A[i * n + i]; }
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let k = i + 1; k < n; k++) s -= A[i * n + k] * b[k]; b[i] = s / A[i * n + i]; }
  return true;
}
