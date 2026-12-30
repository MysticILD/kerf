// What the board shows: song list, settings, keyboard, pause, results and the sound check.
import { W, H, BIG } from './panel.js';
import { settings, bestOf } from '../settings.js';
import { cover, coverNow } from '../beatsaver.js';

const PAD = 64;

export const diffName = (d) => (d.name === 'ExpertPlus' ? 'Expert+' : d.name);
const MODES = { Standard: 'Standard', OneSaber: 'One saber', NoArrows: 'No arrows', '90Degree': '90°', '360Degree': '360°', Lawless: 'Lawless', Legacy: 'Legacy' };
export const modeName = (m) => MODES[m] || m;
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const thousands = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

// The one thing you most likely came to press.
function main(p, id, label, x, y, w, h, size, act) {
  p.rect(x, y, w, h, p.theme.main, p.theme.round);
  p.text(label, x + w / 2, y + h * 0.5 + size * 0.345, { size, weight: 800, face: BIG, align: 'center', color: p.theme.onMain });
  p.area(id, x, y, w, h, act);
}

function plain(p, id, label, x, y, w, h, act, { on = false, size = 38 } = {}) {
  const T = p.theme;
  p.rect(x, y, w, h, on ? T.main : T.tile, T.round * 0.7);
  p.text(label, x + w / 2, y + h / 2 + size * 0.35, { size, weight: 700, align: 'center', color: on ? T.onMain : T.ink, max: w - 24 });
  p.area(id, x, y, w, h, act);
}

// Song art, cropped to fit.
function art(p, img, x, y, w, h, seed) {
  const { c } = p;
  c.save();
  c.beginPath(); c.roundRect(x, y, w, h, p.theme.round * 0.7); c.clip();
  if (img) {
    const iw = img.width, ih = img.height;
    const k = Math.max(w / iw, h / ih);
    c.drawImage(img, x + (w - iw * k) / 2, y + (h - ih * k) / 2, iw * k, ih * k);
  } else {
    // No picture yet: a plain tile with one cut through it, turned by the song's own key.
    c.fillStyle = p.theme.tile; c.fillRect(x, y, w, h);
    const a = ((((parseInt((seed || '0').slice(0, 6), 16) || 0) % 120) - 60) * Math.PI) / 180;
    c.translate(x + w / 2, y + h / 2);
    c.rotate(a);
    c.fillStyle = p.theme.on;
    c.fillRect(0, -w - h, w + h, (w + h) * 2);
  }
  c.restore();
}

function loading(p, x, y, w, h, k) {
  p.rect(x, y, w, h, p.theme.tile, p.theme.round);
  if (k > 0) p.rect(x, y, w * k, h, p.theme.main, p.theme.round);
}

// Stripes set as close together as the notes come: one bar for every note in a second and a half.
function density(p, nps, x, y, w, h, color) {
  const n = Math.max(1, nps * 1.5);
  const step = w / n;
  p.c.fillStyle = color;
  for (let i = 0; i < Math.round(n); i++) p.c.fillRect(x + i * step, y, Math.max(3, Math.min(8, step * 0.42)), h);
}

// The name with a blade's width taken out of it.
function logo(p, x, y, size) {
  const { c } = p;
  p.type(size, 800, BIG);
  const w = c.measureText('Kerf').width;
  for (const s of [1, -1]) {
    c.save();
    c.beginPath();
    const a = y - size * 0.16;
    const b = y - size * 0.54;
    c.moveTo(x - 20, a + s * 3); c.lineTo(x + w + 20, b + s * 3); c.lineTo(x + w + 20, y + s * size); c.lineTo(x - 20, y + s * size);
    c.clip();
    p.text('Kerf', x + s * size * 0.035, y, { size, weight: 800, face: BIG });
    c.restore();
  }
}

function top(p, app) {
  logo(p, PAD + 4, 126, 108);
  let x = 290;
  for (const [id, label] of [['top', 'Top rated'], ['new', 'New'], ['picked', 'Curated'], ['saved', 'Downloaded']]) {
    const on = app.tab === id && !app.query && app.view === 'songs';
    p.type(42, 700);
    const w = p.c.measureText(label).width;
    p.text(label, x, 114, { size: 42, weight: 700, color: on ? p.theme.ink : p.theme.dim });
    if (on) p.rect(x, 130, w, 6, p.theme.ink);
    p.area(`tab-${id}`, x, 66, w, 74, () => app.setTab(id), 14);
    x += w + 52;
  }
  const s = 1330;
  p.rect(s, 62, 300, 74, app.query ? p.theme.on : p.theme.tile, p.theme.round * 0.7);
  p.text(app.query || 'Search', s + 24, 113, { size: 40, weight: 500, color: app.query ? p.theme.ink : p.theme.dim, max: app.query ? 200 : 250 });
  p.area('search', s, 62, 300, 74, () => app.openKeys());
  if (app.query) {
    p.text('×', s + 268, 116, { size: 52, weight: 500, align: 'center' });
    p.area('unsearch', s + 236, 62, 64, 74, () => app.search(''));
  }
  const on = app.view === 'settings';
  p.text('Settings', W - PAD, 114, { size: 42, weight: 700, align: 'right', color: on ? p.theme.ink : p.theme.dim });
  p.area('settings', W - PAD - 160, 66, 160, 74, () => app.show(on ? 'songs' : 'settings'), 8);
  if (on) p.rect(W - PAD - 160, 130, 160, 6, p.theme.ink);
}

export function songs(p, app) {
  top(p, app);
  const x = PAD;
  const w = 1010;
  const y0 = 190;
  const rh = 158;
  const list = app.list;
  if (app.message) {
    p.wrap(app.message, x, y0 + 80, 60, w - 60, 3, { size: 48, weight: 500 });
    if (app.retry) plain(p, 'retry', 'Try again', x, y0 + 270, 280, 84, app.retry);
  }
  if (app.busy && !list.length) for (let i = 0; i < 6; i++) p.rect(x, y0 + i * rh, w, rh - 12, p.theme.tile, p.theme.round * 0.7);
  list.forEach((s, i) => {
    const y = y0 + i * rh;
    const on = app.song && app.song.hash === s.hash;
    if (on) p.rect(x, y, w, rh - 12, p.theme.on, p.theme.round * 0.7);
    art(p, cover(s.cover, () => p.refresh()) || coverNow(s.hash), x, y, rh - 12, rh - 12, s.hash);
    p.text(s.title, x + rh + 16, y + 70, { size: 64, weight: 800, face: BIG, max: w - rh - 170 });
    p.text(`${s.artist ? `${s.artist}, ` : ''}mapped by ${s.mapper}`, x + rh + 16, y + 118, { size: 33, color: p.theme.dim, max: w - rh - 50 });
    p.text(clock(s.length), x + w - 24, y + 66, { size: 38, weight: 500, align: 'right' });
    p.area(`song-${s.hash}`, x, y, w, rh - 12, () => app.pick(s));
  });
  // Pages
  const bx = x + w + 20;
  const arrow = (id, y, up, can) => {
    const { c } = p;
    if (can) p.rect(bx, y, 72, 220, p.theme.tile, p.theme.round * 0.7);
    c.strokeStyle = can ? p.theme.ink : p.theme.on;
    c.lineWidth = 9;
    c.beginPath();
    const m = y + 110;
    const d = up ? 1 : -1;
    c.moveTo(bx + 18, m + 9 * d); c.lineTo(bx + 36, m - 9 * d); c.lineTo(bx + 54, m + 9 * d);
    c.stroke();
    if (can) p.area(id, bx, y, 72, 220, () => app.turn(up ? -1 : 1));
  };
  if (app.pages > 1 || app.page > 0) {
    arrow('page-up', y0, true, app.page > 0);
    arrow('page-down', y0 + 6 * rh - 12 - 220, false, app.page + 1 < app.pages);
    p.text(String(app.page + 1), bx + 36, y0 + 3 * rh + 8, { size: 44, weight: 700, align: 'center' });
  }
  if (app.song && !app.message) detail(p, app, 1220);
}

function detail(p, app, x) {
  const s = app.song;
  const w = W - PAD - x;
  let y = 190;
  const n = p.wrap(s.title, 0, -900, 78, w, 2, { size: 84, weight: 800, face: BIG });
  const modeRow = new Set(s.diffs.map((d) => d.mode)).size > 1;
  const count = s.diffs.filter((d) => d.mode === app.mode).length;
  // The picture takes whatever height the text and the difficulties leave.
  const tall = Math.max(150, Math.min(360, 772 - n * 78 - 80 - (modeRow ? 62 : 0) - count * 70 - 30));
  art(p, cover(s.cover, () => p.refresh()) || coverNow(s.hash), x, y, w, tall, s.hash);
  y += tall + 78;
  p.wrap(s.title, x, y, 78, w, 2, { size: 84, weight: 800, face: BIG });
  y += n * 78 - 28;
  p.text(`${s.artist ? `${s.artist}, ` : ''}mapped by ${s.mapper}`, x, y, { size: 34, color: p.theme.dim, max: w });
  y += 48;
  p.text(`${clock(s.length)}, ${Math.round(s.bpm)} bpm`, x, y, { size: 34, color: p.theme.dim });
  if (app.tab === 'saved' && !app.query) {
    p.text('Delete', x + w, y, { size: 34, weight: 700, align: 'right' });
    p.area('delete', x + w - 110, y - 36, 110, 50, () => app.forget(s), 10);
  }
  y += 28;
  const modes = [...new Set(s.diffs.map((d) => d.mode))];
  if (modes.length > 1) {
    let mx = x;
    for (const m of modes.slice(0, 4)) {
      p.type(34, 700);
      const mw = p.c.measureText(modeName(m)).width;
      const on = m === app.mode;
      p.text(modeName(m), mx, y + 32, { size: 34, weight: 700, color: on ? p.theme.ink : p.theme.dim });
      if (on) p.rect(mx, y + 42, mw, 4, p.theme.ink);
      p.area(`mode-${m}`, mx, y, mw, 50, () => app.setMode(m), 8);
      mx += mw + 34;
    }
    y += 62;
  }
  const ds = s.diffs.filter((d) => d.mode === app.mode);
  const bottom = H - PAD - 118;
  const dh = Math.min(74, (bottom - 60 - y) / ds.length);
  ds.forEach((d, i) => {
    const dy = y + i * dh;
    const on = app.diff === d;
    if (on) p.rect(x, dy, w, dh - 6, p.theme.on, p.theme.round * 0.6);
    const ink = on ? p.theme.ink : p.theme.dim;
    p.text(diffName(d), x + 18, dy + dh / 2 + 10, { size: Math.min(40, dh * 0.56), weight: 700, color: ink });
    if (d.nps) {
      density(p, d.nps, x + 190, dy + 12, w - 330, dh - 30, on ? p.theme.ink : p.theme.on);
      p.text(`${d.nps.toFixed(1)}/s`, x + w - 18, dy + dh / 2 + 10, { size: Math.min(36, dh * 0.5), weight: 500, align: 'right', color: ink });
    }
    p.area(`diff-${i}`, x, dy, w, dh - 6, () => app.setDiff(d));
  });
  const b = app.diff && bestOf(s, app.diff);
  if (b) p.text(`Best ${thousands(b.score)}, ${(b.percent * 100).toFixed(1)}%${b.full ? ', full combo' : ''}`, x, bottom - 20, { size: 32, color: p.theme.dim });
  if (app.load) {
    loading(p, x, bottom, w, 118, app.load.part);
    p.text(app.load.text, x + w / 2, bottom - 20, { size: 34, align: 'center' });
  } else if (app.diff) {
    if (app.canPlay) {
      main(p, 'play', 'Play', x, bottom, w - 180, 112, 88, () => app.play());
      plain(p, 'watch', 'Watch', x + w - 160, bottom, 160, 112, () => app.play({ watch: true }), { size: 42 });
    } else main(p, 'watch', 'Watch', x, bottom, w, 112, 88, () => app.play({ watch: true }));
  }
}

export function settingsScreen(p, app) {
  top(p, app);
  const S = settings;
  const step = (key, by, lo, hi, digits = 0) => (dir) => { S[key] = +Math.min(hi, Math.max(lo, S[key] + by * dir)).toFixed(digits); app.changed(key); };
  const cycle = (key, vals) => (dir) => { S[key] = vals[(vals.indexOf(S[key]) + dir + vals.length) % vals.length]; app.changed(key); };
  const pct = (v) => `${Math.round(v * 100)}%`;
  const signed = (v, u) => `${v > 0 ? '+' : ''}${v}${u}`;
  const left = [
    ['Music', pct(S.music), step('music', 0.05, 0, 1, 2)],
    ['Hit sounds', pct(S.hits), step('hits', 0.05, 0, 1, 2)],
    ['Hit sounds play', { auto: 'Automatic', beat: 'On the beat', cut: 'On the cut' }[S.hitTiming], cycle('hitTiming', ['auto', 'beat', 'cut'])],
    ['Sound delay', signed(S.audioOffset, ' ms'), step('audioOffset', 5, -200, 400)],
    null,
    ['Frame rate', `${S.rate}`, cycle('rate', app.rates)],
    ['Sharpness', pct(S.sharp), cycle('sharp', [0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4])],
    ['Lights', S.arena === 'moving' ? 'Follow the song' : 'Still', cycle('arena', ['moving', 'still'])],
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
    ['Place', { hall: 'Hall', shore: 'Pier' }[S.look], cycle('look', ['hall', 'shore'])],
    ['No fail', S.noFail ? 'On' : 'Off', cycle('noFail', [false, true])],
    ['Left-handed charts', S.mirror ? 'On' : 'Off', cycle('mirror', [false, true])],
  ];
  const col = (rows, x, w, key) => rows.forEach((r, i) => {
    const y = 200 + i * 106;
    if (!r) {
      plain(p, 'sync', 'Set the delay by tapping along', x + 0, y, w, 78, () => app.show('sync'), { size: 36 });
      return;
    }
    p.text(r[0], x, y + 52, { size: 40, weight: 700 });
    const b = 78;
    const vx = x + w - 440;
    plain(p, `${key}${i}-`, '−', vx, y, b, b, () => r[2](-1), { size: 50 });
    p.text(r[1], vx + 220, y + 52, { size: 36, align: 'center', max: 270 });
    plain(p, `${key}${i}+`, '+', vx + 440 - b, y, b, b, () => r[2](1), { size: 50 });
  });
  col(left, PAD, 860, 'l');
  col(right, 1000, 856, 'r');
  if (S.height) plain(p, 'autoheight', 'Measure my height', 1416, 200 + 8 * 106 + 16, 440, 78, () => { S.height = 0; app.changed('height'); }, { size: 36 });
  plain(p, 'defaults', 'Reset all', PAD, H - 130, 240, 78, () => app.resetSettings(), { size: 36 });
}

const ROWS = ['1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
export function keys(p, app) {
  p.rect(PAD, 70, W - PAD * 2 - 420, 120, p.theme.tile, p.theme.round);
  p.text(app.typed || 'Song, artist, mapper or map key', PAD + 36, 152, { size: 64, weight: 500, color: app.typed ? p.theme.ink : p.theme.dim, max: W - PAD * 2 - 500 });
  plain(p, 'cancel', 'Cancel', W - PAD - 390, 70, 390, 120, () => app.show('songs'), { size: 52 });
  ROWS.forEach((r, i) => {
    const kw = 164;
    const x0 = (W - r.length * (kw + 12) + 12) / 2;
    [...r].forEach((k, j) => plain(p, `k-${k}`, k, x0 + j * (kw + 12), 260 + i * 156, kw, 142, () => app.key(k), { size: 66 }));
  });
  const y = 260 + 4 * 156;
  plain(p, 'k-back', 'Delete', PAD, y, 330, 142, () => app.key('back'), { size: 52 });
  plain(p, 'k-space', 'Space', PAD + 350, y, 900, 142, () => app.key(' '), { size: 52 });
  plain(p, 'k-go', 'Search', PAD + 1270, y, W - PAD * 2 - 1270, 142, () => app.search(app.typed), { size: 52, on: true });
}

export function pause(p, app) {
  const s = app.song;
  art(p, coverNow(s.hash) || cover(s.cover, () => p.refresh()), PAD, 190, 520, 520, s.hash);
  const x = 660;
  const n = p.wrap(s.title, x, 290, 128, W - x - PAD, 2, { size: 138, weight: 800, face: BIG });
  p.text(`${diffName(app.diff)}, ${clock(Math.max(0, app.t))} of ${clock(s.length)}`, x, 290 + n * 128 - 40, { size: 48, color: p.theme.dim });
  if (!app.waiting) {
    main(p, 'resume', 'Resume', PAD, 880, 700, 160, 112, () => app.resume());
    plain(p, 'again', 'Start over', 800, 880, 500, 160, () => app.again(), { size: 56 });
    plain(p, 'quit', 'Leave', 1330, 880, W - PAD - 1330, 160, () => app.leave(), { size: 56 });
  }
}

export function results(p, app) {
  const r = app.result;
  const s = app.song;
  p.text(r.failed ? 'Failed' : r.rank, PAD - 6, 400, { size: r.failed ? 250 : 400, weight: 800, face: BIG });
  const x = 860;
  const n = p.wrap(s.title, x, 170, 92, W - x - PAD, 2, { size: 100, weight: 800, face: BIG });
  p.text(`${s.artist ? `${s.artist}, ` : ''}mapped by ${s.mapper}`, x, 140 + n * 92, { size: 38, color: p.theme.dim, max: W - x - PAD });
  p.text(diffName(app.diff), x, 200 + n * 92, { size: 44, weight: 700 });
  p.text(thousands(r.score), PAD, 560, { size: 130, weight: 800, face: BIG });
  p.text(`${(r.percent * 100).toFixed(1)}%`, PAD, 640, { size: 60, weight: 500 });
  if (r.newBest) p.text('New best', PAD + 220, 640, { size: 48, weight: 700, color: p.theme.main });

  const rows = [
    ['Cut', `${r.cut} of ${r.total}`],
    ['Longest combo', r.full ? `${r.maxCombo}, no breaks` : String(r.maxCombo)],
    ['Missed', String(r.miss)],
    ['Bad cuts', String(r.bad)],
  ];
  if (r.bomb) rows.push(['Bombs hit', String(r.bomb)]);
  rows.forEach(([a, b], i) => {
    const y = 510 + i * 64;
    p.text(a, x, y, { size: 42, color: p.theme.dim });
    p.text(b, x + 330, y, { size: 42, weight: 700 });
  });
  // How the average cut was earned, drawn as the swing it was.
  if (r.swingN) {
    const bx = 1440;
    const bar = (label, v, max, y) => {
      p.text(label, bx, y, { size: 36, color: p.theme.dim });
      p.text(`${v.toFixed(1)} of ${max}`, W - PAD, y, { size: 36, weight: 700, align: 'right' });
      p.rect(bx, y + 16, W - PAD - bx, 14, p.theme.tile);
      p.rect(bx, y + 16, ((W - PAD - bx) * v) / max, 14, p.theme.ink);
    };
    bar('Wind-up', r.pre * 70, 70, 510);
    bar('Follow-through', r.post * 30, 30, 606);
    bar('Center', r.acc, 15, 702);
  }
  if (r.timeN > 20) {
    const ms = Math.round(r.early * 1000);
    p.text(ms === 0 ? 'On average you cut right on the beat' : `On average you cut ${Math.abs(ms)} ms ${ms < 0 ? 'before' : 'after'} the beat`, PAD, 850, { size: 40 });
  }
  main(p, 'again', 'Play again', PAD, 930, 700, 150, 104, () => app.again());
  plain(p, 'songs', 'Songs', 800, 930, 420, 150, () => app.leave(), { size: 56 });
}

export function sync(p, app) {
  const y = app.sync;
  p.text('Sound delay', PAD, 170, { size: 130, weight: 800, face: BIG });
  p.wrap('Tap the trigger on every tick you hear.', PAD, 260, 60, 1200, 2, { size: 48 });
  p.text(`${settings.audioOffset > 0 ? '+' : ''}${settings.audioOffset} ms`, PAD, 560, { size: 260, weight: 800, face: BIG });
  const n = y.taps.length;
  for (let i = 0; i < 16; i++) p.rect(PAD + i * 60, 640, 44, 44, i < n ? p.theme.main : p.theme.tile);
  if (y.result !== null) p.text(y.result, PAD, 780, { size: 48 });
  plain(p, 's-', '−', 1180, 380, 140, 140, () => app.nudge(-5), { size: 80 });
  plain(p, 's+', '+', 1340, 380, 140, 140, () => app.nudge(5), { size: 80 });
  plain(p, 'done', 'Done', PAD, 960, 420, 140, () => app.show('settings'), { size: 56, on: true });
}
