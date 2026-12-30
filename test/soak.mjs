// Plays whole charts through the full game, view code included, at 72 frames a second without drawing,
// and reports anything that throws. node test/soak.mjs [part] [parts]
import { launch } from './browser.mjs';
import './tour-songs.mjs';
const [part, parts] = [+(process.argv[2] || 0), +(process.argv[3] || 1)];
const { page, log, close } = await launch({ width: 200, height: 160 });
await page.waitForFunction('kerf.list.length');
await page.evaluate((l) => { kerf.settings.look = l; kerf.setLook(); }, part % 2 ? 'shore' : 'hall');
const jobs = (await page.evaluate(() => kerf.list.flatMap((s, i) => s.diffs.map((_, d) => [i, d])))).filter((_, i) => i % parts === part);
const until = Date.now() + 52000;
let left = 0;
for (const [i, d] of jobs) {
  if (Date.now() > until) { left++; continue; }
  await page.evaluate((i, d) => {
    const k = kerf;
    window.draw ??= k.renderer.render.bind(k.renderer);
    k.renderer.render = () => {}; k.renderer.setAnimationLoop(null);
    k.leave(); k.pick(k.list[i]); k.setDiff(k.song.diffs[d]); k.play({ watch: true });
  }, i, d);
  await page.waitForFunction('kerf.state === "playing" || kerf.message', { timeout: 20000 });
  const r = await page.evaluate(() => {
    const k = kerf; const name = `${k.song.title.slice(0, 22)} / ${k.diff.name ?? k.diff.difficulty ?? ''}`;
    if (k.message) return `${name}: ${k.message}`;
    let v = k.t; k.audio.songTime = () => v; const g = k.game; const total = k.chart.objects.length; const js = []; let err = '';
    const n = Math.ceil((k.chart.last + 1.5 - v) * 72);
    for (let i = 0; i < n && k.state === 'playing'; i++) {
      v += 1 / 72; const a = performance.now();
      try { k.frame(1e6 + v * 1000, null); } catch (e) { err ||= `${e} ${e.stack.split('\n')[1]}`; }
      js.push(performance.now() - a);
    }
    js.sort((a, b) => a - b); const q = (p) => js[Math.floor((js.length - 1) * p)].toFixed(2);
    delete k.audio.songTime;
    return `${name}: ${g.tally.cut}/${total} bad ${g.tally.bad} miss ${g.tally.miss} bomb ${g.tally.bomb} | ${js.length} frames, ms ${q(0.5)} / ${q(0.95)} / ${q(0.999)} / ${q(1)} ${err && `ERROR ${err}`}`;
  });
  console.log(r);
}
if (left) console.log(`part ${part}: ${left} not reached`);
const err = log.filter((l) => !/404/.test(l)); if (err.length) console.log(err.slice(0, 4).join('\n'));
await close();
