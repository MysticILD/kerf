// The sound of a cut: one of the game's own three, or a file the player picked, which stays on this device.
import { shelf } from './beatsaver.js';

export const HITS = { slice: 'Slice', snap: 'Snap', spark: 'Spark', own: 'Your own' };
const COUNT = { slice: 10, snap: 5, spark: 5 }; // so that a fast run isn't one sound over and over
// The number after the ? in the address goes up when the files change, so that nobody keeps hearing old ones.
const LEAD = 0.006; // where the hit is in the game's own files, seconds
const KEY = 'own-hit';

// Decoding doesn't need sound to be allowed yet, playing does.
const decode = (bytes) => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 1, 44100).decodeAudioData(bytes);

export async function loadHits(kind) {
  if (kind === 'own') {
    const bytes = await shelf.zip(KEY);
    if (bytes) return [await fit(bytes)];
    kind = 'slice';
  }
  return Promise.all(Array.from({ length: COUNT[kind] }, async (_, i) => {
    const r = await fetch(new URL(`hits/${kind}${i + 1}.wav?4`, document.baseURI));
    if (!r.ok) throw new Error(`No hit sound: ${r.status}`);
    return { buffer: await decode(await r.arrayBuffer()), lead: LEAD, gain: 1 };
  }));
}

/** Checks and keeps a file. Throws words for the player when it can't be used. */
export async function keepHit(file) {
  if (file.size > 12e6) throw new Error('That file is too big for a hit sound. Pick a short one.');
  const bytes = new Uint8Array(await file.arrayBuffer());
  const hit = await fit(bytes).catch(() => { throw new Error("This browser can't play that file. Try a WAV or an MP3."); });
  await shelf.keep(KEY, bytes);
  return hit;
}

// Finds the hit in somebody's file. Some start with it, others have a swing first, as sounds made for Beat Saber do,
// so what counts is where it gets loud. Then it's made as loud as the game's own.
async function fit(bytes) {
  const b = await decode(new Uint8Array(bytes).slice().buffer);
  const rate = b.sampleRate;
  const all = Array.from({ length: b.numberOfChannels }, (_, c) => b.getChannelData(c));
  const step = Math.round(rate / 1000);
  const loud = [];
  for (let i = 0; i + step <= Math.min(b.length, rate * 20); i += step) {
    let s = 0;
    for (const d of all) for (let k = i; k < i + step; k++) s += d[k] * d[k];
    loud.push(Math.sqrt(s / step / all.length));
  }
  const top = Math.max(...loud);
  if (!(top > 1e-4)) throw new Error('silent');
  const at = loud.findIndex((x) => x > top * 0.3);
  const from = Math.max(0, at - 60) * step;
  const part = loud.slice(at, at + 150);
  const mean = Math.sqrt(part.reduce((s, x) => s + x * x, 0) / part.length);
  const n = Math.min(b.length - from, Math.round(rate * 1.6));
  const cut = new AudioBuffer({ length: n, numberOfChannels: Math.min(2, all.length), sampleRate: rate });
  for (let c = 0; c < cut.numberOfChannels; c++) {
    const d = all[c].slice(from, from + n);
    const fade = Math.min(n, Math.round(rate * 0.1));
    if (from + n < b.length) for (let i = 0; i < fade; i++) d[n - 1 - i] *= i / fade;
    cut.copyToChannel(d, c);
  }
  return { buffer: cut, lead: (at * step - from) / rate, gain: Math.min(3, 0.14 / mean) };
}
