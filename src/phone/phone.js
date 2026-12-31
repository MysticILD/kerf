// Playing on a phone: the phone is a window into the place, and fingers are the blades.
import * as THREE from 'three';
import { Motion, askTurning } from './motion.js';
import { Eye } from './eye.js';
import { TouchGame, Finger } from './swipes.js';
import { Trails } from './trails.js';
import { Screens } from './screens.js';
import { canTick, tick } from './tick.js';
import { settings as S } from '../settings.js';
import { RAD } from '../core/vec.js';

export const isPhone = () => navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches
  && !/OculusBrowser|Quest|PicoBrowser|Wolvic|VR/i.test(navigator.userAgent);

// The blocks come in through a window this large, around this height. Every lane has to stay in reach.
const FIELD = { x: 1.16, low: 0.62, high: 2.14, z: -0.9 };
const NEAR = 0.7; // with the camera on, the phone is this far from the eye on the way to where blocks are cut
const DODGE = 0.95; // metres to either side that the swing can carry the player, enough for any wall
const TAP = 10; // pixels a finger may slip and still have tapped

const V = new THREE.Vector3();
const W = new THREE.Vector3();
const Q = new THREE.Quaternion();
const TURN = new THREE.Quaternion();
const HEAD = new THREE.Vector3();
const Y = new THREE.Vector3(0, 1, 0);

export class Phone {
  constructor(app, canvas) {
    this.app = app;
    this.canvas = canvas;
    this.motion = new Motion();
    this.eye = new Eye(this.motion);
    this.trails = new Trails(app.scene);
    this.fingers = new Map();
    this.gone = [];
    this.turn = 0;
    this.in = 0;
    this.head = null;
    this.asked = false;
    this.canTick = canTick();
    this.screens = new Screens(app, this);
    // The slab in the hall is made for a headset. Here its place is taken by what is painted on the page.
    app.panel.group.visible = false;
    const paint = () => this.screens.paint();
    this.panel = {
      hover: null, get visible() { return !document.body.classList.contains('out'); }, set visible(_) { paint(); },
      refresh: paint, draw() {}, setLook() {}, over() {}, meet() { return null; }, find() { return null; },
      set screen(_) { /* the page has its own screens */ },
    };
    document.body.classList.add('phone');
    this.bind();
    this.slow = 0;
    this.sharp = Math.min(2, window.devicePixelRatio);
  }

  // ---- fingers ----

  bind() {
    const el = this.canvas;
    const each = (e, fn) => {
      e.preventDefault();
      const now = performance.now();
      const ms = Math.abs(now - e.timeStamp) < 400 ? e.timeStamp : now;
      for (const t of e.changedTouches) fn(t, ms);
    };
    const o = { passive: false };
    el.addEventListener('touchstart', (e) => each(e, (t, ms) => {
      const f = new Finger(t.identifier);
      f.px = []; f.py = []; f.pt = [];
      this.fingers.set(t.identifier, f);
      this.paintFinger(f, t.clientX);
      this.touch(f, t.clientX, t.clientY, ms);
    }), o);
    el.addEventListener('touchmove', (e) => each(e, (t, ms) => {
      const f = this.fingers.get(t.identifier);
      if (f) this.touch(f, t.clientX, t.clientY, ms);
    }), o);
    const up = (e) => each(e, (t, ms) => {
      const f = this.fingers.get(t.identifier);
      if (!f) return;
      this.fingers.delete(t.identifier);
      f.down = false;
      this.gone.push(f);
      if (e.type === 'touchend') {
        this.app.audio.wake().catch(() => {});
        const far = Math.max(...f.px.map((x, i) => Math.hypot(x - f.px[0], f.py[i] - f.py[0])));
        if (far < TAP && ms - f.pt[0] < 400) this.tap(f.px[0], f.py[0], ms);
      }
    });
    el.addEventListener('touchend', up, o);
    el.addEventListener('touchcancel', up, o);
    // Safari zooms the page with two fingers whatever the page says, unless this is stopped too.
    for (const n of ['gesturestart', 'gesturechange']) document.addEventListener(n, (e) => e.preventDefault());
    document.addEventListener('visibilitychange', () => { if (!document.hidden && this.app.state === 'playing') this.stayAwake(); });
  }

  // Which color a finger cuts. With a color for each side, the finger further left is the red one.
  paintFinger(f, x) {
    if (S.fingers !== 'sides') { f.only = -1; return; }
    let other = null;
    for (const g of this.fingers.values()) if (g !== f && g.only >= 0) other = g;
    f.only = other ? 1 - other.only : x < this.w / 2 ? 0 : 1;
    f.color = f.only;
  }

  touch(f, x, y, ms) {
    const { app } = this;
    f.px.push(x); f.py.push(y); f.pt.push(ms);
    if (f.px.length > 60) { f.px.splice(0, 20); f.py.splice(0, 20); f.pt.splice(0, 20); }
    if (app.state === 'playing' && !app.watching) {
      // The frame on the glass now was drawn for this moment, so the song time that goes with it is the page's.
      const g = app.game;
      const t = app.audio.songTime(ms);
      if (!g.fingers.includes(f)) { f.x = []; f.y = []; f.t = []; f.seen = 0; g.fingers.push(f); }
      f.add(x, y, f.t.length ? Math.max(f.t[f.t.length - 1] + 1e-4, t) : t);
    } else this.slice(f);
  }

  // Swiping through the block in the menu starts what it stands for.
  slice(f) {
    const { offer } = this.app;
    const n = f.px.length;
    if (n < 2 || !offer.act || !offer.list.length) return;
    this.point(...offer.block.pos, P);
    const r = this.scale(P.z) * 0.26;
    const i = n - 1;
    const ax = f.px[i - 1], ay = f.py[i - 1], dx = f.px[i] - ax, dy = f.py[i] - ay;
    const l = Math.hypot(dx, dy);
    if (l < 2) return;
    const u = Math.min(1, Math.max(0, ((P.x - ax) * dx + (P.y - ay) * dy) / (l * l)));
    const speed = l / Math.max(1, f.pt[i] - f.pt[i - 1]);
    if (Math.hypot(ax + dx * u - P.x, ay + dy * u - P.y) > r || speed < 0.25) return;
    const way = Math.atan2(dy, dx);
    const w = this.plane(P.x, P.y, way);
    const side = ((P.x - ax) * -Math.sin(way) + (P.y - ay) * Math.cos(way)) / this.scale(P.z);
    f.color = offer.block.c;
    this.app.takeOffer({ ...w, side, speed: 8, hand: offer.block.c });
  }

  tap(x, y, ms) {
    const { app } = this;
    if (app.state === 'playing') return;
    if (app.view === 'sync') { app.tap(ms); return; }
    if (!app.offer.act || !app.offer.list.length) return;
    this.point(...app.offer.block.pos, P);
    if (Math.hypot(P.x - x, P.y - y) < this.scale(P.z) * 0.3) app.takeOffer();
  }

  // ---- between the glass and the place behind it ----

  point(x, y, z, out) {
    const { camera } = this.app;
    V.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
    const k = this.focal / Math.max(0.01, -V.z);
    out.x = this.cx + V.x * k;
    out.y = this.cy - V.y * k;
    out.z = -V.z;
    return out;
  }

  scale(far) { return this.focal / Math.max(0.05, far); }

  // The plane that a swipe over (x, y) in direction `way` cuts, seen from the eye.
  plane(x, y, way) {
    const { camera } = this.app;
    const dir = V.set(Math.cos(way), -Math.sin(way), 0).applyQuaternion(camera.quaternion);
    const ray = W.set((x - this.cx) / this.focal, (this.cy - y) / this.focal, -1).applyQuaternion(camera.quaternion);
    const nx = dir.y * ray.z - dir.z * ray.y, ny = dir.z * ray.x - dir.x * ray.z, nz = dir.x * ray.y - dir.y * ray.x;
    // The side of the plane that is to the right of the swipe, as screens count: +y is down.
    const right = new THREE.Vector3(-Math.sin(way), -Math.cos(way), 0).applyQuaternion(camera.quaternion);
    const m = (nx * right.x + ny * right.y + nz * right.z < 0 ? -1 : 1) / Math.hypot(nx, ny, nz);
    return { nx: nx * m, ny: ny * m, nz: nz * m, dx: dir.x, dy: dir.y, dz: dir.z };
  }

  resize() {
    const { app, motion } = this;
    const w = this.w = window.innerWidth;
    const h = this.h = window.innerHeight;
    app.renderer.setPixelRatio(this.sharp);
    app.renderer.setSize(w, h, false);
    const tall = h > w;
    // Turned over, the phone is held anew. It takes a moment until its sensors and its screen agree on that.
    if (this.tall !== undefined && tall !== this.tall) setTimeout(() => motion.live && motion.centre(), 350);
    this.tall = tall;
    const cam = app.camera;
    cam.aspect = w / h;
    // Between what the phone really covers of the player's sight, about 25 degrees, and what a room needs.
    cam.fov = tall ? 56 : 46;
    const half = Math.tan((cam.fov * RAD) / 2);
    this.focal = h / 2 / half;
    // Held upright, the thumbs reach the lower part best, so that is where the blocks arrive.
    this.cx = w / 2;
    this.cy = tall ? h * 0.57 : h * 0.5;
    cam.setViewOffset(w, h, 0, h / 2 - this.cy, w, h); // also brings the projection up to date
    this.mid = (FIELD.low + FIELD.high) / 2;
    // Far enough back that the whole field fits, with room for the swipes that go past its edge.
    this.back = Math.max((FIELD.high - FIELD.low) / 2 / (half * 0.74), (tall ? 1.42 : FIELD.x * 1.1) / (half * cam.aspect));
    // The point that the view swings around with the camera off: as far out as it can be while a full
    // swing still leaves the outer lanes on the glass.
    const room = Math.min(0.55, half * cam.aspect * this.back - FIELD.x);
    this.out = (this.back * room) / (DODGE - room);
    motion.most.y = Math.asin(DODGE / (this.back + this.out));
    motion.most.x = Math.asin(0.6 / (this.back + this.out));
    motion.gain = tall ? 4 : 2.6;
    app.hud.stand(tall ? 'tall' : 'wide', this.back);
    document.body.classList.toggle('tall', tall);
  }

  // ---- every frame ----

  /** Sets the camera. now in ms on the page's clock. */
  camera(now, dt) {
    const { app, motion } = this;
    const cam = app.camera;
    motion.frame(now, dt);
    const on = app.state === 'playing' || (app.state === 'paused' && app.waiting > 0);
    this.in += ((on ? 1 : 0) - this.in) * (1 - Math.exp(-dt * 8));
    // Charts that turn around the player: the view goes along by itself.
    const next = app.chart?.turns && app.state === 'playing' ? app.game.active.find((o) => o.state === 1 && o.kind !== 'bomb') : null;
    const want = on ? (next ? -(next.turn || 0) * RAD : this.turn) : 0;
    this.turn += (want - this.turn) * (1 - Math.exp(-dt * 7));
    // The eye sits behind the phone and looks through it. Moving the phone carries the eye along, turning the
    // phone swings the eye around it. Without the camera the same swing goes around a point out on the track.
    Q.identity();
    if (motion.live) Q.slerp(motion.look, this.in);
    const w = motion.weight * motion.weight * (3 - 2 * motion.weight);
    const arm = this.back * NEAR * w + (this.back + this.out) * (1 - w);
    V.set(0, 0, arm).applyQuaternion(Q);
    // The hall ends somewhere, so the eye slows down on its way out.
    V.x = 2.3 * Math.tanh((V.x + motion.pos.x * this.in) / 2.3);
    V.y = Math.max(0.35, this.mid + V.y + motion.pos.y * this.in);
    V.z += FIELD.z + this.back - arm + motion.pos.z * this.in;
    // For walls, the player stands where the eye went, not behind the lanes.
    this.head = motion.live ? HEAD.set(V.x, 1.68 + (V.y - this.mid) * 1.1, 0).applyAxisAngle(Y, this.turn).toArray() : null;
    TURN.setFromAxisAngle(Y, this.turn);
    cam.position.copy(V.applyQuaternion(TURN));
    cam.quaternion.copy(TURN).multiply(Q);
    cam.updateMatrixWorld(true);
    const ms = performance.now();
    this.trails.frame([...this.fingers.values(), ...this.gone], ms, this.w, this.h);
    this.gone = this.gone.filter((f) => ms - f.pt[f.pt.length - 1] < 160);
    if (app.state === 'playing') this.pace(dt);
  }

  // A picture that comes late is worse than one that is a little softer.
  pace(dt) {
    this.slow += ((dt > 0.0215 ? 1 : 0) - this.slow) * 0.02;
    if (this.slow < 0.35 || this.sharp <= 1 || this.app.t < 1) return;
    this.slow = 0;
    this.sharp = Math.max(1, this.sharp - 0.25);
    this.app.renderer.setPixelRatio(this.sharp);
    this.app.renderer.setSize(this.w, this.h, false);
  }

  // Where the block of the menu floats: in the free part of the screen, whichever way the phone is held.
  offerSpot(B, t) {
    const box = this.screens.free();
    const far = 2.3;
    const cam = this.app.camera;
    const k = far / this.focal;
    // As large as the room it has, but no larger than a hand
    const size = Math.min(box.w * 0.5, box.h * 0.52, 170);
    const near = (0.47 * this.focal) / size;
    const s = near / far;
    B.pos[0] = cam.position.x + (box.x + box.w / 2 - this.cx) * k * s;
    B.pos[1] = cam.position.y - (box.y + box.h * 0.43 - this.cy) * k * s + Math.sin(t * 1.3) * 0.012;
    B.pos[2] = cam.position.z - near;
  }

  // ---- starting ----

  /** Everything a phone has to be asked for before the first song. Resolves when it is time to play. */
  async ready() {
    if (!this.asked) await this.screens.ask();
    else if (S.follow) this.eye.open();
    this.stayAwake();
    this.motion.centre();
  }

  /** Has to be called from a tap, which is what the phone's own questions need. Says whether the phone can be felt turning. */
  allow() {
    this.asked = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older Safari */ }
    const a = askTurning();
    const b = S.follow ? this.eye.open() : null;
    this.app.audio.wake().catch(() => {});
    return Promise.all([a, b]).then(async ([turn, move]) => {
      if (move === false) { S.follow = false; this.app.changed('follow'); }
      if (turn) {
        this.motion.start();
        for (let i = 0; i < 25 && !this.motion.live; i++) await new Promise((r) => setTimeout(r, 20));
      }
      return this.motion.live;
    });
  }

  // On with it after a pause or a finished song: the way the phone is held now is straight ahead.
  carryOn() {
    this.motion.centre();
    if (S.follow && this.asked) this.eye.open();
    this.stayAwake();
    this.screens.paint();
  }

  // The switch in the settings
  setFollow() {
    if (!S.follow || !this.asked) { this.eye.close(); return; }
    this.eye.open().then((ok) => { if (!ok) { S.follow = false; this.app.changed('follow'); } });
  }

  // Back at the songs: the camera and the screen may rest.
  rest() {
    this.eye.close();
    this.lock?.release().catch(() => {});
    this.lock = null;
  }

  centre() { this.motion.centre(); this.buzz(12); }

  async stayAwake() {
    try { this.lock = await navigator.wakeLock?.request('screen'); } catch { /* the phone may say no when its battery is low */ }
  }

  buzz(ms) { if (S.buzz > 0 && this.canTick) tick(ms); }

  game(chart, opts) {
    chart.turns = chart.objects.some((o) => o.turn);
    this.turn = 0;
    for (const f of this.fingers.values()) { f.x = []; f.y = []; f.t = []; f.seen = 0; }
    return new TouchGame(chart, opts, this);
  }
}
const P = { x: 0, y: 0, z: 0 };
