// Every sound of the game, worked out from scratch as numbers when the game starts. No recordings.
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

  // A blade through a block, in three parts that melt into one: the edge, a short "sh" that falls as the blade goes
  // through; the block, a stiff bar that knocks where even a phone's speaker still has some weight, 400 to 2000 Hz;
  // and the blow under it, for headphones and headsets. All of it is over before the next block of a stream.
  const cut = (n, p) => {
    const noise = dice(77 + n * 13);
    const s2 = { lp: 0, bp: 0 };
    const ph = [0, 0, 0, 0, 0];
    let soft = 0, softer = 0;
    const top = 1 - Math.exp((-TAU * 5200) / rate);
    const d = fill(rate, 0.2, (t, s) => {
      // Noise without its top octave, which is what makes a hit sound like static
      soft += (noise() - soft) * top;
      softer += (soft - softer) * top;
      const x = softer;
      const edge = x * Math.exp(-t * 1500) * 0.9
        + band(s, x, (2500 + 4300 * Math.exp(-t * 38)) * p, 0.9) * (1 - Math.exp(-t * 1100)) * Math.exp(-t * 44) * 2.9
        + band(s2, x, 3350 * p, 7) * Math.exp(-t * 58) * 0.4;
      const bend = 1 + 0.42 * Math.exp(-t * 130);
      let bar = 0;
      [[455, 30, 0.7], [728, 40, 0.6], [1190, 52, 0.5], [1910, 78, 0.34]].forEach(([f, fall, a], i) => {
        ph[i] += (TAU * f * p * bend) / rate;
        bar += Math.sin(ph[i]) * Math.exp(-t * fall) * a;
      });
      ph[4] += (TAU * (92 + 120 * Math.exp(-t * 48)) * p) / rate;
      const blow = Math.sin(ph[4]) * Math.exp(-t * 28) * 0.6;
      return Math.tanh((edge + bar * 0.8 + blow) * 1.1);
    });
    // The hall answers, quietly.
    let dull = 0;
    const wet = new Float32Array(d.length);
    for (let i = 0; i < d.length; i++) {
      for (const [ms, a] of [[13, 0.13], [21, 0.1], [34, 0.07]]) { const j = i - Math.round((ms * rate) / 1000); if (j >= 0) wet[i] += d[j] * a; }
      dull += (wet[i] - dull) * 0.35;
      const t = i / rate;
      d[i] = (d[i] + dull) * Math.min(1, (0.2 - t) / 0.05);
    }
    return level(d, 0.9);
  };

  const noise = dice(5);
  return {
    cut: [1, 1.035, 0.97, 1.015, 0.985, 1.05].map((p, n) => cut(n, p)),
    link: [1, 1.07, 0.95].map((p) => {
      let a = 0, soft = 0;
      const top = 1 - Math.exp((-TAU * 6500) / rate);
      return level(fill(rate, 0.08, (t, s) => {
        soft += (noise() - soft) * top;
        a += (TAU * 1190 * p * (1 + 0.4 * Math.exp(-t * 160))) / rate;
        return band(s, soft, 4200 * p, 1) * (1 - Math.exp(-t * 1500)) * Math.exp(-t * 80) * 1.6 + Math.sin(a) * Math.exp(-t * 75) * 0.35;
      }), 0.9);
    }),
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

// How a cut sounds: heavier for two blocks at once, a little higher on the way up than on the way down, and
// lighter in a fast run, where one hit after the other would add up to noise.
export function hitOf(o, gap, pair, loose = 1) {
  const up = o.dot ? 0 : -Math.cos(((o.angle || 0) * Math.PI) / 180); // 0 points down
  return {
    gain: 0.6 * (0.68 + 0.32 * Math.min(1, Math.max(0, (gap - 0.09) / 0.24))) * (pair ? 1.14 : 1),
    rate: loose * (pair ? 0.94 : 1 + 0.035 * up + (o.c ? 0.012 : -0.012)),
  };
}
