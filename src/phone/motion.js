// How the phone is held and where it is, as a camera for the scene.
//
// Turning comes from the phone's own sensors. Moving comes from the camera's picture (see track.js), when
// the player has the camera on. Then the view does what the phone does, in every direction.
// With the camera off, or while its picture says nothing, the view swings around a point out on the track
// instead: tilting the phone carries the player sideways, up and down, and the blocks stay in sight.
import * as THREE from 'three';

const RAD = Math.PI / 180;
const AHEAD = 0.018; // the picture shows this much later than it is drawn
const GIVE = 0.85; // how much of the phone's tilt goes into the swing, before it runs out
const FORGET = 25; // seconds in which the way the phone is held becomes the new middle
const FAST = 9; // rad/s, more than anyone turns a phone they are looking at
const TILT = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2); // the camera looks out of the back
const Z = new THREE.Vector3(0, 0, 1);
const E = new THREE.Euler();
const q0 = new THREE.Quaternion();
const q1 = new THREE.Quaternion();
const v = new THREE.Vector3();
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export const screenAngle = () => (screen.orientation?.angle ?? window.orientation ?? 0) * RAD;

/** The two answers a phone wants before it lets a page feel it move. Call from a tap. */
export async function askTurning() {
  const D = window.DeviceOrientationEvent;
  if (!D) return false;
  if (typeof D.requestPermission !== 'function') return true;
  try { return (await D.requestPermission()) === 'granted'; } catch { return false; }
}

export class Motion {
  constructor() {
    this.q = new THREE.Quaternion(); // the screen in the room, y up
    this.rate = new THREE.Vector3(); // how it turns, in its own axes, rad/s
    this.at = -1;
    this.past = []; // [ms, quaternion], for pictures that arrive late
    // Quarter turns between what the browser says and what is upright: `over` when it counts the other way round,
    // `side` when the page stays upright while the phone lies, because its rotation is locked.
    this.over = 0;
    this.side = 0;
    this.home = { yaw: 0, tilt: 0, p: new THREE.Vector3(), q: new THREE.Quaternion() };
    this.lean = new THREE.Vector2(); // where the middle of the tilting has drifted to, rad
    this.calm = new THREE.Quaternion(); // the screen in the room without the hand's shaking
    this.view = new THREE.Quaternion(); // the way the phone looks into the scene
    this.swing = new THREE.Quaternion(); // the same, held within the range of the swing
    this.look = new THREE.Quaternion(); // what the scene's camera gets: one of the two, or on its way between them
    this.pos = new THREE.Vector3(); // how far the phone has moved, in the scene's metres
    this.vel = new THREE.Vector3();
    this.seen = { p: new THREE.Vector3(), v: new THREE.Vector3(), at: -1e9, ok: false };
    this.weight = 0; // how much the camera's word on moving counts now
    this.gain = 2.6; // metres in the scene for every metre of the hand
    this.most = { x: 0.15, y: 0.1 }; // how far the swing goes to either side, rad
    this.onTurn = (e) => this.turn(e);
  }

  start() { window.addEventListener('deviceorientation', this.onTurn); }
  stop() { window.removeEventListener('deviceorientation', this.onTurn); this.at = -1; }
  get live() { return this.at > 0; }

  turn(e) {
    if (e.alpha === null || e.beta === null) return;
    E.set(e.beta * RAD, e.alpha * RAD, -e.gamma * RAD, 'YXZ');
    q0.setFromEuler(E).multiply(TILT).multiply(q1.setFromAxisAngle(Z, this.over - screenAngle()));
    const t = e.timeStamp;
    const dt = (t - this.at) / 1000;
    if (this.at > 0 && dt > 0.002 && dt < 0.1) {
      q1.copy(this.q).invert().multiply(q0);
      if (q1.w < 0) q1.set(-q1.x, -q1.y, -q1.z, -q1.w);
      const k = 2 / dt;
      v.set(q1.x * k, q1.y * k, q1.z * k);
      if (v.length() > FAST) v.setLength(FAST);
      this.rate.lerp(v, 1 - Math.exp(-dt / 0.022));
    } else if (dt > 0.1 || this.at < 0) this.rate.set(0, 0, 0);
    if (dt === 0) return;
    this.q.copy(q0);
    const first = this.at < 0;
    this.at = t;
    this.past.push([t, q0.clone()]);
    if (this.past.length > 40) this.past.shift();
    if (first) this.centre();
  }

  // How the screen was turned at page time ms.
  was(ms, out) {
    const p = this.past;
    let i = p.length - 1;
    while (i > 0 && p[i - 1][0] > ms) i--;
    if (i <= 0) return out.copy(p.length ? p[0][1] : this.q);
    const [a, b] = [p[i - 1], p[i]];
    return out.copy(a[1]).slerp(b[1], clamp((ms - a[0]) / (b[0] - a[0] || 1), 0, 1));
  }

  /** The way the phone is held now becomes straight ahead. */
  centre() {
    // Which way is up on the screen? It has to be up in the hall as well.
    v.set(0, 1, 0).applyQuaternion(q0.copy(this.q).multiply(q1.setFromAxisAngle(Z, this.side)).invert());
    const off = Math.hypot(v.x, v.y) > 0.35 ? -Math.round(Math.atan2(v.x, v.y) / (Math.PI / 2)) : 0;
    if (Math.abs(off) === 2) {
      this.over = this.over ? 0 : Math.PI;
      q1.setFromAxisAngle(Z, Math.PI);
      this.q.multiply(q1);
      this.past.length = 0;
    } else this.side = (this.side + off * (Math.PI / 2)) % (2 * Math.PI);
    q0.copy(this.q).multiply(q1.setFromAxisAngle(Z, this.side));
    v.set(0, 0, -1).applyQuaternion(q0);
    const flat = Math.hypot(v.x, v.z);
    // Held flat, "ahead" is where the top of the screen points.
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q0);
    this.home.yaw = flat > 0.35 ? Math.atan2(-v.x, -v.z) : Math.atan2(-up.x * Math.sign(-v.y), -up.z * Math.sign(-v.y));
    this.home.tilt = clamp(Math.asin(clamp(v.y, -1, 1)), -80 * RAD, 60 * RAD);
    this.home.p.copy(this.seen.p);
    this.home.q.copy(q0);
    this.calm.copy(q0);
    this.lean.set(0, 0);
  }

  /** The camera's word on where the phone was at page time ms. */
  place(p, vel, ok, ms) {
    this.seen.ok = ok;
    if (!ok) return;
    this.seen.p.set(p[0], p[1], p[2]);
    this.seen.v.set(vel[0], vel[1], vel[2]);
    this.seen.at = ms;
  }

  /** Works out look, pos and weight for a frame shown at ms. */
  frame(ms, dt) {
    const age = (ms - this.seen.at) / 1000;
    const sure = this.seen.ok && age < 0.25;
    this.weight = clamp(this.weight + (sure ? dt / 0.8 : -dt / 1.2), 0, 1);
    const w = this.weight * this.weight * (3 - 2 * this.weight);
    if (this.live) {
      q0.copy(this.q);
      const fast = this.rate.length();
      const ahead = clamp((ms - this.at) / 1000 + AHEAD, 0, 0.05) * Math.min(1, fast / 0.6);
      const a = fast * ahead;
      if (a > 1e-5) q0.multiply(q1.setFromAxisAngle(v.copy(this.rate).normalize(), a));
      q0.multiply(q1.setFromAxisAngle(Z, this.side));
      // A hand always shakes a little. The slower it turns, the more of that is held back.
      const gap = 2 * Math.acos(Math.min(1, Math.abs(this.calm.dot(q0))));
      if (gap > 0.5) this.calm.copy(q0); else this.calm.slerp(q0, 1 - Math.exp(-dt * 2 * Math.PI * (2.5 + 9 * fast)));
      q0.copy(this.calm);
      // Level, facing the lanes: turn away the heading from the left and the tilt from the right.
      this.view.setFromAxisAngle(v.set(0, 1, 0), -this.home.yaw).multiply(q0).multiply(q1.setFromAxisAngle(v.set(1, 0, 0), -this.home.tilt));
      // Tilt since the last centring, around the screen's own two axes, so that it works however the phone is held
      q1.copy(this.home.q).invert().multiply(q0);
      const s = q1.w < 0 ? -1 : 1;
      const n = Math.hypot(q1.x, q1.y, q1.z);
      const k = n > 1e-6 ? (2 * Math.atan2(n, q1.w * s) * s) / n : 0;
      const [lx, ly] = [q1.x * k, q1.y * k];
      this.lean.x += (lx - this.lean.x) * (dt / FORGET);
      this.lean.y += (ly - this.lean.y) * (dt / FORGET);
      E.set(soft((lx - this.lean.x) * GIVE, this.most.x), soft((ly - this.lean.y) * GIVE, this.most.y), 0, 'YXZ');
      this.swing.setFromEuler(E);
    }
    this.look.copy(this.swing).slerp(this.view, w);
    // Where the camera says the phone is, a moment later than the picture it said it about
    if (sure) this.home.p.lerp(this.seen.p, dt / FORGET);
    A.copy(this.seen.v).multiplyScalar(clamp(age, 0, 0.09)).add(this.seen.p).sub(this.home.p)
      .applyAxisAngle(v.set(0, 1, 0), -this.home.yaw).multiplyScalar(this.gain);
    A.set(soft(A.x, 1.05), soft(A.y, 0.65), soft(A.z, 0.7)).multiplyScalar(w);
    // Follow without ever jumping: a spring that doesn't overshoot, with a limit on its speed.
    const k = 26;
    const n = Math.max(1, Math.ceil(dt / 0.008));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      v.copy(A).sub(this.pos).multiplyScalar(k * k).addScaledVector(this.vel, -2 * k);
      this.vel.addScaledVector(v, h);
      if (this.vel.length() > 3.2) this.vel.setLength(3.2);
      this.pos.addScaledVector(this.vel, h);
    }
  }
}
const A = new THREE.Vector3();
const soft = (x, m) => m * Math.tanh(x / m);
