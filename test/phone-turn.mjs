// An iPhone that turns the page whenever it likes, and a game that keeps its picture where it was.
import { openPhone } from './phone.mjs';
import './walls-chart.mjs';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
const ok = (what, v, more = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'BAD ', what, more); };
const { page, log, close } = await openPhone('tall', { scale: 1, before: `
  window.DeviceOrientationEvent.requestPermission = async () => 'granted';
  window.pageTurn = 0; Object.defineProperty(window, 'orientation', { configurable: true, get: () => window.pageTurn });
  window.held = [0, -60]; setInterval(() => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 5, beta: window.held[0], gamma: window.held[1] })), 16);` });
const js = (f, ...a) => page.evaluate(f, ...a);
// The angle and the size don't change together on an iPhone
const turnPage = async (deg, lag = 120) => {
  await js((d) => { window.pageTurn = d; }, deg); await wait(lag);
  const wide = deg % 180 !== 0;
  await page.setViewport({ width: wide ? 844 : 390, height: wide ? 390 : 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true, isLandscape: wide }); await wait(350);
};
// Where a place in the picture is under the finger that touches the phone, whatever the page is doing: seen as the phone upright
const onPhone = (x, y) => js((x, y) => {
  const p = kerf.phone; const t = p.turnBy, { w, h, angle } = p.page;
  const [X, Y] = t === 90 ? [w - y, x] : t === 180 ? [w - x, h - y] : t === 270 ? [y, h - x] : [x, y];
  return { page: [X, Y], glass: angle === 90 ? [390 - Y, X] : angle === 270 ? [Y, 844 - X] : [X, Y] };
}, x, y);
await js(() => { Object.assign(kerf.settings, { move: 'lean', leant: 1, noFail: true, side: 1 }); kerf.renderer.setPixelRatio(0.4); kerf.phone.sharp = 0.4; return kerf.stage.place.ready; });
await page.waitForFunction('kerf.list.length >= 3'); await wait(500);
const size = () => js(() => [kerf.phone.w, kerf.phone.h, kerf.phone.turnBy, kerf.phone.angle]);
ok('sideways on a page that stays upright', String(await size()) === '844,390,90,90', String(await size()));
if (process.env.SHOT) await page.screenshot({ path: 'shots/pt-menu.png' });
await page.tap('.song:nth-child(3)'); ok('a tap picks a song', await js(() => kerf.song === kerf.list[2]));
await js(() => { const l = document.querySelector('.list'); for (let i = 0; i < 9; i++) l.append(l.lastElementChild.cloneNode(true)); });
const cdp = await page.createCDPSession();
const mid = (await onPhone(150, 230)).page;
const was = await js(() => document.querySelector('.list').scrollTop);
// A finger that moves up in the picture moves along the page
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: mid[0], y: mid[1] }] });
for (let i = 1; i <= 12; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: mid[0] + i * 9, y: mid[1] }] }); await wait(16); }
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(300);
ok('the list scrolls the way the finger goes', await js(() => document.querySelector('.list').scrollTop) > was + 40, await js(() => document.querySelector('.list').scrollTop));
await js(() => { document.querySelector('.find').focus(); }); await wait(250);
ok('typing turns it upright, for the keyboard', String(await size()).startsWith('390,844,0'), String(await size()));
await js(() => { document.querySelector('.find').blur(); }); await wait(250);
ok('and back', String(await size()) === '844,390,90,90');
await js(() => { kerf.show('settings'); }); await wait(200);
if (process.env.SHOT) await page.screenshot({ path: 'shots/pt-settings.png' });
await js(() => { kerf.phone.motion.start(); }); await wait(100);
await js(() => { held = [0, 60]; }); await wait(900);
ok('laid down the other way round, it follows', String(await size()) === '844,390,270,270', String(await size()));
await js(() => { held = [0, -60]; }); await wait(900); ok('and back again', String(await size()) === '844,390,90,90', String(await size()));

const play = async () => { await js(() => { kerf.show('songs'); kerf.pick(kerf.list.find((s) => s.title === 'Walls')); kerf.play(); }); await page.waitForFunction('kerf.phone.screens.asking || kerf.state === "playing"', { timeout: 20000 }); await js(() => { if (kerf.phone.screens.asking) document.querySelector('.acts button').click(); }); await page.waitForFunction('kerf.state === "playing" && kerf.t > 0.3', { timeout: 20000 }); };
await play();
// A real touch on the glass, across the next block
let far = 0;
await js(() => { const t = kerf.phone.touch; kerf.phone.touch = function (f, x, y, ms) { if (!f.px.length) window.lastWay = { x: [], y: [] }; lastWay.x.push(x); lastWay.y.push(y); return t.call(this, f, x, y, ms); }; });
const swipe = async () => {
  const cut = await js(() => kerf.game.tally.cut);
  await page.waitForFunction(() => { const o = kerf.game.active.find((o) => o.state === 1 && o.kind !== 'bomb'); return o && o.t - kerf.t < 0.26 && o.t - kerf.t > 0.12; }, { timeout: 9000, polling: 5 });
  const a = await js(() => { const o = kerf.game.active.find((o) => o.state === 1 && o.kind !== 'bomb'), g = {}; kerf.game.onGlass(o, o.t, g); const c = (v, m) => Math.max(8, Math.min(m - 8, v)); return [-0.9, 0, 0.9].map((k) => [c(g.x + Math.cos(g.dir) * g.size * k, kerf.phone.w), c(g.y + Math.sin(g.dir) * g.size * k, kerf.phone.h)]); });
  const p = []; for (const [x, y] of a) p.push((await onPhone(x, y)).page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p[0][0], y: p[0][1] }] });
  for (const q of p.slice(1)) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: q[0], y: q[1] }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(120);
  if (process.env.WHY) console.log(await js(() => { const f = kerf.phone.gone.at(-1) || {}; return JSON.stringify([kerf.stats.gap[kerf.stats.frames - 1], f.px, f.py, kerf.game.tally]); }), a);
  // What the game took for the finger's way, against where the picture was touched
  const f = await js(() => window.lastWay); far = Math.max(far, ...a.map((q, i) => Math.hypot(q[0] - (f?.x[i] ?? 1e9), q[1] - (f?.y[i] ?? 1e9))));
  return (await js(() => kerf.game.tally.cut)) - cut;
};
let n = 0; for (let i = 0; i < 6; i++) n += await swipe();
ok('fingers cut where they touch', far < 1.5 && n > 0, `off by ${far.toFixed(2)} px, ${n} of 6 in time on this slow computer`);
if (process.env.SHOT) await page.screenshot({ path: 'shots/pt-play.png' });
await js(() => kerf.pause()); await wait(300);
// Leaving and coming back
await js(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); }); await wait(300);
await js(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); }); await wait(400);
ok('still sideways after leaving and coming back', String(await size()) === '844,390,90,90', String(await size()));
await js(() => kerf.leave()); await wait(500);

// Without that setting, on a phone whose lock is off: held sideways, the phone has turned the page itself
await js(() => { kerf.settings.side = 0; }); await turnPage(90);
ok('left to the phone, the page is what turns', String(await size()) === '844,390,0,90', String(await size()));
await play(); await page.waitForFunction('kerf.phone.in === 1', { timeout: 9000 });
const place = async () => { const c = await js(() => { const o = kerf.phone.point(0.5, 1.6, -0.9, {}); return [o.x, o.y]; }); return (await onPhone(...c)).glass.map((x) => Math.round(x)); };
const before = await place();
for (const [deg, lag] of [[0, 120], [270, 0], [0, 400], [90, 120]]) {
  const sides = await js(() => { window.steps = 0; return kerf.phone.motion.side; });
  await turnPage(deg, lag);
  const now = await place();
  ok(`the phone turns the page to ${deg} in the song: every block stays where it was on the glass`, Math.hypot(now[0] - before[0], now[1] - before[1]) < 2 && (await js(() => kerf.state === 'playing' && kerf.phone.w === 844)), `${before} ${now}`);
  ok('and it is no lean', (await js(() => kerf.phone.motion.side)) === sides && sides === 0);
}
await turnPage(0); n = 0; for (let i = 0; i < 6; i++) n += await swipe();
ok('fingers still cut where they touch', far < 1.5 && n > 0, `off by ${far.toFixed(2)} px, ${n} of 6 in time on this slow computer`);
// Leaning over when it turns
await js(() => { held = [17, -57]; }); await wait(350); const side = await js(() => kerf.phone.motion.side);
await turnPage(90); ok('a lean goes on through a turn', side !== 0 && (await js(() => kerf.phone.motion.side)) === side, side);
await js(() => { held = [0, -60]; }); await wait(300);
await js(() => kerf.pause()); await wait(500);
ok('says what to do about it in the pause', await js(() => /portrait lock/.test(document.querySelector('.slab').textContent)));
if (process.env.SHOT) await page.screenshot({ path: 'shots/pt-pause.png' });
await turnPage(0); ok('a pause may be read upright', String(await size()).startsWith('390,844,0'), String(await size()));
await js(() => [...document.querySelectorAll('.tip button')][0].click()); await wait(400);
ok('one tap there lays it on its side', String(await size()) === '844,390,90,90', String(await size()));
const err = log.filter((l) => !/404/.test(l)); ok('no errors', !err.length, err.slice(0, 3).join('\n').slice(0, 900));
await close();
process.exit(bad ? 1 : 0);
