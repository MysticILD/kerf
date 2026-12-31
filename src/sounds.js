// The small sounds of the game, worked out as numbers when it starts. The hits are recordings: see tools/make-hits.py.
const TAU = 2 * Math.PI;

// The same dice every time, so that the sounds are the ones that were listened to.
const dice = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2147483648 - 1; };

const fill = (rate, len, fn) => {
  const d = new Float32Array(Math.ceil(len * rate));
  const s = { lp: 0, bp: 0 };
  for (let i = 0; i < d.length; i++) d[i] = fn(i / rate, s);
  return d;
};
const level = (d, to) => {
  let peak = 0;
  for (const x of d) peak = Math.max(peak, Math.abs(x));
  for (let i = 0; i < d.length; i++) d[i] *= to / peak;
  return d;
};

export function sounds(rate) {
  // State-variable band pass, enough to colour noise.
  const band = (s, x, f, q) => {
    const k = 2 * Math.sin((Math.PI * Math.min(f, rate / 6)) / rate);
    s.lp += k * s.bp;
    s.bp += k * (x - s.lp - s.bp / q);
    return s.bp;
  };

  const noise = dice(5);
  return {
    bad: [1, 0.93].map((p) => level(fill(rate, 0.22, (t, s) => (
      Math.sin(TAU * 95 * p * t + 2 * Math.sin(TAU * 141 * t)) * Math.exp(-t * 18) + band(s, noise(), 700, 1) * Math.exp(-t * 40) * 0.8
    )), 0.9)),
    bomb: [level(fill(rate, 0.5, (t, s) => (
      Math.sin(TAU * (48 + 90 * Math.exp(-t * 14)) * t) * Math.exp(-t * 7) + band(s, noise(), 420, 0.8) * Math.exp(-t * 11)
    )), 0.9)],
    tap: [level(fill(rate, 0.03, (t) => Math.sin(TAU * 1500 * t) * Math.exp(-t * 220)), 0.9)],
    tick: [level(fill(rate, 0.05, (t) => (Math.sin(TAU * 1900 * t) + 0.5 * noise()) * Math.exp(-t * 160)), 0.9)],
  };
}

// How a hit sounds. It's heard a thousand times in a song, so it only changes a little from one to the next, and
// steps back when there are many: a run should tick along with the music, not drown it.
// since, left: seconds to the hits before and after. busy: hits per second lately.
export function hitOf(pair, since, left, busy, dice = Math.random()) {
  const room = Math.min(1, Math.max(0, (Math.min(since, left) - 0.1) / 0.3));
  const crowd = Math.min(1, Math.max(0, (busy - 2.5) / 5));
  return {
    gain: (pair ? 1.1 : 1) * (0.8 + 0.2 * room) * (1 - 0.2 * crowd),
    rate: (pair ? 0.95 : 1) * (0.94 + dice * 0.13),
    // It rings out unless another one is coming: then it sinks in time for that, or a fast run would be one long hiss.
    until: left < 0.6 ? Math.max(0.04, left * 0.45) : 0,
    fade: Math.max(0.025, Math.min(0.12, left * 0.33)),
  };
}

/** Hits per second, as an ear would count them: the last two seconds matter most. */
export const crowd = (busy, since) => busy * Math.exp(-since / 2) + 0.5;
