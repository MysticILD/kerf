// Plays a chart by itself: swings two sabers along a path that a good player could take.
// Used to watch charts on a flat screen and to test the game.
import { RAD, clamp } from './vec.js';
import { CUT_PLANE, heightOffset } from './jump.js';

const WIND = 105; // degrees before the note
const FOLLOW = 68; // degrees past it
const ARM = 0.62; // from hilt to the middle of the note
const EARLY = 0.0;

export class Bot {
  constructor(chart, height = 1.8) {
    const lift = heightOffset(height);
    this.keys = [0, 1].map((hand) => {
      const list = [];
      const notes = chart.objects.filter((o) => o.kind !== 'bomb' && o.c === hand);
      for (let i = 0; i < notes.length; i++) {
        const o = notes[i];
        const prev = list[list.length - 1];
        const y = 0.85 + o.topY + lift;
        const turn = (o.turn || 0) * RAD;
        if (prev && o.t - prev.last < 0.075) {
          // Part of the same swing: aim through the middle of the group.
          const first = prev.parts[0];
          prev.parts.push({ x: o.x, y, t: o.t });
          prev.last = o.t;
          const dx = o.x - first.x;
          const dy = y - first.y;
          if (o.t - first.t > 0.004 && Math.hypot(dx, dy) > 0.1 && first.dot) prev.dir = Math.atan2(dx, -dy);
          prev.x = prev.parts.reduce((s, p) => s + p.x, 0) / prev.parts.length;
          prev.y = prev.parts.reduce((s, p) => s + p.y, 0) / prev.parts.length;
          prev.t = (first.t + o.t) / 2;
          continue;
        }
        let dir = o.angle * RAD;
        if (o.dot && o.kind === 'note') {
          // A dot may be cut any way, so carry on from the last swing.
          dir = prev ? prev.dir + Math.PI : 0;
        }
        list.push({ t: o.t, last: o.t, x: o.x, y, dir, turn, parts: [{ x: o.x, y, t: o.t, dot: o.dot }] });
      }
      return list;
    });
    this.idx = [0, 0];
    this.out = [new Float64Array(6), new Float64Array(6)];
    this.head = [0, 1.7 * (height / 1.8), 0];
  }

  reset() { this.idx = [0, 0]; }

  // Blade direction at `deg` degrees through a swing: 0 points straight ahead at the note.
  blade(k, deg, o) {
    const a = deg * RAD;
    // dir 0 is a downward cut: the blade starts high and ends low.
    const sx = Math.sin(k.dir);
    const sy = -Math.cos(k.dir);
    const s = Math.sin(a);
    const c = Math.cos(a);
    o[0] = sx * s; o[1] = sy * s; o[2] = -c;
  }

  pose(hand, t) {
    const keys = this.keys[hand];
    const p = this.out[hand];
    let i = this.idx[hand];
    while (i < keys.length && keys[i].last < t) i++;
    this.idx[hand] = i;
    const a = keys[i - 1];
    const b = keys[i];
    const rest = { x: hand ? 0.3 : -0.3, y: 1.05, dir: 0 };
    let hx, hy, d;
    const from = a || null;
    if (!b && !a) { this.write(p, rest.x, rest.y, [0, 0.45, -0.9], 0); return p; }
    const span = a && b ? b.t - a.last : 9;
    const follow = Math.min(0.09, span * 0.42);
    const wind = Math.min(0.13, span * 0.55);
    const dirs = [0, 0, 0];
    if (from && t - from.last <= follow) {
      const k = clamp((t - from.last) / follow, 0, 1);
      this.blade(from, FOLLOW * (1 - (1 - k) ** 1.6) + this.speedAt(from), dirs);
      [hx, hy, d] = [from.x, from.y, dirs];
      this.write(p, hx, hy, d, from.turn);
      return p;
    }
    if (b && b.t - t <= wind) {
      const lead = clamp((b.t - t) / wind, 0, 1);
      const inGroup = t >= b.t;
      this.blade(b, inGroup ? 0 : -WIND * lead ** 1.15, dirs);
      this.write(p, b.x, b.y, dirs, b.turn);
      return p;
    }
    // In between, the hand travels from the end of one swing to the start of the next.
    const t0 = from ? from.last + follow : t - 1;
    const t1 = b ? b.t - wind : t + 1;
    let k = clamp((t - t0) / Math.max(1e-4, t1 - t0), 0, 1);
    k = k * k * (3 - 2 * k);
    const d0 = [0, 0.45, -0.9];
    const d1 = [0, 0.45, -0.9];
    let x0 = rest.x, y0 = rest.y, x1 = rest.x, y1 = rest.y, r0 = 0, r1 = 0;
    if (from) { this.blade(from, FOLLOW, d0); x0 = from.x; y0 = from.y; r0 = from.turn; r1 = r0; }
    if (b) { this.blade(b, -WIND, d1); x1 = b.x; y1 = b.y; r1 = b.turn; if (!from) r0 = r1; }
    const long = t1 - t0;
    if (long > 1.2) {
      // Long gaps: rest in front of the body.
      const q = clamp((t - t0) / 0.5, 0, 1) * clamp((t1 - t) / 0.5, 0, 1);
      const near = t - t0 < t1 - t ? [x0, y0, d0] : [x1, y1, d1];
      const m = [0, 1, 2].map((j) => near[2][j] * (1 - q) + [0, 0.45, -0.9][j] * q);
      this.write(p, near[0] * (1 - q) + rest.x * q, near[1] * (1 - q) + rest.y * q, m, t - t0 < t1 - t ? r0 : r1);
      return p;
    }
    const m = [0, 1, 2].map((j) => d0[j] * (1 - k) + d1[j] * k);
    if (Math.hypot(...m) < 0.35) m[2] -= 0.6;
    this.write(p, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, m, r0 + (r1 - r0) * k);
    return p;
  }

  speedAt() { return EARLY; }

  // The hilt sits so that a blade pointing straight ahead goes through the note.
  write(p, x, y, d, turn) {
    const m = Math.hypot(d[0], d[1], d[2]) || 1;
    const ux = d[0] / m, uy = d[1] / m, uz = d[2] / m;
    const z = -(CUT_PLANE - ARM);
    // A little of the swing comes from the arm, so the hilt drifts with the blade.
    const hx = x + ux * 0.1;
    const hy = y + uy * 0.1;
    const c = Math.cos(turn), s = Math.sin(turn);
    const put = (i, a, b, e) => { p[i] = a * c - e * s; p[i + 1] = b; p[i + 2] = a * s + e * c; };
    put(0, hx, hy, z);
    put(3, hx + ux, hy + uy, z + uz);
  }
}
