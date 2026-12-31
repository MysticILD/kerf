// Leaving the tab and coming back, and loading or turning the phone at an awkward moment, the way an iPhone does it:
// sizes that arrive late and without a word, an audio clock that says it runs but stands still, a lost picture,
// a page brought back from memory. node test/phone-away.mjs [1..6]
import { openPhone } from './phone.mjs';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
const ok = (what, v, more = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'BAD ', what, more); };
const SHIM = `
  // An iPhone's audio: gone while the page is hidden, and afterwards the old clock may be dead for good.
  { const Real = window.AudioContext; window.made = 0; window.dead = 'never';
    window.AudioContext = class extends Real {
      constructor(o) { super(o); window.made++; this.n = window.made; window.last = this; }
      get stuck() { return this.froze !== undefined; }
      get state() { return this.stuck ? this.says : super.state; }
      get currentTime() { return this.stuck ? this.froze : super.currentTime; }
      resume() { if (this.stuck) return window.dead === 'hangs' ? new Promise(() => {}) : Promise.resolve(); return super.resume(); }
      freeze(says) { this.froze = super.currentTime; this.says = says; super.suspend(); }
    }; window.webkitAudioContext = window.AudioContext; }
  window.hide = (h) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => h ? 'hidden' : 'visible' }); document.dispatchEvent(new Event('visibilitychange')); if (h) window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })); };
  if (window.quiet) for (const n of ['resize', 'orientationchange']) window.addEventListener(n, (e) => e.stopImmediatePropagation(), true);`;
async function start(way = 'tall', more = '') {
  const p = await openPhone(way, { scale: 1, before: more + SHIM });
  await p.page.evaluate(() => { kerf.settings.noFail = true; kerf.phone.sharp = 0.3; kerf.renderer.setPixelRatio(0.3); return kerf.stage.place.ready; });
  await p.page.waitForFunction('kerf.list.length >= 3');
  p.play = async () => { await p.page.evaluate(() => { kerf.pick(kerf.list[1]); kerf.play(); }); await p.page.waitForFunction('kerf.state === "playing" && kerf.t > 0.3', { timeout: 25000 }); };
  p.tap = (x = 200, y = 600) => p.page.touchscreen.tap(x, y);
  p.st = () => p.page.evaluate(() => ({ s: kerf.state, t: +kerf.t.toFixed(2), w: +kerf.waiting.toFixed(2), slab: !document.body.classList.contains('out'), txt: document.querySelector('.slab').textContent.slice(0, 80), clock: +(kerf.audio.ctx?.currentTime ?? -1).toFixed(2), made, act: !!kerf.offer.act }));
  p.errors = () => { const e = p.log.filter((l) => /ERROR|error/.test(l) && !/404/.test(l)); ok('no errors', !e.length, e.slice(0, 2).join('\n').slice(0, 600)); };
  // Resume the way a player does: swipe through the block
  p.swipe = async () => {
    await p.page.waitForFunction('kerf.offer.act && !kerf.offer.gone', { timeout: 9000 });
    await wait(1200); // until the view has settled
    const [x, y] = await p.page.evaluate(() => { const o = {}; kerf.phone.point(...kerf.offer.block.pos, o); return [o.x, o.y]; });
    const c = p.page.touchscreen;
    await c.touchStart(x - 90, y - 60); for (let i = 1; i < 4; i++) await c.touchMove(x - 90 + i * 60, y - 60 + i * 40); await c.touchEnd();
  };
  return p;
}
const fits = (page) => page.evaluate(() => {
  const f = kerf.phone, c = kerf.renderer.domElement;
  // A picture that is turned lies the other way on the page.
  let r = document.getElementById('view').getBoundingClientRect(); if (f.turnBy % 180) r = { width: r.height, height: r.width };
  return { ok: Math.abs(f.w - r.width) < 1 && Math.abs(f.h - r.height) < 1 && f.tall === r.height > r.width && document.body.classList.contains('tall') === f.tall && Math.abs(c.width / c.height - r.width / r.height) < 0.03, w: f.w, h: f.h, r: [r.width, r.height], buf: [c.width, c.height] };
});
const TURN = { tall: { width: 390, height: 844 }, wide: { width: 844, height: 390 } };
const turn = (page, way) => page.setViewport({ ...TURN[way], deviceScaleFactor: 1, isMobile: true, hasTouch: true, isLandscape: way === 'wide' });
const part = process.argv[2] || '123456';
if (part.includes('1')) {
  console.log('-- sizes that come late and without an event');
  const p = await start('tall', 'window.quiet = true;');
  await turn(p.page, 'wide'); await wait(500);
  let f = await fits(p.page); ok('lies: menu fits', f.ok, JSON.stringify(f));
  await p.play(); f = await fits(p.page); ok('lies: song fits', f.ok, JSON.stringify(f));
  await turn(p.page, 'tall'); await wait(500); f = await fits(p.page); ok('stood up in the song', f.ok, JSON.stringify(f));
  await turn(p.page, 'wide'); await wait(500); f = await fits(p.page); ok('and laid down again', f.ok, JSON.stringify(f));
  p.errors(); await p.close();
}
if (part.includes('2')) {
  console.log('-- loaded lying down, with a notch');
  const p = await start('wide');
  const cdp = await p.page.createCDPSession();
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { left: 59, right: 59, bottom: 21, top: 0, leftMax: 59, rightMax: 59, bottomMax: 21, topMax: 0 } }); await wait(700);
  let f = await fits(p.page); ok('menu fits', f.ok, JSON.stringify(f));
  ok('the block is clear of the notch', await p.page.evaluate(() => { const o = {}; kerf.phone.point(...kerf.offer.block.pos, o); const s = document.querySelector('.slab').getBoundingClientRect(); return o.x > s.right + 30 && o.x < innerWidth - 59 - 60; }));
  if (process.env.SHOT) { await p.page.evaluate(() => { kerf.phone.sharp = 1; kerf.phone.resize(); }); await wait(600); await p.page.screenshot({ path: 'shots/aw-menu.png' }); await p.page.evaluate(() => { kerf.phone.sharp = 0.3; kerf.phone.resize(); }); }
  await p.play(); await p.page.waitForFunction('kerf.phone.in === 1');
  ok('numbers clear of the notch and the field', await p.page.evaluate(() => { const at = kerf.hud.at, f = kerf.phone, x = (q) => { const o = {}; f.point(q[0], q[1], q[2], o); return o.x; }; return x(at.combo) > 59 + 20 && x(at.mult) < innerWidth - 59 - 20; }));
  if (process.env.SHOT) { await p.page.evaluate(() => { kerf.phone.pace = () => {}; kerf.phone.sharp = 1; kerf.phone.resize(); }); await wait(2500); await p.page.screenshot({ path: 'shots/aw-play.png' }); }
  p.errors(); await p.close();
}
if (part.includes('3')) {
  for (const [how, says] of [['fine', ''], ['silent', 'running'], ['hangs', 'interrupted']]) {
    console.log('-- away in the middle of a song, audio afterwards:', how, says);
    const p = await start(); await p.play(); await wait(600);
    await p.page.touchscreen.touchStart(100, 600);
    await p.page.evaluate((how, says) => { dead = how; if (how !== 'fine') last.freeze(says); hide(true); }, how, says);
    const a = await p.st(); ok('paused at once', a.s === 'paused' && a.slab, JSON.stringify(a));
    ok('no finger left on the glass', await p.page.evaluate(() => kerf.phone.fingers.size === 0));
    await wait(1500);
    await p.page.evaluate(() => hide(false)); await wait(500);
    const b = await p.st(); ok('still paused, same place', b.s === 'paused' && b.slab && Math.abs(b.t - a.t) < 0.05, JSON.stringify(b));
    await p.page.touchscreen.touchEnd().catch(() => {});
    await p.swipe();
    await p.page.waitForFunction((t) => kerf.state === 'playing' && kerf.t > t + 0.4, { timeout: 12000 }, a.t).catch(() => {});
    const c = await p.st(); ok('goes on after a swipe', c.s === 'playing' && c.t > a.t + 0.4 && c.t < a.t + 9, JSON.stringify(c));
    const d = await p.page.evaluate(async () => { const A = kerf.audio, o = []; for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 15)); o.push(A.ctx.currentTime - A.startAt - A.latency - A.userOffset - A.songTime(performance.now())); } o.sort((a, b) => a - b); return { off: o[20], state: A.ctx.state }; });
    ok('song and blocks in step', d.state === 'running' && Math.abs(d.off) < 0.05, JSON.stringify(d));
    p.errors(); await p.close();
  }
}
if (part.includes('4')) {
  console.log('-- away while a song loads, in the countdown and in the menu');
  const p = await start();
  await p.page.evaluate(() => { kerf.audio.wake(); const f = kerf.audio.decode.bind(kerf.audio); kerf.audio.decode = async (b) => { await new Promise((r) => { window.goOn = r; }); return f(b); }; kerf.pick(kerf.list[1]); kerf.play(); });
  await p.page.waitForFunction('window.goOn'); await p.page.evaluate(() => { last.freeze('interrupted'); dead = 'hangs'; hide(true); }); await wait(300);
  await p.page.evaluate(() => goOn()); await wait(2500);
  let s = await p.st(); ok('a song that loads meanwhile waits', s.s === 'paused' && s.slab, JSON.stringify(s));
  await p.page.evaluate(() => hide(false)); await wait(400);
  await p.swipe(); await p.page.waitForFunction('kerf.state === "playing" && kerf.t > -1', { timeout: 12000 }).catch(() => {});
  s = await p.st(); ok('and starts from the top', s.s === 'playing', JSON.stringify(s));
  await p.page.evaluate(() => kerf.pause()); await wait(200); await p.page.evaluate(() => { kerf.resume(); }); await wait(200);
  await p.page.evaluate(() => hide(true)); await wait(200); await p.page.evaluate(() => hide(false)); await wait(2500);
  s = await p.st(); ok('left in the countdown: paused again', s.s === 'paused' && s.slab && !s.w, JSON.stringify(s));
  await p.page.evaluate(() => kerf.leave()); await wait(200); await p.page.evaluate(() => hide(true)); await wait(200); await p.page.evaluate(() => hide(false)); await wait(300);
  s = await p.st(); ok('the menu is just there', s.s === 'menu' && s.slab, JSON.stringify(s));
  p.errors(); await p.close();
}
if (part.includes('5')) {
  console.log('-- the picture is lost');
  const p = await start(); await p.play();
  const look = () => p.page.evaluate(() => { const g = kerf.renderer.getContext(); kerf.frame(performance.now(), null); const b = new Uint8Array(4 * 64); let s = 0; for (let i = 1; i < 9; i++) { g.readPixels(Math.floor(g.drawingBufferWidth * i / 9), Math.floor(g.drawingBufferHeight * 0.8), 8, 2, g.RGBA, g.UNSIGNED_BYTE, b); for (let k = 0; k < 64; k++) s += b[k * 4] + b[k * 4 + 1] + b[k * 4 + 2]; } return s; });
  await p.page.evaluate(() => { kerf.pause(); }); await wait(900); const a = await look();
  await p.page.evaluate(() => { kerf.resume(); }); await p.page.waitForFunction('kerf.state === "playing"', { timeout: 9000 });
  await p.page.evaluate(() => { window.gl = kerf.renderer.getContext().getExtension('WEBGL_lose_context'); hide(true); gl.loseContext(); }); await wait(500);
  await p.page.evaluate(() => { gl.restoreContext(); hide(false); }); await p.page.waitForFunction('!kerf.renderer.getContext().isContextLost()'); await wait(2500);
  const b = await look(); ok('the hall is back', b > a * 0.5 && b < a * 2, `${a} ${b}`);
  await p.swipe(); await p.page.waitForFunction('kerf.state === "playing"', { timeout: 12000 }).catch(() => {});
  ok('and the song goes on', (await p.st()).s === 'playing'); p.errors(); await p.close();
}
if (part.includes('6')) {
  console.log('-- the audio is taken away while the page shows, as by a call');
  const p = await start(); await p.play(); await p.page.evaluate(() => { dead = 'hangs'; last.freeze('interrupted'); }); await wait(1200);
  const s = await p.st(); ok('pauses', s.s === 'paused' && s.slab, JSON.stringify(s));
  await p.swipe(); await p.page.waitForFunction('kerf.state === "playing"', { timeout: 12000 }).catch(() => {}); await wait(500);
  ok('goes on after a swipe', (await p.st()).s === 'playing'); p.errors(); await p.close();
}
process.exit(bad ? 1 : 0);
