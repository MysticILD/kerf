// Cutting with fingers. The notes, the song, the multiplier and the energy are the same game as with
// sabers. Only the question "was that a cut, and how good?" is asked on the glass instead of in the room.
//
// A cut is judged where the finger was at that moment of the song, not where it is when the frame is drawn.
//   up to 70 points  for the way the finger ran before the block; a quick flick makes up for a short one
//   up to 30 points  for the way it ran on afterwards
//   up to 15 points  for how close to the middle the line went
// which is the original's split, with lengths in place of angles.
import { Game, maxPoints, pointsFor } from '../core/game.js';
import { place } from '../core/jump.js';
import { quatRotate, quatInvRotate, rush, DEG } from '../core/vec.js';
import { FIT, MID } from './layout.js';
import { Dodge } from './lean.js';

const SIZE = 0.47 * FIT.size; // metres
export const EARLY = 0.16; // seconds before the beat from which a block can be cut
export const LATE = 0.13;
const WRONG = 0.065; // a swipe the wrong way only counts against you this close to the beat
const CONE = 60; // degrees either side of the arrow
const SPEED = 2.4; // blocks per second; anything slower is a finger resting, not a swipe
const BEFORE = 0.9; // blocks of run-up for all 70 points
const AFTER = 0.6; // blocks of follow-through for all 30
const OFF = 0.64; // a line this many blocks off the middle gets none of the 15
const REACH = 0.62; // how far from the middle a line may pass and still cut, in blocks
const EDGE = 14; // pixels at the edge of the glass that a finger doesn't have to reach
const THUMB = 34; // and never less than this on the glass
const WALL = 0.8; // of the energy, for every second in a wall
const MEMORY = 0.35; // seconds of swipe that are looked at

// How strong a swipe is for the ear, by its speed in blocks per second
const force = (speed) => rush(speed, SPEED, 50);

const v = new Float64Array(3);
const c0 = { x: 0, y: 0, z: 0 };
const c1 = { x: 0, y: 0, z: 0 };
const GONE = new Float64Array([0, -50, 0]);

export class Finger {
  constructor(id) { this.id = id; this.x = []; this.y = []; this.t = []; this.down = true; this.color = -1; this.only = -1; }
  add(x, y, t) {
    this.x.push(x); this.y.push(y); this.t.push(t);
    if (this.x.length > 90) { this.x.splice(0, 30); this.y.splice(0, 30); this.t.splice(0, 30); this.seen = Math.max(0, (this.seen || 0) - 30); }
  }
}

export class TouchGame extends Game {
  /** @param view  { point(x, y, z, out) } turns a place in the world into one on the glass, z being how far off */
  constructor(chart, opts, view) {
    super(chart, opts);
    this.view = view;
    this.fingers = [];
    this.dodge = new Dodge();
  }

  reset(t) {
    super.reset(t);
    this.runs = [];
    this.fingers = [];
    this.dodge = new Dodge();
  }

  /** Touches since the last frame have been added to the fingers, with song times. */
  step(t, _poses, head, clock) {
    this.headNow = head;
    for (const f of this.fingers) {
      for (let i = Math.max(1, f.seen || 1); i < f.x.length; i++) this.segment(f, i);
      f.seen = f.x.length;
    }
    let keep = 0;
    for (const r of this.runs) { if (!this.follow(r, t)) this.runs[keep++] = r; }
    this.runs.length = keep;
    this.fingers = this.fingers.filter((f) => f.down || f.seen < f.x.length);
    super.step(t, NONE, head, clock);
    for (const o of this.active) this.spread(o);
    for (const e of this.events) if (e.type === 'cut' || e.type === 'bad' || e.type === 'bomb') this.spread(e.o);
  }

  // Blocks stand further apart on a phone, because they are larger there.
  spread(o) {
    const { kx, ky } = this.view;
    if (o.turnQ) {
      quatInvRotate(v, o.turnQ, o.pos[0], o.pos[1], o.pos[2]);
      quatRotate(o.pos, o.turnQ, v[0] * kx, v[1], v[2]);
    } else o.pos[0] *= kx;
    o.pos[1] = MID + (o.pos[1] - MID) * ky;
  }

  // Walls are for whoever can get out of their way: they count when leaning is on, and are scenery when it's off.
  stepWalls(t, dt) {
    super.stepWalls(t, dt, GONE);
    const { lean } = this.view;
    if (!lean) return;
    const { dodge } = this;
    const hit = dodge.step(t, dt, this.walls, lean.side, lean.duck);
    if (hit && !this.touching) {
      this.tally.wall++;
      this.combo = 0;
      this.meter.drop();
      this.emit('wall', null, 0);
    }
    if (hit) this.drain(WALL * dt);
    this.touching = hit;
  }

  // Whether a finger is already swiping towards a block, so that its sound can be sent off for the beat.
  expects(o, t) {
    if (!this.onGlass(o, t, G)) return false;
    return this.fingers.some((f) => {
      const n = f.x.length - 1;
      if (n < 1 || !f.down || t - f.t[n] > 0.05) return false;
      let k = n - 1;
      while (k > 0 && f.t[n] - f.t[k] < 0.03) k--;
      const dx = f.x[n] - f.x[k], dy = f.y[n] - f.y[k];
      const l = Math.hypot(dx, dy);
      if (l / Math.max(0.004, f.t[n] - f.t[k]) < SPEED * G.size) return false;
      const ax = G.x - f.x[n], ay = G.y - f.y[n];
      const along = (ax * dx + ay * dy) / l;
      return along > 0 && along < G.size * 3 && Math.abs(ax * dy - ay * dx) / l < G.size * 0.5;
    });
  }

  // Where a block is on the glass at song time t: middle, size, and the way its arrow points.
  onGlass(o, t, out) {
    place(o, t, this.jump.half, this.jump.njs, this.headNow, this.lift);
    this.spread(o);
    this.view.point(o.pos[0], o.pos[1], o.pos[2], c0);
    if (c0.z < 0.15) return false;
    quatRotate(v, o.rot, 0, -0.235, 0);
    this.view.point(o.pos[0] + v[0], o.pos[1] + v[1], o.pos[2] + v[2], c1);
    out.x = c0.x; out.y = c0.y; out.far = c0.z;
    out.dir = Math.atan2(c1.y - c0.y, c1.x - c0.x);
    out.size = SIZE * this.view.scale(c0.z);
    return true;
  }

  segment(f, i) {
    const ax = f.x[i - 1], ay = f.y[i - 1], bx = f.x[i], by = f.y[i];
    const len = Math.hypot(bx - ax, by - ay);
    if (len < 0.5) return;
    const ta = f.t[i - 1], tb = f.t[i];
    // The way the finger is going, over the last few points so that a shaky one doesn't matter
    let k = i - 1;
    while (k > 0 && tb - f.t[k] < 0.035 && Math.hypot(bx - f.x[k], by - f.y[k]) < 60) k--;
    const way = Math.atan2(by - f.y[k], bx - f.x[k]);
    const speed = Math.hypot(bx - f.x[k], by - f.y[k]) / Math.max(0.004, tb - f.t[k]);

    const hits = [];
    for (const o of this.active) {
      if (o.state !== 1 || tb < o.t - EARLY || ta > o.t + LATE) continue;
      const mid = (ta + tb) / 2;
      // A finger aims at where the block is or at where it is going to land, and either is right.
      let hit = null;
      if (!this.onGlass(o, o.t, L)) continue;
      const seen = Math.min(mid, o.t + 0.04);
      for (const at of [seen, o.t]) {
        if (at === seen ? !this.onGlass(o, at, G) : at - seen < 0.02) continue;
        const { x, y, size, dir } = at === seen ? G : L;
        const u = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (len * len)));
        const d = Math.hypot(ax + (bx - ax) * u - x, ay + (by - ay) * u - y);
        const reach = o.kind === 'bomb' ? size * 0.36 : Math.max(size * (o.kind === 'link' ? 0.75 : REACH), THUMB);
        if (d <= reach && (!hit || d < hit.d)) hit = { o, u, d, t: ta + (tb - ta) * u, size, dir, x, y, px: ax + (bx - ax) * u, py: ay + (by - ay) * u };
        if (o.kind === 'bomb') break;
      }
      if (hit) hits.push(hit);
    }
    if (hits.length > 1) hits.sort((a, b) => a.o.t - b.o.t || a.u - b.u);
    for (const h of hits) this.cut(f, i, h, way, speed);
  }

  cut(f, i, h, way, speed) {
    const { o } = h;
    if (o.state !== 1) return;
    const off = h.t - o.t;
    if (o.kind === 'bomb') {
      if (Math.abs(off) > 0.06) return;
      o.state = 4;
      this.tally.bomb++;
      this.break(-0.15);
      this.emit('bomb', o, o.c);
      return;
    }
    const size = Math.max(h.size, THUMB * 1.3);
    if (speed < SPEED * size * (o.kind === 'link' ? 0.5 : 1)) return;
    let turn = Math.abs((way - h.dir) * DEG) % 360;
    if (turn > 180) turn = 360 - turn;
    const right = f.only < 0 || f.only === o.c;
    const ok = right && (o.dot || o.kind === 'link' || turn <= CONE);
    if (!ok) {
      if (o.kind === 'link') return;
      // Fingers come back the way they went, so a wrong way only counts right on the block and the beat.
      if (Math.abs(off) > WRONG || h.d > h.size * 0.4) return;
      o.state = 4;
      this.tally.bad++;
      this.maxScore += maxPoints(o) * this.maxMeter.hit();
      this.break(-0.1);
      this.info(this.emit('bad', o, o.c), f, i, h, way).why = right ? 'direction' : 'color';
      return;
    }
    o.state = 4;
    const mult = this.meter.hit();
    this.combo++;
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    this.energy = Math.min(1, this.energy + (o.kind === 'link' ? 0.002 : 0.01));
    this.tally.cut++;
    this.tally.early += off;
    this.tally.timeN++;
    const most = maxPoints(o) * this.maxMeter.hit();
    f.color = o.c;
    const e = this.info(this.emit('cut', o, o.c), f, i, h, way);
    e.mult = mult;
    const ran = this.before(f, i, h, way), rooms = this.rooms(h, way);
    e.power = force(speed / size);
    e.centre = 1;
    if (o.kind === 'link') {
      this.score += 20 * mult;
      this.maxScore += most;
      const r = this.emit('score', o, o.c);
      r.points = r.max = 20; r.pre = r.post = r.acc = 1;
      return;
    }
    // How far off the middle the whole line is, not only this little piece of it
    const nx = -Math.sin(way), ny = Math.cos(way);
    const j = Math.max(0, i - 1);
    const off2 = (p) => Math.abs((p.x - f.x[j]) * nx + (p.y - f.y[j]) * ny) / size;
    if (!this.onGlass(o, Math.max(o.t, Math.min(h.t, o.t + 0.04)), L)) L.x = 1e9;
    const dist = Math.min(off2(h), off2(L));
    e.centre = 1 - Math.min(1, dist / OFF);
    // The block comes apart as soon as the finger gets to it, but its middle is still ahead: that much belongs to the run-up.
    this.onGlass(o, Math.max(o.t, h.t), L);
    const ahead = Math.max(0, (h.x - h.px) * Math.cos(way) + (h.y - h.py) * Math.sin(way), Math.min(size * 1.2, (L.x - h.px) * Math.cos(way) + (L.y - h.py) * Math.sin(way)));
    this.runs.push({ f, o, i, way, size, mult, most, t: h.t, dist, ran, ahead, rooms, quick: Math.max(0, speed / size - 6) * 0.04, pre: 0, post: 0, at: h.u });
  }

  // The fastest finger that is on its way, 0 to 1, for the sound
  swinging(o, t) {
    let best = 0;
    if (!this.onGlass(o, t, G)) return 0;
    for (const f of this.fingers) best = Math.max(best, force(this.pace(f, t) / Math.max(G.size, THUMB * 1.3)));
    return best;
  }

  // A cut counts from the edge of the block, when a finger has often only just set off. The sound isn't settled before
  // it has gone through, so this is how strong the swipe has been so far.
  harder(o, t) {
    const r = this.runs.find((x) => x.o === o);
    if (!r || t - r.t > 0.12) return 0;
    return (r.top = Math.max(r.top || 0, force(this.pace(r.f, t) / r.size)));
  }

  goesOn(o, t) {
    const r = this.runs.find((x) => x.o === o);
    return !r || r.post > 0.7 || (r.f.down && this.pace(r.f, t) > SPEED * r.size * 0.6);
  }

  // Pixels per second over the last few moments
  pace(f, t) {
    const n = f.x.length - 1;
    if (n < 1 || !f.down || t - f.t[n] > 0.05) return 0;
    let k = n - 1;
    while (k > 0 && f.t[n] - f.t[k] < 0.03) k--;
    return Math.hypot(f.x[n] - f.x[k], f.y[n] - f.y[k]) / Math.max(0.004, f.t[n] - f.t[k]);
  }

  // How much glass there is before and behind a block, along the swipe. Next to the edge of the screen nobody can
  // run on for long, so no more is asked for than there is.
  rooms(h, way) {
    const { w, h: tall } = this.view;
    const to = (dx, dy) => Math.max(12, Math.min(
      Math.abs(dx) < 1e-6 ? 1e9 : ((dx > 0 ? w : 0) - h.x) / dx, Math.abs(dy) < 1e-6 ? 1e9 : ((dy > 0 ? tall : 0) - h.y) / dy) - EDGE);
    return [to(-Math.cos(way), -Math.sin(way)), to(Math.cos(way), Math.sin(way))];
  }

  // Length of the straight run that led to the block.
  before(f, i, h, way) {
    let sum = Math.hypot(f.x[i] - f.x[i - 1], f.y[i] - f.y[i - 1]) * h.u;
    for (let k = i - 1; k > 0; k--) {
      if (h.t - f.t[k - 1] > MEMORY) break;
      const dx = f.x[k] - f.x[k - 1], dy = f.y[k] - f.y[k - 1];
      const l = dx * Math.cos(way) + dy * Math.sin(way);
      if (l < -1.5) break; // it was still coming back from the last swipe
      sum += Math.max(0, l);
    }
    return sum;
  }

  // Watches the finger run on after a cut. True once there is nothing more to see.
  follow(r, t) {
    const { f } = r;
    let sum = 0;
    let over = !f.down;
    for (let k = r.i; k < f.x.length; k++) {
      if (k < 1) continue;
      const dx = f.x[k] - f.x[k - 1], dy = f.y[k] - f.y[k - 1];
      const l = (dx * Math.cos(r.way) + dy * Math.sin(r.way)) * (k === r.i ? 1 - r.at : 1);
      if (l < -1.5 || f.t[k] - r.t > MEMORY) { over = true; break; }
      sum += Math.max(0, l);
    }
    r.pre = Math.min(1, (r.ran + Math.min(sum, r.ahead)) / Math.min(BEFORE * r.size, r.rooms[0]) + r.quick);
    r.post = Math.min(1, Math.max(0, sum - r.ahead) / Math.min(AFTER * r.size, r.rooms[1]));
    if (r.post < 1 && !over && t - r.t < MEMORY) return false;
    this.finishRun(r);
    return true;
  }

  finishRun(r) {
    const { o } = r;
    const d = Math.min(1, r.dist / OFF);
    const points = pointsFor(o, r.pre, r.post, d * 0.3);
    this.score += points * r.mult;
    this.maxScore += r.most;
    const T = this.tally;
    T.accSum += 15 * (1 - d); T.accN++;
    if (!o.arcTail && !o.arcHead && !o.chain) { T.preSum += r.pre; T.postSum += r.post; T.swingN++; }
    const e = this.emit('score', o, o.c);
    e.points = points; e.max = maxPoints(o);
    e.pre = r.pre; e.post = r.post; e.acc = 1 - d;
  }

  finish() {
    for (const r of this.runs) this.finishRun(r);
    this.runs = [];
    super.finish();
  }

  // What the falling halves need to know: the plane of the cut through the eye, and the way it ran.
  info(e, f, i, h, way) {
    const w = this.view.plane(h.x, h.y, way);
    e.nx = w.nx; e.ny = w.ny; e.nz = w.nz;
    e.dx = w.dx; e.dy = w.dy; e.dz = w.dz;
    const nx = -Math.sin(way), ny = Math.cos(way);
    e.side = ((h.x - f.x[i]) * nx + (h.y - f.y[i]) * ny) / h.size * 0.47;
    e.speed = 8;
    e.late = h.t - e.o.t;
    return e;
  }
}
const NONE = [null, null];
const L = { x: 0, y: 0, far: 0, dir: 0, size: 0 };
const G = { x: 0, y: 0, far: 0, dir: 0, size: 0 };
