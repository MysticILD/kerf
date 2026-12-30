import { launch } from './browser.mjs';
const { page, log, close } = await launch();
const jobs = [[1, 4, 40, 'bang'], [0, 2, 30, 'asitwas'], [2, 4, 12, 'demon']];
await page.screenshot({ path: 'shots/songs.png' });
for (const [i, d, t, n] of jobs) {
  await page.evaluate((i, d, t) => { kerf.pick(kerf.list[i]); kerf.setDiff(kerf.song.diffs[d]); const g = kerf.go.bind(kerf); kerf.go = function () { this.from = t - 5; this.game.reset(t - 5); g(); }; kerf.play({ watch: true }); }, i, d, t);
  await page.waitForFunction('kerf.state === "playing"', { timeout: 60000 });
  await page.waitForFunction(`kerf.t > ${t}`, { timeout: 60000 }); await page.screenshot({ path: `shots/${n}-a.png` });
  await page.waitForFunction(`kerf.t > ${t + 1.3}`, { timeout: 60000 }); await page.screenshot({ path: `shots/${n}-b.png` });
  console.log(n, await page.evaluate(() => { const r = { kind: kerf.stage.own, lights: kerf.chart.lights.length, level: [...kerf.stage.level], tally: kerf.game.tally }; delete kerf.go; kerf.leave(); return JSON.stringify(r); }));
}
console.log(log.join('\n')); await close();
