// Playing on a phone: the phone is a window into the place, and fingers are the blades.
import * as THREE from 'three';
import { Lean, Step, FAR, askTurning } from './lean.js';
import { layout, FIT, MID, GLASS, WIDE } from './layout.js';
import { TouchGame, Finger } from './swipes.js';
import { Trails } from './trails.js';
import { Screens } from './screens.js';
import { apple, fill, leave } from './full.js';
import { pageAngle, toPicture, edges, lay, lock, scrolls } from './turn.js';
import { canTick, tick } from './tick.js';
import { settings as S } from '../settings.js';
import { RAD } from '../core/vec.js';

export const isPhone = () => navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches
  && !/OculusBrowser|Quest|PicoBrowser|Wolvic|VR/i.test(navigator.userAgent);

const ASIDE = 0.62; // how far the eye goes along when the player steps aside, of the way
const DIP = 0.34; // metres that it goes down with a duck
const NUMBERS = 7.5; // metres from the eye to the combo and the score
const TAP = 10; // pixels a finger may slip and still have tapped

const V = new THREE.Vector3();
const W = new THREE.Vector3();
const TURN = new THREE.Quaternion();
const Y = new THREE.Vector3(0, 1, 0);

const probe = document.createElement('div');
probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
function insets() {
  if (!probe.isConnected) document.body.append(probe);
  const c = getComputedStyle(probe);
  return { top: parseFloat(c.paddingTop) || 0, right: parseFloat(c.paddingRight) || 0, bottom: parseFloat(c.paddingBottom) || 0, left: parseFloat(c.paddingLeft) || 0 };
}

export class Phone {
  constructor(app, canvas) {
    this.app = app;
    this.canvas = canvas;
    // Everything there is to see lies on one sheet, so that it can be turned.
    this.sheet = document.createElement('div');
    this.sheet.id = 'sheet';
    canvas.before(this.sheet);
    this.sheet.append(canvas);
    this.angle = pageAngle(); // how the picture lies on the phone
    this.turned = 0; // times the phone turned the page in the middle of a song
    this.motion = new Lean();
    this.motion.angle = this.angle;
    this.lean = null; // the same while it counts
    this.aside = new Step();
    this.dip = new Step();
    this.trails = new Trails(app.scene);
    this.fingers = new Map();
    this.eye3 = new THREE.Vector3(); // where the eye is, before a chart turns it
    this.gone = [];
    this.turn = 0;
    this.in = 0; // how far the view has gone from the menu's to the game's
    this.idle = { x: 0, y: 0, set: false };
    this.apple = apple();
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
    scrolls(this.sheet, () => this.turnBy, (t) => this.place(t));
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
      const [x, y] = this.place(t);
      this.paintFinger(f, x);
      this.touch(f, x, y, ms);
    }), o);
    el.addEventListener('touchmove', (e) => each(e, (t, ms) => {
      const f = this.fingers.get(t.identifier);
      if (f) this.touch(f, ...this.place(t), ms);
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

  place(t) { const p = this.page; return toPicture(this.turnBy, p.w, p.h, t.clientX - p.x, t.clientY - p.y); }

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
    const n = f.px.length - 1;
    if (n >= 0 && Math.hypot(x - f.px[n], y - f.py[n]) > 0.25 * Math.max(4, ms - f.pt[n])) f.fast = performance.now();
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
    const r = this.scale(P.z) * 0.3;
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

  // Everything that is laid out follows from two things: how many pixels a metre has where the blocks arrive, and
  // where on the glass the middle of the field and the end of the track are.
  resize() {
    const { app } = this;
    // As large as the page is. What the window says can be another size, an old one after turning the phone, or the
    // one it had before it was laid down.
    const r = document.body.getBoundingClientRect();
    const p = this.page = { x: r.left, y: r.top, w: Math.round(r.width) || window.innerWidth, h: Math.round(r.height) || window.innerHeight, angle: this.pageAt(r) };
    const turn = this.turnBy = (this.angle - p.angle + 360) % 360;
    lay(this.sheet, turn, p.w, p.h);
    document.body.classList.toggle('turned', turn !== 0);
    const over = turn % 180 !== 0;
    const w = over ? p.h : p.w, h = over ? p.w : p.h;
    // Where Safari's bar lies over the page without telling it
    const n = this.cut = insets();
    const v = window.visualViewport;
    this.covered = v && !this.typing && Math.abs(v.scale - 1) < 0.02 ? Math.max(0, Math.round(r.bottom - v.offsetTop - v.height)) : 0;
    const edge = this.edge = edges(turn, { ...n, bottom: Math.max(n.bottom, this.covered) });
    for (const [k, x] of [['--t', edge.top], ['--r', edge.right], ['--b', edge.bottom], ['--l', edge.left]]) document.body.style.setProperty(k, `${x}px`);
    // A new size wipes the canvas, so an old one is left alone.
    if (w !== this.w || h !== this.h) {
      app.renderer.setPixelRatio(this.sharp);
      app.renderer.setSize(w, h, false);
    }
    this.w = w; this.h = h;
    const tall = h > w;
    this.tall = tall;
    Object.assign(this, layout(w, h, edge));
    app.notes.size = app.debris.size.value = FIT.size;
    for (const g of [app.walls.mesh, app.arcs]) this.fit(g);
    document.body.classList.toggle('tall', tall);
    const { in: seen } = this;
    this.in = 1;
    this.frustum(0, 0, 0);
    this.numbers();
    this.in = seen;
    this.idle.set = false;
  }

  // The page's angle, once its shape agrees. While an iPhone turns, one of the two is still the old one.
  pageAt(r) {
    const a = pageAngle();
    const now = performance.now();
    if (!this.page || a === this.page.angle || this.typing || (r.width > r.height) === (a % 180 !== 0)) { this.odd = 0; return a; }
    this.odd ||= now;
    return now - this.odd > 700 ? a : this.page.angle;
  }

  // How the picture should lie. During a song nothing changes that.
  aim() {
    const { app, motion } = this;
    const { asking, learn } = this.screens;
    if (app.state === 'playing' || app.waiting > 0 || (app.state === 'loading' && !asking)) return this.angle;
    if (learn && !S.side) return this.angle; // leaning is being tried out
    if (this.typing) return this.page.angle; // the phone's keyboard comes up its own way
    if (!S.side) return this.page.angle;
    // With sensors it's known which way round the phone lies, without them it's a setting.
    const lies = S.move === 'lean' ? motion.lying : 0;
    const now = performance.now();
    this.lies = lies && lies !== S.top ? this.lies || now : 0;
    if (this.lies && now - this.lies > 350) { this.lies = 0; S.top = lies; app.changed('top'); }
    return S.top;
  }

  // An iPhone changes the size of a page late, in steps, and sometimes without a word. So it's looked at all the time.
  watch() {
    const r = document.body.getBoundingClientRect();
    const p = this.page;
    const angle = this.pageAt(r);
    if (angle !== this.seenAngle && this.app.state === 'playing') this.turned++;
    this.seenAngle = angle;
    p.angle = angle;
    const want = this.aim();
    let same = want === this.angle && (want - angle + 360) % 360 === this.turnBy && Math.abs(r.width - p.w) < 1 && Math.abs(r.height - p.h) < 1 && Math.abs(r.left - p.x) < 1 && Math.abs(r.top - p.y) < 1;
    this.beat = (this.beat || 0) + 1;
    if (same && this.beat % 20 === 0) {
      const n = insets(), o = this.cut;
      same = n.left === o.left && n.right === o.right && n.top === o.top && n.bottom === o.bottom;
      const v = window.visualViewport;
      if (v && !this.typing && Math.abs(v.scale - 1) < 0.02 && Math.abs(Math.max(0, r.bottom - v.offsetTop - v.height) - this.covered) > 1) same = false;
    }
    if (same) return;
    if (want !== this.angle) { this.angle = this.motion.angle = want; this.fingers.clear(); if (this.motion.live) setTimeout(() => this.motion.centre(), 60); }
    this.resize();
  }

  get typing() { return document.activeElement?.tagName === 'INPUT' && document.activeElement.type === 'search'; }

  // Walls and arcs are drawn from the chart's own measures; this moves them where the blocks are.
  fit(g) {
    g.scale.set(this.kx, this.ky, 1);
    g.position.y = MID * (1 - this.ky);
  }

  // The view of an eye that is x, y, z metres away from its usual place, through a glass that stays where it is:
  // whatever is at the glass keeps its place on the screen, and what lies behind it shifts.
  frustum(x, y, z) {
    const cam = this.app.camera;
    const back = this.back + z;
    this.eye3.set(x, this.high + y, GLASS + back);
    this.focal = this.px * back;
    this.cx = this.w / 2 + x * this.px;
    this.cy = this.at - (this.eye3.y - MID) * this.px;
    // In the menu the eye is level with the block that floats in the free part of the screen.
    if (this.in < 1) {
      const k = this.in * this.in * (3 - 2 * this.in);
      this.cx += (this.idle.x - this.cx) * (1 - k);
      this.cy += (this.idle.y - this.cy) * (1 - k);
      this.eye3.y += (1.5 - this.eye3.y) * (1 - k);
    }
    cam.aspect = this.w / this.h;
    cam.fov = (2 * Math.atan(this.h / 2 / this.focal)) / RAD;
    cam.setViewOffset(this.w, this.h, this.w / 2 - this.cx, this.h / 2 - this.cy, this.w, this.h);
  }

  // Puts the numbers where the field leaves room: above it when the phone stands, beside it when it lies.
  numbers() {
    const { w, h, focal, eye3: e } = this;
    const far = NUMBERS;
    const k = far / focal;
    const n = this.edge;
    const at = (x, y, px) => [e.x + (x - this.cx) * k, e.y - (y - this.cy) * k, e.z - far, 0, px * k];
    if (this.tall) {
      const y = Math.max(n.top, 8) + 92;
      this.app.hud.stand({ combo: at(w * 0.27, y, 46), word: at(w * 0.27, y + 21, 20), mult: at(w * 0.73, y, 46), pct: at(w * 0.73, y + 21, 20), bar: at(w / 2, y + 40, w * 0.68) });
    } else {
      const side = (w - WIDE * this.kx * this.px) / 2;
      const l = (Math.max(n.left, 8) + side) / 2, r = w - (Math.max(n.right, 8) + side) / 2;
      const y = h * 0.36;
      this.app.hud.stand({ combo: at(l, y, 46), word: at(l, y + 21, 20), mult: at(r, y, 46), pct: at(r, y + 21, 20), bar: at(l, y + 38, Math.min(96, side * 0.7)) });
    }
  }

  // ---- every frame ----

  /** Sets the view. now in ms on the page's clock. */
  camera(now, dt) {
    const { app, motion } = this;
    this.watch();
    const cam = app.camera;
    const ms = performance.now();
    // A swipe jolts the phone. That is not somebody looking around.
    let busy = false;
    for (const f of this.fingers.values()) if (f.fast && ms - f.fast < 130) busy = true;
    const on = app.state === 'playing' || (app.state === 'paused' && app.waiting > 0);
    this.in = Math.min(1, Math.max(0, this.in + (on ? dt : -dt) / 0.6));
    if (!on) {
      const box = this.screens.free();
      const k = this.idle.set ? 1 - Math.exp(-dt * 10) : 1;
      this.idle.x += (box.x + box.w / 2 - this.idle.x) * k;
      this.idle.y += (box.y + box.h * 0.4 - this.idle.y) * k;
      this.idle.set = true;
    }
    // Charts that turn around the player: the view goes along by itself.
    const next = app.chart?.turns && app.state === 'playing' ? app.game.active.find((o) => o.state === 1 && o.kind !== 'bomb') : null;
    const want = on ? (next ? -(next.turn || 0) * RAD : this.turn) : 0;
    this.turn += (want - this.turn) * (1 - Math.exp(-dt * 7));
    this.lean = S.move === 'lean' && motion.live ? motion : null;
    let x = 0, y = 0;
    if (this.lean) {
      const { side, duck } = motion;
      const d = on && app.game?.dodge;
      motion.frame(dt, FAR[S.lean] || FAR.normal, busy, !!d && !!d.way && d.left < 1.2);
      if (motion.side !== side || (motion.duck && !duck)) this.buzz(8);
      // Short of a step there is only a hint of one, and none at all where a swipe can take it.
      const o = Math.min(1, Math.abs(motion.over));
      const hint = motion.side || o < 0.5 ? 0 : (o - 0.5) * 0.24 * Math.sign(motion.over);
      const at = on && app.game?.dodge ? app.game.dodge.x : motion.side * 0.72;
      x = (at + hint) * ASIDE;
      y = motion.duck ? -DIP : 0;
    }
    const ex = this.aside.to(x, dt) * this.in, ey = this.dip.to(y, dt) * this.in;
    this.frustum(ex, Math.max(0.4 - this.high, ey), 0);
    // The numbers are far behind the glass but belong to it.
    const far = 1 - NUMBERS / this.back;
    app.hud.shift[0] = ex * far; app.hud.shift[1] = Math.max(0.4 - this.high, ey) * far;
    this.screens.rail(on && this.lean ? app.game : null, dt);
    TURN.setFromAxisAngle(Y, this.turn);
    cam.position.copy(V.copy(this.eye3).applyQuaternion(TURN));
    cam.quaternion.copy(TURN);
    cam.updateMatrixWorld(true);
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
    const near = (0.47 * FIT.size * this.focal) / size;
    const s = near / far;
    B.pos[0] = cam.position.x + (box.x + box.w / 2 - this.cx) * k * s;
    B.pos[1] = cam.position.y - (box.y + box.h * 0.43 - this.cy) * k * s + Math.sin(t * 1.3) * 0.012;
    B.pos[2] = cam.position.z - near;
  }

  // ---- starting ----

  /** Everything a phone has to be asked for before a song. Resolves when it is time to play. */
  async ready() {
    fill(() => lock(this.angle));
    this.turned = 0;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older Safari */ }
    if (S.move === 'lean' && (!this.motion.live || !S.leant)) await this.screens.ask();
    this.carryOn();
  }

  /**
   * Turns the sensors on that the setting asks for. Has to be called from a tap, which is what the phone's own
   * questions need. Says whether the phone can be felt moving.
   */
  allow() {
    const a = Promise.resolve(this.motion.live || askTurning());
    this.app.audio.wake().catch(() => {});
    return a.then(async (turn) => {
      if (turn && !this.motion.live) {
        this.motion.start();
        for (let i = 0; i < 25 && !this.motion.live; i++) await new Promise((r) => setTimeout(r, 20));
      }
      if (!this.motion.live && S.move !== 'still') { S.move = 'still'; this.app.changed('move'); }
      return this.motion.live;
    });
  }

  // The setting was changed, by a tap.
  setMove() { if (S.move === 'lean') this.allow(); }

  // On with it after a pause or a finished song: the way the phone is held now is straight ahead.
  carryOn() {
    if (this.motion.live) this.motion.centre();
    this.stayAwake();
    this.screens.paint();
  }

  // Back at the songs: the screen may rest.
  rest() {
    leave();
    this.lock?.release().catch(() => {});
    this.lock = null;
  }

  // The page is out of sight: no finger stays down and no camera stays on.
  drop() {
    for (const f of this.fingers.values()) f.down = false;
    this.fingers.clear();
    this.gone = [];
    this.rest();
  }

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
