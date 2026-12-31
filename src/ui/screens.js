// What is painted on the slab: the song, settings, keyboard, pause, results and the sound check.
import { W, H, BIG, INK, DIM, STONE, RED } from './panel.js';
import { settings, bestOf } from '../settings.js';
import { cover, coverNow } from '../beatsaver.js';
import { HITS } from '../hits.js';

const PAD = 84;

export const diffName = (d) => (d.name === 'ExpertPlus' ? 'Expert+' : d.name);
const MODES = { Standard: 'Standard', OneSaber: 'One saber', NoArrows: 'No arrows', '90Degree': '90°', '360Degree': '360°', Lawless: 'Lawless', Legacy: 'Legacy' };
export const modeName = (m) => MODES[m] || m;
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const thousands = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

// A word you can press. The one that is on is painted as a plate with the letters left out.
function word(p, id, label, x, y, act, { size = 52, on = false, align = 'left', color = INK } = {}) {
  const w = p.measure(label, size, 800, BIG);
  const x0 = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  if (on) p.rect(x0 - 18, y - size * 0.86, w + 36, size * 1.12, INK);
  p.text(label, x0, y, { size, weight: 800, face: BIG, color: on ? STONE : color });
  p.area(id, x0 - 18, y - size * 0.92, w + 36, size * 1.24, act);
  return w;
}

function key(p, id, label, x, y, w, h, act, { on = false, size = 38 } = {}) {
  if (on) p.rect(x, y, w, h, INK);
  else { p.c.strokeStyle = INK; p.c.lineWidth = 5; p.c.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5); }
  p.text(label, x + w / 2, y + h / 2 + size * 0.35, { size, weight: 800, face: BIG, align: 'center', color: on ? STONE : INK, max: w - 24 });
  p.area(id, x, y, w, h, act);
}

// A song's picture, or its first letters cut into a plain stone when there is none.
const face = (s, img) => (c, n) => {
  c.save();
  if (img) {
    const k = Math.max(n / img.width, n / img.height);
    c.drawImage(img, (n - img.width * k) / 2, (n - img.height * k) / 2, img.width * k, img.height * k);
  } else {
    c.fillStyle = '#8d867b'; c.fillRect(0, 0, n, n);
    c.fillStyle = INK; c.textAlign = 'center';
    const t = s.title.trim().slice(0, 2);
    c.font = `800 ${n * 0.62}px "Big Shoulders Stencil", ${BIG}`;
    c.fillText(t, n / 2, n * 0.71, n * 0.86);
  }
  c.restore();
};
const picture = (p, s) => cover(s.cover, () => p.refresh()) || coverNow(s.hash);

// The notes of one second and a half, set as close together as they come.
function ticks(p, nps, x, y, w, h, color) {
  const n = Math.max(1, nps * 1.5);
  p.c.fillStyle = color;
  for (let i = 0; i < Math.round(n); i++) p.c.fillRect(x + (i * w) / n, y, Math.max(3, Math.min(8, (w / n) * 0.42)), h);
}

function shelf(p, app) {
  p.songs = app.list.slice(0, 6).map((s) => {
    const img = picture(p, s);
    return { id: `song-${s.hash}`, title: s.title, by: s.mapper, img, on: app.song?.hash === s.hash, act: () => app.pick(s), paint: face(s, img) };
  });
  // What stands on the bench is chosen by the words right above it.
  let x = PAD;
  const y = 905;
  for (const [id, label] of [['top', 'Top rated'], ['new', 'New'], ['picked', 'Curated'], ['saved', 'Downloaded']]) {
    x += word(p, `tab-${id}`, label, x, y, () => app.setTab(id), { on: app.tab === id && !app.query }) + 58;
  }
  if (app.query) word(p, 'unsearch', `“${app.query.slice(0, 16)}” ×`.replace(/[“”]/g, '"'), x, y, () => app.search(''), { on: true });
  else word(p, 'search', 'Search', x, y, () => app.openKeys());
  if (app.pages > 1 || app.page > 0) {
    const arrow = (id, ax, d, can) => {
      const { c } = p;
      c.strokeStyle = can ? INK : '#a39b8e';
      c.lineWidth = 11;
      c.beginPath(); c.moveTo(ax - 12 * d, y - 46); c.lineTo(ax + 12 * d, y - 20); c.lineTo(ax - 12 * d, y + 6); c.stroke();
      if (can) p.area(id, ax - 40, y - 60, 80, 80, () => app.turn(d));
    };
    arrow('page-up', W - PAD - 178, -1, app.page > 0);
    p.text(String(app.page + 1), W - PAD - 98, y, { size: 56, weight: 800, face: BIG, align: 'center' });
    arrow('page-down', W - PAD - 18, 1, app.page + 1 < app.pages);
  }
}

export function songs(p, app) {
  shelf(p, app);
  word(p, 'settings', 'Settings', W - PAD, 124, () => app.show('settings'), { align: 'right' });
  if (app.message) {
    p.title(app.message, PAD, 190, 1300, 420, 3, [120, 100, 84]);
    if (app.retry) word(p, 'retry', 'Try again', PAD, 660, app.retry, { size: 84, color: RED });
    return;
  }
  if (!app.song) { if (app.busy) p.text('Loading songs', PAD, 300, { size: 110, weight: 800, face: BIG }); return; }
  const s = app.song;
  const split = 1210;
  const h = p.title(s.title, PAD - 4, 74, split - PAD - 70, 430, 2, [300, 250, 210, 176, 150, 128]);
  let y = 74 + h + 66;
  if (s.artist) { p.text(s.artist, PAD, y, { size: 62, max: split - PAD - 70 }); y += 66; }
  p.text(`Mapped by ${s.mapper}`, PAD, y, { size: 46, color: DIM, max: split - PAD - 70 });
  y += 62;
  p.text(`${clock(s.length)}, ${Math.round(s.bpm)} bpm`, PAD, y, { size: 46, color: DIM });
  if (app.tab === 'saved' && !app.query) word(p, 'delete', 'Delete', PAD + 420, y, () => app.forget(s), { size: 46, color: RED });

  // Right: how hard
  const x = split;
  const w = W - PAD - x;
  let dy = 196;
  const modes = [...new Set(s.diffs.map((d) => d.mode))];
  if (modes.length > 1) {
    let mx = x;
    for (const m of modes.slice(0, 4)) mx += word(p, `mode-${m}`, modeName(m), mx, dy + 44, () => app.setMode(m), { size: 44, on: m === app.mode }) + 44;
    dy += 84;
  }
  const ds = s.diffs.filter((d) => d.mode === app.mode);
  const dh = Math.min(96, (690 - dy) / Math.max(1, ds.length));
  ds.forEach((d, i) => {
    const on = app.diff === d;
    const ty = dy + i * dh;
    const color = on ? STONE : INK;
    if (on) p.rect(x - 18, ty, w + 36, dh - 6, INK);
    p.text(diffName(d), x, ty + dh * 0.66, { size: Math.min(64, dh * 0.72), weight: 800, face: BIG, color });
    if (d.nps) {
      ticks(p, d.nps, x + 230, ty + dh * 0.24, w - 370, dh * 0.42, on ? STONE : '#7d766b');
      p.text(`${d.nps.toFixed(1)}/s`, x + w, ty + dh * 0.62, { size: Math.min(42, dh * 0.5), align: 'right', color });
    }
    p.area(`diff-${i}`, x - 18, ty, w + 36, dh - 6, () => app.setDiff(d));
  });
  const b = app.diff && bestOf(s, app.diff);
  if (b) p.text(`Best ${thousands(b.score)}, ${(b.percent * 100).toFixed(1)}%${b.full ? ', full combo' : ''}`, x, 745, { size: 40, color: DIM });
  if (app.load) {
    p.text(app.load.text, x, 800, { size: 46 });
    p.rect(x, 816, w, 10, '#a39b8e');
    if (app.load.part > 0) p.rect(x, 816, w * app.load.part, 10, RED);
  } else if (app.diff && app.canPlay) word(p, 'watch', 'Watch it played', x, 806, () => app.play({ watch: true }), { size: 52 });
}

export function settingsScreen(p, app) {
  word(p, 'settings', 'Songs', W - PAD, 124, () => app.show('songs'), { align: 'right' });
  p.text('Settings', PAD, 130, { size: 110, weight: 800, face: BIG });
  const S = settings;
  const step = (k, by, lo, hi, digits = 0) => (dir) => { S[k] = +Math.min(hi, Math.max(lo, S[k] + by * dir)).toFixed(digits); app.changed(k); };
  const cycle = (k, vals) => (dir) => { S[k] = vals[(vals.indexOf(S[k]) + dir + vals.length) % vals.length]; app.changed(k); };
  const pct = (v) => `${Math.round(v * 100)}%`;
  const signed = (v, u) => `${v > 0 ? '+' : ''}${v}${u}`;
  const left = [
    ['Music', pct(S.music), step('music', 0.05, 0, 1, 2)],
    ['Hit volume', pct(S.hits), step('hits', 0.05, 0, 1, 2)],
    ['Hit sound', HITS[S.hit] || HITS.slice, cycle('hit', S.hitName ? Object.keys(HITS) : ['slice', 'snap', 'spark'])],
    ['Hit sounds play', { auto: 'Automatic', beat: 'On the beat', cut: 'On the cut' }[S.hitTiming], cycle('hitTiming', ['auto', 'beat', 'cut'])],
    ['Sound delay', signed(S.audioOffset, ' ms'), step('audioOffset', 5, -200, 400)],
    null,
    ['Frame rate', `${S.rate}`, cycle('rate', app.rates)],
    ['Sharpness', pct(S.sharp), cycle('sharp', [0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4])],
  ];
  const right = [
    ['Saber tilt', `${S.angle}°`, step('angle', 1, -60, 90)],
    ['Saber turn', `${S.toeIn}°`, step('toeIn', 1, -30, 30)],
    ['Saber reach', signed(S.reach, ' cm'), step('reach', 1, -15, 20)],
    ['Vibration', pct(S.buzz), step('buzz', 0.1, 0, 1, 1)],
    ['Height', S.height ? `${S.height.toFixed(2)} m` : `Automatic${app.measured ? `, ${app.measured.toFixed(2)} m` : ''}`, (dir) => {
      S.height = +Math.min(2.4, Math.max(1, (S.height || app.measured || 1.8) + dir * 0.01)).toFixed(2);
      app.changed('height');
    }],
    ['Place', { hall: 'Quarry', shore: 'Pier' }[S.look], cycle('look', ['hall', 'shore'])],
    ['Lights', S.arena === 'moving' ? 'Follow the song' : 'Still', cycle('arena', ['moving', 'still'])],
    ['No fail', S.noFail ? 'On' : 'Off', cycle('noFail', [false, true])],
    ['Left-handed charts', S.mirror ? 'On' : 'Off', cycle('mirror', [false, true])],
  ];
  const col = (rows, x, w, id) => rows.forEach((r, i) => {
    const y = 206 + i * 104;
    if (!r) {
      word(p, 'sync', 'Set the delay by tapping along', x, y + 54, () => app.show('sync'), { size: 48, color: RED });
      return;
    }
    p.text(r[0], x, y + 54, { size: 42 });
    const b = 76;
    const vx = x + w - 440;
    key(p, `${id}${i}-`, '-', vx, y, b, b, () => r[2](-1), { size: 60 });
    p.text(r[1], vx + 220, y + 54, { size: 38, align: 'center', max: 270 });
    key(p, `${id}${i}+`, '+', vx + 440 - b, y, b, b, () => r[2](1), { size: 60 });
  });
  col(left, PAD, 850, 'l');
  col(right, 1000, W - PAD - 1000, 'r');
  word(p, 'defaults', 'Reset all', PAD, H - 66, () => app.resetSettings(), { size: 52 });
  if (S.height) word(p, 'autoheight', 'Measure my height', W - PAD, H - 66, () => { S.height = 0; app.changed('height'); }, { size: 52, align: 'right' });
}

const ROWS = ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
export function keys(p, app) {
  p.text(app.typed || 'Song, artist, mapper or key', PAD, 170, { size: 104, weight: 800, face: BIG, color: app.typed ? INK : '#857d71', max: W - PAD * 2 - 420 });
  p.rect(PAD, 196, W - PAD * 2 - 380, 9, INK);
  word(p, 'cancel', 'Cancel', W - PAD, 170, () => app.show('songs'), { size: 76, align: 'right' });
  ROWS.forEach((r, i) => {
    const kw = 162;
    const x0 = (W - r.length * (kw + 12) + 12) / 2;
    [...r].forEach((k, j) => key(p, `k-${k}`, k, x0 + j * (kw + 12), 262 + i * 156, kw, 142, () => app.key(k), { size: 84 }));
  });
  const y = 262 + 4 * 156;
  key(p, 'k-back', 'Delete', PAD, y, 330, 142, () => app.key('back'), { size: 72 });
  key(p, 'k-space', 'Space', PAD + 350, y, 860, 142, () => app.key(' '), { size: 72 });
  key(p, 'k-go', 'Search', PAD + 1230, y, W - PAD * 2 - 1230, 142, () => app.search(app.typed), { size: 72, on: true });
}

export function pause(p, app) {
  const s = app.song;
  const h = p.title(s.title, PAD - 4, 90, W - PAD * 2, 500, 2, [330, 280, 230, 190, 150]);
  p.text(`${diffName(app.diff)}, ${clock(Math.max(0, app.t))} of ${clock(s.length)}`, PAD, 90 + h + 80, { size: 66, color: DIM });
  if (!app.waiting) {
    word(p, 'again', 'Start over', PAD, 960, () => app.again(), { size: 120 });
    word(p, 'quit', 'Leave', PAD + 640, 960, () => app.leave(), { size: 120 });
  }
}

export function results(p, app) {
  const r = app.result;
  const s = app.song;
  p.text(r.failed ? 'Failed' : r.rank, PAD - 10, r.failed ? 380 : 446, { size: r.failed ? 300 : 480, weight: 800, face: BIG, color: r.failed ? INK : RED });
  p.text(thousands(r.score), PAD, 640, { size: 170, weight: 800, face: BIG });
  p.text(`${(r.percent * 100).toFixed(1)}%${r.newBest ? ', new best' : ''}`, PAD, 730, { size: 66 });
  const x = 860;
  const h = p.title(s.title, x - 4, 84, W - x - PAD, 230, 2, [170, 140, 112, 96]);
  p.text(diffName(app.diff), x, 84 + h + 62, { size: 54, color: DIM });

  const rows = [
    ['Cut', `${r.cut} of ${r.total}`],
    ['Longest combo', r.full ? `${r.maxCombo}, no breaks` : String(r.maxCombo)],
    ['Missed', String(r.miss)],
    ['Bad cuts', String(r.bad)],
  ];
  if (r.bomb) rows.push(['Bombs hit', String(r.bomb)]);
  rows.forEach(([a, b], i) => {
    const y = 480 + i * 66;
    p.text(a, x, y, { size: 44, color: DIM });
    p.text(b, x + 325, y, { size: 44 });
  });
  if (r.swingN) {
    const bx = 1450;
    const bar = (label, v, max, y) => {
      p.text(label, bx, y, { size: 32, color: DIM });
      p.text(`${v.toFixed(1)} of ${max}`, W - PAD, y, { size: 32, align: 'right' });
      p.rect(bx, y + 16, W - PAD - bx, 16, '#a39b8e');
      p.rect(bx, y + 16, ((W - PAD - bx) * v) / max, 16, INK);
    };
    bar('Wind-up', r.pre * 70, 70, 480);
    bar('Follow-through', r.post * 30, 30, 584);
    bar('Center', r.acc, 15, 688);
  }
  if (r.timeN > 20) {
    const ms = Math.round(r.early * 1000);
    p.text(ms === 0 ? 'On average you cut right on the beat' : `On average you cut ${Math.abs(ms)} ms ${ms < 0 ? 'before' : 'after'} the beat`, PAD, 860, { size: 46 });
  }
  word(p, 'songs', 'Songs', PAD, 1040, () => app.leave(), { size: 120 });
}

export function sync(p, app) {
  const y = app.sync;
  p.text('Sound delay', PAD, 170, { size: 150, weight: 800, face: BIG });
  p.text('Pull the trigger on every tick you hear.', PAD, 262, { size: 52 });
  p.text(`${settings.audioOffset > 0 ? '+' : ''}${settings.audioOffset} ms`, PAD, 580, { size: 320, weight: 800, face: BIG });
  const n = y.taps.length;
  for (let i = 0; i < 16; i++) p.rect(PAD + i * 60, 660, i < n ? 26 : 8, 70, INK);
  if (y.result !== null) p.text(y.result, PAD, 830, { size: 52, color: RED });
  key(p, 's-', '-', 1300, 400, 150, 150, () => app.nudge(-5), { size: 110 });
  key(p, 's+', '+', 1480, 400, 150, 150, () => app.nudge(5), { size: 110 });
  word(p, 'done', 'Done', PAD, 1040, () => app.show('settings'), { size: 120 });
}
