// Plays charts with two made-up thumbs on a made-up phone: strokes with human-sized errors in time, aim and angle.
// Says how much of a chart such thumbs get, and that perfect ones get nearly everything.
import { loadMap } from './replay-run.js';
import { halfJump } from '../src/core/chart.js';
import { TouchGame, Finger } from '../src/phone/swipes.js';
import { layout, FIT, MID, GLASS } from '../src/phone/layout.js';

const R = `${process.env.KERF_MAPS || '../ref/SimSaber'}/`;
let seed = 7;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());

export function glass(w, h) {
  const l = layout(w, h);
  const focal = l.px * l.back, cy = l.at - (l.high - MID) * l.px;
  return {
    head: null, w, h, kx: l.kx, ky: l.ky,
    point(x, y, z, o) { const far = GLASS + l.back - z; const k = focal / Math.max(0.01, far); o.x = w / 2 + x * k; o.y = cy - (y - l.high) * k; o.z = far; return o; },
    scale: (far) => focal / Math.max(0.05, far),
    plane: () => ({ nx: 1, ny: 0, nz: 0, dx: 0, dy: -1, dz: 0 }),
  };
}
const onGlass = (view, x, y) => view.point(x * view.kx, MID + (y - MID) * view.ky, GLASS, {});

export function run(map, diff, { w = 390, h = 844, time = 0, aim = 0, angle = 0, lift = true, sides = false, touchHz = 60, fps = 60, stroke = 0.11 } = {}) {
  const { info, d, chart } = loadMap(R + map, 'Standard', diff);
  const view = glass(w, h);
  const g = new TouchGame(chart, { njs: d.njs, half: halfJump(d.njs, info.bpm, d.offset), height: 1.8, noFail: true }, view);
  const o = {};
  // Every thumb's strokes: [start, end, from, to]
  const thumbs = [[], []];
  const unit = 0.47 * FIT.size * view.scale(onGlass(view, 0, MID).z);
  for (const n of chart.objects) {
    if (n.kind !== 'note' && n.kind !== 'link') continue;
    if (n.kind === 'link') continue;
    n.state = 0;
    const S = thumbs[n.c];
    const last = S[S.length - 1];
    if (last && n.t - last.t < 0.045) { last.also.push(n); continue; }
    S.push({ t: n.t, n, also: [] });
  }
  const keep = (p) => { p.x = Math.min(w - 6, Math.max(6, p.x)); p.y = Math.min(h - 6, Math.max(6, p.y)); return p; };
  const paths = thumbs.map((S, c) => {
    const pts = [];
    let id = 0;
    for (let i = 0; i < S.length; i++) {
      const { n, also } = S[i];
      const end = also[also.length - 1] || n;
      const p = onGlass(view, n.x, 0.85 + n.topY);
      const q = { ...p };
      if (also.length) { const e = onGlass(view, end.x, 0.85 + end.topY); p.ex = e.x; p.ey = e.y; }
      let a = n.dot && S[i - 1]?.a !== undefined ? S[i - 1].a + Math.PI : (90 - n.angle) * (Math.PI / 180);
      if (also.length) a = Math.atan2(p.ey - q.y, p.ex - q.x);
      if (also.length && !n.dot && Math.cos(a - (90 - n.angle) * (Math.PI / 180)) < 0) { a += Math.PI; [q.x, q.y, p.ex, p.ey] = [p.ex, p.ey, q.x, q.y]; }
      S[i].a = a;
      a += gauss() * angle * (Math.PI / 180);
      const gap = Math.min(S[i + 1] ? S[i + 1].t - n.t : 1, i ? n.t - S[i - 1].t : 1);
      const half = Math.min(stroke, gap * 0.36);
      const L = unit * 1.15;
      const off = gauss() * aim * unit, tt = n.t + gauss() * time;
      const mx = also.length ? (q.x + p.ex) / 2 : q.x, my = also.length ? (q.y + p.ey) / 2 : q.y;
      const LL = also.length ? L + Math.hypot(p.ex - q.x, p.ey - q.y) / 2 : L;
      const ox = mx - Math.sin(a) * off, oy = my + Math.cos(a) * off;
      const free = !i || n.t - S[i - 1].t > 0.3;
      if (free && lift) id++;
      pts.push(keep({ t: tt - half, x: ox - Math.cos(a) * LL, y: oy - Math.sin(a) * LL, id }), keep({ t: tt + half, x: ox + Math.cos(a) * LL, y: oy + Math.sin(a) * LL, id }));
    }
    return { pts, i: 0, f: null, c, id: -1 };
  });
  let touchT = -1;
  const why = {};
  for (let t = -1; t < chart.last + 1.5; t += 1 / fps) {
    for (; touchT <= t; touchT += 1 / touchHz) {
      for (const P of paths) {
        while (P.i < P.pts.length - 1 && P.pts[P.i + 1].t <= touchT) P.i++;
        const a = P.pts[P.i], b = P.pts[P.i + 1];
        if (!a || !b || touchT < a.t || a.id !== b.id) { if (P.f) { P.f.down = false; P.f = null; } continue; }
        const k = (touchT - a.t) / (b.t - a.t || 1);
        if (!P.f) { P.f = new Finger(P.c); if (sides) P.f.only = P.c; g.fingers.push(P.f); }
        P.f.add(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, touchT);
      }
    }
    g.step(t, null, [0, 1.7, 0], t);
    for (const e of g.events) if (e.type === 'bad') why[e.why] = (why[e.why] || 0) + 1;
    g.events.length = 0;
  }
  g.finish();
  const T = g.tally;
  return { n: chart.counts.notes, cut: T.cut, bad: T.bad, miss: T.miss, bomb: T.bomb, pct: +(g.percent * 100).toFixed(1), pre: +(T.preSum / T.swingN * 70).toFixed(0), post: +(T.postSum / T.swingN * 30).toFixed(0), acc: +(T.accSum / T.accN).toFixed(1), why };
}

const ALL = [['2b69a (As It Was - Taddus)', ['Easy', 'Normal', 'Hard']], ['testData/Bang/map', ['Easy', 'Normal', 'Hard', 'Expert', 'ExpertPlus']], ['testData/motion/map', ['Easy', 'Hard', 'ExpertPlus']]];
if (process.argv[1].endsWith('touch.mjs')) {
  for (const [name, o] of [['perfect', {}], ['good thumbs', { time: 0.018, aim: 0.12, angle: 10 }], ['sloppy', { time: 0.035, aim: 0.22, angle: 20 }], ['sloppy, one color each', { time: 0.035, aim: 0.22, angle: 20, sides: true }], ['good, lying', { time: 0.018, aim: 0.12, angle: 10, w: 844, h: 390 }]]) {
    console.log(`\n${name}`);
    for (const [m, ds] of ALL) for (const d of ds) console.log(m.slice(0, 14).padEnd(15), d.padEnd(10), JSON.stringify(run(m, d, o)));
  }
}
