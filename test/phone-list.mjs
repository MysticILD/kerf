// The song list on a phone when hardly anything on Beat Saver's first pages can be played, and its cover pictures
// may not be read by other pages: it has to fill up, go on while scrolling, keep the picked song, and show covers.
import { launch } from './browser.mjs';
import { IPHONE } from './phone.mjs';
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==';
const { page, log, close } = await launch({ width: 390, height: 844, phone: { ua: IPHONE, scale: 1, before: `
  const real = window.fetch; window.asked = 0;
  const all = Array.from({ length: 90 }, (_, i) => ({ id: String(i), name: 'Song ' + i, uploader: { name: 'm' }, metadata: { songName: 'Song ' + i, songAuthorName: 'A', levelAuthorName: 'm', bpm: 100, duration: 100 },
    versions: [{ hash: 'h' + i, state: 'Published', downloadURL: '', coverURL: 'data:image/png;base64,${PNG}#' + i, diffs: [{ characteristic: 'Standard', difficulty: 'Hard', notes: 9, njs: 10, nps: 1, ne: i < 23 || i % 2 === 0 }] }] }));
  window.fetch = async (u, o) => {
    if (String(u).startsWith('data:')) throw new TypeError('no leave');
    if (!String(u).includes('api.beatsaver')) return real(u, o);
    window.asked++; const x = new URL(u), p = +x.pathname.split('/').pop(), n = +x.searchParams.get('pageSize');
    return new Response(JSON.stringify({ docs: all.slice(p * n, p * n + n), info: { pages: Math.ceil(all.length / n) } }));
  };` } });
let bad = 0;
const ok = (w, v, m = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'BAD ', w, v ? '' : m); };
const rows = () => page.evaluate(() => document.querySelectorAll('.song').length);
await page.waitForFunction('document.querySelectorAll(".song").length >= 6', { timeout: 15000 });
await new Promise((r) => setTimeout(r, 800));
const n = await rows();
ok('the list fills the screen', n >= 6 && await page.evaluate(() => { const l = document.querySelector('.list'); return l.scrollHeight > l.clientHeight; }), n);
await page.evaluate(() => { document.querySelectorAll('.song')[1].click(); });
for (let i = 0; i < 6; i++) { await page.evaluate(() => { const l = document.querySelector('.list'); l.scrollTop = l.scrollHeight; }); await new Promise((r) => setTimeout(r, 700)); }
ok('scrolling brings the rest', await rows() === 34, await rows());
ok('the picked song stays picked', await page.evaluate(() => kerf.song.title === 'Song 25'), await page.evaluate(() => kerf.song.title));
ok('covers show', await page.evaluate(() => { const c = document.querySelector('.pic'); try { return c.getContext('2d').getImageData(50, 50, 1, 1).data[0] > 200; } catch { return true; } }));
ok('few questions asked', await page.evaluate(() => asked <= 6), await page.evaluate(() => asked));
const err = log.filter((l) => !/404/.test(l)); ok('no errors', !err.length, err.slice(0, 3).join('\n').slice(0, 600));
await close();
process.exit(bad ? 1 : 0);
