// Pictures of every screen and of the rarer things in a chart.
import { launch } from './browser.mjs';
import './tour-songs.mjs';
const { page, log, close } = await launch();
const look = process.env.LOOK || 'hall';
await page.evaluate((l) => { kerf.settings.look = l; kerf.setLook(); }, look);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Frames are drawn by hand here: drawing without pause is slow without a graphics card.
const hold = jobs => jobs.includes('screens');
const shot = async (n) => { if (hold(jobs)) await page.evaluate(() => { kerf.renderer.setAnimationLoop(null); let t = performance.now(); for (let i = 0; i < 40; i++) { const r = kerf.renderer.render; if (i < 39) kerf.renderer.render = () => {}; kerf.frame(t += 30, null); kerf.renderer.render = r; } }); await page.screenshot({ path: `shots/${look}-${n}.png` }); };
const jobs = process.argv.slice(2);
if (!jobs.length || jobs.includes('screens')) {
  await page.evaluate(() => kerf.stage.place.ready); await wait(1500); await shot('t-songs');
  await page.evaluate(() => kerf.show('settings')); await wait(300); await shot('t-settings'); await page.evaluate(() => kerf.show('songs'));
  await page.evaluate(() => kerf.openKeys()); await page.keyboard.type('bad'); await wait(300); await shot('t-keys');
  await page.keyboard.press('Enter'); await wait(500); await shot('t-search');
  await page.evaluate(() => kerf.search('zzz')); await wait(500); await shot('t-none');
  await page.evaluate(() => kerf.show('sync')); await wait(300); await shot('t-sync');
  await page.evaluate(() => {
    kerf.search('');
    kerf.game = null; kerf.diff = kerf.song.diffs[0];
    kerf.result = { failed: false, score: 361205, percent: 0.874, rank: 'S', cut: 470, total: 485, miss: 11, bad: 4, bomb: 0, maxCombo: 214, full: false, pre: 0.94, post: 0.83, acc: 10.4, swingN: 400, early: -0.031, timeN: 470, newBest: true };
    kerf.state = 'results'; kerf.show('results');
  }); await wait(300); await shot('t-results');
  await page.evaluate(() => { kerf.state = 'paused'; kerf.show('pause'); }); await wait(300); await shot('t-pause');
}
const play = async (title, d, t, n) => {
  await page.evaluate((title, d, t) => { kerf.pick(kerf.list.find((s) => s.title.startsWith(title))); kerf.setDiff(kerf.song.diffs[d]); const g = kerf.go.bind(kerf); kerf.go = function () { delete this.go; this.from = t - 3; this.game.reset(t - 3); g(); }; kerf.play({ watch: true }); }, title, d, t);
  await page.waitForFunction('kerf.state === "playing" || kerf.message', { timeout: 30000 });
  for (let i = 0; i < 2; i++) { await page.waitForFunction(`kerf.t > ${t + i * 0.5}`, { timeout: 30000 }); await shot(`${n}-${i}`); }
  console.log(n, await page.evaluate(() => JSON.stringify([kerf.message, kerf.t, kerf.game?.tally.cut, kerf.stage.own])));
  await page.evaluate(() => kerf.leave());
};
if (!jobs.length || jobs.includes('play')) {
  await play('Bad', 0, +(jobs[1] || 60), 't-arcs');
  await play('Angel', 2, +(jobs[2] || 40), 't-v4');
  await play('were', 1, +(jobs[3] || 61), 't-bombs');
}
const err = log.filter((l) => !/404/.test(l)); if (err.length) console.log(err.slice(0, 6).join('\n'));
await close();
