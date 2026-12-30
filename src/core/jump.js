// Where a note is at a given song time. Metres and seconds, x right, y up, -z ahead.
import { RAD, clamp, lerp, nlerp, quatMul, quatRotate, quatInvRotate, quatFromBasis } from './vec.js';

export const CUT_PLANE = 0.9; // distance ahead of the head at which a note meets its beat
export const MOVE_TIME = 1; // notes rush in from far away for this long before they jump
const MOVE_SPEED = 200;
const ROW_TOP = 0.85;
const ROW_FLOOR = 0.25;
const STACK = 0.6;
const FLY_OFF = 500;

export function heightOffset(playerHeight) {
  return clamp((playerHeight - 1.8) * 0.5, -0.2, 0.6);
}

const easeQuad = (t) => (t < 0.5 ? 2 * t * t : (4 - 2 * t) * t - 1);

// Every note tumbles in with its own small tilt, picked from its place in the chart.
function tilt(o) {
  let h = (Math.round(o.t * 1000) * 73856093) ^ (Math.round(o.x * 10) * 19349663) ^ (o.row * 83492791);
  const next = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519) ^ Math.imul(h ^ (h >>> 13), 3266489917);
    return ((h >>> 0) / 4294967295) * 2 - 1;
  };
  return [next() * 18 * RAD, next() * 18 * RAD];
}

const qa = new Float64Array(4);
const qb = new Float64Array(4);
const qx = new Float64Array(4);
const v = new Float64Array(3);
const h = new Float64Array(3);
const IDENT = [0, 0, 0, 1];

export function prepare(o) {
  const z = o.angle * RAD;
  o.end = [0, 0, Math.sin(z / 2), Math.cos(z / 2)];
  const [tx, ty] = tilt(o);
  o.mid = quatMul([0, 0, 0, 1], [Math.sin(tx / 2), 0, 0, Math.cos(tx / 2)], [0, Math.sin(ty / 2), 0, Math.cos(ty / 2)]);
  quatMul(o.mid, [...o.mid], o.end);
  const tr = -(o.turn || 0) * RAD;
  o.turnQ = o.turn ? [0, Math.sin(tr / 2), 0, Math.cos(tr / 2)] : null;
  o.pos = new Float64Array(3);
  o.rot = new Float64Array([0, 0, 0, 1]);
  o.prevPos = new Float64Array(3);
  o.prevRot = new Float64Array([0, 0, 0, 1]);
  o.localRot = new Float64Array([0, 0, 0, 1]);
  o.phase = -1;
}

/**
 * Writes o.pos and o.rot for song time t.
 * @param half   half jump duration in seconds
 * @param njs    metres per second during the jump
 * @param head   head position [x, y, z]
 * @param lift   height offset from the player's height
 */
export function place(o, t, half, njs, head, lift) {
  const dist = njs * half;
  const p = (t - (o.t - half)) / (2 * half);
  o.phase = p;
  const startY = ROW_FLOOR + STACK * o.start;
  let hx = head[0];
  let hy = head[1];
  let hz = head[2];
  if (o.turnQ) {
    quatInvRotate(h, o.turnQ, hx, hy, hz);
    hx = h[0]; hy = h[1]; hz = h[2];
  }
  let x = o.x;
  let y;
  let ahead; // metres in front of the origin
  if (p < 0) {
    x = o.flipX;
    y = startY;
    ahead = CUT_PLANE + dist + MOVE_SPEED * (o.t - half - t);
    v[0] = x; v[1] = y; v[2] = -ahead;
    o.localRot.set(IDENT);
  } else {
    if (o.flipX !== o.x && p < 0.25) x = lerp(o.flipX, o.x, easeQuad(p * 4));
    const top = ROW_TOP + o.topY + lift;
    const k = 2 * p - 1;
    y = top - (top - startY) * k * k;
    if (o.flipY && p < 0.25) y += (0.5 - Math.cos(p * 8 * Math.PI) * 0.5) * o.flipY;
    const headAhead = -hz;
    ahead = lerp(CUT_PLANE + dist + headAhead * Math.min(1, p * 2), CUT_PLANE - dist + headAhead, p);
    if (p > 0.75) {
      const u = (p - 0.75) / 0.25;
      ahead -= FLY_OFF * u * u * u;
    }
    v[0] = x; v[1] = y; v[2] = -ahead;
    if (p < 0.5) {
      if (p < 0.125) nlerp(qa, IDENT, o.mid, Math.sin(p * Math.PI * 4));
      else nlerp(qa, o.mid, o.end, p < 0.375 ? Math.sin((p - 0.125) * Math.PI * 2) : 1);
      if (o.kind === 'note' && !o.chain) {
        // Turn to face the player, mostly sideways and only a little up and down.
        const ty = lerp(hy, y, 0.8);
        let zx = hx - x;
        let zy = ty - y;
        let zz = hz + ahead;
        const m = 1 / Math.sqrt(zx * zx + zy * zy + zz * zz);
        zx *= m; zy *= m; zz *= m;
        quatRotate(h, qa, 0, 1, 0);
        let xx = h[1] * zz - h[2] * zy;
        let xy = h[2] * zx - h[0] * zz;
        let xz = h[0] * zy - h[1] * zx;
        const n = 1 / Math.sqrt(xx * xx + xy * xy + xz * xz);
        xx *= n; xy *= n; xz *= n;
        quatFromBasis(qb, xx, xy, xz, zy * xz - zz * xy, zz * xx - zx * xz, zx * xy - zy * xx, zx, zy, zz);
        nlerp(o.localRot, qa, qb, p * 2);
      } else o.localRot.set(qa);
    }
  }
  if (o.turnQ) {
    quatRotate(o.pos, o.turnQ, v[0], v[1], v[2]);
    quatMul(qx, o.turnQ, o.localRot);
    o.rot.set(qx);
  } else {
    o.pos.set(v);
    o.rot.set(o.localRot);
  }
}

const EASE = {
  0: (t) => t,
  1: (t) => t * t, 2: (t) => t * (2 - t), 3: easeQuad,
  4: (t) => 1 - Math.cos((t * Math.PI) / 2), 5: (t) => Math.sin((t * Math.PI) / 2), 6: (t) => 0.5 - Math.cos(t * Math.PI) / 2,
  7: (t) => t ** 3, 8: (t) => 1 - (1 - t) ** 3, 9: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
  10: (t) => t ** 4, 11: (t) => 1 - (1 - t) ** 4, 12: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (2 - 2 * t) ** 4 / 2),
  13: (t) => t ** 5, 14: (t) => 1 - (1 - t) ** 5, 15: (t) => (t < 0.5 ? 16 * t ** 5 : 1 - (2 - 2 * t) ** 5 / 2),
};

// Note speed at time t for charts that change it while they play (v4.1).
// A faster stretch keeps the reaction time, a slower one keeps the distance.
export function speedAt(events, t, njs, half, out) {
  let cur = 0;
  let from = 0;
  let i = 0;
  while (i < events.length && events[i].t <= t) {
    if (!events[i].hold) cur = events[i].d;
    from = events[i].t;
    i++;
  }
  const next = events[i];
  if (next && !next.hold && next.ease >= 0) {
    const k = clamp((t - from) / Math.max(1e-6, next.t - from), 0, 1);
    cur = lerp(cur, next.d, (EASE[next.ease] || EASE[0])(k));
  }
  const speed = Math.max(0.01, njs + cur);
  out.njs = speed;
  out.half = half / Math.min(1, speed / njs);
  return out;
}
