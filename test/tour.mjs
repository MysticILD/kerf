// Pictures of every screen and of the rarer things in a chart.
import { launch } from './browser.mjs';
import './tour-songs.mjs';
const { page, log, close } = await launch();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = (n) => page.screenshot({ path: `shots/${n}.png` });
const jobs = process.argv.slice(2);
if (!jobs.length || jobs.includes('screens')) {
  await wait(300); await shot('t-songs');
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
  console.log(n, await page.evaluate(() => JSON.stringify([kerf.message, kerf.t, kerf.game?.tally.cut, kerf.hall.own])));
  await page.evaluate(() => kerf.leave());
};
if (!jobs.length || jobs.includes('play')) {
  await play('Bad', 0, +(jobs[1] || 60), 't-arcs');
  await play('Angel', 2, +(jobs[2] || 40), 't-v4');
  await play('were', 1, +(jobs[3] || 61), 't-bombs');
}
const err = log.filter((l) => !/404/.test(l)); if (err.length) console.log(err.slice(0, 6).join('\n'));
await close();
