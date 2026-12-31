// The camera on, end to end: a recorded walk of a real hand-held camera is played to the page as if it were the
// phone's own, together with the turning the phone would have felt. Compares where the game thinks the phone went.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { openPhone } from './phone.mjs';
const name = process.argv[2] || 'xyz', sec = +(process.argv[3] || 20), late = +(process.argv[4] || 38);
const dir = process.env.KERF_WALK || '/home/user/ref/tum';
const m = JSON.parse(readFileSync(`${dir}/${name}.json`));
writeFileSync('dist/_walk.raw', readFileSync(`${dir}/${name}.raw`));
writeFileSync('dist/_walk.json', JSON.stringify(m));
const { page, log, close } = await openPhone('tall', { scale: 1, before: `
  window.DeviceOrientationEvent.requestPermission = async () => 'granted';
  const cv = document.createElement('canvas');
  window.eyeCanvas = cv;
  navigator.mediaDevices.getUserMedia = async (o) => { window.asked = o; if (window.sayNo) throw new Error('no'); cv.getContext('2d'); return cv.captureStream(0); };` });
await page.evaluate(() => kerf.stage.place.ready);
const r = await page.evaluate(async (sec, late, blind) => {
  const m = await (await fetch('_walk.json')).json();
  const raw = new Uint8Array(await (await fetch('_walk.raw')).arrayBuffer());
  const { w, h, t, gt } = m;
  eyeCanvas.width = w; eyeCanvas.height = h;
  const c = eyeCanvas.getContext('2d');
  const pic = c.createImageData(w, h);
  const app = kerf, mo = app.phone.motion;
  app.renderer.render = () => {}; // drawing is slow on this machine and not what is looked at here
  const at = (s) => { let k = gt.findIndex((g) => g[0] > s) - 1; if (k < 0) k = 0; const a = gt[k], b = gt[Math.min(gt.length - 1, k + 1)], u = Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0] || 1))); return a.map((x, i) => x + (b[i] - x) * u); };
  const D = 180 / Math.PI;
  const t0 = performance.now();
  const S = (ms) => t[0] + (ms - t0) / 1000;
  // camera-to-world, z up, turned into the three angles a browser gives
  const turn = setInterval(() => {
    const [, , , , x, y, z, q] = at(S(performance.now()));
    const n = 1 / Math.hypot(x, y, z, q); const [X, Y, Z, W] = [x * n, y * n, z * n, q * n];
    const R = [[1 - 2 * (Y * Y + Z * Z), -(2 * (X * Y - Z * W)), -(2 * (X * Z + Y * W))], [2 * (X * Y + Z * W), -(1 - 2 * (X * X + Z * Z)), -(2 * (Y * Z - X * W))], [2 * (X * Z - Y * W), -(2 * (Y * Z + X * W)), -(1 - 2 * (X * X + Y * Y))]];
    const beta = Math.asin(Math.min(1, Math.max(-1, R[2][1])));
    const alpha = Math.atan2(-R[0][1], R[1][1]), gamma = Math.atan2(-R[2][0], R[2][2]);
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: alpha * D, beta: beta * D, gamma: gamma * D }));
  }, 8);
  mo.start();
  await new Promise((ok) => setTimeout(ok, 100));
  const opened = await app.phone.eye.open();
  const track = app.phone.eye.stream.getVideoTracks()[0];
  let shown = -1;
  const draw = setInterval(() => {
    // The picture arrives late, as a phone's does
    const s = S(performance.now() - late);
    let i = Math.max(0, shown); while (i < t.length - 1 && t[i + 1] <= s) i++;
    if (i === shown || s < t[0]) return;
    shown = i;
    for (let k = 0, j = i * w * h; k < w * h; k++, j++) { const v = blind && performance.now() - t0 > 7000 && performance.now() - t0 < 11000 ? 40 : raw[j]; pic.data[k * 4] = pic.data[k * 4 + 1] = pic.data[k * 4 + 2] = v; pic.data[k * 4 + 3] = 255; }
    c.putImageData(pic, 0, 0); track.requestFrame();
  }, 4);
  app.state = 'playing'; app.play1 = () => {}; app.chart = { turns: false }; app.game = { active: [], fingers: [] };
  mo.centre();
  const g0 = at(S(performance.now()));
  const est = [], tru = [], cam = [], wgt = [], pos = [], at2 = [], ang = [];
  const yaw = mo.home.yaw;
  while (performance.now() - t0 < sec * 1000) {
    await new Promise((ok) => requestAnimationFrame(ok));
    const s = mo.seen, g = at(S(s.at));
    if (s.at < 0) continue;
    est.push([s.p.x, s.p.y, s.p.z]);
    tru.push([g[1] - g0[1], g[3] - g0[3], -(g[2] - g0[2])]); // z up to y up
    cam.push(app.camera.position.toArray()); wgt.push(mo.weight); pos.push(mo.pos.toArray()); at2.push(performance.now()); ang.push([mo.view.x, mo.view.y, mo.view.z].map((x) => x * 2 * 57.3));
  }
  clearInterval(turn); clearInterval(draw);
  void yaw;
  return { pos, at2, ang, opened, est, tru, cam, wgt, took: app.phone.eye.took, last: app.phone.eye.last, asked: window.asked, shown };
}, sec, late, !!process.env.BLIND);
rmSync('dist/_walk.raw'); rmSync('dist/_walk.json');
const mean = (a) => [0, 1, 2].map((j) => a.reduce((s, x) => s + x[j], 0) / a.length);
const me = mean(r.est), mt = mean(r.tru);
let a = 0, b = 0; r.est.forEach((e, i) => { for (let j = 0; j < 3; j++) { a += (e[j] - me[j]) * (r.tru[i][j] - mt[j]); b += (e[j] - me[j]) ** 2; } });
const k = a / b;
let e2 = 0; r.est.forEach((e, i) => { for (let j = 0; j < 3; j++) e2 += ((e[j] - me[j]) * k - (r.tru[i][j] - mt[j])) ** 2; });
const dist = (a) => { const d = []; for (let i = 62; i < a.length; i++) d.push(Math.hypot(...a[i].map((x, j) => x - 2 * a[i - 1][j] + a[i - 2][j]))); d.sort((x, y) => x - y); return [0.5, 0.95, 0.99, 1].map((q) => +d[Math.min(d.length - 1, Math.floor(q * d.length))].toFixed(4)); };
const gaps = r.at2.slice(1).map((x, i) => x - r.at2[i]).sort((x, y) => x - y);
console.log('second differences, eye', dist(r.cam), 'move', dist(r.pos), 'turn', dist(r.ang), 'frame gaps', gaps[gaps.length >> 1].toFixed(1), gaps[Math.floor(gaps.length * 0.99)].toFixed(1));
let step = 0, jerk = 0; for (let i = 2; i < r.cam.length; i++) { const d = Math.hypot(...r.cam[i].map((x, j) => x - r.cam[i - 1][j])); step = Math.max(step, d); jerk = Math.max(jerk, Math.hypot(...r.cam[i].map((x, j) => x - 2 * r.cam[i - 1][j] + r.cam[i - 2][j]))); }
console.log(JSON.stringify({ opened: r.opened, frames: r.est.length, pictures: r.shown, scale: +k.toFixed(2), rmsCm: +(100 * Math.sqrt(e2 / r.est.length)).toFixed(1), moved: +(100 * Math.max(...r.tru.map((x) => Math.hypot(...x)))).toFixed(0), weightMin: Math.min(...r.wgt.slice(120)), weightEnd: r.wgt.at(-1), eyeStepCm: +(step * 100).toFixed(1), eyeJerkCm: +(jerk * 100).toFixed(1), took: r.took, asked: r.asked }));
console.log(log.filter((l) => !/404/.test(l)).slice(0, 5).join('\n').slice(0, 1500));
await close();
