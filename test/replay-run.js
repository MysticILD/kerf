// Feeds a recorded play from the real game through ours and lines the results up note by note.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readBsor } from './bsor.js';
import { parseInfo, parseJson, buildChart } from '../src/core/chart.js';
import { Game } from '../src/core/game.js';
import { quatRotate } from '../src/core/vec.js';

export function loadMap(dir, mode, diff) {
  const infoName = readdirSync(dir).find((f) => f.toLowerCase() === 'info.dat');
  const info = parseInfo(parseJson(readFileSync(join(dir, infoName), 'utf8')));
  const d = info.diffs.find((x) => x.mode === mode && x.name === diff);
  return { info, d, chart: buildChart(parseJson(readFileSync(join(dir, d.file), 'utf8')), info) };
}

export function runReplay(mapDir, file, every = 1) {
  const r = readBsor(readFileSync(file));
  const { d, chart } = loadMap(mapDir, r.info.mode, r.info.difficulty);
  const game = new Game(chart, { njs: d.njs, half: r.info.jumpDistance / d.njs / 2, height: r.info.height, noFail: true });
  const got = new Map();
  const v = [0, 0, 0];
  const poses = [new Float64Array(6), new Float64Array(6)];
  for (let i = 0; i < r.frames.length; i += every) {
    const f = r.frames[i];
    [f.left, f.right].forEach((h, k) => {
      quatRotate(v, h.q, 0, 0, -1);
      const p = poses[k];
      p[0] = h.p[0]; p[1] = h.p[1]; p[2] = h.p[2];
      p[3] = p[0] + v[0]; p[4] = p[1] + v[1]; p[5] = p[2] + v[2];
    });
    game.step(f.time, poses, f.head.p, f.time);
    for (const e of game.events) {
      if (!e.o) continue;
      const g = got.get(e.o) || {};
      if (e.type === 'score') g.score = e;
      else { g.type = e.type; g.time = f.time; g.e = e; }
      got.set(e.o, g);
    }
    game.events.length = 0;
  }
  game.finish();
  for (const e of game.events) if (e.type === 'score') got.get(e.o).score = e;
  const rows = [];
  const pool = r.notes.filter((n) => n.type !== 3);
  for (const o of chart.objects) {
    if (o.kind !== 'note') continue;
    const k = pool.findIndex((n) => Math.abs(n.spawn - o.t) < 0.002 && Math.floor(n.id / 1000) % 10 === o.lane && Math.floor(n.id / 100) % 10 === o.layer && Math.floor(n.id / 10) % 10 === o.c);
    if (k < 0) { rows.push({ o, got: got.get(o) }); continue; }
    rows.push({ o, real: pool.splice(k, 1)[0], got: got.get(o) });
  }
  return { r, game, rows, chart, unmatched: pool.length };
}
