// Did the blade pass through a box or a ball between two frames?
// Everything is worked out in the note's own space, so the note's movement counts too.
import { quatInvRotate } from './vec.js';

const a = new Float64Array(3);
const ph = new Float64Array(3);
const pt = new Float64Array(3);
const ch = new Float64Array(3);
const ct = new Float64Array(3);

export function toNoteSpace(o, s) {
  const p = s.prev;
  const c = s.cur;
  const P = o.prevPos, Q = o.prevRot, p2 = o.pos, q2 = o.rot;
  quatInvRotate(ph, Q, s.hx[p] - P[0], s.hy[p] - P[1], s.hz[p] - P[2]);
  quatInvRotate(pt, Q, s.tx[p] - P[0], s.ty[p] - P[1], s.tz[p] - P[2]);
  quatInvRotate(ch, q2, s.hx[c] - p2[0], s.hy[c] - p2[1], s.hz[c] - p2[2]);
  quatInvRotate(ct, q2, s.tx[c] - p2[0], s.ty[c] - p2[1], s.tz[c] - p2[2]);
}

// How many pieces to break this frame's sweep into, so that a fast arc is followed and not cut short.
export function sweepSteps() {
  const ax = pt[0] - ph[0], ay = pt[1] - ph[1], az = pt[2] - ph[2];
  const bx = ct[0] - ch[0], by = ct[1] - ch[1], bz = ct[2] - ch[2];
  const d = (ax * bx + ay * by + az * bz) / Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz) + 1e-12);
  const ang = Math.acos(d > 1 ? 1 : d < -1 ? -1 : d);
  return Math.min(24, 1 + Math.floor(ang / 0.105)); // one piece for every 6 degrees
}

export function near(radius) {
  // Cheap test first: closest the frame's two blade lines and hull can come to the note.
  for (let i = 0; i < 3; i++) {
    const lo = Math.min(ph[i], pt[i], ch[i], ct[i]);
    const hi = Math.max(ph[i], pt[i], ch[i], ct[i]);
    if (lo > radius || hi < -radius) return false;
  }
  return true;
}

function bladeAt(k, h, t) {
  // Hilt moves in a line, the blade turns at even speed around it.
  const ax = pt[0] - ph[0], ay = pt[1] - ph[1], az = pt[2] - ph[2];
  const bx = ct[0] - ch[0], by = ct[1] - ch[1], bz = ct[2] - ch[2];
  const la = Math.sqrt(ax * ax + ay * ay + az * az);
  const lb = Math.sqrt(bx * bx + by * by + bz * bz);
  let d = (ax * bx + ay * by + az * bz) / (la * lb + 1e-12);
  d = d > 1 ? 1 : d < -1 ? -1 : d;
  const th = Math.acos(d);
  let wa = 1 - k;
  let wb = k;
  if (th > 1e-3 && th < 3.1) {
    const s = Math.sin(th);
    wa = Math.sin((1 - k) * th) / s;
    wb = Math.sin(k * th) / s;
  }
  for (let i = 0; i < 3; i++) h[i] = ph[i] + (ch[i] - ph[i]) * k;
  t[0] = h[0] + ax * wa + bx * wb;
  t[1] = h[1] + ay * wa + by * wb;
  t[2] = h[2] + az * wa + bz * wb;
}

const h0 = new Float64Array(3);
const t0 = new Float64Array(3);
const h1 = new Float64Array(3);
const t1 = new Float64Array(3);

export function setPiece(i, n) {
  bladeAt(i / n, h0, t0);
  bladeAt((i + 1) / n, h1, t1);
}

const v0 = new Float64Array(3);
const v1 = new Float64Array(3);
const v2 = new Float64Array(3);
const e = [new Float64Array(3), new Float64Array(3), new Float64Array(3)];

function axisApart(x, y, z, hx, hy, hz) {
  const p0 = x * v0[0] + y * v0[1] + z * v0[2];
  const p1 = x * v1[0] + y * v1[1] + z * v1[2];
  const p2 = x * v2[0] + y * v2[1] + z * v2[2];
  const r = hx * Math.abs(x) + hy * Math.abs(y) + hz * Math.abs(z);
  return Math.min(p0, p1, p2) > r || Math.max(p0, p1, p2) < -r;
}

function triBox(p, q, r, cz, hx, hy, hz) {
  for (let i = 0; i < 3; i++) {
    const c = i === 2 ? cz : 0;
    v0[i] = p[i] - c; v1[i] = q[i] - c; v2[i] = r[i] - c;
    e[0][i] = v1[i] - v0[i]; e[1][i] = v2[i] - v1[i]; e[2][i] = v0[i] - v2[i];
  }
  if (axisApart(1, 0, 0, hx, hy, hz) || axisApart(0, 1, 0, hx, hy, hz) || axisApart(0, 0, 1, hx, hy, hz)) return false;
  for (let k = 0; k < 3; k++) {
    const x = e[k][0];
    const y = e[k][1];
    const z = e[k][2];
    if (axisApart(0, -z, y, hx, hy, hz) || axisApart(z, 0, -x, hx, hy, hz) || axisApart(-y, x, 0, hx, hy, hz)) return false;
  }
  const nx = e[0][1] * e[1][2] - e[0][2] * e[1][1];
  const ny = e[0][2] * e[1][0] - e[0][0] * e[1][2];
  const nz = e[0][0] * e[1][1] - e[0][1] * e[1][0];
  return !axisApart(nx, ny, nz, hx, hy, hz);
}

// Box centred at (0, 0, cz) with half sizes hx, hy, hz.
export function pieceHitsBox(cz, hx, hy, hz) {
  return triBox(h0, t0, h1, cz, hx, hy, hz) || triBox(t0, t1, h1, cz, hx, hy, hz);
}

function triDist2(p, q, r) {
  // Squared distance from the origin to a triangle.
  const ab = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
  const ac = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
  const d1 = -(ab[0] * p[0] + ab[1] * p[1] + ab[2] * p[2]);
  const d2 = -(ac[0] * p[0] + ac[1] * p[1] + ac[2] * p[2]);
  const at = (s, t) => {
    const x = p[0] + ab[0] * s + ac[0] * t;
    const y = p[1] + ab[1] * s + ac[1] * t;
    const z = p[2] + ab[2] * s + ac[2] * t;
    return x * x + y * y + z * z;
  };
  if (d1 <= 0 && d2 <= 0) return at(0, 0);
  const d3 = -(ab[0] * q[0] + ab[1] * q[1] + ab[2] * q[2]);
  const d4 = -(ac[0] * q[0] + ac[1] * q[1] + ac[2] * q[2]);
  if (d3 >= 0 && d4 <= d3) return at(1, 0);
  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) return at(d1 / (d1 - d3), 0);
  const d5 = -(ab[0] * r[0] + ab[1] * r[1] + ab[2] * r[2]);
  const d6 = -(ac[0] * r[0] + ac[1] * r[1] + ac[2] * r[2]);
  if (d6 >= 0 && d5 <= d6) return at(0, 1);
  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) return at(0, d2 / (d2 - d6));
  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
    const w = (d4 - d3) / (d4 - d3 + (d5 - d6));
    return at(1 - w, w);
  }
  const den = 1 / (va + vb + vc);
  return at(vb * den, vc * den);
}

export function pieceHitsBall(radius) {
  const r2 = radius * radius;
  return triDist2(h0, t0, h1) <= r2 || triDist2(t0, t1, h1) <= r2;
}

export { a as scratch };
