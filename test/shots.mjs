import { launch } from './browser.mjs';
const { page, log, close } = await launch();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(800); await page.screenshot({ path: 'shots/songs.png' });
await page.evaluate(() => kerf.show('settings')); await wait(400); await page.screenshot({ path: 'shots/settings.png' });
await page.evaluate(() => kerf.openKeys()); await wait(400); await page.screenshot({ path: 'shots/keys.png' });
await page.evaluate(() => { kerf.show('songs'); kerf.pick(kerf.list[1]); kerf.setDiff(kerf.song.diffs[4]); kerf.play({ watch: true }); });
await page.waitForFunction('kerf.state === "playing"', { timeout: 60000 });
for (const t of [3, 8, 14.2]) { await page.waitForFunction(`kerf.t > ${t}`, { timeout: 60000 }); await page.screenshot({ path: `shots/play-${t}.png` }); }
console.log(await page.evaluate(() => { const s = kerf.stats; const n = Math.min(4096, s.frames); const a = [...s.js.slice(0, n)].sort((x, y) => x - y); return { frames: s.frames, js50: a[n >> 1], js95: a[(n * .95) | 0], max: a[n - 1], tally: kerf.game.tally, calls: kerf.renderer.info.render.calls, tris: kerf.renderer.info.render.triangles, lat: kerf.audio.latency }; }));
console.log(log.join('\n')); await close();
