import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { parseInfo, buildChart, halfJump } from '../src/core/chart.js';
import { Game, Meter } from '../src/core/game.js';
import { runReplay } from './replay-run.js';

const info = parseInfo({ _version: '2.0.0', _beatsPerMinute: 120, _difficultyBeatmapSets: [] });
const one = (n = {}) => buildChart({ version: '3.3.0', colorNotes: [{ b: 8, x: 2, y: 0, c: 1, d: 1, a: 0, ...n }] }, info);
const OPT = { njs: 16, half: 0.8, height: 1.8, noFail: true };
const HEAD = [0, 1.7, 0];

// One straight swing through the note. deg/s, frames per second, direction in the plane (0 = down).
function swing({ chart = one(), speed = 900, hz = 72, dir = 0, hand = 1, phase = 0, late = 0, from = -120, to = 120, off = 0, slowAfter = 0 }) {
  const g = new Game(chart, OPT);
  const T = chart.objects[0].t;
  const o = chart.objects[0];
  const y = 0.85 + o.topY;
  const out = [];
  for (let i = 0; i < hz * 5; i++) {
    const t = T - 1.5 + (i + phase) / hz;
    let a = (t - T - late) * speed;
    if (slowAfter && a > 0) a *= slowAfter;
    a = Math.max(from, Math.min(to, a)) * (Math.PI / 180);
    const d = [Math.sin(dir) * Math.sin(a), -Math.cos(dir) * Math.sin(a), -Math.cos(a)];
    const h = [o.x + off, y, -0.25];
    const p = new Float64Array([...h, h[0] + d[0], h[1] + d[1], h[2] + d[2]]);
    const away = new Float64Array([-1.5, 1, 0.3, -1.5, 2, 0.3]);
    g.step(t, hand ? [away, p] : [p, away], HEAD, t);
    out.push(...g.events.map((e) => ({ ...e })));
    g.events.length = 0;
  }
  g.finish();
  out.push(...g.events);
  return { g, out, types: out.map((e) => e.type) };
}

test('fast swings never pass through a block', () => {
  let n = 0;
  for (const hz of [72, 90, 120]) {
    for (const speed of [300, 900, 1800, 3000, 4500, 6000, 9000]) {
      for (let k = 0; k < 12; k++) {
        const r = swing({ hz, speed, phase: k / 12 });
        assert.deepEqual(r.types.filter((x) => x !== 'score'), ['cut'], `${speed} deg/s at ${hz} Hz, phase ${k}/12: ${r.types}`);
        n++;
      }
    }
  }
  assert.equal(n, 252);
});

test('a full swing through the middle is worth 115', () => {
  const { out } = swing({ speed: 900, hz: 90 });
  const s = out.find((e) => e.type === 'score');
  assert.equal(s.points, 115);
});

test('points follow the angle of the swing, not its speed', () => {
  for (const speed of [500, 1500]) {
    const s = swing({ speed, hz: 120, from: -50 }).out.find((e) => e.type === 'score');
    assert.ok(Math.abs(s.pre - 0.5) < 0.06, `wind-up of 50 degrees at ${speed} deg/s gave ${s.pre}`);
    const f = swing({ speed, hz: 120, to: 30 }).out.find((e) => e.type === 'score');
    assert.ok(Math.abs(f.post - 0.5) < 0.06, `follow-through of 30 degrees at ${speed} deg/s gave ${f.post}`);
  }
});

test('a cut away from the middle loses centre points', () => {
  const s = swing({ off: 0.15, hz: 120 }).out.find((e) => e.type === 'score');
  assert.ok(Math.abs(s.acc - 0.5) < 0.08, `15 cm off gave ${s.acc}`);
});

test('arrows accept 60 degrees either side', () => {
  const at = (deg) => swing({ dir: (deg * Math.PI) / 180, hz: 120 }).types[0];
  for (const d of [0, 30, -30, 55, -55]) assert.equal(at(d), 'cut', `${d} degrees`);
  for (const d of [70, -70, 120, 180]) assert.equal(at(d), 'bad', `${d} degrees`);
});

test('dots take any direction', () => {
  for (let d = 0; d < 360; d += 45) assert.equal(swing({ chart: one({ d: 8 }), dir: (d * Math.PI) / 180 }).types[0], 'cut');
});

test('the wrong hand is a bad cut, no swing is a miss', () => {
  const w = swing({ hand: 0 });
  assert.equal(w.types[0], 'bad');
  assert.equal(w.out[0].why, 'color');
  assert.equal(swing({ off: 1.2 }).types[0], 'miss');
});

test('multiplier climbs after 2, 4 and 8 hits and falls one step', () => {
  const m = new Meter();
  const seen = Array.from({ length: 15 }, () => m.hit());
  assert.deepEqual(seen, [1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 4, 4, 4, 8, 8]);
  m.drop();
  assert.equal(m.value, 4);
});

test('reaction time matches the known half jump lengths', () => {
  assert.equal(halfJump(10, 120, 0).toFixed(3), '1.000');
  assert.equal(halfJump(16, 120, 0).toFixed(3), '1.000');
  assert.equal(halfJump(18.5, 174, 0).toFixed(3), '0.690');
  assert.equal(halfJump(16, 200, -5).toFixed(3), (0.25 * 0.3).toFixed(3));
});

test('left-handed charts are mirrored', () => {
  const c = buildChart({ version: '3.3.0', colorNotes: [{ b: 1, x: 3, y: 0, c: 1, d: 2, a: 10 }] }, info, { mirror: true });
  const n = c.objects[0];
  assert.equal(n.lane, 0); assert.equal(n.c, 0); assert.equal(n.dir, 3); assert.equal(n.angle, 80);
});

// Recorded plays from the real game aren't part of this repository. Point KERF_REPLAYS at a copy of MetaGuard/SimSaber.
const R = process.env.KERF_REPLAYS || '../ref/SimSaber';
test('recorded plays come out the same', { skip: !existsSync(R) && 'no recordings here' }, () => {
  let same = 0;
  let all = 0;
  for (const [m, f, n] of [['2b69a (As It Was - Taddus)', 'sample.bsor', 241], ['testData/Bang/map', 'testData/Bang/replay.bsor', 406], ['testData/motion/map', 'testData/motion/replay.bsor', 21]]) {
    const { r, game, rows } = runReplay(`${R}/${m}`, `${R}/${f}`);
    assert.equal(rows.length, n);
    for (const x of rows) {
      assert.equal(x.got.type, 'cut');
      const off = Math.abs(x.got.time - x.real.event);
      assert.ok(off < 0.014, 'within one frame');
      all++;
      if (off < 0.001) same++;
    }
    assert.ok(Math.abs(game.score / r.info.score - 1) < 0.0005, `${game.score} against ${r.info.score}`);
  }
  assert.ok(same / all > 0.99, `${same} of ${all} on the same frame`);
});

test('a harder hit is louder, brighter, deeper and longer', async () => {
  const { shapeOf } = await import('../src/sounds.js');
  for (let p = 0; p < 0.95; p += 0.1) for (const k of ['gain', 'top', 'low', 'rings']) assert.ok(shapeOf(p + 0.1)[k] > shapeOf(p)[k], k);
  assert.ok(shapeOf(0.6, 0).gain < shapeOf(0.6, 1).gain);
});
