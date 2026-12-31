// The tracker on a thread of its own, so that a slow picture never holds up the game.
import { Tracker } from './track.js';

let tracker = null;
let ctx = null;
const grey = { d: null, n: 0 };

onmessage = (e) => {
  const m = e.data;
  // The screen was turned: the pictures look different from now on, but the phone hasn't moved.
  if (m.stop) { if (tracker) { const p = [...tracker.p]; tracker.reset(); tracker.p.set(p); } return; }
  const { w, h } = m;
  if (!tracker || tracker.w !== w || tracker.h !== h) {
    const old = tracker;
    // Most phones see about 65 degrees along the long side of the picture. The tracker finds the rest out.
    tracker = new Tracker(w, h, Math.max(w, h) * 0.78);
    if (old) { tracker.p.set(old.p); tracker.f = old.f; }
    grey.d = new Uint8Array(w * h);
  }
  let px = m.px;
  if (m.img) {
    if (!ctx || ctx.canvas.width !== w || ctx.canvas.height !== h) ctx = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
    ctx.drawImage(m.img, 0, 0, w, h);
    m.img.close();
    px = ctx.getImageData(0, 0, w, h).data;
  }
  const d = grey.d;
  for (let i = 0, j = 0; i < d.length; i++, j += 4) d[i] = (px[j] * 77 + px[j + 1] * 150 + px[j + 2] * 29) >> 8;
  const from = performance.now();
  tracker.frame(d, m.R, m.t / 1000);
  postMessage({ p: [...tracker.p], v: [...tracker.v], ok: tracker.ok, t: m.t, ms: performance.now() - from, used: tracker.used });
};
