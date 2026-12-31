// Pictures of the phone version in play, on a clock of its own so that every one shows what 60 frames a second would.
// node test/phone-shot.mjs tall|wide song difficulty name:time[:left:up[:x:y:z]] ...   (x y z in metres: camera on)
import { openPhone } from './phone.mjs';
const [way, song, diff, ...shots] = process.argv.slice(2);
const { page, log, close } = await openPhone(way, { scale: +(process.env.SCALE || 2), before: `window.DeviceOrientationEvent.requestPermission = async () => 'granted';` });
await page.evaluate((look) => { if (look) { kerf.settings.look = look; kerf.setLook(); } return kerf.stage.place.ready; }, process.env.LOOK || '');
await page.waitForFunction('kerf.list.length >= 3');
await page.evaluate((song, diff) => { Object.assign(kerf.settings, { follow: false, noFail: true, fingers: 'any' }); kerf.pick(kerf.list[song]); kerf.setDiff(kerf.song.diffs.find((d) => d.name === diff)); kerf.play(); }, +song, diff);
await page.waitForFunction('kerf.phone.screens.asking', { timeout: 20000 });
await page.evaluate(() => {
  window.beat = setInterval(() => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta: 75, gamma: 0 })), 16);
  [...document.querySelectorAll('.acts button')].pop().click();
});
await page.waitForFunction('kerf.state === "playing"', { timeout: 20000 });
await page.evaluate(() => {
  const app = kerf, el = document.getElementById('view');
  clearInterval(beat);
  app.renderer.setAnimationLoop(null);
  app.audio.stop();
  app.audio.sound = () => {};
  let vt = 1e6, base = 0;
  performance.now = () => vt;
  app.audio.songTime = (ms) => (ms - base) / 1000;
  app.phone.pace = () => {};
  const render = app.renderer.render.bind(app.renderer);
  let id = 1, plan = new Map();
  const send = (type, p, i) => { const e = new TouchEvent(type, { changedTouches: [new Touch({ identifier: i, target: el, clientX: p[0], clientY: p[1] })], bubbles: true, cancelable: true }); Object.defineProperty(e, 'timeStamp', { value: vt }); el.dispatchEvent(e); };
  const m = app.phone.motion;
  window.go = (to, [a = 0, b = 0, ...eye]) => {
    const from = Math.max(app.chart.objects[0].t - 2, to - 3.5);
    base = vt + 16 - from * 1000; app.t = from; app.game.reset(from); app.stage.seek(from); app.hud.pops.forEach((p) => { p.born = -9; }); plan = new Map();
    app.last = vt; m.lean.set(0, 0);
    app.renderer.render = () => {};
    const G = {};
    while (app.audio.songTime(vt) < to) {
      vt += 1000 / 60;
      const k0 = Math.min(1, Math.max(0, (app.audio.songTime(vt) - to + 1.2) / 0.7));
      const D = Math.PI / 180, q = m.home.q.clone(), E = q.clone();
      E.set(Math.sin(b * D * k0 / 2), Math.sin(a * D * k0 / 2), 0, 1).normalize(); q.multiply(E).multiply(E.set(0, 0, -Math.sin(m.side / 2), Math.cos(m.side / 2)));
      m.q.copy(q); m.at = vt; m.rate.set(0, 0, 0);
      if (eye.length) m.place(eye.map((x) => x * k0), [0, 0, 0], true, vt);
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
  const g0 = (app) => JSON.stringify({ t: +app.t.toFixed(2), cut: app.game.tally.cut, miss: app.game.tally.miss, bad: app.game.tally.bad, wall: app.game.tally.wall, cam: app.camera.position.toArray().map((x) => +x.toFixed(2)) });
});
for (const s of shots) {
  const [name, t, ...pose] = s.split(':');
  console.log(name, await page.evaluate((t, p) => go(t, p), +t, pose.map(Number)));
  await page.screenshot({ path: `shots/ps-${way}-${name}.png` });
}
console.log(log.filter((l) => !/404/.test(l)).slice(0, 5).join('\n').slice(0, 1500));
await close();
