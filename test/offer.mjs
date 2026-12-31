// In the headset, the menu is worked with the sabers: aim at a song, then cut the block to play it.
import { openXR } from './xr.mjs';
const { page, log, close } = await openXR({ width: 1200, height: 1000 });
await page.evaluate((l) => { kerf.settings.look = l; kerf.setLook(); return kerf.stage.place.ready; }, process.env.LOOK || 'hall');
await page.waitForSelector('#vr:not([hidden])', { timeout: 15000 });
await page.click('#vr');
await page.waitForFunction('kerf.session && kerf.centred', { timeout: 20000 });
await page.waitForFunction('kerf.list.length >= 3');
const S = { angle: 20, toeIn: 7, reach: 6 };
// A blade held still, pointing at the third song
await page.evaluate((S) => { window.drive = () => { setBlade(0, [-0.35, 0.95, -0.35, -0.6, 1.2, -1.2], S); setBlade(1, [0.3, 1.0, -0.3, 0.2, 1.1, -1.28], S); }; }, S);
await new Promise((r) => setTimeout(r, 2500));
await page.screenshot({ path: 'shots/vr-menu.png' });
console.log(await page.evaluate(() => JSON.stringify({ state: kerf.state, song: kerf.song?.title, block: kerf.offer.block.pos, act: !!kerf.offer.act, head: kerf.head, frames: kerf.stats.frames })));
// A swing down through the block, over 0.12 s of its own clock (frames are slow here, so time is handed out by frame)
await page.evaluate((S) => {
  const frame = kerf.frame, b = kerf.offer.block.pos; let t0 = null, n = 0;
  const h = kerf.offer.block.c;
  window.drive = (time) => {
    n++;
    const k = Math.min(1, Math.max(0, (n - 3) / 9)), a = 0.9 - 1.8 * k;
    const from = [b[0] - 0.05, b[1] + 0.05, b[2] + 0.62];
    setBlade(h, [...from, from[0], from[1] + Math.sin(a), from[2] - Math.cos(a)], S);
  };
}, S);
await page.waitForFunction('kerf.offer.gone > 0 || kerf.state !== "menu"', { timeout: 20000 }).catch(() => {});
await page.screenshot({ path: 'shots/vr-menu-cut.png' });
const playing = await page.waitForFunction('kerf.state === "playing" || kerf.message', { timeout: 25000 }).then(() => true, () => false);
console.log(playing, await page.evaluate(() => JSON.stringify({ state: kerf.state, msg: kerf.message, watching: kerf.watching, load: kerf.load, gone: kerf.offer.gone, act: !!kerf.offer.act, pulses: pulses.length })));
const err = log.filter((l) => !/404/.test(l)); if (err.length) console.log(err.slice(0, 6).join('\n').slice(0, 1500));
await close();
