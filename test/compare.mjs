import { runReplay } from './replay-run.js';
const R = '/home/user/ref/SimSaber/';
const every = +(process.argv[2] || 1);
for (const [m, f] of [['2b69a (As It Was - Taddus)', 'sample.bsor'], ['testData/Bang/map', 'testData/Bang/replay.bsor'], ['testData/motion/map', 'testData/motion/replay.bsor']]) {
  const { r, game, rows, unmatched } = runReplay(R + m, R + f, every);
  const c = {}; let dt = [], dp = [0, 0, 0], ex = [0, 0, 0], dd = [], n = 0, dn=[];
  for (const x of rows) {
    c[x.got?.type || 'none'] = (c[x.got?.type || 'none'] || 0) + 1;
    if (!x.real || x.got?.type !== 'cut') { if (process.argv[3]) console.log(x.o.t, x.o.dir, x.o.lane, x.o.layer, x.got?.type, x.got?.e?.why); continue; }
    n++;
    const s = x.got.score, q = x.real;
    dt.push((x.got.time - q.event) * 1000);
    const rp = [Math.round(70 * Math.min(1, q.before)), Math.round(30 * Math.min(1, q.after)), Math.round(15 * (1 - Math.min(1, q.dist / 0.3)))];
    const op = [Math.round(70 * s.pre), Math.round(30 * s.post), Math.round(15 * s.acc)];
    op.forEach((v, i) => { dp[i] += Math.abs(v - rp[i]); if (v === rp[i]) ex[i]++; });
    dd.push(Math.abs(Math.abs(x.got.e.side) - q.dist) * 1000);
  }
  const q = (a, p) => a.sort((x, y) => x - y)[Math.floor(a.length * p)]?.toFixed(1);
  console.log(r.info.songName, c, 'unmatched', unmatched, 'score', game.score, 'real', r.info.score, 'cut time diff ms', q(dt, .05), q(dt, .5), q(dt, .95), 'exact pre/post/acc', ex.map((v) => (v / n * 100).toFixed(1) + '%').join(' '), 'mean diff', dp.map((v) => (v / n).toFixed(2)).join(' '), 'dist diff mm', q(dd, .5), q(dd, .95));
}
