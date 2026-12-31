// Records what the game sends to the speakers while a chart plays whose song is one click per block,
// then measures how far each hit sound lands from its click.
import { launch, extra, doc } from './browser.mjs';
import { zipSync, strToU8 } from 'fflate';

const rate = 44100;
const beats = 40, bpm = 120;
const secs = (beats / bpm) * 60 + 4;
const pcm = new Int16Array(rate * secs);
for (let b = 4; b < beats; b++) { const i = Math.round(((b * 60) / bpm) * rate); for (let k = 0; k < 60; k++) pcm[i + k] = 20000 * (k % 8 < 4 ? 1 : -1); }
const wav = new Uint8Array(44 + pcm.length * 2); const dv = new DataView(wav.buffer);
const str = (o, s) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
str(0, 'RIFF'); dv.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); str(36, 'data'); dv.setUint32(40, pcm.length * 2, true); new Uint8Array(wav.buffer, 44).set(new Uint8Array(pcm.buffer));
const notes = Array.from({ length: beats - 4 }, (_, i) => ({ _time: i + 4, _lineIndex: 1 + (i % 2), _lineLayer: 0, _type: i % 2, _cutDirection: (i >> 1) % 2 ? 0 : 1 }));
const info = { _version: '2.0.0', _songName: 'Clicks', _songAuthorName: '', _levelAuthorName: 'test', _beatsPerMinute: bpm, _songFilename: 'c.egg', _difficultyBeatmapSets: [{ _beatmapCharacteristicName: 'Standard', _difficultyBeatmaps: [{ _difficulty: 'Easy', _beatmapFilename: 'e.dat', _noteJumpMovementSpeed: 12, _noteJumpStartBeatOffset: 0 }] }] };
const d = doc(['c', '', 'Clicks', '', 'test', bpm, secs, [['Easy', 12, notes.length, 2]]], 8);
extra.push({ doc: d, zip: zipSync({ 'Info.dat': strToU8(JSON.stringify(info)), 'e.dat': strToU8(JSON.stringify({ _version: '2.2.0', _notes: notes, _obstacles: [], _events: [] })), 'c.egg': wav }) });

const { page, log, close } = await launch({ width: 320, height: 240 });
const latency = +(process.argv[2] || 0);
const early = +(process.argv[3] || 0); // seconds the bot swings ahead of the beat
await page.evaluate(async (latency, early) => {
  await kerf.audio.wake();
  const a = kerf.audio;
  kerf.noAir = true; // only the hits, or the swing before them would be taken for one
  if (latency) a.measureLatency = function () { this.latency = latency; };
  const c = a.ctx;
  const m = c.createChannelMerger(2);
  a.music.connect(m, 0, 0); a.out.connect(m, 0, 1);
  const sp = c.createScriptProcessor(4096, 2, 1);
  window.rec = [[], []];
  sp.onaudioprocess = (e) => { for (const k of [0, 1]) rec[k].push(e.inputBuffer.getChannelData(k).slice()); };
  m.connect(sp); sp.connect(c.destination);
  kerf.pick(kerf.list.find((s) => s.title === 'Clicks'));
  const r = kerf.renderer.render.bind(kerf.renderer); let n = 0; kerf.renderer.render = (x, y) => { if (n++ % 10 === 0) r(x, y); };
  await kerf.play({ watch: true });
  // The first half of the song is played with small swings, the second with full ones.
  const pose = kerf.bot.pose.bind(kerf.bot);
  kerf.bot.pose = (h, t) => {
    const p = pose(h, t + early);
    if (t > 10.2) return p;
    const d = [(p[3] - p[0]) * 0.35, (p[4] - p[1]) * 0.35, (p[5] - p[2]) * 0.35 - 0.65], m = Math.hypot(...d);
    for (let i = 0; i < 3; i++) p[3 + i] = p[i] + d[i] / m;
    return p;
  };
  window.hits = [];
  const hit = a.hit.bind(a); a.hit = (o) => { const h = hit(o); hits.push(h); return h; };
}, latency, early);
await page.waitForFunction('kerf.t > 18.5 || kerf.state !== "playing"', { timeout: 40000 });
const out = await page.evaluate(() => {
  const on = (ch, line = 0.03) => { const res = []; let i = 0, last = -1e9; for (const b of rec[ch]) for (const v of b) { if (Math.abs(v) > line && i - last > 16000) { res.push(i); last = i; } else if (Math.abs(v) > line && i - last <= 16000) { /* same sound */ } i++; } return res; };
  // Quiet sounds cross a line later than loud ones, so each is measured by its own loudness.
  const all = rec[1].flatMap((b) => [...b]);
  const b = on(1, 0.012).map((i) => { let top = 0; for (let k = i; k < i + 1500; k++) top = Math.max(top, Math.abs(all[k] || 0)); let k = Math.max(0, i - 900); while (Math.abs(all[k]) < top * 0.12) k++; return k; });
  return { a: on(0), b, rate: kerf.audio.ctx.sampleRate, tally: kerf.game.tally, hits: hits.map((h) => [h.o.t, h.power]), loud: (() => { return hits.length ? b.map((i) => { let e = 0; for (let k = i; k < i + 9000; k++) e += (all[k] || 0) ** 2; return 10 * Math.log10(e / 9000); }) : []; })(), lead: kerf.audio.lead };
});
const diffs = out.b.map((x) => { let best = 1e9; for (const y of out.a) if (Math.abs(x - y) < Math.abs(best)) best = x - y; return (best / out.rate) * 1000; });
if (process.env.EACH) console.log(diffs.map((x) => x.toFixed(1)).join(' '));
diffs.sort((x, y) => x - y);
console.log(`latency ${latency * 1000} ms, swings ${early * 1000} ms early: ${out.a.length} clicks, ${out.b.length} hit sounds, cut ${out.tally.cut}, off by ms: min ${diffs[0]?.toFixed(1)} median ${diffs[diffs.length >> 1]?.toFixed(1)} max ${diffs.at(-1)?.toFixed(1)}`);
const mid = (a) => [...a].sort((x, y) => x - y)[a.length >> 1] ?? 0;
const half = (a) => [mid(a.slice(0, 11)), mid(a.slice(-11))];
const [weak, full] = half(out.hits.map((h) => h[1])), [quiet, loud] = half(out.loud);
console.log(`small swings: power ${weak.toFixed(2)}, ${quiet.toFixed(1)} dB; full swings: power ${full.toFixed(2)}, ${loud.toFixed(1)} dB`);
if (log.filter((l) => !/404|deprec/i.test(l)).length) console.log(log);
await close();
