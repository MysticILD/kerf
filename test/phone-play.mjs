// Plays a chart on a pretend phone with a bot's fingers, while the phone is tilted, and looks at it.
// node test/phone-play.mjs tall|wide song difficulty from seconds [sway degrees] [shots: t,t,..]
import { openPhone } from './phone.mjs';
const [way = 'tall', song = '2', diff = 'Hard', from = '0', sec = '12', sway = '0', shots = '', opt = '{}'] = process.argv.slice(2);
const { page, log, close } = await openPhone(way, { scale: +(process.env.SCALE || 1), before: `
  window.DeviceOrientationEvent.requestPermission = async () => 'granted';` });
await page.evaluate((look) => { if (look) { kerf.settings.look = look; kerf.setLook(); } return kerf.stage.place.ready; }, process.env.LOOK || '');
await page.waitForFunction('kerf.list.length >= 3');
await page.evaluate((o) => Object.assign(kerf.settings, { move: 'tilt', noFail: true, ...o }), JSON.parse(opt));
// The phone, held at 60 degrees, sent as the browser would send it
await page.evaluate((sway, wide) => {
  window.hold = [0, 0]; // turned left, tilted up, degrees
  const D = Math.PI / 180;
  setInterval(() => {
    const t = performance.now() / 1000;
    const [a, b] = window.hold;
    const y = a + sway * Math.sin(t * 1.9), x = b + sway * 0.5 * Math.sin(t * 1.3);
    // straight up and down: alpha is the heading, beta the tilt
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', wide ? { alpha: 90 + y, beta: 0, gamma: -89 + x } : { alpha: y, beta: 80 + x, gamma: 0 }));
  }, 16);
  void D;
}, +sway, way === 'wide');
await page.evaluate((song, diff) => { kerf.pick(kerf.list[song]); kerf.setDiff(kerf.song.diffs.find((d) => d.name === diff)); kerf.play(); }, +song, diff);
if (await page.evaluate(() => kerf.settings.move !== 'still')) {
  await page.waitForFunction('kerf.phone.screens.asking', { timeout: 20000 });
  await page.evaluate(() => document.querySelector('.acts button').click());
}
await page.waitForFunction('kerf.state === "playing" || kerf.message', { timeout: 40000 });
console.log(await page.evaluate(() => kerf.message));
// Fingers: for every block, a straight swipe through its middle at its beat, along the arrow.
// MIX=1: every other block gets a short slow swipe, the rest a long quick one, to see that they sound different.
await page.evaluate((from, mix) => {
  window.hits = [];
  const hit = kerf.audio.hit.bind(kerf.audio); kerf.audio.hit = (o) => { const h = hit(o); hits.push(h); return h; };
  const app = kerf, el = document.getElementById('view');
  const real = performance.now.bind(performance);
  window.err = [];
  let id = 1;
  const send = (type, list, i) => { const t = new Touch({ identifier: i, target: el, clientX: list[0], clientY: list[1] }); el.dispatchEvent(new TouchEvent(type, { changedTouches: [t], touches: type === 'touchend' ? [] : [t], bubbles: true, cancelable: true })); };
  const plan = new Map();
  const old = app.play1;
  app.play1 = function (now, dt) {
    const g = app.game, t = app.audio.songTime(real());
    for (const o of g.active) {
      if (o.kind === 'bomb' || o.done === g) continue;
      if (o.t - t < 0.09 && !plan.has(o)) plan.set(o, { id: id++, k: 0 });
    }
    const G = {};
    for (const [o, f] of plan) {
      const k = Math.min(1, (t - (o.t - 0.08)) / 0.16);
      if (o.state === 1 || !f.at) { if (g.onGlass(o, Math.max(t, o.t - 0.02), G)) f.at = { ...G }; }
      if (!f.at) { plan.delete(o); continue; }
      const L = f.at.size * (mix ? (f.id % 2 ? 0.9 : 4.2) : 2.6) * (k - 0.5), a = f.at.dir;
      const p = [f.at.x + Math.cos(a) * L, f.at.y + Math.sin(a) * L];
      if (!f.k++) { o.finger = f.id; send('touchstart', p, f.id); } else send('touchmove', p, f.id);
      if (k >= 1) { send('touchend', p, f.id); o.done = g; plan.delete(o); }
    }
    return old.call(app, now, dt);
  };
  if (from > 0) { app.audio.stop(); app.game.reset(from); app.from = from; app.go(); }
}, +from, !!process.env.MIX);
if (process.env.EYE) await page.evaluate(() => { const m = kerf.phone.motion; window.at = [0, 0, 0]; const f = m.frame; m.frame = function (ms, dt) { this.place(at, [0, 0, 0], true, ms); f.call(this, ms, dt); }; });
if (process.env.FAST) await page.evaluate(() => { const g = kerf.renderer; g.setPixelRatio(0.25); g.setSize(kerf.phone.w, kerf.phone.h, false); });
const t0 = Date.now();
const want = shots ? shots.split(',').map((x) => x.split(':').map(Number)) : [];
while ((Date.now() - t0) / 1000 < +sec) {
  if (want.length && (Date.now() - t0) / 1000 > want[0][0]) { const [n, a, b, x, y, z] = want.shift(); if (x !== undefined) await page.evaluate((p) => { at = p; }, [x, y, z]); if (a !== undefined) { await page.evaluate((a, b) => { hold = [a, b]; }, a, b); await new Promise((r) => setTimeout(r, 700)); console.log(await page.evaluate(() => JSON.stringify({ head: kerf.phone.head.map((x) => +x.toFixed(2)), cam: kerf.camera.position.toArray().map((x) => +x.toFixed(2)), back: kerf.phone.back }))); } await page.screenshot({ path: `shots/pp-${way}-${n}.png` }); }
  await new Promise((r) => setTimeout(r, 100));
  if (await page.evaluate(() => kerf.state !== 'playing')) break;
}
console.log(await page.evaluate(() => { const g = kerf.game, T = g.tally; return JSON.stringify({ state: kerf.state, t: +kerf.t.toFixed(1), ...T, fps: +(kerf.stats.frames / kerf.stats.gap.slice(0, kerf.stats.frames).reduce((a, b) => a + b, 0) * 1000).toFixed(1), pct: g.percent, sharp: kerf.phone.sharp }); }));
if (process.env.MIX) console.log(await page.evaluate(() => [1, 0].map((odd) => { const p = hits.filter((h) => h?.o && h.o.kind === 'note' && h.o.finger % 2 === odd).map((h) => h.power).sort((a, b) => a - b); return `${odd ? 'short' : 'long'} swipes: ${p.length} sounds, power ${p[p.length >> 1]?.toFixed(2)} (${p[0]?.toFixed(2)} to ${p.at(-1)?.toFixed(2)})`; }).join('\n')));
if (process.env.END) { await page.evaluate(() => kerf.pause()); await new Promise((r) => setTimeout(r, 500)); await page.screenshot({ path: `shots/pp-${way}-pause.png` }); await page.evaluate(() => { kerf.state = 'playing'; kerf.end(false); }); await new Promise((r) => setTimeout(r, 600)); await page.screenshot({ path: `shots/pp-${way}-results.png` }); }
console.log(log.filter((l) => !/404/.test(l)).slice(0, 5).join('\n').slice(0, 1500));
await close();
