// Leaning the phone, as with a steering wheel: over to one side to get past a wall, tipped to duck under one.
//
// It goes by which way is down on the screen, so it works however the phone is held and nothing drifts. It is a
// step to the side and not a view that follows the hand: below a certain lean nothing happens at all, above it the
// player is over there. That's what makes it something to play with while thumbs keep shoving the phone about.
const RAD = Math.PI / 180;
export const FAR = { small: 8, normal: 12, big: 17 }; // degrees of lean that take you over
const TIP = 1.25; // to duck takes a little more, since swipes up and down tip the phone
const BACK = 0.55; // of that, below which you're back in the middle
const QUICK = 0.04; // seconds of smoothing
const SWIPING = 0.1; // and while a finger is swiping, when whatever the phone feels is mostly the swipe
const SPRING = 17; // how fast the step goes, per second, and how much it swings past
const LOOSE = 0.74;

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** Phones want to be asked before they let a page feel them move. Call from a tap. */
export async function askTurning() {
  const D = window.DeviceOrientationEvent;
  if (!D) return false;
  if (typeof D.requestPermission !== 'function') return true;
  try { return (await D.requestPermission()) === 'granted'; } catch { return false; }
}

/** Which way is down, in the axes of the screen: x to its right, y to its top, z out of it. */
export function down(beta, gamma, angle) {
  const b = beta * RAD, g = gamma * RAD;
  const x = Math.cos(b) * Math.sin(g), y = -Math.sin(b);
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x * c - y * s, x * s + y * c, -Math.cos(b) * Math.cos(g)];
}

export class Lean {
  constructor() {
    this.at = -1;
    this.angle = 0; // how the picture lies on the phone, degrees, see turn.js
    this.now = [0, -1, 0];
    this.rest = null; // how it is held when nobody leans
    this.fresh = 0;
    this.side = 0; // -1 left, 0 middle, 1 right
    this.duck = false;
    this.over = 0; // the lean itself, 1 being just enough
    this.tip = 0;
    this.onTurn = (e) => this.turn(e);
  }

  start() { window.addEventListener('deviceorientation', this.onTurn); }
  stop() { window.removeEventListener('deviceorientation', this.onTurn); this.at = -1; }
  get live() { return this.at > 0; }

  turn(e) {
    if (e.beta === null || e.gamma === null) return;
    this.now = down(e.beta, e.gamma, this.angle * RAD);
    if (this.at < 0) this.centre();
    this.at = e.timeStamp || 1;
  }

  /** Which side the phone lies on, 90 or 270 as in turn.js, or 0 when it's upright or flat. */
  get lying() {
    const c = Math.cos(this.angle * RAD), s = Math.sin(this.angle * RAD);
    const x = this.now[0] * c + this.now[1] * s; // along the phone's own short side
    return !this.live || Math.abs(x) < 0.35 || Math.abs(x) < Math.abs(this.now[1] * c - this.now[0] * s) ? 0 : x < 0 ? 90 : 270;
  }

  /** The way it's held now, or in the next second, is the middle. */
  centre() {
    this.rest = this.now;
    this.fresh = 1.2;
    this.side = 0; this.duck = false; this.over = this.tip = 0;
  }

  /** far: degrees that take you over. busy: a finger is swiping. wall: there is one to stay clear of. */
  frame(dt, far, busy, wall = false) {
    if (!this.live || !this.rest) return;
    const g0 = this.rest, g = this.now;
    // Two directions square to the resting one: the way down swings when the phone is turned like a wheel, whichever
    // side of it is up, and the way it goes when it's tipped. Flat on the table a wheel has no down, so there it's
    // the screen's own sideways.
    const flat = Math.hypot(g0[0], g0[1]) < 0.35;
    const a = flat ? unit([1 - g0[0] * g0[0], -g0[0] * g0[1], -g0[0] * g0[2]]) : unit([-g0[1], g0[0], 0]);
    const b = [g0[1] * a[2] - g0[2] * a[1], g0[2] * a[0] - g0[0] * a[2], g0[0] * a[1] - g0[1] * a[0]];
    const up = dot(g, g0);
    const k = 1 - Math.exp(-dt / (busy ? SWIPING : QUICK));
    const t = far * RAD;
    this.over += (Math.atan2(dot(g, a), up) / t - this.over) * k;
    this.tip += (Math.atan2(dot(g, b), up) / (t * TIP) - this.tip) * k;
    const { over, tip } = this;
    if (this.side && over * this.side < BACK) this.side = 0;
    if (!this.side && Math.abs(over) > 1) this.side = Math.sign(over);
    this.duck = Math.abs(tip) > (this.duck ? BACK : 1);
    // A grip changes over a song. In the middle the middle goes along. Off it, it stays, unless somebody leans for
    // seconds without a wall anywhere: then that's simply how the phone is held now.
    this.off = this.side || this.duck ? (this.off || 0) + dt : 0;
    if (Math.abs(over) > 0.4 || Math.abs(tip) > 0.4) this.fresh = 0; // leaning already
    this.fresh -= dt;
    const calm = !this.side && !this.duck && Math.abs(over) < BACK && Math.abs(tip) < BACK;
    const m = 1 - Math.exp(-dt / (this.fresh > 0 ? 0.3 : calm ? 5 : !wall && this.off > 2 ? 1.5 : 45));
    this.rest = unit(g0.map((x, i) => x + (g[i] - x) * m));
  }
}

/** Goes where it's told quickly, with a little swing at the end. */
export class Step {
  constructor() { this.x = 0; this.v = 0; }
  to(want, dt) {
    const n = Math.max(1, Math.ceil(dt / 0.006)), h = dt / n;
    for (let i = 0; i < n; i++) {
      this.v += ((want - this.x) * SPRING * SPRING - 2 * LOOSE * SPRING * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
}

// ---- where that puts you among the walls ----

const HALF = 1.2; // of the track's width
const BODY = 0.14; // to either side of the middle of the player
const STAND = 1.6, LOW = 1.05; // height of the head, on its feet and ducked
const SHORT = 0.15; // seconds: anything shorter is there to be looked at
const SOON = 0.3;
const GRACE = 0.13; // seconds in a wall that cost nothing

/** The walls that mean something to a player: long enough, and on the track at the height of a head. */
export const real = (w, b) => w.end - w.t >= SHORT && b[1] > -HALF && b[0] < HALF && b[2] < STAND && b[3] > LOW;

/**
 * Where to stand for a lean to one side: the free place nearest to a good step that way, so that leaning the right
 * way is always enough. null when there is none.
 */
export function spot(side, duck, boxes) {
  const [lo, hi, best] = side ? [0.3, 1.05, 0.72] : [-0.08, 0.08, 0];
  const inWay = boxes.filter((b) => (duck ? b[2] < LOW : b[2] < STAND) && b[3] > (duck ? LOW : STAND) - 0.2);
  let found = null;
  for (let u = lo; u <= hi + 1e-6; u += 0.04) {
    const x = side ? u * side : u;
    if (inWay.some((b) => x + BODY > b[0] && x - BODY < b[1])) continue;
    if (found === null || Math.abs(Math.abs(x) - best) < Math.abs(Math.abs(found) - best)) found = x;
  }
  return found;
}

/** Keeps the player clear of walls, or says that one was hit. */
export class Dodge {
  constructor() { this.x = 0; this.in = 0; this.hit = false; this.near = null; this.passed = 0; }

  /** walls: [{ t, end, box }] of the song so far. Returns true while the player is in a wall. */
  step(t, dt, walls, side, duck) {
    const now = [], soon = [];
    let near = null;
    for (const w of walls) {
      if (t > w.end || w.t - t > 1.6 || !real(w, w.box)) continue;
      if (w.t - t < SOON) soon.push(w.box);
      if (w.t <= t) now.push(w.box);
      if (!near || w.t < near.t) near = w;
    }
    const good = spot(side, duck, soon);
    this.x = good ?? (side ? side * 0.72 : 0);
    // Which way out, for whatever comes next: nothing if standing in the middle is fine
    this.near = near;
    if (near) {
      const group = walls.filter((w) => real(w, w.box) && w.t < near.t + 0.25 && w.end > near.t).map((w) => w.box);
      const ways = [['', 0, false], ['left', -1, false], ['right', 1, false], ['duck', 0, true]].filter(([, s, d]) => spot(s, d, group) !== null);
      this.way = ways.length ? ways[0][0] : '';
      this.group = group;
      this.safe = spot(side, duck, group) !== null;
      this.left = Math.max(0, near.t - t);
    } else { this.way = ''; this.group = null; this.safe = true; }
    // A chart may leave no way out at all. That isn't the player's fault.
    const stuck = now.length && spot(side, duck, now) === null && [[0, false], [-1, false], [1, false], [0, true]].some(([s, d]) => spot(s, d, now) !== null);
    this.in = stuck ? this.in + dt : 0;
    this.hit = this.in > GRACE;
    // Count the walls that were got past by leaning.
    if (near !== this.last) { if (this.asked && !this.hurt) this.passed++; this.last = near; this.asked = this.hurt = false; }
    if (near && t >= near.t && this.way) this.asked = true;
    if (this.hit) this.hurt = true;
    return this.hit;
  }
}
