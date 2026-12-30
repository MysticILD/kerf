import { readFileSync, readdirSync } from 'node:fs'; import { join } from 'node:path';
import { parseInfo, parseJson, buildChart, halfJump, defaultNjs } from '../src/core/chart.js';
import { Game } from '../src/core/game.js'; import { Bot } from '../src/core/bot.js';
const root = process.argv[2] || '/home/user/ref/bsmap/tests/resources/examples';
const rd = (d, f) => { const n = f && readdirSync(d).find((x) => x.toLowerCase() === f.toLowerCase()); return n ? parseJson(readFileSync(join(d, n), 'utf8')) : undefined; };
for (const m of readdirSync(root)) {
  const dir = join(root, m); const raw = rd(dir, 'info.dat'); if (!raw) continue; const info = parseInfo(raw);
  for (const d of info.diffs) {
    const j = rd(dir, d.file); if (!j) continue;
    try {
      const c = buildChart(j, info, { audioData: rd(dir, info.audioData), lightshow: rd(dir, d.lights) });
      const njs = defaultNjs(d); const g = new Game(c, { njs, half: halfJump(njs, info.bpm, d.offset), height: 1.8, noFail: true }); const b = new Bot(c);
      const bad = []; for (let t = -1; t < c.last + 1; t += 1 / 90) { g.step(t, [b.pose(0, t), b.pose(1, t)], b.head, t); for (const e of g.events) if (['bad', 'miss', 'bomb'].includes(e.type)) bad.push(e.type[0] + '@' + e.o.t.toFixed(2)); g.events.length = 0; } g.finish();
      const T = g.tally; const p = Object.fromEntries(Object.entries(c.counts).filter(([, v]) => v));
      console.log(`${m.slice(0, 18).padEnd(18)} i${info.version} v${c.version} ${d.mode}/${d.name} njs ${njs} ${JSON.stringify(p)} lights ${c.lights.length} njsEv ${c.njs.length} tempo ${c.tempo.length} turns ${c.turns.length} | cut ${T.cut} bad ${T.bad} miss ${T.miss} bomb ${T.bomb} wall ${T.wall} ${(g.percent * 100).toFixed(1)}% nan ${c.objects.some((o) => !isFinite(o.t) || !isFinite(o.x) || !isFinite(o.angle))} ${bad.slice(0, 4)}`);
    } catch (e) { console.log(m, d.file, 'FAILED', e.stack.split('\n').slice(0, 3).join(' ')); }
  }
}
