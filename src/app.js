import * as THREE from 'three';
import { Audio } from './audio.js';
import { Game, rank } from './core/game.js';
import { halfJump, defaultNjs } from './core/chart.js';
import { Bot } from './core/bot.js';
import { RAD, clamp } from './core/vec.js';
import { Notes } from './view/notes.js';
import { Debris } from './view/debris.js';
import { Sabers } from './view/sabers.js';
import { Stage, LOOKS } from './view/stage.js';
import { U } from './view/shared.js';
import { Walls, Arcs } from './view/obstacles.js';
import { Hud } from './view/hud.js';
import { Panel } from './ui/panel.js';
import * as screens from './ui/screens.js';
import { Offer } from './ui/offer.js';
import { settings as S, save, DEFAULTS, record } from './settings.js';
import { crowd, hitOf } from './sounds.js';
import { keepHit, loadHits } from './hits.js';
import { Phone, isPhone } from './phone/phone.js';
import { TOUCH } from './phone/screens.js';
import { browse, download, Pack, shelf, coverFromPack } from './beatsaver.js';

const RAY = new THREE.Ray();
const AIR = 0.19; // seconds before its beat that the swing at a block can be heard, as in the original
// How much a cut goes to the right, -1 to 1
const across = (e) => e.dx / (Math.hypot(e.dx, e.dy, e.dz) || 1);
const COMPRESSOR = 0.006; // the limiter on the hit sounds holds them back by this much
const TAIL = 1.8; // seconds of song after the last block before the results

export class App {
  Bot = Bot;
  settings = S;
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    this.renderer.setClearColor('#000');
    this.renderer.getContext().depthRange(0, 0.5); // see behind() in view/shared.js
    this.renderer.xr.enabled = true;
    this.renderer.xr.setReferenceSpaceType('local-floor');
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(66, 1, 0.05, 260);
    this.audio = new Audio();
    this.audio.volume = { music: S.music, hits: S.hits };
    this.audio.userOffset = S.audioOffset / 1000;

    // Everything in this group is a second image of the scene, upside down under the floor.
    this.mirror = new THREE.Group();
    this.mirror.scale.y = -1;
    this.scene.add(this.mirror);
    this.stage = new Stage(this.scene, this.mirror, this.renderer);
    this.stage.moving = S.arena === 'moving';
    this.notes = new Notes(this.scene, this.mirror);
    this.debris = new Debris(this.scene, this.mirror);
    this.walls = new Walls(this.scene);
    this.arcs = new Arcs(this.scene);
    this.sabers = new Sabers(this.scene);
    this.hud = new Hud(this.scene);
    this.panel = new Panel(this.scene, this.renderer);
    if (!isPhone()) this.panel.setStone('quarry/stone.webp').catch(() => { /* plain stone will do */ });
    this.offer = new Offer(this.scene);
    this.phone = isPhone() ? new Phone(this, canvas) : null;
    if (this.phone) this.panel = this.phone.panel;
    this.setLook();

    this.head = new Float64Array([0, 1.7, 0]);
    this.poses = [new Float64Array(6), new Float64Array(6)];
    this.live = [false, false];
    this.ups = [new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 1, 0)];
    this.pointer = { hand: 1, origin: new THREE.Vector3(), dir: new THREE.Vector3(), at: null };
    this.sources = [null, null];
    this.stick = 0;
    this.heights = [];
    this.measured = 0;
    this.rates = [72, 90, 120];

    this.state = 'menu';
    this.view = 'songs';
    this.tab = 'top';
    this.query = '';
    this.typed = '';
    this.page = 0;
    this.pages = 1;
    this.list = [];
    this.ringing = [];
    this.song = null;
    this.mode = 'Standard';
    this.diff = null;
    this.sync = { taps: [], result: null, next: 0, ticks: [] };
    this.stats = { frames: 0, slow: 0, js: new Float32Array(4096), gap: new Float32Array(4096) };
    this.last = 0;
    this.t = 0;
    this.now = 0;
    this.show('songs');
    if (!this.phone) this.bindPage(canvas);
    document.addEventListener('visibilitychange', () => (document.hidden ? this.gone() : this.back()));
    // Safari may keep the whole page for later and bring it back from there.
    window.addEventListener('pagehide', () => this.gone());
    window.addEventListener('pageshow', (e) => { if (e.persisted) this.back(); });
    this.trips = 0; // how often the page was left
    this.keepPicture(canvas);
    this.resize();
    window.addEventListener('resize', () => this.resize());
    // One bad frame must not stop the picture for good: inside a headset that looks like a crash.
    this.broken = 0;
    this.renderer.setAnimationLoop((time, frame) => {
      try {
        this.frame(time, frame);
        this.broken = 0;
      } catch (e) {
        if (!this.broken++) console.error(e);
        if (this.broken === 20 && this.game) { this.leave(); this.message = 'That chart broke the game. Try another one.'; this.panel.refresh(); }
      }
    });
    this.fetchList();
    this.loadHit();
  }

  // ---- the flat page ----

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (this.renderer.xr.isPresenting) return;
    if (this.phone) { this.phone.resize(); return; }
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Keep the whole board in view on narrow windows.
    this.camera.fov = clamp(2 * Math.atan(Math.max(1.15, 2.1 / this.camera.aspect) / 2.1) / RAD, 46, 100);
    this.camera.updateProjectionMatrix();
  }

  bindPage(el) {
    const v = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const aim = (e) => {
      if (this.renderer.xr.isPresenting) return;
      v.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
      ray.setFromCamera(v, this.camera);
      this.aimed = this.offer.meet(ray.ray);
      const a = this.aimed ? this.offer : this.panel.find(this.panel.meet(ray.ray.origin, ray.ray.direction));
      this.panel.over(this.aimed ? null : a);
      el.style.cursor = a ? 'pointer' : 'default';
    };
    el.addEventListener('pointermove', aim);
    el.addEventListener('click', (e) => { aim(e); this.press(); });
    el.addEventListener('wheel', (e) => { if (this.view === 'songs' && this.state === 'menu') this.wheel(e.deltaY); }, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target !== document.body) return;
      if (this.state === 'playing' && (e.key === 'Escape' || e.key === ' ')) { e.preventDefault(); this.pause(); return; }
      if (this.state === 'paused' && (e.key === 'Escape' || e.key === ' ')) { e.preventDefault(); this.resume(); return; }
      if (this.state !== 'menu') return;
      if (this.view === 'songs' && /^[\p{L}\p{N}]$/u.test(e.key)) { this.openKeys(); this.typed = ''; }
      if (this.view === 'songs' && e.key === 'Enter') { e.preventDefault(); this.takeOffer(); return; }
      if (this.view !== 'keys') return;
      if (e.key === 'Backspace') this.key('back');
      else if (e.key === 'Enter') this.search(this.typed);
      else if (e.key === 'Escape') this.show('songs');
      else if (e.key.length === 1) this.key(e.key);
      if (e.key === ' ') e.preventDefault();
    });
  }

  wheel(d) {
    const now = performance.now();
    if (now - (this.wheelAt || 0) < 350) return;
    this.wheelAt = now;
    this.turn(d > 0 ? 1 : -1);
  }

  // ---- entering VR ----

  async enter() {
    await this.audio.wake();
    this.renderer.xr.setFramebufferScaleFactor(S.sharp);
    const session = await navigator.xr.requestSession('immersive-vr', { requiredFeatures: ['local-floor'] });
    this.session = session;
    this.centred = false;
    this.sharpAtStart = S.sharp;
    session.addEventListener('end', () => { this.session = null; this.pause(); this.sabers.noRays(); this.sabers.hide(0); this.sabers.hide(1); this.live.fill(false); setTimeout(() => this.resize(), 50); this.onSession?.(false); });
    session.addEventListener('visibilitychange', () => { if (session.visibilityState !== 'visible') this.pause(); });
    session.addEventListener('selectstart', (e) => {
      if (e.inputSource.handedness === 'none') return;
      this.pointer.hand = e.inputSource.handedness === 'left' ? 0 : 1;
      this.tapAt = performance.now();
      this.press();
    });
    await this.renderer.xr.setSession(session);
    if (session.supportedFrameRates?.length) this.rates = [...session.supportedFrameRates].map(Math.round);
    this.setRate();
    this.baseSpace = this.renderer.xr.getReferenceSpace();
    this.baseSpace.addEventListener?.('reset', () => { this.centred = false; });
    this.panel.refresh();
    this.onSession?.(true);
  }

  setRate() {
    const s = this.session;
    if (!s?.updateTargetFrameRate || !s.supportedFrameRates) return;
    const ok = [...s.supportedFrameRates].map(Math.round);
    const want = ok.includes(S.rate) ? S.rate : ok.filter((r) => r <= S.rate).pop() || ok[ok.length - 1];
    s.updateTargetFrameRate(want).catch(() => {});
  }

  // Puts the player in the middle of the lanes, facing them.
  centre(frame) {
    const pose = frame.getViewerPose(this.baseSpace);
    if (!pose) return;
    const { position: p, orientation: o } = pose.transform;
    const yaw = Math.atan2(2 * (o.w * o.y + o.x * o.z), 1 - 2 * (o.y * o.y + o.x * o.x));
    const t = new XRRigidTransform({ x: p.x, y: 0, z: p.z }, { x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) });
    this.renderer.xr.setReferenceSpace(this.baseSpace.getOffsetReferenceSpace(t));
    this.centred = true;
  }

  // ---- every frame ----

  frame(time, frame) {
    const began = performance.now();
    let now = time;
    if (frame) {
      const p = frame.predictedDisplayTime;
      now = p && Math.abs(p - began) < 120 ? p : time;
    } else now = time + 16;
    const dt = clamp((now - this.last) / 1000, 0, 0.1);
    this.last = now;
    this.now = now / 1000;
    this.audio.tick(began);
    this.phone?.camera(now, dt);

    if (frame && this.session) this.readHands(frame);
    if (this.state === 'playing') this.play1(now, dt);
    else {
      this.menuFrame(dt);
    }
    U.time.value = this.now % 3600;
    this.debris.frame(this.now % 3600);
    this.stage.frame(this.t, dt);
    if (!frame && !this.phone) this.flatCamera();
    this.panel.draw();
    const js = performance.now() - began;
    this.renderer.render(this.scene, this.camera);
    if (this.state === 'playing') {
      const st = this.stats;
      const i = st.frames++ % 4096;
      st.js[i] = js;
      st.draw = performance.now() - began;
      st.gap[i] = dt * 1000;
    }
  }

  flatCamera() {
    const cam = this.camera;
    const far = this.state === 'playing' || (this.state === 'paused' && this.waiting > 0);
    const y = far ? 1.95 : 1.36;
    const z = far ? 2.05 : 0;
    const f = this.flatZ === undefined ? 1 : 0.12;
    this.flatZ = this.flatZ === undefined ? z : this.flatZ + (z - this.flatZ) * f;
    this.flatY = this.flatY === undefined ? y : this.flatY + (y - this.flatY) * f;
    // Beside the slab floats the block that starts the song, so the menu is seen a little from the right.
    cam.position.set(far ? 0 : 0.2, this.flatY, this.flatZ);
    cam.rotation.set(far ? -0.13 : 0, 0, 0);
  }

  readHands(frame) {
    const xr = this.renderer.xr;
    if (!this.centred) this.centre(frame);
    const space = xr.getReferenceSpace();
    const vp = frame.getViewerPose(space);
    if (vp) {
      const p = vp.transform.position;
      this.head[0] = p.x; this.head[1] = p.y; this.head[2] = p.z;
      if (this.state === 'menu' && p.y > 0.6) {
        this.heights.push(p.y);
        if (this.heights.length > 240) this.heights.shift();
      }
    }
    this.live[0] = this.live[1] = false;
    let stick = 0;
    for (const src of this.session.inputSources) {
      const hand = src.handedness === 'left' ? 0 : src.handedness === 'right' ? 1 : -1;
      if (hand < 0 || src.hand || !src.gripSpace) continue;
      this.sources[hand] = src;
      const pose = frame.getPose(src.gripSpace, space);
      if (pose) {
        this.bladeFrom(hand, pose.transform);
        this.live[hand] = !pose.emulatedPosition || true;
      }
      if (hand === this.pointer.hand && pose) {
        // You point with the blade itself.
        const p = this.poses[hand];
        this.pointer.origin.set(p[0], p[1], p[2]);
        this.pointer.dir.set(p[3] - p[0], p[4] - p[1], p[5] - p[2]).normalize();
      }
      const g = src.gamepad;
      if (!g) continue;
      const menu = (g.buttons[4]?.pressed || g.buttons[5]?.pressed) ?? false;
      if (menu && !src.menuWas) {
        if (this.state === 'playing') this.pause();
        else if (this.state === 'paused') this.resume();
      }
      src.menuWas = menu;
      if (Math.abs(g.axes[3] || 0) > Math.abs(stick)) stick = g.axes[3];
      const click = g.buttons[3]?.pressed;
      if (click && !src.clickWas && this.state !== 'playing') this.centred = false;
      src.clickWas = click;
    }
    if (this.state === 'menu' && this.view === 'songs') {
      if (Math.abs(stick) > 0.6 && this.stick === 0) { this.turn(stick > 0 ? 1 : -1); this.stick = 1; }
      if (Math.abs(stick) < 0.3) this.stick = 0;
    }
  }

  // Turns a controller's grip into the saber it holds.
  bladeFrom(hand, tf) {
    const { position: p, orientation: o } = tf;
    Q.set(o.x, o.y, o.z, o.w);
    const s = hand ? 1 : -1;
    E.set(-S.angle * RAD, s * S.toeIn * RAD, 0, 'YXZ');
    Q.multiply(QB.setFromEuler(E));
    V.set(0, 0, -1).applyQuaternion(Q);
    const r = S.reach / 100;
    const b = this.poses[hand];
    b[0] = p.x + V.x * r; b[1] = p.y + V.y * r; b[2] = p.z + V.z * r;
    b[3] = b[0] + V.x; b[4] = b[1] + V.y; b[5] = b[2] + V.z;
    this.ups[hand].set(0, 1, 0).applyQuaternion(Q);
  }

  menuFrame(dt) {
    this.showOffer(dt);
    if (this.session) {
      for (let i = 0; i < 2; i++) {
        if (this.live[i]) this.sabers.pose(i, this.poses[i], this.ups[i], this.now, true);
        else this.sabers.hide(i);
      }
      RAY.set(this.pointer.origin, this.pointer.dir);
      const block = this.offer.meet(RAY);
      const hit = block || this.panel.meet(this.pointer.origin, this.pointer.dir);
      const a = block ? null : this.panel.find(hit);
      if (!!block !== !!this.aimed && block) this.buzz(this.pointer.hand, 0.15, 12);
      this.aimed = block;
      if (this.panel.over(a)) this.buzz(this.pointer.hand, 0.15, 12);
      for (let i = 0; i < 2; i++) this.sabers.ray(i, this.pointer.origin, this.pointer.dir, i === this.pointer.hand && this.live[i] ? (hit ? hit.dist : 3) : 0, 1);
      this.sabers.dot.visible = !!hit;
      if (hit) this.sabers.dot.position.copy(hit.point).addScaledVector(this.pointer.dir, -0.004);
    } else { this.sabers.noRays(); if (this.state !== 'paused') { this.sabers.hide(0); this.sabers.hide(1); } }
    if (this.view === 'sync' && this.state === 'menu') this.syncFrame();
    if (this.waiting) {
      // The song doesn't start before the sound is really there. If it doesn't come, another tap may bring it.
      if (this.audio.asleep) { this.late = (this.late || 0) + dt; if (this.late > 2.5) { this.late = 0; this.hold(); } return; }
      this.late = 0;
      this.waiting -= dt;
      if (this.waiting <= 0) this.go();
    }
  }

  // What the block in the menu stands for right now.
  showOffer(dt) {
    const songs = this.state === 'menu' && this.view === 'songs' && this.song && this.diff && !this.message && !this.load;
    let o = null;
    if (songs) o = this.canPlay ? ['Play', () => this.play()] : ['Watch', () => this.play({ watch: true })];
    else if (this.state === 'paused' && !this.waiting) o = ['Resume', () => this.resume()];
    else if (this.state === 'results') o = ['Play again', () => this.again()];
    const cut = this.offer.frame(o, this, dt);
    this.notes.update(this.offer.list, this.now);
    if (cut) this.takeOffer(cut);
  }

  // Cut the block with a saber, or point at it and press: both slice it, and then it does what it says.
  takeOffer(cut = null) {
    const { offer } = this;
    if (!offer.act || offer.gone) return;
    this.audio.wake();
    const e = cut || { nx: 0.94, ny: 0.34, nz: 0, side: 0, dx: 0.34, dy: -0.94, dz: 0, speed: 7, hand: offer.block.c };
    this.debris.split('arrow', offer.block, e, this.now % 3600, 0);
    this.audio.hit();
    this.buzz(e.hand, 1, 100);
    offer.take();
  }

  press() {
    this.audio.wake();
    if (this.state === 'playing') { if (!this.session) this.pause(); return; }
    if (this.session) { RAY.set(this.pointer.origin, this.pointer.dir); this.aimed = this.offer.meet(RAY); }
    if (this.aimed) { this.takeOffer(); return; }
    if (this.session) {
      const a = this.panel.find(this.panel.meet(this.pointer.origin, this.pointer.dir));
      this.panel.over(a);
    }
    const a = this.panel.hover;
    if (this.view === 'sync' && this.state === 'menu' && (!a || a.id === 'none')) { this.tap(this.tapAt || performance.now()); return; }
    if (!a) return;
    this.audio.sound('tap', { gain: 0.35 });
    this.buzz(this.pointer.hand, 0.4, 20);
    a.act();
    this.panel.refresh();
  }

  buzz(hand, strength, ms) {
    if (this.phone) { if (strength > 0.5) this.phone.buzz(ms > 200 ? 60 : ms > 120 ? 30 : ms < 50 ? 6 : 12); return; }
    const g = this.sources[hand]?.gamepad;
    const k = strength * S.buzz;
    if (!g || k <= 0 || !this.session) return;
    try { (g.hapticActuators?.[0] || g.vibrationActuator)?.pulse?.(Math.min(1, k), ms); } catch { /* no motor in this controller */ }
  }

  // ---- menus ----

  show(view) {
    this.view = view;
    if (view === 'sync') this.startSync();
    else if (this.sync.on) { this.sync.on = false; }
    this.panel.screen = (p) => ({ songs: screens.songs, settings: screens.settingsScreen, keys: screens.keys, sync: screens.sync, pause: screens.pause, results: screens.results })[this.view](p, this);
    if (view === 'settings' && this.heights.length) this.measured = this.readHeight();
    this.panel.refresh();
  }

  readHeight() {
    if (!this.heights.length) return 0;
    const h = [...this.heights].sort((a, b) => a - b);
    return Math.round((h[Math.floor(h.length * 0.8)] + 0.1) * 100) / 100;
  }

  setTab(id) { this.tab = id; this.query = ''; this.page = 0; this.view = 'songs'; this.show('songs'); this.fetchList(); }
  openKeys() { this.typed = this.query; this.show('keys'); }
  key(k) { this.typed = k === 'back' ? this.typed.slice(0, -1) : (this.typed + k).slice(0, 60); this.panel.refresh(); }
  search(q) { this.query = q.trim(); this.page = 0; this.show('songs'); this.fetchList(); }
  turn(d) {
    const p = clamp(this.page + d, 0, Math.max(0, this.pages - 1));
    if (p === this.page || this.busy) return;
    this.page = p;
    this.fetchList();
  }

  async fetchList() {
    const ticket = (this.ticket = (this.ticket || 0) + 1);
    this.busy = true;
    this.message = null;
    this.retry = null;
    this.list = [];
    this.panel.refresh();
    try {
      let r;
      if (this.tab === 'saved' && !this.query) {
        const all = await shelf.list();
        r = { songs: all.slice(this.page * 6, this.page * 6 + 6), pages: Math.ceil(all.length / 6) };
        if (!all.length) this.message = 'No downloaded charts yet';
      } else r = await browse(this.tab, this.query, this.page);
      if (ticket !== this.ticket) return;
      this.list = r.songs;
      this.pages = r.pages;
      if (!r.songs.length && !this.message) this.message = `Nothing found for "${this.query}"`;
      if (r.songs.length && !(this.phone && this.page > 0) && !r.songs.some((s) => s.hash === this.song?.hash)) this.pick(r.songs[0]);
    } catch (e) {
      if (ticket !== this.ticket) return;
      this.message = e.message;
      this.retry = () => this.fetchList();
      this.pages = this.page + 1;
    }
    this.busy = false;
    this.panel.refresh();
  }

  pick(s) {
    if (this.load) return;
    this.song = s;
    const modes = s.diffs.map((d) => d.mode);
    if (!modes.includes(this.mode)) this.mode = modes.includes('Standard') ? 'Standard' : modes[0];
    this.setMode(this.mode);
  }

  setMode(m) {
    this.mode = m;
    const ds = this.song.diffs.filter((d) => d.mode === m);
    const want = this.wanted || 'Hard';
    this.diff = ds.find((d) => d.name === want) || ds[Math.min(ds.length - 1, 1)];
    this.panel.refresh();
  }

  setDiff(d) { this.diff = d; this.wanted = d.name; this.panel.refresh(); }
  async forget(s) { await shelf.remove(s.hash); this.song = null; this.diff = null; this.fetchList(); }
  get canPlay() { return !!this.session || this.vrReady || !!this.phone; }

  changed(key) {
    save();
    this.audio.setVolume(S.music, S.hits);
    this.audio.userOffset = S.audioOffset / 1000;
    this.stage.moving = S.arena === 'moving';
    if (key === 'hits') this.audio.hit();
    if (key === 'hit') this.loadHit(true);
    if (key === 'buzz') { this.buzz(0, 1, 100); this.buzz(1, 1, 100); }
    if (key === 'rate') this.setRate();
    this.setLook();
    this.panel.refresh();
  }

  /** Puts on one of the two looks: place, blocks, sabers and board all change together. */
  setLook() {
    const look = S.look in LOOKS ? S.look : 'hall';
    if (this.look === look) return;
    this.look = look;
    this.mirror.visible = look === 'hall';
    for (const part of [this.stage, this.notes, this.debris, this.walls, this.arcs, this.sabers, this.hud, this.panel]) part.setLook(look);
    if (this.state === 'menu') this.stage.idle();
    this.panel.refresh();
  }

  resetSettings() { Object.assign(S, DEFAULTS); this.changed('rate'); this.loadHit(); }

  /** Opens a chart archive the player picked from their own files. */
  async openFile(bytes, name) {
    await this.audio.wake();
    try {
      const pack = await Pack.open(bytes);
      const i = pack.info;
      const id = await crypto.subtle.digest('SHA-1', bytes).then((b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''));
      const song = {
        id: '', hash: id, title: i.title || name, sub: i.sub, artist: i.artist, mapper: i.mapper || 'unknown', bpm: i.bpm, length: 0, cover: null, zip: null,
        diffs: i.diffs.map((d) => ({ mode: d.mode, name: d.name, label: d.label, njs: d.njs, notes: 0, nps: 0 })),
      };
      let last = 0;
      for (const d of song.diffs) {
        const c = pack.chart(i.diffs.find((x) => x.mode === d.mode && x.name === d.name));
        d.notes = c.counts.notes;
        last = Math.max(last, c.last);
        d.nps = c.last ? c.counts.notes / c.last : 0;
      }
      song.length = Math.round(last + 3);
      this.packed = { hash: id, pack };
      await coverFromPack(pack, id);
      await shelf.add(song, bytes);
      this.tab = 'saved';
      this.query = '';
      this.page = 0;
      this.show('songs');
      this.pick(song);
      await this.fetchList();
      return null;
    } catch (e) {
      this.message = e.message;
      this.list = [];
      this.show('songs');
      return e.message;
    }
  }

  // ---- playing ----

  async play({ watch = false, again = false } = {}) {
    if (this.load) return;
    const { song, diff, trips } = this;
    const say = (text, part = null) => { this.load = { text, part }; this.panel.refresh(); };
    try {
      say('Loading');
      if (this.phone) await this.phone.ready();
      else if (!watch && !this.session) await this.enter();
      await this.audio.wake();
      if (this.packed?.hash !== song.hash) {
        let bytes = await shelf.zip(song.hash);
        if (!bytes) {
          let shown = 0;
          bytes = await download(song.zip, (got, total) => {
            const mb = (got / 1e6).toFixed(1);
            if (performance.now() - shown < 120) return;
            shown = performance.now();
            say(total ? `${mb} of ${(total / 1e6).toFixed(1)} MB` : `${mb} MB`, total ? got / total : null);
          });
          say('Loading');
          this.packed = { hash: song.hash, pack: await Pack.open(bytes) };
          await shelf.add(song, bytes);
        } else this.packed = { hash: song.hash, pack: await Pack.open(bytes) };
        this.buffer = null;
      }
      const { pack } = this.packed;
      const d = pack.info.diffs.find((x) => x.mode === diff.mode && x.name === diff.name);
      if (!d) throw new Error('This difficulty needs a mod that only runs in Beat Saber.');
      await coverFromPack(pack, song.hash);
      if (!this.buffer) this.buffer = await this.audio.decode(pack.audio());
      this.watching = watch;
      this.begin(pack, d);
    } catch (e) {
      this.load = null;
      // Phones cut a download off when the page is left. That is no reason to bother anybody.
      if (this.phone && this.trips > trips && !again) {
        while (document.hidden) await new Promise((r) => setTimeout(r, 200));
        if (this.song === song && this.diff === diff && this.state === 'menu') { this.play({ watch, again: true }); return; }
      }
      this.message = e.message;
      this.list = [];
      this.retry = () => this.fetchList();
      this.phone?.rest();
      this.panel.refresh();
    }
  }

  begin(pack, d) {
    const chart = pack.chart(d, S.mirror && !this.watching);
    this.chart = chart;
    const njs = defaultNjs(d);
    const half = halfJump(njs, pack.info.bpm, d.offset);
    this.height = S.height || this.readHeight() || 1.8;
    if (this.watching) this.height = 1.8;
    const rules = { njs, half, height: clamp(this.height, 1, 2.4), noFail: S.noFail || this.watching };
    this.game = this.phone ? this.phone.game(chart, rules) : new Game(chart, rules);
    this.bot = this.watching ? new Bot(chart, 1.8) : null;
    this.arcs.load(chart, njs);
    this.stage.start(chart);
    this.oneHand = d.mode === 'OneSaber' ? (chart.objects.some((o) => o.c === 0) ? 0 : 1) : -1;
    this.failAt = 0;
    const first = chart.objects[0]?.t ?? 0;
    this.from = Math.min(0, first - Math.max(2.6, half + 1.6));
    // Draw one frame with everything in it, so no shader is built in the middle of a song.
    this.warm();
    this.stats.frames = 0;
    // Left while the song was loading: it starts when the player is back, not in a pocket.
    if (this.phone && (document.hidden || this.audio.asleep)) {
      this.t = this.from;
      this.hud.show(true);
      this.hold();
    } else this.go();
  }

  warm() {
    const all = [];
    this.scene.traverse((o) => { if (!o.visible) { all.push(o); o.visible = true; } });
    this.renderer.compile(this.scene, this.camera);
    all.forEach((o) => { o.visible = false; });
  }

  go() {
    this.waiting = 0;
    this.load = null;
    this.audio.userOffset = S.audioOffset / 1000;
    this.audio.play(this.buffer, this.from, 0.12);
    this.stage.seek(this.from);
    this.t = this.from;
    this.state = 'playing';
    this.panel.visible = false;
    this.offer.hide();
    this.sabers.noRays();
    this.hud.show(true);
    this.game.sabers.forEach((s) => s.reset());
    this.renderer.xr.setFoveation(0.6);
    this.soundT = -9;
    this.hitRate = 0;
    this.ringing = [];
    document.body.classList.add('playing');
  }

  play1(now, dt) {
    const { game, audio } = this;
    if (this.phone && audio.stalled(performance.now())) { this.pause(); audio.rest(); return; }
    let t = audio.songTime(now);
    if (t < this.t) t = Math.max(this.t, t); // the clock may only move forward
    this.t = t;
    if (this.bot) {
      this.head.set(this.bot.head);
      for (let i = 0; i < 2; i++) { this.poses[i].set(this.bot.pose(i, t)); this.live[i] = true; this.ups[i].set(0, 1, 0.01); }
    }
    const p = [0, 1].map((i) => (this.live[i] && this.oneHand !== 1 - i ? this.poses[i] : null));
    game.step(t, p, this.head, now / 1000);
    if (!this.failAt) this.hitSounds(t);
    for (const e of game.events) this.react(e, t);
    game.events.length = 0;
    this.feel(t, now, p);

    // The eye of a phone sits behind the lanes, so what was missed is gone before it fills the glass.
    this.notes.update(this.phone ? game.active.filter((o) => o.pos[2] < (o.state === 1 ? 0.35 : 0.1) || o.turn) : game.active, t);
    this.walls.update(game.walls);
    this.arcs.update(t, game.jump, this.head, game.lift, this.held);
    this.hud.frame(game, this.now);
    for (let i = 0; i < 2; i++) {
      if (p[i]) this.sabers.pose(i, p[i], this.ups[i], this.now, true);
      else this.sabers.hide(i);
    }
    void dt;
    if (this.failAt && this.now > this.failAt) this.end(true);
    else if (!this.failAt && game.done && t > this.chart.last + TAIL) this.end(false);
  }

  // A hit sound should land on the beat. The headset needs some time to get sound out, so a sound
  // that waits for the cut can come late. When a blade is already swinging at a block and there is
  // no time left to wait, the sound is sent off for the beat ahead of the cut, sounding like the swing so far.
  hitSounds(t) {
    const { game, audio } = this;
    const near = [0, 0];
    const lead = audio.lead + COMPRESSOR + 0.012;
    for (const o of game.active) {
      if (o.kind === 'bomb' || o.state !== 1) continue;
      const left = o.t - t;
      if (left < AIR && left > -0.05 && o.kind === 'note') near[o.c] = Math.max(near[o.c], game.swinging(o, t));
      if (S.hitTiming === 'cut' || o.sounded === game || left > lead || left < -0.05) continue;
      if (this.phone ? !game.expects(o, t) : S.hitTiming === 'auto' && game.sabers[o.c].speed < 3) continue;
      this.hitSound(o, audio.ctxAt(o.t) - COMPRESSOR, { power: game.swinging(o, t), centre: 0.8 });
    }
    // The swing itself is heard too, where there's something to swing at. Not when it would come after the hit.
    for (let i = 0; i < 2; i++) audio.air(i, audio.lead < 0.07 && !this.noAir ? near[i] : 0, this.phone ? 0 : game.sabers[i].tx[game.sabers[i].cur] * 0.4 || 0);

    let keep = 0;
    for (const h of this.ringing) {
      const { o } = h;
      const late = t - o.t;
      if (o.state === 1) { // on its way, and the blade still is, too
        if (late > 0.07) { h.hush(0.03); continue; }
        const p = game.swinging(o, t);
        if (Math.abs(p - h.power) > 0.05) h.shape(p, 0.8, 0.012);
      } else if (o.state !== 4 || late > 0.6) continue;
      else if (!game.goesOn(o, t)) { h.hush(0.045); continue; }
      else {
        const p = game.harder(o, t);
        if (p > h.power + 0.04) h.shape(p, h.centre, 0.01);
      }
      this.ringing[keep++] = h;
    }
    this.ringing.length = keep;
  }

  hitSound(o, at, e) {
    o.sounded = this.game;
    const link = o.kind === 'link';
    let left = 9, pair = false;
    for (const x of this.game.active) {
      if (x === o || x.kind !== 'note') continue;
      if (Math.abs(x.t - o.t) < 0.004) pair = true;
      else if (x.t > o.t) left = Math.min(left, x.t - o.t);
    }
    if (Math.abs(o.t - this.soundT) < 0.004) pair = true;
    else if (!link) { this.since = Math.max(0, o.t - this.soundT); this.soundT = o.t; this.hitRate = crowd(this.hitRate, this.since); }
    const pan = clamp(o.x * 0.35, -0.5, 0.5);
    // The rest of a chain is the same hit, small and quick.
    const way = link ? { gain: 0.34, until: 0.04, fade: 0.025 } : hitOf(pair, this.since, left, this.hitRate);
    const h = this.audio.hit({ at, pan, power: e.power, centre: e.centre, ...way });
    if (!h) return;
    h.o = o;
    this.ringing.push(h);
    if (e.type === 'cut') h.sweep(pan + across(e) * 0.4);
  }

  // The sound of a cut, as the settings say.
  loadHit(say = false) {
    const kind = S.hit;
    return loadHits(kind).then((list) => { if (S.hit === kind) { this.audio.hits.cut = list; if (say) this.audio.hit(); } })
      .catch((e) => { console.warn(e.message); });
  }

  async openHit(file) {
    this.audio.wake().catch(() => {});
    try {
      this.audio.hits.cut = [await keepHit(file)];
      S.hit = 'own';
      S.hitName = file.name.replace(/\.[a-z0-9]+$/i, '').slice(0, 40);
      this.changed('own');
      this.audio.hit();
      return null;
    } catch (e) { return e.message; }
  }

  react(e, t) {
    const { audio } = this;
    const d = this.now % 3600;
    const shape = () => (e.o.kind === 'link' ? 'link' : e.o.chain ? 'head' : e.o.dot ? 'dot' : 'arrow');
    switch (e.type) {
      case 'cut': {
        this.debris.split(shape(), e.o, e, d, this.game.jump.njs);
        const link = e.o.kind === 'link';
        this.buzz(e.hand, link ? 0.55 : 1, link ? 30 : 100);
        if (e.o.sounded !== this.game) {
          const beat = S.hitTiming === 'cut' ? 0 : audio.ctxAt(e.o.t) - COMPRESSOR;
          this.hitSound(e.o, beat, e);
        } else {
          // It is already sounding, or so close to it that nothing could be done but guess. Now it's known.
          const h = this.ringing.find((x) => x.o === e.o);
          if (h) { h.shape(e.power, e.centre, 0.008); h.sweep(h.pan.pan.value + across(e) * 0.4); }
        }
        this.stage.pulse(e.hand);
        break;
      }
      case 'score':
        if (e.o.kind !== 'link') this.hud.points(e, this.now);
        break;
      case 'bad':
        this.debris.split(shape(), e.o, e, d, this.game.jump.njs);
        this.buzz(e.hand, 1, 170);
        this.ringing.find((x) => x.o === e.o)?.hush(0.012);
        audio.sound('bad', { gain: 0.9 });
        this.hud.word({ color: this.phone ? 'wrong finger' : 'wrong hand', direction: 'wrong way', slow: 'too slow' }[e.why], e, this.now);
        break;
      case 'miss':
        this.hud.word('miss', e, this.now);
        break;
      case 'bomb':
        this.debris.burst(e.o.pos, d);
        this.buzz(e.hand, 1, 260);
        audio.sound('bomb');
        break;
      case 'wall':
        if (this.phone) { audio.sound('bad', { gain: 0.5 }); this.buzz(0, 1, 170); }
        break;
      case 'fail':
        this.failAt = this.now + 1.6;
        audio.fadeOut(1.5);
        break;
      default:
    }
    void t;
  }

  // Things felt for as long as they last: arcs, walls, and blades that touch.
  feel(t, now, p) {
    const held = this.held || (this.held = [0, 0]);
    held[0] = held[1] = 0;
    for (const a of this.chart.arcs) {
      if (a.t > t) break;
      if (a.end > t) held[a.c] = 1;
    }
    if (now - (this.feltAt || 0) < 40) return;
    this.feltAt = now;
    const g = this.game;
    for (let i = 0; i < 2; i++) {
      if (g.wallTouch[i]) this.buzz(i, 0.5, 45);
      else if (held[i]) this.buzz(i, 0.22, 45);
    }
    if (p[0] && p[1] && bladesTouch(p[0], p[1], C)) {
      this.buzz(0, 0.35, 45);
      this.buzz(1, 0.35, 45);
      this.debris.sparks([C.x, C.y, C.z - 0.2], [0, 1, 0], [1, 0, 0], 4, 4, 2, this.now % 3600);
    }
  }

  // Out of sight: another tab, another app, a locked screen. Whatever was running stops where it is.
  gone() {
    this.trips++;
    this.pause();
    if (this.waiting) this.hold();
    if (!this.phone) return;
    this.audio.rest();
    this.phone.drop();
    if (this.state === 'menu' && this.view === 'sync') this.show('settings');
  }

  back() {
    if (!this.phone) return;
    window.scrollTo(0, 0);
    this.phone.resize();
    if (this.message && this.retry && this.state === 'menu') this.retry();
    if (this.lost) this.rescue();
    this.panel.refresh();
  }

  // Phones also take the graphics away from pages nobody looks at, and give them back later, or not.
  keepPicture(canvas) {
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.lost = true;
      this.pause();
      if (!document.hidden) this.rescue();
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.lost = false;
      // What was painted once at the start has to be painted again.
      const { look } = this;
      this.look = null;
      this.setLook(look);
      this.resize();
    });
  }

  rescue() {
    clearTimeout(this.saving);
    this.saving = setTimeout(() => {
      if (!this.lost || document.hidden) return;
      let last = 0;
      try { last = +sessionStorage.getItem('kerf.reload') || 0; sessionStorage.setItem('kerf.reload', Date.now()); } catch { /* private window */ }
      if (Date.now() - last > 60000) window.location.reload();
    }, 3000);
  }

  // Back to the pause screen, before or instead of going on.
  hold() {
    this.waiting = 0;
    this.load = null;
    this.state = 'paused';
    document.body.classList.remove('playing');
    this.panel.visible = true;
    this.show('pause');
  }

  pause() {
    if (this.state !== 'playing' || this.failAt) return;
    this.state = 'paused';
    document.body.classList.remove('playing');
    this.audio.stop();
    this.panel.visible = true;
    this.show('pause');
    this.renderer.xr.setFoveation(0);
  }

  resume() {
    if (this.state !== 'paused' || this.waiting) return;
    // A moment to get the hands back in place. The song picks up exactly where it stopped.
    this.from = this.t;
    this.panel.visible = false;
    this.offer.hide();
    this.sabers.noRays();
    this.waiting = 1.2;
    this.phone?.carryOn();
  }

  again() {
    this.state = 'loading';
    this.clearField();
    const { pack } = this.packed;
    this.phone?.carryOn();
    this.begin(pack, pack.info.diffs.find((x) => x.mode === this.diff.mode && x.name === this.diff.name));
  }

  clearField() {
    document.body.classList.remove('playing');
    this.notes.clear();
    this.debris.clear();
    this.walls.update([]);
    this.arcs.load({ arcs: [] }, 1);
  }

  leave() {
    this.audio.stop();
    this.clearField();
    this.state = 'menu';
    this.hud.show(false);
    this.stage.idle();
    this.panel.visible = true;
    this.watching = false;
    this.phone?.rest();
    this.renderer.xr.setFoveation(0);
    this.show('songs');
    if (this.tab === 'saved' || !this.list.length) this.fetchList();
  }

  end(failed) {
    const g = this.game;
    g.finish();
    const T = g.tally;
    this.audio.stop();
    this.clearField();
    if (this.watching) { this.leave(); return; }
    const total = this.chart.counts.notes + this.chart.counts.links;
    const r = {
      failed, score: g.score, percent: g.percent, rank: rank(g.percent), cut: T.cut, total, miss: T.miss, bad: T.bad, bomb: T.bomb,
      maxCombo: g.maxCombo, full: !failed && T.miss + T.bad + T.bomb + T.wall === 0 && T.cut === total,
      pre: T.swingN ? T.preSum / T.swingN : 0, post: T.swingN ? T.postSum / T.swingN : 0, acc: T.accN ? T.accSum / T.accN : 0,
      swingN: T.swingN, early: T.timeN ? T.early / T.timeN : 0, timeN: T.timeN,
    };
    r.newBest = !failed && !S.noFail && record(this.song, this.phone ? TOUCH(this.diff) : this.diff, r);
    this.result = r;
    this.state = 'results';
    this.hud.show(false);
    this.stage.idle();
    this.panel.visible = true;
    this.renderer.xr.setFoveation(0);
    this.show('results');
  }

  // ---- finding the sound delay ----

  startSync() {
    this.sync = { on: true, taps: [], result: null, next: 0, ticks: [] };
    this.audio.measureLatency();
  }

  syncFrame() {
    const { sync, audio } = this;
    if (!audio.ctx) return;
    const c = audio.ctx.currentTime;
    if (sync.next < c) sync.next = c + 0.4;
    while (sync.next < c + 0.3) {
      audio.sound('tick', { at: sync.next, gain: 1 });
      sync.ticks.push(sync.next);
      if (sync.ticks.length > 12) sync.ticks.shift();
      sync.next += 0.6;
    }
  }

  tap(at) {
    const { sync, audio } = this;
    // When was this tap, on the clock that the ticks were sent out by?
    const when = at / 1000 + audio.offset - audio.latency;
    let best = 9;
    for (const k of sync.ticks) if (Math.abs(when - k) < Math.abs(best)) best = when - k;
    if (Math.abs(best) > 0.35) return;
    if (sync.taps.length >= 16) sync.taps = [];
    sync.taps.push(best);
    if (sync.taps.length === 16) {
      const s = sync.taps.slice(3).sort((a, b) => a - b);
      const mid = s[s.length >> 1];
      const spread = s[Math.floor(s.length * 0.8)] - s[Math.floor(s.length * 0.2)];
      if (spread > 0.09) sync.result = 'Those taps were too uneven to use. Tap 16 more.';
      else {
        S.audioOffset = Math.round((mid * 1000) / 5) * 5;
        this.changed('audioOffset');
        sync.result = `Set to ${S.audioOffset} ms from your taps.`;
      }
    }
    this.panel.refresh();
  }

  nudge(d) { S.audioOffset = clamp(S.audioOffset + d, -200, 400); this.changed('audioOffset'); }
}

const Q = new THREE.Quaternion();
const QB = new THREE.Quaternion();
const E = new THREE.Euler();
const V = new THREE.Vector3();
const C = new THREE.Vector3();
const l1 = new THREE.Line3();
const l2 = new THREE.Line3();
const c2 = new THREE.Vector3();

function bladesTouch(a, b, out) {
  l1.start.set(a[0], a[1], a[2]); l1.end.set(a[3], a[4], a[5]);
  l2.start.set(b[0], b[1], b[2]); l2.end.set(b[3], b[4], b[5]);
  return l1.distanceSqToLine3(l2, out, c2) < 0.03 * 0.03;
}
