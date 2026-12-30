// Plays charts the way a headset would: a pretend Quest 3 with two controllers goes through the real
// VR code. The controllers are moved so that the sabers follow a good player's path.
import { launch } from './browser.mjs';

const SETUP = `
  const d = new IWER.XRDevice(IWER.metaQuest3);
  d.installRuntime({ forceInstall: true });
  d.stereoEnabled = false;
  d.fovy = 1.6;
  window.device = d;
  window.pulses = [];
`;
// Column-major matrix from the controller's pointing pose to its grip, for each hand (from Meta's own emulator data).
const GRIP = {
  left: [0.99254614, 0, -0.12186933, 0, 0.0861746, 0.70710688, 0.70183604, 0, 0.0861746, -0.7071067, 0.7018362, 0, -0.0039798, -0.0158578, 0.0496418, 1],
  right: [0.99254614, 0, 0.12186933, 0, -0.0861746, 0.70710688, 0.70183604, 0, -0.0861746, -0.7071067, 0.7018362, 0, 0.0039798, -0.0158578, 0.0496418, 1],
};
export async function openXR(opt = {}) {
  const g = await launch({ width: opt.width || 1100, height: opt.height || 1000, xr: SETUP });
  await g.page.evaluate(`window.EVERY = ${opt.every || 1}`);
  await g.page.evaluate((GRIP) => {
    const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
    const inv = (m) => { // rigid
      const o = [m[0], m[4], m[8], 0, m[1], m[5], m[9], 0, m[2], m[6], m[10], 0, 0, 0, 0, 1];
      for (let r = 0; r < 3; r++) o[12 + r] = -(o[r] * m[12] + o[4 + r] * m[13] + o[8 + r] * m[14]);
      return o;
    };
    const quat = (m) => {
      const t = m[0] + m[5] + m[10];
      if (t > 0) { const s = 0.5 / Math.sqrt(t + 1); return [(m[6] - m[9]) * s, (m[8] - m[2]) * s, (m[1] - m[4]) * s, 0.25 / s]; }
      if (m[0] > m[5] && m[0] > m[10]) { const s = 2 * Math.sqrt(1 + m[0] - m[5] - m[10]); return [0.25 * s, (m[4] + m[1]) / s, (m[8] + m[2]) / s, (m[6] - m[9]) / s]; }
      if (m[5] > m[10]) { const s = 2 * Math.sqrt(1 + m[5] - m[0] - m[10]); return [(m[4] + m[1]) / s, 0.25 * s, (m[9] + m[6]) / s, (m[8] - m[2]) / s]; }
      const s = 2 * Math.sqrt(1 + m[10] - m[0] - m[5]); return [(m[8] + m[2]) / s, (m[9] + m[6]) / s, 0.25 * s, (m[1] - m[4]) / s];
    };
    const rx = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
    const ry = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const norm = (a) => { const m = Math.hypot(...a) || 1; return a.map((x) => x / m); };
    window.setBlade = (hand, p, S) => {
      const z = norm([p[0] - p[3], p[1] - p[4], p[2] - p[5]]);
      const up = Math.abs(z[1]) > 0.98 ? [0, 0, 1] : [0, 1, 0];
      const x = norm(cross(up, z));
      const y = cross(z, x);
      const r = S.reach / 100;
      const blade = [...x, 0, ...y, 0, ...z, 0, p[0] + z[0] * r, p[1] + z[1] * r, p[2] + z[2] * r, 1];
      const s = hand ? 1 : -1;
      const turn = mul(ry(s * S.toeIn * Math.PI / 180), rx(-S.angle * Math.PI / 180));
      const grip = mul(blade, inv(turn));
      const ray = mul(grip, inv(GRIP[hand ? 'right' : 'left']));
      const q = quat(ray);
      const c = device.controllers[hand ? 'right' : 'left'];
      c.position.set(ray[12], ray[13], ray[14]);
      c.quaternion.set(q[0], q[1], q[2], q[3]);
    };
    window.setHead = (x, y, z) => device.position.set(x, y, z);
    // The controllers move just before the game reads them, to where they will be when the frame shows.
    const frame = kerf.frame.bind(kerf);
    window.drive = null;
    kerf.frame = (time, f) => {
      if (f && window.drive) window.drive(time, f);
      frame(time, f);
    };
    const buzz = kerf.buzz.bind(kerf);
    kerf.buzz = (h, s, ms) => { pulses.push([h, s, ms]); if (pulses.length > 500) pulses.shift(); buzz(h, s, ms); };
    setHead(0, 1.7, 0);
    // Software rendering is far slower than a headset, so only some frames get drawn while timing is tested.
    const render = kerf.renderer.render.bind(kerf.renderer);
    let n = 0;
    kerf.renderer.render = (s, c) => { if (kerf.state !== 'playing' || n++ % EVERY === 0) render(s, c); };
  }, GRIP);
  return g;
}

const only = process.argv[1].endsWith('xr.mjs');
if (only) {
  const [song, diff, from, len, name] = [+(process.argv[2] ?? 2), +(process.argv[3] ?? 4), +(process.argv[4] ?? -1), +(process.argv[5] ?? 40), process.argv[6]];
  const { page, log, close } = await openXR(name ? { every: 4, width: 900, height: 800 } : { every: 12, width: 320, height: 300 });
  await page.evaluate((l) => { kerf.settings.look = l; kerf.setLook(); }, process.env.LOOK || 'hall');
  await page.waitForSelector('#vr:not([hidden])', { timeout: 15000 }).catch(async () => console.log(await page.evaluate(() => document.getElementById('note').textContent + String(navigator.xr)), log));
  await page.click('#vr');
  await page.waitForFunction('kerf.session && kerf.centred', { timeout: 20000 });
  if (name) { await new Promise((r) => setTimeout(r, 600)); await page.screenshot({ path: `shots/${name}-menu.png` }); }
  await page.evaluate(async (song, diff, from) => {


    kerf.pick(kerf.list[song]);
    kerf.setDiff(kerf.song.diffs[diff]);
    const S = { angle: 20, toeIn: 7, reach: 6 };
    const go = kerf.go.bind(kerf);
    kerf.go = function () {
      if (from >= 0) { this.from = from; this.game.reset(from); }
      window.bot = new kerf.Bot(this.chart, this.height);
      window.drive = (time) => {
        const t = Math.max(kerf.t, kerf.audio.songTime(time));
        for (const h of [0, 1]) setBlade(h, bot.pose(h, t), S);
      };
      go();
    };
    kerf.play();
  }, song, diff, from);
  await page.waitForFunction('kerf.state === "playing" || kerf.message', { timeout: 30000 });
  const end = Date.now() + len * 1000;
  let shot = 0;
  while (Date.now() < end) {
    await new Promise((r) => setTimeout(r, name ? 900 : 1500));
    if (name && shot < 6) await page.screenshot({ path: `shots/${name}-${shot++}.png` });
    if (await page.evaluate('kerf.state !== "playing"')) break;
  }
  console.log(JSON.stringify(await page.evaluate(() => {
    const s = kerf.stats; const n = Math.min(4096, s.frames);
    const js = [...s.js.slice(0, n)].sort((a, b) => a - b); const gap = [...s.gap.slice(0, n)].sort((a, b) => a - b);
    const q = (a, p) => +a[Math.floor((n - 1) * p)].toFixed(2);
    return { state: kerf.state, msg: kerf.message, t: +kerf.t.toFixed(1), height: kerf.height, tally: kerf.game && { cut: kerf.game.tally.cut, bad: kerf.game.tally.bad, miss: kerf.game.tally.miss, total: kerf.chart.objects.length }, pct: +(kerf.game.percent * 100).toFixed(1), frames: s.frames, js: [q(js, 0.5), q(js, 0.95), q(js, 0.99), q(js, 1)], gap: [q(gap, 0.5), q(gap, 0.99)], calls: kerf.renderer.info.render.calls, tris: kerf.renderer.info.render.triangles, pulses: pulses.length };
  })));
  if (name) await page.screenshot({ path: `shots/${name}-end.png` });
  const err = log.filter((l) => !/404/.test(l));
  if (err.length) console.log(err.slice(0, 8).join('\n'));
  await close();
}
