// The hit sounds: each kind loads and sounds, a file of the player's own is lined up, kept and found again.
import { launch } from './browser.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
let bad = 0; const ok = (w, v, m = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'BAD ', w, m); };
const { page, log, close } = await launch({ width: 400, height: 300 });
const kinds = await page.evaluate(async () => { const o = {}; await kerf.audio.wake(); for (const k of ['slice', 'snap', 'spark']) { kerf.settings.hit = k; await kerf.loadHit(); const c = kerf.audio.hits.cut; o[k] = [c.length, c[0].buffer.numberOfChannels, +c[0].buffer.duration.toFixed(2)]; } return o; });
ok('three kinds, ten or five of each, in stereo', Object.values(kinds).every(([n, c]) => (n === 5 || n === 10) && c === 2), JSON.stringify(kinds));
// Like the ones made for Beat Saber: a swing first, the hit after 185 ms
const R = 44100, pcm = new Int16Array(R * 0.6); for (let i = 0; i < pcm.length; i++) { const t = i / R - 0.185; pcm[i] = (t < 0 ? 900 * (1 + t / 0.185) : 9000 * Math.exp(-t * 30)) * (Math.random() * 2 - 1); }
const w = Buffer.alloc(44 + pcm.length * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + pcm.length * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(R, 24); w.writeUInt32LE(R * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(pcm.length * 2, 40); Buffer.from(pcm.buffer).copy(w, 44);
const own = await page.evaluate(async (b) => { const f = new File([Uint8Array.from(atob(b), (c) => c.charCodeAt(0))], 'My hit.wav', { type: 'audio/wav' }); const e = await kerf.openHit(f); const h = kerf.audio.hits.cut[0]; return { e, kind: kerf.settings.hit, name: kerf.settings.hitName, lead: h.lead, gain: h.gain, dur: h.buffer.duration }; }, w.toString('base64'));
ok('own file taken, hit found', !own.e && own.kind === 'own' && own.name === 'My hit' && Math.abs(own.lead - 0.06) < 0.004 && own.dur > 0.4, JSON.stringify(own));
const wrong = await page.evaluate(() => kerf.openHit(new File(['nope'], 'x.txt'))); ok('something else is turned down', /can't play/.test(wrong || ''), wrong);
await page.reload(); await page.waitForFunction('window.kerf && kerf.audio.hits.cut');
ok('and is still there next time', await page.evaluate(() => kerf.audio.hits.cut.length === 1 && Math.abs(kerf.audio.hits.cut[0].lead - 0.06) < 0.004));
const e = log.filter((l) => /ERROR/.test(l)); ok('no errors', !e.length, e[0]); await close(); void readFileSync; void writeFileSync; process.exit(bad ? 1 : 0);
