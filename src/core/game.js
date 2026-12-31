// One play-through of a chart: takes song time, two saber poses and the head, gives back events.
import { Saber, Swing, MIN_CUT_SPEED } from './saber.js';
import { prepare, place, speedAt, heightOffset, MOVE_TIME, CUT_PLANE } from './jump.js';
import { toNoteSpace, sweepSteps, near, setPiece, pieceHitsBox, pieceHitsBall } from './hit.js';
import { quatInvRotate, quatRotate, rush, RAD, DEG } from './vec.js';

export const MISS_AFTER = 0.15; // seconds past the beat until a note counts as missed
const CUT_CONE = 60; // degrees either side of the arrow
const BOMB_RADIUS = 0.18;
const ENERGY = { cut: 0.01, link: 0.002, miss: -0.15, bad: -0.1, bomb: -0.15, missLink: -0.03, badLink: -0.025, wall: 1.3 };
const NEXT = [2, 4, 8];

const v = new Float64Array(3);

export class Meter {
  constructor() { this.reset(); }
  reset() { this.level = 0; this.fill = 0; }
  get value() { return 1 << this.level; }
  hit() {
    if (this.level < 3 && ++this.fill >= NEXT[this.level]) { this.level++; this.fill = 0; }
    return this.value;
  }
  drop() { this.fill = 0; if (this.level > 0) this.level--; }
}

// How strong a swing is for the ear: how fast the tip goes (metres per second) and how far the blade has come.
const powerOf = (s) => rush(s.speed, 2, 30) * (0.65 + 0.35 * s.preSwing());

export const maxPoints = (o) => (o.kind === 'link' ? 20 : o.chain ? 85 : 115);

export function pointsFor(o, pre, post, dist) {
  if (o.kind === 'link') return 20;
  const acc = Math.round(15 * (1 - Math.min(1, dist / 0.3)));
  const a = o.arcTail ? 70 : Math.round(70 * pre);
  if (o.chain) return a + acc;
  const b = o.arcHead ? 30 : Math.round(30 * post);
  return a + b + acc;
}

export function rank(p) {
  return p >= 0.9 ? 'SS' : p >= 0.8 ? 'S' : p >= 0.65 ? 'A' : p >= 0.5 ? 'B' : p >= 0.35 ? 'C' : p >= 0.2 ? 'D' : 'E';
}

export class Game {
  /**
   * @param chart from buildChart
   * @param opts  { njs, half, height, noFail }
   */
  constructor(chart, opts) {
    this.chart = chart;
    this.opts = opts;
    this.lift = heightOffset(opts.height || 1.8);
    this.jump = { njs: opts.njs, half: opts.half };
    chart.objects.forEach(prepare);
    this.sabers = [new Saber(), new Saber()];
    this.swings = Array.from({ length: 24 }, () => new Swing());
    this.active = [];
    this.walls = [];
    this.events = [];
    this.reset(0);
  }

  reset(t) {
    this.next = 0;
    this.nextWall = 0;
    this.active.length = 0;
    this.walls.length = 0;
    this.events.length = 0;
    this.sabers.forEach((s) => s.reset());
    this.swings.forEach((s) => { s.active = false; });
    this.meter = new Meter();
    this.maxMeter = new Meter();
    this.score = 0;
    this.maxScore = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.energy = 0.5;
    this.failed = false;
    this.inWall = false;
    this.wallTouch = [false, false];
    this.tally = { cut: 0, bad: 0, miss: 0, bomb: 0, wall: 0, accSum: 0, accN: 0, preSum: 0, postSum: 0, swingN: 0, early: 0, timeN: 0 };
    const objs = this.chart.objects;
    for (const o of objs) o.state = 0;
    while (this.next < objs.length && objs[this.next].t < t) objs[this.next++].state = 3;
    while (this.nextWall < this.chart.walls.length && this.chart.walls[this.nextWall].end < t) this.nextWall++;
    this.time = t;
  }

  /**
   * @param t      song time in seconds
   * @param poses  two entries of [hilt x, y, z, tip x, y, z], left hand first; null while tracking is lost
   * @param head   [x, y, z]
   * @param clock  time in seconds that runs with the headset, used for swing speed
   */
  step(t, poses, head, clock) {
    const dt = Math.max(0, t - this.time);
    this.time = t;
    const { chart, jump } = this;
    if (chart.njs.length) speedAt(chart.njs, t, this.opts.njs, this.opts.half, jump);
    for (let i = 0; i < 2; i++) {
      const p = poses[i];
      if (p) this.sabers[i].add(clock, p[0], p[1], p[2], p[3], p[4], p[5]);
      else this.sabers[i].reset();
    }

    // Follow-through of earlier cuts comes first, as their notes are already gone.
    for (const s of this.swings) {
      if (s.active && !s.update()) this.finishSwing(s);
    }

    const objs = chart.objects;
    while (this.next < objs.length && objs[this.next].t - jump.half - MOVE_TIME <= t) {
      const o = objs[this.next++];
      o.state = 1;
      place(o, t, jump.half, jump.njs, head, this.lift);
      this.active.push(o);
    }
    for (const o of this.active) {
      o.prevPos.set(o.pos);
      o.prevRot.set(o.rot);
      place(o, t, jump.half, jump.njs, head, this.lift);
    }

    if (poses[0]) this.cutWith(0, t);
    if (poses[1]) this.cutWith(1, t);

    let keep = 0;
    for (let i = 0; i < this.active.length; i++) {
      const o = this.active[i];
      if (o.state === 1 && t >= o.t + MISS_AFTER) {
        if (o.kind === 'bomb') { if (t > o.t + jump.half) o.state = 3; } else this.miss(o, t);
      }
      // Missed notes stay in view until they have flown past.
      if (o.state === 1 || (o.state === 2 && t < o.t + jump.half * 0.9)) this.active[keep++] = o;
    }
    this.active.length = keep;

    this.stepWalls(t, dt, head);
  }

  cutWith(hand, t) {
    const s = this.sabers[hand];
    if (s.count < 2) return;
    const hits = this.hits || (this.hits = []);
    hits.length = 0;
    for (const o of this.active) {
      if (o.state !== 1 || o.phase < 0) continue;
      toNoteSpace(o, s);
      if (!near(1)) continue;
      const n = sweepSteps();
      let good = -1;
      let bad = -1;
      for (let i = 0; i < n && (good < 0 || bad < 0); i++) {
        setPiece(i, n);
        if (o.kind === 'bomb') {
          if (pieceHitsBall(BOMB_RADIUS)) { good = bad = i; break; }
        } else if (o.kind === 'link') {
          if (good < 0 && pieceHitsBox(0.2, 0.4, 0.2, 0.4)) good = i;
          if (bad < 0 && pieceHitsBox(0, 0.2, 0.1, 0.2)) bad = i;
        } else {
          if (good < 0 && pieceHitsBox(0.25, 0.4, o.dot ? 0.4 : 0.25, 0.5)) good = i;
          if (bad < 0 && pieceHitsBox(0, 0.2, 0.2, 0.2)) bad = i;
        }
      }
      if (good >= 0 || bad >= 0) hits.push({ o, good, bad, at: (good >= 0 ? good : bad) / n });
    }
    if (hits.length > 1) hits.sort((a, b) => a.at - b.at || a.o.t - b.o.t);
    for (const h of hits) this.judge(h, s, hand, t);
  }

  judge(h, s, hand, t) {
    const { o } = h;
    if (o.state !== 1) return;
    if (o.kind === 'bomb') {
      o.state = 4;
      this.tally.bomb++;
      this.break(ENERGY.bomb);
      this.emit('bomb', o, hand);
      return;
    }
    const c = s.cur;
    const p = s.prev;
    quatInvRotate(v, o.rot, s.tx[c] - s.tx[p], s.ty[c] - s.ty[p], s.tz[c] - s.tz[p]);
    const stab = Math.abs(v[2]) > Math.abs(v[0]) * 10 && Math.abs(v[2]) > Math.abs(v[1]) * 10;
    const off = Math.atan2(v[1], v[0]) * DEG + 90;
    const deviation = off > 180 ? off - 360 : off;
    const speedOk = s.speed > MIN_CUT_SPEED;
    const dirOk = o.dot || (!stab && Math.abs(deviation) <= CUT_CONE);
    const colorOk = o.c === hand;
    const ok = speedOk && dirOk && colorOk;
    const nx = s.nx[c], ny = s.ny[c], nz = s.nz[c];
    const side = nx * (o.pos[0] - s.hx[c]) + ny * (o.pos[1] - s.hy[c]) + nz * (o.pos[2] - s.hz[c]);

    if (ok && h.good >= 0) {
      o.state = 4;
      const mult = this.meter.hit();
      this.combo++;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      this.energy = Math.min(1, this.energy + (o.kind === 'link' ? ENERGY.link : ENERGY.cut));
      this.tally.cut++;
      const most = maxPoints(o) * this.maxMeter.hit();
      const e = this.emit('cut', o, hand);
      e.mult = mult;
      this.cutInfo(e, s, side, t);
      this.tally.early += t - o.t;
      this.tally.timeN++;
      if (o.kind === 'link') {
        this.score += 20 * mult;
        this.maxScore += most;
        const r = this.emit('score', o, hand);
        r.points = 20; r.max = 20; r.pre = 1; r.post = 1; r.acc = 1;
        return;
      }
      const sw = this.swings.find((x) => !x.active) || this.swings[0];
      if (sw.active) this.finishSwing(sw);
      sw.start(s, o, Math.abs(side));
      sw.mult = mult;
      sw.most = most;
      sw.hand = hand;
      sw.speed = s.speed;
    } else if (!ok && h.bad >= 0) {
      o.state = 4;
      this.tally.bad++;
      this.maxScore += maxPoints(o) * this.maxMeter.hit();
      this.break(o.kind === 'link' ? ENERGY.badLink : ENERGY.bad);
      const e = this.emit('bad', o, hand);
      e.why = !colorOk ? 'color' : !dirOk ? 'direction' : 'slow';
      this.cutInfo(e, s, side, t);
    }
  }

  cutInfo(e, s, side, t) {
    const c = s.cur;
    const p = s.prev;
    e.nx = s.nx[c]; e.ny = s.ny[c]; e.nz = s.nz[c];
    e.side = side; // signed distance from the cut to the note's centre
    e.speed = s.speed;
    e.power = powerOf(s);
    e.centre = 1 - Math.min(1, Math.abs(side) / 0.3);
    e.dx = s.tx[c] - s.tx[p]; e.dy = s.ty[c] - s.ty[p]; e.dz = s.tz[c] - s.tz[p];
    e.late = t - e.o.t;
  }

  /** The swing of the hand that a note is for, right now, 0 to 1. */
  swinging(o) { return this.sabers[o.c].count > 2 ? powerOf(this.sabers[o.c]) : 0; }

  /** How strong a cut turned out after all. A blade is at full speed when it cuts, a finger not yet. */
  harder() { return 0; }

  /** What comes after a cut: false once the blade has stopped short, before the follow-through was done. */
  goesOn(o) {
    const s = this.swings.find((x) => x.active && x.note === o);
    return !s || s.post > 0.7 || s.saber.speed > Math.max(1.5, s.speed * 0.2);
  }

  finishSwing(sw) {
    sw.active = false;
    const o = sw.note;
    const points = pointsFor(o, sw.pre, sw.post, sw.dist);
    this.score += points * sw.mult;
    this.maxScore += sw.most;
    const T = this.tally;
    T.accSum += 15 * (1 - Math.min(1, sw.dist / 0.3)); T.accN++;
    if (!o.arcTail && !o.arcHead && !o.chain) { T.preSum += sw.pre; T.postSum += sw.post; T.swingN++; }
    const e = this.emit('score', o, sw.hand);
    e.points = points;
    e.max = maxPoints(o);
    e.pre = sw.pre; e.post = sw.post; e.acc = 1 - Math.min(1, sw.dist / 0.3);
  }

  finish() {
    for (const s of this.swings) if (s.active) this.finishSwing(s);
  }

  miss(o) {
    o.state = 2;
    this.tally.miss++;
    this.maxScore += maxPoints(o) * this.maxMeter.hit();
    this.break(o.kind === 'link' ? ENERGY.missLink : ENERGY.miss);
    this.emit('miss', o, o.c);
  }

  break(energy) {
    this.combo = 0;
    this.meter.drop();
    this.drain(-energy);
  }

  drain(by) {
    this.energy = Math.max(0, this.energy - by);
    if (this.energy <= 0 && !this.failed && !this.opts.noFail) {
      this.failed = true;
      this.emit('fail', null, 0);
    }
  }

  // Box of a wall in the space of its own lane rotation: [x0, x1, y0, y1, nearest, farthest] metres.
  wallBox(w, t, head, out) {
    const { njs, half } = this.jump;
    const x0 = w.x >= 1000 || w.x <= -1000 ? (w.x - 1000 * Math.sign(w.x)) / 1000 : w.x;
    const width = Math.abs(w.w) >= 1000 ? (w.w - 1000) / 1000 : w.w;
    const y = w.y >= 1000 ? (w.y - 1000) / 1000 : Math.min(2, Math.max(0, w.y));
    const h = w.h >= 1000 ? (w.h - 1000) / 1000 : Math.min(5 - y, w.h);
    const left = -1.2 + x0 * 0.6;
    out[0] = Math.min(left, left + width * 0.6);
    out[1] = Math.max(left, left + width * 0.6);
    out[2] = 0.1 + y * 0.6 + (y > 0 ? this.lift : 0);
    out[3] = out[2] + h * 0.6;
    const at = (when) => {
      const d = when - t;
      return CUT_PLANE - 0.25 + (d <= half ? d * njs : half * njs + (d - half) * 200);
    };
    out[4] = at(w.t) - head[2];
    out[5] = Math.min(at(w.end), at(w.t) + Math.max(0.02, (w.end - w.t) * njs)) - head[2];
    if (w.end - w.t > 0 && w.t - t <= half) out[5] = Math.min(at(w.end), out[4] + 200);
    return out;
  }

  stepWalls(t, dt, head) {
    const { chart, jump } = this;
    while (this.nextWall < chart.walls.length && chart.walls[this.nextWall].t - jump.half - MOVE_TIME <= t) {
      const w = chart.walls[this.nextWall++];
      w.box = w.box || new Float64Array(6);
      const r = -(w.turn || 0) * RAD;
      w.turnQ = w.turnQ || [0, Math.sin(r / 2), 0, Math.cos(r / 2)];
      this.walls.push(w);
    }
    let keep = 0;
    let inside = false;
    this.wallTouch[0] = this.wallTouch[1] = false;
    for (const w of this.walls) {
      if (t > w.end + jump.half * 0.6) continue;
      this.walls[keep++] = w;
      const b = this.wallBox(w, t, head, w.box);
      if (b[4] > 2 || b[5] < -2) continue;
      quatInvRotate(v, w.turnQ, head[0], head[1], head[2]);
      if (v[0] > b[0] && v[0] < b[1] && v[1] > b[2] && v[1] < b[3] && -v[2] > b[4] && -v[2] < b[5]) inside = true;
      for (let i = 0; i < 2; i++) {
        const s = this.sabers[i];
        if (s.count && this.bladeInBox(s, w.turnQ, b)) this.wallTouch[i] = true;
      }
    }
    this.walls.length = keep;
    if (inside) {
      if (!this.inWall) {
        this.tally.wall++;
        this.combo = 0;
        this.meter.drop();
        this.emit('wall', null, 0);
      }
      this.drain(ENERGY.wall * dt);
    }
    this.inWall = inside;
  }

  bladeInBox(s, q, b) {
    const c = s.cur;
    for (let k = 0.2; k <= 1; k += 0.2) {
      quatInvRotate(v, q, s.hx[c] + (s.tx[c] - s.hx[c]) * k, s.hy[c] + (s.ty[c] - s.hy[c]) * k, s.hz[c] + (s.tz[c] - s.hz[c]) * k);
      if (v[0] > b[0] && v[0] < b[1] && v[1] > b[2] && v[1] < b[3] && -v[2] > b[4] && -v[2] < b[5]) return true;
    }
    return false;
  }

  emit(type, o, hand) {
    const e = { type, o, hand };
    if (o) { e.x = o.pos[0]; e.y = o.pos[1]; e.z = o.pos[2]; }
    this.events.push(e);
    return e;
  }

  get percent() { return this.maxScore ? this.score / this.maxScore : 1; }
  get done() { return this.next >= this.chart.objects.length && !this.active.some((o) => o.state === 1); }
}

export { quatRotate };
