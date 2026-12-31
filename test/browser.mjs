// Opens the built game in a headless browser. Beat Saver is out of reach from here, so its answers
// are played back: same shapes as the live service, with real charts from disk as the downloads.
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { zipSync } from 'fflate';

const REF = process.env.KERF_MAPS || '/home/user/ref/SimSaber';
const MAPS = [
  ['2b69a', '2b69a (As It Was - Taddus)', 'As It Was', 'Harry Styles', 'Taddus', 174, 167, [['Easy', 10, 129, 0.8], ['Normal', 13, 241, 1.5], ['Hard', 15, 494, 3.0]]],
  ['1677a', 'testData/Bang/map', 'Bang!', 'AJR', 'BrightKnight', 140, 170, [['Easy', 11, 275, 1.6], ['Normal', 12, 406, 2.4], ['Hard', 13, 485, 2.9], ['Expert', 15, 552, 3.3], ['ExpertPlus', 18, 735, 4.4]]],
  ['11111', 'testData/motion/map', 'Naughty little demon', '', 'Hoppaw', 125, 30, [['Easy', 12, 21, 0.7], ['Normal', 14, 40, 1.4], ['Hard', 16, 61, 2.2], ['Expert', 17, 77, 2.7], ['ExpertPlus', 19, 135, 4.8]]],
];
const hash = (i) => String(i + 1).repeat(40).slice(0, 40).replace(/1/g, 'a').replace(/2/g, '7').replace(/3/g, 'c');
export const doc = (m, i) => ({
  id: m[0], name: m[2], uploader: { name: m[4] },
  metadata: { bpm: m[5], duration: m[6], songName: m[2], songSubName: '', songAuthorName: m[3], levelAuthorName: m[4] },
  versions: [{ hash: hash(i), state: 'Published', downloadURL: `https://r2cdn.beatsaver.com/${hash(i)}.zip`, coverURL: `https://cfcdn.beatsaver.com/${hash(i)}.jpg`,
    diffs: m[7].map(([n, njs, notes, nps]) => ({ characteristic: 'Standard', difficulty: n, njs, offset: 0, notes, nps, ne: false, me: false })) }],
});
export const extra = [];

export function zipMap(dir) {
  const files = {};
  for (const f of readdirSync(dir)) if (/\.(dat|egg|ogg|jpg|png|json)$/i.test(f)) files[f] = [new Uint8Array(readFileSync(join(dir, f))), { level: 0 }];
  return zipSync(files);
}

export async function launch({ width = 1440, height = 900, xr = false, fps = 0, phone = null } = {}) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
  const server = http.createServer((q, r) => {
    const p = join('dist', q.url === '/' ? 'index.html' : q.url.split('?')[0]);
    if (!existsSync(p)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
    r.end(readFileSync(p));
  }).listen(0);
  const port = server.address().port;
  const browser = await puppeteer.launch({
    executablePath: await chromium.executablePath(), headless: 'shell',
    args: [...chromium.args.filter((a) => !/single-process|no-zygote/.test(a)), '--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--ignore-gpu-blocklist'],
    defaultViewport: { width, height },
  });
  const page = await browser.newPage();
  if (phone) {
    await page.setUserAgent(phone.ua);
    await page.setViewport({ width, height, deviceScaleFactor: phone.scale, isMobile: true, hasTouch: true, isLandscape: width > height });
    if (phone.before) await page.evaluateOnNewDocument(phone.before);
  }
  const log = [];
  page.on('console', (m) => log.push(`${m.type()}: ${m.text()}`));
  page.on('pageerror', (e) => log.push(`ERROR: ${e.stack || e.message}`));
  await page.setRequestInterception(true);
  page.on('request', (q) => {
    const u = new URL(q.url());
    const cors = { 'access-control-allow-origin': '*' };
    if (u.hostname === 'api.beatsaver.com') {
      const all = [...MAPS.map(doc), ...extra.map((e) => e.doc)];
      const s = (u.searchParams.get('q') || '').toLowerCase();
      const docs = all.filter((d) => !s || d.name.toLowerCase().includes(s));
      q.respond({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ docs, info: { pages: 1 } }) });
    } else if (u.hostname === 'r2cdn.beatsaver.com') {
      const h = u.pathname.slice(1, 41);
      const i = MAPS.findIndex((_, k) => hash(k) === h);
      const body = i >= 0 ? zipMap(join(REF, MAPS[i][1])) : extra.find((e) => e.doc.versions[0].hash === h)?.zip;
      if (!body) q.respond({ status: 404, headers: cors });
      else q.respond({ status: 200, headers: { ...cors, 'content-length': String(body.length) }, contentType: 'application/zip', body: Buffer.from(body) });
    } else if (u.hostname === 'cfcdn.beatsaver.com') {
      const i = MAPS.findIndex((_, k) => u.pathname.includes(hash(k)));
      const f = i >= 0 && ['cover.png', 'cover.jpg'].map((n) => join(REF, MAPS[i][1], n)).find(existsSync);
      if (f) q.respond({ status: 200, headers: cors, contentType: 'image/*', body: readFileSync(f) });
      else q.respond({ status: 404, headers: cors });
    } else if (u.hostname.endsWith('beatsaver.com')) q.respond({ status: 404, headers: cors });
    else q.continue();
  });
  if (xr) await page.evaluateOnNewDocument(readFileSync('node_modules/iwer/build/iwer.min.js', 'utf8'));
  if (xr) await page.evaluateOnNewDocument(xr === true ? '' : xr);
  await page.goto(`http://localhost:${port}/`);
  await page.waitForFunction('window.kerf && !window.kerf.busy', { timeout: 60000 });
  return { page, browser, server, log, close: async () => { await browser.close(); server.close(); } };
}
