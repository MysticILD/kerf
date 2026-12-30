// Reads Beat Saver charts (difficulty files v2, v3 and v4) into one internal form.
// All times in the result are seconds of song time.

export const DIR_ANGLE = [180, 0, -90, 90, -135, 135, -45, 45, 0];
const DIFF_ORDER = ['Easy', 'Normal', 'Hard', 'Expert', 'ExpertPlus'];

const num = (v, d = 0) => (typeof v === 'number' && isFinite(v) ? v : d);
const arr = (v) => (Array.isArray(v) ? v : []);

export function parseJson(text) {
  // Some old charts carry a BOM or trailing junk bytes.
  const clean = text.replace(/^\uFEFF/, '').replace(/\u0000+/g, '');
  try {
    return JSON.parse(clean);
  } catch (e) {
    const end = Math.max(clean.lastIndexOf('}'), clean.lastIndexOf(']'));
    return JSON.parse(clean.slice(clean.indexOf('{'), end + 1));
  }
}

export function parseInfo(raw) {
  const v4 = raw.version && raw.version.startsWith('4');
  const info = { diffs: [], version: raw.version || raw._version || '2.0.0' };
  if (v4) {
    const song = raw.song || {};
    const audio = raw.audio || {};
    info.title = song.title || '';
    info.sub = song.subTitle || '';
    info.artist = song.author || '';
    info.bpm = num(audio.bpm, 120);
    info.audioFile = audio.songFilename;
    info.audioData = audio.audioDataFilename;
    info.cover = raw.coverImageFilename;
    info.offset = 0;
    const mappers = new Set();
    for (const d of arr(raw.difficultyBeatmaps)) {
      for (const m of arr(d.beatmapAuthors?.mappers)) mappers.add(m);
      info.diffs.push({
        mode: d.characteristic || 'Standard',
        name: d.difficulty,
        label: d.customData?.difficultyLabel || '',
        file: d.beatmapDataFilename,
        lights: d.lightshowDataFilename,
        njs: num(d.noteJumpMovementSpeed),
        offset: num(d.noteJumpStartBeatOffset),
      });
    }
    info.mapper = [...mappers].join(', ');
  } else {
    info.title = raw._songName || '';
    info.sub = raw._songSubName || '';
    info.artist = raw._songAuthorName || '';
    info.mapper = raw._levelAuthorName || '';
    info.bpm = num(raw._beatsPerMinute, 120);
    info.audioFile = raw._songFilename;
    info.cover = raw._coverImageFilename;
    info.offset = num(raw._songTimeOffset);
    info.shuffle = num(raw._shuffle);
    info.shufflePeriod = num(raw._shufflePeriod, 0.5);
    for (const set of arr(raw._difficultyBeatmapSets)) {
      for (const d of arr(set._difficultyBeatmaps)) {
        info.diffs.push({
          mode: set._beatmapCharacteristicName || 'Standard',
          name: d._difficulty,
          label: d._customData?._difficultyLabel || '',
          requires: arr(d._customData?._requirements),
          file: d._beatmapFilename,
          njs: num(d._noteJumpMovementSpeed),
          offset: num(d._noteJumpStartBeatOffset),
        });
      }
    }
  }
  info.diffs.sort((a, b) => DIFF_ORDER.indexOf(a.name) - DIFF_ORDER.indexOf(b.name));
  return info;
}

// Beat -> seconds, following tempo changes written against the song's base tempo.
function tempoFromEvents(baseBpm, events) {
  const list = events
    .filter((e) => e.bpm > 0)
    .sort((a, b) => a.beat - b.beat);
  const segs = [{ beat: 0, time: 0, bpm: baseBpm }];
  for (const e of list) {
    const last = segs[segs.length - 1];
    if (e.beat <= last.beat) {
      last.bpm = e.bpm;
      continue;
    }
    segs.push({ beat: e.beat, time: last.time + ((e.beat - last.beat) * 60) / last.bpm, bpm: e.bpm });
  }
  return segs;
}

// v4 charts describe tempo as stretches of the audio file: samples against beats.
function tempoFromAudioData(raw, baseBpm) {
  const freq = num(raw.songFrequency, 44100);
  let regions = arr(raw.bpmData).map((r) => ({ si: r.si, ei: r.ei, sb: r.sb, eb: r.eb }));
  if (!regions.length) {
    regions = arr(raw._regions).map((r) => ({
      si: r._startSampleIndex, ei: r._endSampleIndex, sb: r._startBeat, eb: r._endBeat,
    }));
  }
  const f = num(raw.songFrequency, num(raw._songFrequency, freq));
  const segs = [];
  for (const r of regions) {
    const secs = (r.ei - r.si) / f;
    if (secs <= 0 || r.eb <= r.sb) continue;
    segs.push({ beat: r.sb, time: r.si / f, bpm: ((r.eb - r.sb) / secs) * 60 });
  }
  return segs.length ? segs : [{ beat: 0, time: 0, bpm: baseBpm }];
}

export function beatToTime(segs, beat) {
  let i = segs.length - 1;
  while (i > 0 && segs[i].beat > beat) i--;
  return segs[i].time + ((beat - segs[i].beat) * 60) / segs[i].bpm;
}

function swing(info, beat) {
  // Early charts could ask for shuffled off-beats.
  if (!info.shuffle || !info.shufflePeriod) return beat;
  return Math.floor(beat / info.shufflePeriod) % 2 ? beat + info.shuffle * info.shufflePeriod : beat;
}

function readV2(raw) {
  const out = { notes: [], bombs: [], walls: [], arcs: [], chains: [], turns: [], tempo: [], njs: [], lights: [] };
  for (const n of arr(raw._notes)) {
    if (n._customData?._fake) continue;
    const o = { b: num(n._time), x: num(n._lineIndex), y: num(n._lineLayer), d: num(n._cutDirection), a: 0 };
    if (n._type === 3) out.bombs.push(o);
    else if (n._type === 0 || n._type === 1) out.notes.push({ ...o, c: n._type });
  }
  for (const w of arr(raw._obstacles)) {
    if (w._customData?._fake) continue;
    const free = w._type === 2;
    const low = w._type === 1;
    out.walls.push({
      b: num(w._time), dur: num(w._duration), x: num(w._lineIndex), w: num(w._width, 1),
      y: free ? num(w._lineLayer) : low ? 2 : 0, h: free ? num(w._height, 5) : low ? 3 : 5,
    });
  }
  for (const s of arr(raw._sliders)) {
    out.arcs.push({
      c: num(s._colorType), b: num(s._headTime), x: num(s._headLineIndex), y: num(s._headLineLayer),
      d: num(s._headCutDirection), mu: num(s._headControlPointLengthMultiplier, 1),
      tb: num(s._tailTime), tx: num(s._tailLineIndex), ty: num(s._tailLineLayer),
      td: num(s._tailCutDirection), tmu: num(s._tailControlPointLengthMultiplier, 1),
      mid: num(s._sliderMidAnchorMode),
    });
  }
  const V2_TURN = [-60, -45, -30, -15, 15, 30, 45, 60];
  for (const e of arr(raw._events)) {
    if (e._type === 14 || e._type === 15) {
      out.turns.push({ b: num(e._time), early: e._type === 14, r: V2_TURN[e._value] ?? 0 });
    } else if (e._type === 100) out.tempo.push({ beat: num(e._time), bpm: num(e._floatValue) });
    else out.lights.push({ b: num(e._time), t: e._type, v: num(e._value), f: num(e._floatValue, 1) });
  }
  return out;
}

function lightsV3(raw, out) {
  for (const e of arr(raw.basicBeatmapEvents)) {
    out.lights.push({ b: num(e.b), t: num(e.et), v: num(e.i), f: num(e.f, 1) });
  }
  for (const e of arr(raw.colorBoostBeatmapEvents)) out.lights.push({ b: num(e.b), t: 5, v: e.o ? 1 : 0, f: 1 });
}

function readV3(raw) {
  const out = { notes: [], bombs: [], walls: [], arcs: [], chains: [], turns: [], tempo: [], njs: [], lights: [] };
  for (const n of arr(raw.colorNotes)) {
    out.notes.push({ b: num(n.b), x: num(n.x), y: num(n.y), c: num(n.c), d: num(n.d), a: num(n.a) });
  }
  for (const n of arr(raw.bombNotes)) out.bombs.push({ b: num(n.b), x: num(n.x), y: num(n.y) });
  for (const w of arr(raw.obstacles)) {
    out.walls.push({ b: num(w.b), dur: num(w.d), x: num(w.x), y: num(w.y), w: num(w.w, 1), h: num(w.h, 5) });
  }
  for (const s of arr(raw.sliders)) {
    out.arcs.push({
      c: num(s.c), b: num(s.b), x: num(s.x), y: num(s.y), d: num(s.d), mu: num(s.mu, 1),
      tb: num(s.tb), tx: num(s.tx), ty: num(s.ty), td: num(s.tc), tmu: num(s.tmu, 1), mid: num(s.m),
    });
  }
  for (const s of arr(raw.burstSliders)) {
    out.chains.push({
      c: num(s.c), b: num(s.b), x: num(s.x), y: num(s.y), d: num(s.d),
      tb: num(s.tb), tx: num(s.tx), ty: num(s.ty), n: num(s.sc, 1), s: num(s.s, 1),
    });
  }
  for (const e of arr(raw.rotationEvents)) out.turns.push({ b: num(e.b), early: e.e === 0, r: num(e.r) });
  for (const e of arr(raw.bpmEvents)) out.tempo.push({ beat: num(e.b), bpm: num(e.m) });
  lightsV3(raw, out);
  return out;
}

function readV4(raw, lightshow) {
  const out = { notes: [], bombs: [], walls: [], arcs: [], chains: [], turns: [], tempo: [], njs: [], lights: [] };
  const at = (list, i) => arr(list)[num(i)] || {};
  const lane = (o) => num(o.r);
  for (const n of arr(raw.colorNotes)) {
    const d = at(raw.colorNotesData, n.i);
    out.notes.push({ b: num(n.b), x: num(d.x), y: num(d.y), c: num(d.c), d: num(d.d), a: num(d.a), r: lane(n) });
  }
  for (const n of arr(raw.bombNotes)) {
    const d = at(raw.bombNotesData, n.i);
    out.bombs.push({ b: num(n.b), x: num(d.x), y: num(d.y), r: lane(n) });
  }
  for (const w of arr(raw.obstacles)) {
    const d = at(raw.obstaclesData, w.i);
    out.walls.push({ b: num(w.b), dur: num(d.d), x: num(d.x), y: num(d.y), w: num(d.w, 1), h: num(d.h, 5), r: lane(w) });
  }
  for (const s of arr(raw.arcs)) {
    const h = at(raw.colorNotesData, s.hi);
    const t = at(raw.colorNotesData, s.ti);
    const a = at(raw.arcsData, s.ai);
    out.arcs.push({
      c: num(h.c), b: num(s.hb), x: num(h.x), y: num(h.y), d: num(h.d), mu: num(a.m, 1),
      tb: num(s.tb), tx: num(t.x), ty: num(t.y), td: num(t.d), tmu: num(a.tm, 1), mid: num(a.a), r: num(s.hr), tr: num(s.tr),
    });
  }
  for (const s of arr(raw.chains)) {
    const h = at(raw.colorNotesData, s.i);
    const c = at(raw.chainsData, s.ci);
    out.chains.push({
      c: num(h.c), b: num(s.hb), x: num(h.x), y: num(h.y), d: num(h.d),
      tb: num(s.tb), tx: num(c.tx), ty: num(c.ty), n: num(c.c, 1), s: num(c.s, 1), r: num(s.hr),
    });
  }
  for (const e of arr(raw.spawnRotations)) {
    const d = at(raw.spawnRotationsData, e.i);
    out.turns.push({ b: num(e.b), early: num(d.t) === 0, r: num(d.r) });
  }
  for (const e of arr(raw.njsEvents)) {
    const d = at(raw.njsEventData, e.i);
    out.njs.push({ b: num(e.b), hold: num(d.p) > 0, ease: num(d.e, -1), d: num(d.d) });
  }
  const ls = lightshow || {};
  for (const e of arr(ls.basicEvents)) {
    const d = at(ls.basicEventsData, e.i);
    out.lights.push({ b: num(e.b), t: num(d.t), v: num(d.i), f: num(d.f, 1) });
  }
  for (const e of arr(ls.colorBoostEvents)) {
    const d = at(ls.colorBoostEventsData, e.i);
    out.lights.push({ b: num(e.b), t: 5, v: num(d.b), f: 1 });
  }
  return out;
}

// Swaps left and right, for left-handed players.
function mirror(src) {
  const DIR = [0, 1, 3, 2, 5, 4, 7, 6, 8];
  const lane = (x) => (Math.abs(x) >= 1000 ? 5000 - x : 3 - x);
  const dir = (d) => (d >= 1000 ? 1000 + ((360 - (d - 1000)) % 360) : DIR[d] ?? d);
  for (const n of [...src.notes, ...src.bombs, ...src.arcs, ...src.chains]) {
    n.x = lane(n.x);
    if (n.c !== undefined) n.c = 1 - n.c;
    if (n.d !== undefined) n.d = dir(n.d);
    if (n.a) n.a = -n.a;
    if (n.tx !== undefined) n.tx = lane(n.tx);
    if (n.td !== undefined) n.td = dir(n.td);
    if (n.mid) n.mid = 3 - n.mid;
    if (n.r) n.r = -n.r;
  }
  for (const w of src.walls) { w.x = 4 - w.x - w.w; if (w.r) w.r = -w.r; }
  for (const e of src.turns) e.r = -e.r;
}

const EPS = 0.001;
const DIR_VEC = (deg) => [Math.sin((deg * Math.PI) / 180), -Math.cos((deg * Math.PI) / 180)];

export function laneX(x) {
  // Charts made for the Mapping Extensions mod write positions in thousandths.
  const v = Math.abs(x) >= 1000 ? (x - 1000 * Math.sign(x)) / 1000 : x;
  return -0.9 + v * 0.6;
}

function dirAngle(d, a = 0) {
  if (d >= 1000) {
    let g = (d - 1000) % 360;
    if (g > 180) g -= 360;
    return -g;
  }
  return (DIR_ANGLE[Math.min(8, Math.max(0, d))] ?? 0) + a;
}

function rowClamp(y) {
  if (Math.abs(y) >= 1000) return Math.max(0, Math.min(2, Math.round((Math.abs(y) - 1000) / 1000)));
  return Math.max(0, Math.min(2, Math.round(y)));
}

/**
 * @param raw        parsed difficulty file
 * @param info       result of parseInfo
 * @param extra      { audioData, lightshow } parsed companion files of v4 charts
 */
export function buildChart(raw, info, extra = {}) {
  const ver = raw.version || raw._version || '2.0.0';
  const major = parseInt(ver, 10);
  const src = major >= 4 ? readV4(raw, extra.lightshow) : major === 3 || raw.colorNotes ? readV3(raw) : readV2(raw);
  if (extra.mirror) mirror(src);
  const segs = major >= 4 && extra.audioData
    ? tempoFromAudioData(extra.audioData, info.bpm)
    : tempoFromEvents(info.bpm, src.tempo);
  const T = (b) => beatToTime(segs, swing(info, b)) + (info.offset || 0);

  const turns = src.turns.map((e) => ({ t: T(e.b), early: e.early, r: e.r })).sort((a, b) => a.t - b.t);
  const turnAt = (t, own = 0) => {
    let r = own;
    for (const e of turns) {
      if (e.t < t - EPS || (e.early && e.t <= t + EPS)) r += e.r;
      else if (e.t > t + EPS) break;
    }
    return r;
  };

  const notes = [];
  for (const n of src.notes) {
    const t = T(n.b);
    notes.push({
      kind: 'note', t, c: n.c, dot: n.d === 8, row: rowClamp(n.y), lane: n.x, layer: n.y,
      x: laneX(n.x), angle: dirAngle(n.d, n.a), dir: n.d, turn: turnAt(t, n.r), arcHead: false, arcTail: false, chain: null,
    });
  }
  for (const n of src.bombs) {
    const t = T(n.b);
    notes.push({
      kind: 'bomb', t, c: -1, dot: true, row: rowClamp(n.y), lane: n.x, layer: n.y,
      x: laneX(n.x), angle: 0, dir: 8, turn: turnAt(t, n.r),
    });
  }
  notes.sort((a, b) => a.t - b.t || a.c - b.c);

  const byTime = groupByTime(notes);
  for (const g of byTime) layoutGroup(g);

  // Arcs: mark the notes they hang from. A held arc makes its ends free on swing points.
  const arcs = src.arcs.map((s) => {
    const t0 = T(s.b);
    const t1 = T(s.tb);
    const a = {
      t: t0, end: t1, c: s.c, turn: turnAt(t0, s.r),
      x0: laneX(s.x), row0: rowClamp(s.y), x1: laneX(s.tx), row1: rowClamp(s.ty),
      v0: s.d === 8 ? [0, 0] : DIR_VEC(dirAngle(s.d)), v1: s.td === 8 ? [0, 0] : DIR_VEC(dirAngle(s.td)),
      m0: s.mu, m1: s.tmu, mid: s.mid, a0: dirAngle(s.d), sameLine: false, start0: 0, start1: 0, head: false,
    };
    const hn = find(notes, t0, s.x, s.y, s.c);
    const tn = find(notes, t1, s.tx, s.ty, s.c);
    if (hn) { hn.arcHead = true; a.start0 = hn.start; a.head = true; }
    if (tn) { tn.arcTail = true; a.start1 = tn.start; }
    const diff = Math.abs(dirAngle(s.d) - dirAngle(s.td));
    a.sameLine = (diff < EPS || Math.abs(diff - 180) < EPS) && s.x === s.tx;
    return a;
  }).filter((a) => a.end > a.t);

  // Chains: a head note and links along a curve.
  const links = [];
  for (const s of src.chains) {
    const t0 = T(s.b);
    const t1 = T(s.tb);
    const head = find(notes, t0, s.x, s.y, s.c);
    if (head) head.chain = s;
    const turn = turnAt(t0, s.r);
    const squish = s.s < 0.001 ? 1 : s.s;
    const p0 = [laneX(s.x), rowOffset(s.y)];
    const p2 = [laneX(s.tx), rowOffset(s.ty)];
    const len = Math.hypot(p2[0] - p0[0], p2[1] - p0[1]);
    const dv = DIR_VEC(dirAngle(s.d));
    const p1 = [p0[0] + (dv[0] * len) / 2, p0[1] + (dv[1] * len) / 2];
    for (let i = 1; i < s.n; i++) {
      const k = i / (s.n - 1);
      const q = k * squish;
      const x = (1 - q) ** 2 * p0[0] + 2 * (1 - q) * q * p1[0] + q * q * p2[0];
      const y = (1 - q) ** 2 * p0[1] + 2 * (1 - q) * q * p1[1] + q * q * p2[1];
      const dx = 2 * (1 - q) * (p1[0] - p0[0]) + 2 * q * (p2[0] - p1[0]);
      const dy = 2 * (1 - q) * (p1[1] - p0[1]) + 2 * q * (p2[1] - p1[1]);
      links.push({
        kind: 'link', t: t0 + (t1 - t0) * k, c: s.c, dot: true, x, topY: y, row: 0, lane: s.x, layer: s.y, dir: 8,
        angle: (Math.atan2(dx, -dy) * 180) / Math.PI, turn, start: head ? head.start : 0, flipX: x, flipY: 0,
      });
    }
  }
  const objects = notes.concat(links).sort((a, b) => a.t - b.t || a.c - b.c);
  objects.forEach((o, i) => { o.id = i; });

  const walls = src.walls.map((w) => {
    const t = T(w.b);
    const end = T(w.b + w.dur);
    return { t: Math.min(t, end), end: Math.max(t, end), x: w.x, w: w.w, y: w.y, h: w.h, turn: turnAt(t, w.r) };
  }).filter((w) => w.w !== 0 && w.h !== 0).sort((a, b) => a.t - b.t);

  const lights = src.lights.map((e) => ({ t: T(e.b), type: e.t, v: e.v, f: e.f })).sort((a, b) => a.t - b.t);
  const njs = src.njs.map((e) => ({ t: T(e.b), hold: e.hold, ease: e.ease, d: e.d })).sort((a, b) => a.t - b.t);
  const last = objects.length ? objects[objects.length - 1].t : 0;
  return {
    version: ver, objects, walls, arcs, lights, njs, tempo: segs, turns,
    counts: {
      notes: notes.filter((n) => n.kind === 'note').length,
      bombs: notes.filter((n) => n.kind === 'bomb').length,
      links: links.length, walls: walls.length, arcs: arcs.length,
    },
    last: Math.max(last, walls.reduce((m, w) => Math.max(m, Math.min(w.end, w.t + 30)), 0)),
  };
}

export function rowOffset(y) {
  // Height of a row above the bottom row at the top of its jump.
  if (Math.abs(y) >= 1000) return ((Math.abs(y) - 1000) / 1000) * 0.55 * Math.sign(y);
  return y <= 0 ? 0 : y === 1 ? 0.55 : 1.05 + (y - 2) * 0.55;
}

function find(notes, t, x, y, c) {
  let lo = 0;
  let hi = notes.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (notes[m].t < t - EPS) lo = m + 1;
    else hi = m;
  }
  for (let i = lo; i < notes.length && notes[i].t <= t + EPS; i++) {
    const n = notes[i];
    if (n.kind === 'note' && n.lane === x && n.layer === y && n.c === c) return n;
  }
  return null;
}

function groupByTime(notes) {
  const groups = [];
  let cur = null;
  for (const n of notes) {
    if (!cur || n.t - cur[0].t > EPS) groups.push((cur = []));
    cur.push(n);
  }
  return groups;
}

// How a note starts its jump: stacked notes rise from a stack, crossed notes swap lanes,
// and two notes of one colour lean to the line between them.
function layoutGroup(g) {
  for (const n of g) {
    n.topY = rowOffset(n.layer);
    n.flipX = n.x;
    n.flipY = 0;
  }
  const byLane = new Map();
  for (const n of g) {
    if (!byLane.has(n.lane)) byLane.set(n.lane, []);
    byLane.get(n.lane).push(n);
  }
  for (const col of byLane.values()) {
    col.sort((a, b) => a.layer - b.layer);
    col.forEach((n, i) => { n.start = Math.min(i, 2); });
  }
  const cols = g.filter((n) => n.kind === 'note');
  if (cols.length === 2 && cols[0].c !== cols[1].c) {
    const [red, blue] = cols[0].c === 0 ? cols : [cols[1], cols[0]];
    if (red.lane > blue.lane) {
      red.flipX = blue.x;
      blue.flipX = red.x;
      const redUp = red.layer > blue.layer || (red.layer === blue.layer && red.lane < 2);
      red.flipY = redUp ? 0.45 : -0.15;
      blue.flipY = redUp ? -0.15 : 0.45;
    }
  }
  for (const c of [0, 1]) snap(cols.filter((n) => n.c === c));
}

function snap(p) {
  if (p.length !== 2) return;
  let [a, b] = p;
  if (!a.dot && !b.dot && a.dir !== b.dir) return;
  if (a.dot && !b.dot) [a, b] = [b, a];
  const dx = b.x - a.x;
  const dy = b.topY - a.topY;
  if (Math.hypot(dx, dy) < 0.01) return;
  // Angle of the line through both notes, as a downward cut would see it.
  let line = (Math.atan2(dx, -dy) * 180) / Math.PI;
  const wrap = (v) => ((((v + 180) % 360) + 360) % 360) - 180;
  if (a.dot) {
    if (line > 90) line -= 180;
    if (line < -90) line += 180;
    a.angle = b.angle = line;
    return;
  }
  let off = wrap(line - a.angle);
  if (off > 90) off -= 180;
  if (off < -90) off += 180;
  if (Math.abs(off) <= 40) {
    a.angle += off;
    b.angle = b.dot ? a.angle : b.angle + off;
  }
}

// Half of the jump, in seconds: how long a note is in view of the player before its beat.
export function halfJump(njs, bpm, offset) {
  const spb = 60 / bpm;
  let beats = 4;
  while (njs * spb * beats > 17.999) beats /= 2;
  beats += offset;
  if (beats < 0.25) beats = 0.25;
  return beats * spb;
}

export function defaultNjs(d) {
  if (d.njs > 0) return d.njs;
  return { Easy: 10, Normal: 10, Hard: 10, Expert: 12, ExpertPlus: 16 }[d.name] || 10;
}
