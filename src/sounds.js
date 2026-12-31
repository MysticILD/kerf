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
    air: [level(fill(rate, 2.7, () => noise()), 0.9)], // what a blade moves, see Audio.air
    tick: [level(fill(rate, 0.05, (t) => (Math.sin(TAU * 1900 * t) + 0.5 * noise()) * Math.exp(-t * 160)), 0.9)],
  };
}

// How a hit sounds depends on how the block was hit.
// power: 0 for the weakest cut there is, 1 for a full swing. centre: 0 at the edge of the block, 1 through its middle.
export function shapeOf(power, centre = 0.8) {
  const p = Math.min(1, Math.max(0, power));
  const edge = 1 - Math.min(1, Math.max(0, centre));
  return {
    // Every cut has to be heard over the song, so what a weak one lacks most is not loudness but the rest.
    gain: 10 ** ((-0.5 + 3.5 * p - 1.5 * edge) / 20),
    top: 3400 * 2 ** (2.5 * p), // Hz, where its treble ends
    low: -8 + 11 * p - 6 * edge, // dB, how much rumble it has
    rate: 0.88 + 0.22 * p,
    rings: 0.06 + 0.44 * p ** 1.5, // seconds until it starts to die away
    fade: 0.03 + 0.1 * p,
  };
}

// What the notes around it do to a hit. since, left: seconds to the hits before and after. busy: hits per second
// lately. A run should tick along with the music, not drown it, and never turn into one long hiss.
export function hitOf(pair, since, left, busy) {
  const room = Math.min(1, Math.max(0, (Math.min(since, left) - 0.1) / 0.3));
  const crowd = Math.min(1, Math.max(0, (busy - 2.5) / 5));
  return {
    gain: (pair ? 0.85 : 1) * (0.88 + 0.12 * room) * (1 - 0.12 * crowd), // two at once are two sounds
    until: left < 0.6 ? Math.max(0.04, left * 0.45) : 9,
    fade: Math.max(0.025, Math.min(0.12, left * 0.33)),
  };
}

/** Hits per second, as an ear would count them: the last two seconds matter most. */
export const crowd = (busy, since) => busy * Math.exp(-since / 2) + 0.5;
