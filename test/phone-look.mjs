// Pictures of every phone screen, standing and lying.
import { openPhone } from './phone.mjs';
const way = process.argv[2] || 'tall';
const { page, log, close } = await openPhone(way, { scale: 2 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = (n) => page.screenshot({ path: `shots/p-${way}-${n}.png` });
await page.evaluate(() => kerf.stage.place.ready);
await page.waitForFunction('kerf.list.length >= 3');
await wait(1500);
await shot('songs');
await page.evaluate(() => kerf.show('settings')); await wait(500); await shot('settings');
await page.evaluate(() => kerf.show('sync')); await wait(400); await shot('sync');
await page.evaluate(() => { kerf.show('songs'); kerf.play(); }); await wait(900); await shot('ask');
console.log(log.filter((l) => !/404/.test(l)).slice(0, 5).join('\n').slice(0, 1500));
await close();
