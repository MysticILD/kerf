// Pictures of the phone version in play, on a clock of its own so that every one shows what 60 frames a second would.
// node test/phone-shot.mjs tall|wide song difficulty name:time[:lean[:tip]] ...   (degrees, clockwise and away)
// The song "Walls" is a made-up one with walls to dodge.
import { openPhone } from './phone.mjs';
import { WALLS } from './walls-chart.mjs';
const [way, song, diff, ...shots] = process.argv.slice(2);
const { page, log, close } = await openPhone(way, { scale: +(process.env.SCALE || 2), before: `window.DeviceOrientationEvent.requestPermission = async () => 'granted';` });
await page.evaluate((look) => { if (look) { kerf.settings.look = look; kerf.setLook(); } return kerf.stage.place.ready; }, process.env.LOOK || '');
await page.waitForFunction('kerf.list.length >= 3');
await page.evaluate((song, diff) => { Object.assign(kerf.settings, { move: 'still', noFail: true, fingers: 'any' }); kerf.pick(kerf.list[song] || kerf.list.find((s) => s.title === song)); kerf.setDiff(kerf.song.diffs.find((d) => d.name === diff)); kerf.play(); }, isNaN(song) ? song : +song, diff);
await page.waitForFunction('kerf.state === "playing"', { timeout: 20000 });
await page.evaluate(() => {
  const app = kerf, el = document.getElementById('view');
  app.renderer.setAnimationLoop(null);
  app.audio.stop();
  app.audio.sound = app.audio.air = () => {}; app.audio.hit = () => null; app.audio.stalled = () => false;
  let vt = 1e6, base = 0;
  performance.now = () => vt;
  app.audio.songTime = (ms) => (ms - base) / 1000;
  app.phone.pace = () => {};
  const render = app.renderer.render.bind(app.renderer);
  let id = 1, plan = new Map();
  const send = (type, p, i) => { const e = new TouchEvent(type, { changedTouches: [new Touch({ identifier: i, target: el, clientX: p[0], clientY: p[1] })], bubbles: true, cancelable: true }); Object.defineProperty(e, 'timeStamp', { value: vt }); el.dispatchEvent(e); };
  const m = app.phone.motion;
  const D = Math.PI / 180;
  window.go = (to, [a = 0, b = 0]) => {
    const from = Math.max(app.chart.objects[0].t - 2, to - 3.5);
    base = vt + 16 - from * 1000; app.t = from; app.game.reset(from); app.stage.seek(from); app.hud.pops.forEach((p) => { p.born = -9; }); plan = new Map();
    app.last = vt; kerf.settings.move = a || b || window.leaning ? 'lean' : 'still';
    m.now = [0, -0.87, -0.5]; m.at = vt; m.centre();
    return run(to, (t) => { const k = Math.min(1, Math.max(0, (t - to + 1.2) / 0.7)); return [a * k, b * k]; });
  };
  window.run = (to, pose) => {
    app.renderer.render = () => {};
    const G = {};
    while (app.audio.songTime(vt) < to) {
      vt += 1000 / 60;
      // Held leaning back by 30 degrees, then leaned
      const [a, b] = pose(app.audio.songTime(vt)), l = a * D, x = (30 + b) * D;
      m.now = [Math.sin(l) * Math.cos(x), -Math.cos(l) * Math.cos(x), -Math.sin(x)]; m.at = vt;
      const g = app.game, t = app.audio.songTime(vt);
      for (const o of g.active) if (o.kind !== 'bomb' && o.kind !== 'link' && o.t - t < 0.09 && !plan.has(o)) plan.set(o, { id: id++, n: 0 });
      for (const [o, f] of plan) {
        if (f.over) continue;
        const k = Math.min(1, (t - (o.t - 0.085)) / 0.17);
        if (o.state === 1 && g.onGlass(o, Math.min(t, o.t + 0.04), G)) f.at = { ...G };
        const L = f.at.size * 2.8 * (k - 0.5), w = f.at.dir + (o.id % 5 - 2) * 0.05, r = Math.sin(k * 3.14) * f.at.size * 0.12;
        const p = [f.at.x + Math.cos(w) * L - Math.sin(w) * r, f.at.y + Math.sin(w) * L + Math.cos(w) * r];
        send(f.n++ ? 'touchmove' : 'touchstart', p, f.id);
        if (k >= 1) { send('touchend', p, f.id); f.over = true; }
      }
      app.frame(vt, null);
    }
    app.renderer.render = render;
    render(app.scene, app.camera);
    const T = g0(app);
    return T;
  };
  const g0 = (app) => JSON.stringify({ t: +app.t.toFixed(2), cut: app.game.tally.cut, miss: app.game.tally.miss, bad: app.game.tally.bad, wall: app.game.tally.wall, x: +app.game.dodge.x.toFixed(2), side: app.phone.motion.side, duck: app.phone.motion.duck, way: app.game.dodge.way, cam: app.camera.position.toArray().map((x) => +x.toFixed(2)) });
});
// FILM=folder: every other frame from the first time to the second, leaning away from each wall as a player would
if (process.env.FILM) {
  const [from, to] = shots.map(Number), dir = process.env.FILM;
  await page.evaluate((walls) => {
    window.leaning = true;
    const ease = (u) => { const k = Math.min(1, Math.max(0, u)); return k * k * (3 - 2 * k); };
    window.script = (t) => { let a = 0.7 * Math.sin(t * 2.1), b = 0.9 * Math.sin(t * 1.7); for (const w of walls) { const k = ease((t - w.t + 0.55) / 0.22) - ease((t - w.end - 0.05) / 0.25); if (w.way === 'duck') b += 18 * k; else a += (w.way === 'left' ? -17 : 17) * k; } return [a, b]; };
  }, WALLS);
  await page.evaluate((t) => { go(t - 0.5, [0, 0]); }, from);
  const poses = []; let i = +(process.env.FIRST || 0);
  for (let t = from; t < to; t += 1 / 30) { poses.push(await page.evaluate((t) => { run(t, script); return script(t); }, t)); await page.screenshot({ path: `${dir}/${String(i++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
  const { writeFileSync } = await import('node:fs'); writeFileSync(`${dir}/poses-${process.env.FIRST || 0}.json`, JSON.stringify(poses));
  shots.length = 0;
}
for (const s of shots) {
  const [name, t, ...pose] = s.split(':');
  console.log(name, await page.evaluate((t, p) => go(t, p), +t, pose.map(Number)));
  await page.screenshot({ path: `shots/ps-${way}-${name}.png` });
}
console.log(log.filter((l) => !/404/.test(l)).slice(0, 5).join('\n').slice(0, 1500));
await close();
