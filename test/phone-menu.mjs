// The menu by touch, and the ways a phone can say no: starts by slicing the block, plays with two fingers at once,
// turns the phone over in the middle of a song, learns to lean, refuses the sensors.
import { openPhone, SIZES } from './phone.mjs';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
const ok = (what, v, more = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'BAD ', what, more); };
async function start(opt = {}) {
  const p = await openPhone('tall', { scale: 1, before: `
    window.sent = []; navigator.vibrate = (ms) => { window.sent.push(ms); return true; };
    window.DeviceOrientationEvent.requestPermission = async () => '${opt.no ? 'denied' : 'granted'}';
    navigator.mediaDevices.getUserMedia = async () => { window.camAsked = 1; throw new Error('no camera is ever asked for'); };` });
  await p.page.evaluate(() => { kerf.settings.noFail = true; kerf.settings.move = 'lean'; window.held = [70, 0]; kerf.renderer.setPixelRatio(0.3); setInterval(() => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 5, beta: held[0], gamma: held[1] })), 16); return kerf.stage.place.ready; });
  await p.page.waitForFunction('kerf.list.length >= 3');
  await wait(400);
  return p;
}
const T = (page, type, pts) => page.evaluate((type, pts) => {
  const el = document.getElementById('view');
  const ts = pts.map(([id, x, y]) => new Touch({ identifier: id, target: el, clientX: x, clientY: y }));
  const e = new TouchEvent(type, { changedTouches: ts, touches: ts, bubbles: true, cancelable: true }); el.dispatchEvent(e); return e.defaultPrevented;
}, type, pts);
const part = process.argv[2] || '12';
const block = (page) => page.evaluate(() => { const o = {}; kerf.phone.point(...kerf.offer.block.pos, o); return [o.x, o.y]; });
if (part.includes('1')) {
  const { page, log, close } = await start();
  await page.tap('.song:nth-child(3)'); ok('a tap picks a song', await page.evaluate(() => kerf.song === kerf.list[2]));
  await page.tap('.diffs .word:last-child'); ok('and how hard', await page.evaluate(() => kerf.diff.name === 'ExpertPlus'));
  const [x, y] = await block(page);
  await T(page, 'touchstart', [[1, x - 90, y - 60]]);
  for (let i = 0; i < 9; i++) { await T(page, 'touchmove', [[1, x - 90 + i * 22, y - 60 + i * 15]]); await wait(8); }
  await T(page, 'touchend', [[1, x + 90, y + 60]]);
  ok('a swipe through the block starts it', await page.evaluate(() => kerf.offer.gone > 0 || kerf.phone.screens.asking || kerf.load));
  ok('with a knock', await page.evaluate(() => sent.length > 0));
  await page.waitForFunction('kerf.phone.screens.asking', { timeout: 15000 }); await wait(200);
  await page.tap('.acts .word:first-child');
  // The first time there's something to try
  await wait(500);
  if (process.env.SHOT) await page.screenshot({ path: 'shots/p-lean.png' });
  const task = () => page.evaluate(() => document.querySelector('.task')?.textContent);
  const lean = async (b, g) => { await page.evaluate((b, g) => { held = [b, g]; }, b, g); await wait(900); };
  ok('asks for a lean to the left', await task() === 'Lean left', await task());
  await lean(66, -47); ok('sees it', await task() === 'Now right', await task());
  if (process.env.SHOT) await page.screenshot({ path: 'shots/p-lean2.png' });
  await lean(70, 0); await lean(66, 47); ok('and one to the right', /Tip/.test(await task()), await task());
  await lean(70, 0); await lean(45, 0); ok('and a duck', /all of it/.test(await task()), await task());
  await lean(70, 0);
  await page.tap('.acts .word');
  await page.waitForFunction('kerf.state === "playing"', { timeout: 20000 });
  ok('leaning counts, no camera', await page.evaluate(() => !!kerf.phone.lean && !window.camAsked && kerf.settings.leant === 1));
  await wait(300);
  ok('touches stay off the page', await T(page, 'touchstart', [[2, 100, 500], [3, 300, 500]]));
  await wait(200);
  ok('two fingers', await page.evaluate(() => kerf.phone.fingers.size === 2 && kerf.game.fingers.length === 2));
  await T(page, 'touchend', [[2, 100, 500], [3, 300, 500]]);
  await page.setViewport({ width: 844, height: 390, deviceScaleFactor: 1, isMobile: true, hasTouch: true, isLandscape: true }); await wait(500);
  ok('turned over, still playing, and the picture stays as it was', await page.evaluate(() => kerf.state === 'playing' && kerf.phone.tall && kerf.phone.turnBy === 270), await page.evaluate(() => [kerf.state, kerf.phone.tall, kerf.phone.turnBy].join()));
  await page.tap('.ingame .word:first-child'); await page.waitForFunction('kerf.state === "paused" && !document.body.classList.contains("out")', { timeout: 6000 }).catch(() => {});
  ok('Pause', await page.evaluate(() => kerf.state === 'paused' && !document.body.classList.contains('out')));
  await page.waitForFunction('kerf.offer.act', { timeout: 6000 });
  await page.evaluate(() => { kerf.t0 = kerf.t; kerf.takeOffer(); }); await page.waitForFunction('kerf.state === "playing" && kerf.t > kerf.t0', { timeout: 15000 }).catch(() => {});
  ok('Resume', await page.evaluate(() => kerf.state === 'playing' && kerf.t > kerf.t0), await page.evaluate(() => JSON.stringify({ s: kerf.state, t: kerf.t, t0: kerf.t0, w: kerf.waiting, g: kerf.offer.gone, act: !!kerf.offer.act })));
  await page.evaluate(() => kerf.pause()); await wait(400);
  await page.evaluate(() => [...document.querySelectorAll('.acts .word')].pop().click()); await page.waitForFunction('kerf.state === "menu"', { timeout: 5000 }).catch(() => {});
  ok('back to the songs', await page.evaluate(() => kerf.state === 'menu'));
  const err = log.filter((l) => !/404/.test(l)); ok('no errors', !err.length, err.slice(0, 3).join('\n').slice(0, 900));
  await close();
}
if (part.includes('3')) {
  // As it comes: nothing asked, nothing that moves, and the way to a full screen for iPhones only
  const { page, log, close } = await start();
  await page.evaluate(() => { kerf.settings.move = 'still'; });
  ok('an iPhone in Safari hears of the Home Screen', await page.evaluate(() => /Full screen/.test(document.querySelector('.top').textContent)));
  await page.evaluate(() => [...document.querySelectorAll('.top .word')].find((b) => b.textContent === 'Full screen').click()); await wait(300);
  ok('in three steps', await page.evaluate(() => document.querySelectorAll('.steps li').length === 3));
  if (process.env.SHOT) await page.screenshot({ path: 'shots/p-home.png' });
  await page.evaluate(() => { kerf.show('settings'); }); await wait(200);
  if (process.env.SHOT) await page.screenshot({ path: 'shots/p-settings.png' });
  await page.evaluate(() => { kerf.show('songs'); kerf.play(); });
  await page.waitForFunction('kerf.state === "playing"', { timeout: 20000 });
  ok('starts without a question', await page.evaluate(() => !kerf.phone.screens.asking && !window.camAsked && !kerf.phone.motion.live));
  await page.waitForFunction('kerf.phone.in === 1', { timeout: 9000 });
  const box = () => page.evaluate(() => kerf.phone.point(0, 1.38, -0.9, {}));
  const a = await box();
  await wait(500);
  ok('the field stays put', await page.evaluate((a) => { const b = kerf.phone.point(0, 1.38, -0.9, {}); return Math.hypot(a.x - b.x, a.y - b.y) < 0.01; }, a));
  await page.evaluate(() => { kerf.settings.move = 'lean'; const m = kerf.phone.motion; m.now = [0, -1, 0]; m.at = 1; m.centre(); m.frame = () => { m.side = 1; m.duck = true; }; }); await wait(1500);
  ok('and also when the eye moves', await page.evaluate((a) => { const b = kerf.phone.point(0, 1.38, -0.9, {}); return kerf.camera.position.x > 0.3 && Math.hypot(a.x - b.x, a.y - b.y) < 0.5; }, a), await page.evaluate(() => kerf.camera.position.x));
  const err = log.filter((l) => !/404/.test(l)); ok('no errors', !err.length, err.slice(0, 3).join('\n').slice(0, 900));
  await close();
}
if (part.includes('4')) {
  const { page, close } = await openPhone('tall', { scale: 1, ua: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36', before: "Object.defineProperty(navigator, 'platform', { get: () => 'Linux armv8l' }); window.full = 0; Element.prototype.requestFullscreen = async function () { window.full++; };" });
  await page.waitForFunction('kerf.list.length >= 3');
  ok('Android hears nothing of a Home Screen', await page.evaluate(() => !/Full screen/.test(document.querySelector('.top').textContent)));
  await page.evaluate(() => { kerf.renderer.setPixelRatio(0.3); kerf.play(); });
  ok('and gets the whole screen when a song starts', await page.evaluate(() => full === 1));
  await close();
}
if (part.includes('2')) {
  const { page, log, close } = await start({ no: true });
  await page.evaluate(() => { kerf.play(); });
  await page.waitForFunction('kerf.phone.screens.asking'); await wait(200);
  await page.tap('.acts .word:first-child'); await wait(300);
  ok('sensors refused: says so', await page.evaluate(() => /motion sensors/.test(document.querySelector('.slab').textContent) && document.querySelectorAll('.acts .word').length === 1));
  if (process.env.SHOT) await page.screenshot({ path: 'shots/p-no.png' });
  await page.tap('.acts .word'); await page.waitForFunction('kerf.state === "playing"', { timeout: 20000 }); await wait(500);
  ok('and plays without', await page.evaluate(() => kerf.phone.lean === null && !kerf.phone.motion.live && kerf.settings.move === 'still'));
  const err = log.filter((l) => !/404/.test(l)); ok('no errors', !err.length, err.slice(0, 3).join('\n').slice(0, 900));
  await close();
}
void SIZES;
process.exit(bad ? 1 : 0);
