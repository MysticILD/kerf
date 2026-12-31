// What a phone shows around the game: songs, settings, pause and results, painted on a sawn slab.
import { settings as S, bestOf } from '../settings.js';
import { cover, coverNow, plain } from '../beatsaver.js';
import { clock, diffName, modeName } from '../ui/screens.js';
import { HITS } from '../hits.js';
import { needsHome } from './full.js';

const el = (tag, cls, ...kids) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.append(...kids.filter((k) => k !== null && k !== undefined));
  return e;
};
const word = (label, act, cls = '') => {
  const b = el('button', `word ${cls}`, label);
  b.type = 'button';
  b.onclick = act;
  return b;
};
const thousands = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
export const TOUCH = (d) => ({ ...d, mode: `${d.mode}/touch` }); // swipes have their own best scores

export class Screens {
  constructor(app, phone) {
    this.app = app;
    this.phone = phone;
    this.slab = el('main', 'slab');
    this.slab.id = 'slab';
    this.bar = el('div', 'ingame', word('Pause', () => app.pause()), this.centre = word('Center', () => phone.centre()));
    document.body.append(this.slab, this.bar);
    plain.ok = true;
    this.key = '';
  }

  // The part of the screen that the slab leaves free, in pixels.
  free() {
    const r = this.slab.getBoundingClientRect();
    const { w, h, edge, left, top } = this.phone;
    const x = r.right - left, y = r.bottom - top;
    return this.phone.tall ? { x: 0, y, w, h: h - y - edge.bottom / 2 } : { x, y: 0, w: w - x - edge.right, h: h - edge.bottom / 2 };
  }

  paint() {
    if (this.queued) return;
    this.queued = true;
    queueMicrotask(() => { this.queued = false; this.draw(); });
  }

  draw() {
    const { app } = this;
    const on = app.state === 'playing' || app.state === 'loading' || (app.state === 'paused' && app.waiting > 0);
    document.body.classList.toggle('out', on);
    this.centre.hidden = S.move === 'still';
    if (on) return;
    const view = this.asking ? 'ask' : app.state === 'paused' ? 'pause' : app.state === 'results' ? 'results' : app.view === 'keys' ? 'songs' : app.view;
    if (view !== this.view) { this.slab.replaceChildren(); this.view = view; this.key = ''; this.slab.dataset.view = view; }
    if (view === 'ask') this.askDraw(); else this[view]();
  }

  // ---- songs ----

  songs() {
    const { app, slab } = this;
    if (!slab.firstChild) {
      this.find = el('input', 'find');
      Object.assign(this.find, { type: 'search', placeholder: 'Search songs', enterKeyHint: 'search', autocomplete: 'off', spellcheck: false });
      this.find.setAttribute('aria-label', 'Search Beat Saver');
      const go = () => { if (this.find.value.trim() !== app.query) app.search(this.find.value); };
      this.find.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); this.find.blur(); } };
      this.find.onblur = go;
      this.tabs = el('nav', 'tabs');
      this.list = el('div', 'list');
      this.list.onscroll = () => { if (this.list.scrollTop + this.list.clientHeight > this.list.scrollHeight - 160) this.fetchMore(); };
      this.foot = el('div', 'foot');
      slab.append(el('div', 'top', this.find, needsHome() ? word('Full screen', () => app.show('home')) : null, word('Settings', () => app.show('settings'))), this.tabs, this.list, this.foot);
    }
    if (document.activeElement !== this.find) this.find.value = app.query;
    this.tabs.replaceChildren(...[['top', 'Top rated'], ['new', 'New'], ['picked', 'Curated'], ['saved', 'Downloaded']].map(([id, label]) => (
      word(label, () => app.setTab(id), app.tab === id && !app.query ? 'on' : ''))));

    // Pages follow each other in one long list.
    const key = `${app.tab}|${app.query}`;
    if (key !== this.key) { this.key = key; this.all = []; this.list.scrollTop = 0; }
    if (app.page === 0 && !app.busy) { if (this.all[0]?.hash !== app.list[0]?.hash || app.tab === 'saved') this.all = []; }
    for (const s of app.list) if (!this.all.some((x) => x.hash === s.hash)) this.all.push(s);
    const rows = this.all.map((s) => this.row(s));
    if (app.message) rows.push(el('p', 'say', app.message, app.retry ? word('Try again', app.retry, 'red') : null));
    else if (app.busy && !this.all.length) rows.push(el('p', 'say', 'Loading songs'));
    const top = this.list.scrollTop;
    this.list.replaceChildren(...rows);
    this.list.scrollTop = top;
    // A tall screen has room for more than one page of them.
    if (this.list.scrollHeight < this.list.clientHeight + 160) this.fetchMore();
    this.paintFoot();
  }

  fetchMore() {
    const { app } = this;
    if (app.busy || app.message || app.page + 1 >= app.pages) return;
    app.turn(1);
  }

  row(s) {
    const { app } = this;
    const pic = el('canvas', 'pic');
    const n = pic.width = pic.height = 168;
    const img = cover(s.cover, () => this.paint()) || coverNow(s.hash);
    const c = pic.getContext('2d');
    if (img) {
      const k = Math.max(n / img.width, n / img.height);
      c.drawImage(img, (n - img.width * k) / 2, (n - img.height * k) / 2, img.width * k, img.height * k);
    } else {
      c.fillStyle = '#8d867b'; c.fillRect(0, 0, n, n);
      c.fillStyle = '#1b1917'; c.textAlign = 'center'; c.font = `800 ${n * 0.6}px "Big Shoulders Stencil", "Sofia Sans Extra Condensed"`;
      c.fillText(s.title.trim().slice(0, 2), n / 2, n * 0.7, n * 0.86);
    }
    const b = el('button', `song${app.song?.hash === s.hash ? ' on' : ''}`, pic, el('span', 'names', el('b', '', s.title), el('span', '', `${s.artist ? `${s.artist}, ` : ''}mapped by ${s.mapper}`)), el('span', 'len', clock(s.length)));
    b.type = 'button';
    b.onclick = () => app.pick(s);
    return b;
  }

  paintFoot() {
    const { app, foot } = this;
    const s = app.song;
    if (!s || app.message) { foot.replaceChildren(); return; }
    if (app.load) {
      const fill = el('i');
      fill.style.width = `${Math.round((app.load.part || 0) * 100)}%`;
      foot.replaceChildren(el('p', 'load', app.load.text, el('span', 'bar', fill)));
      return;
    }
    const modes = [...new Set(s.diffs.map((d) => d.mode))];
    const best = app.diff && bestOf(s, TOUCH(app.diff));
    foot.replaceChildren(...[
      modes.length > 1 ? el('nav', 'tabs small', ...modes.map((m) => word(modeName(m), () => app.setMode(m), m === app.mode ? 'on' : ''))) : null,
      el('nav', 'diffs', ...s.diffs.filter((d) => d.mode === app.mode).map((d) => {
        const b = word(diffName(d), () => app.setDiff(d), app.diff === d ? 'on' : '');
        if (d.nps) b.append(el('small', '', `${d.nps.toFixed(1)}/s`));
        return b;
      })),
      best ? el('p', 'best', `Best ${thousands(best.score)}, ${(best.percent * 100).toFixed(1)}%${best.full ? ', full combo' : ''}`) : null,
      app.tab === 'saved' && !app.query ? word('Delete', () => app.forget(s), 'red') : null,
    ].filter(Boolean));
  }

  // ---- before a song in which the phone moves ----

  // Phones only ask about their sensors when something was tapped, and forget the answer with the page.
  ask() {
    return new Promise((ok) => {
      this.asking = ok;
      this.draw();
    });
  }

  askDraw() {
    const { app, phone, slab } = this;
    if (slab.firstChild) return;
    const done = () => { const ok = this.asking; this.asking = null; ok(); };
    const say = el('p', 'say2', S.move === 'camera'
      ? 'Tilt or move the phone to look around the track and to get past walls. The camera’s pictures stay on your phone.'
      : 'Tilt the phone to look around the track and to get past walls.');
    const acts = el('nav', 'acts', word('Play', () => {
      acts.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      phone.allow().then((moves) => {
        if (moves) { done(); return; }
        say.textContent = 'Your phone didn’t share its motion sensors, so the view stays still. To change that, reload the page and allow motion when it asks.';
        acts.replaceChildren(word('Play', done, 'big'));
      });
    }, 'big'), word('Keep the view still', () => { S.move = 'still'; app.changed('move'); done(); }, 'big'));
    slab.append(el('h1', '', 'Hold it straight'), say, acts);
  }

  // ---- pause and results ----

  pause() {
    const { app, slab } = this;
    if (slab.firstChild) return;
    slab.append(el('h1', '', app.song.title), el('p', 'dim', `${diffName(app.diff)}, ${clock(Math.max(0, app.t))} of ${clock(app.song.length)}`),
      el('nav', 'acts', word('Start over', () => app.again()), word('Songs', () => app.leave())));
  }

  results() {
    const { app, slab } = this;
    if (slab.firstChild) return;
    const r = app.result;
    const n = (a, b) => el('p', 'line', el('span', '', a), el('b', '', b));
    const early = r.timeN > 20 ? Math.round(r.early * 1000) : 0;
    slab.append(
      el('div', 'score', el('h1', r.failed ? 'red' : 'red rank', r.failed ? 'Failed' : r.rank), el('div', '', el('b', 'sum', thousands(r.score)), el('p', '', `${(r.percent * 100).toFixed(1)}%${r.newBest ? ', new best' : ''}`))),
      el('h2', '', app.song.title), el('p', 'dim', diffName(app.diff)),
      el('div', 'lines',
        n('Cut', `${r.cut} of ${r.total}`), n('Longest combo', r.maxCombo), n('Missed', r.miss), n('Wrong way', r.bad),
        ...(r.swingN ? [n('Run-up', `${(r.pre * 70).toFixed(0)} of 70`), n('Follow-through', `${(r.post * 30).toFixed(0)} of 30`), n('Center', `${r.acc.toFixed(0)} of 15`)] : [])),
      ...(Math.abs(early) >= 12 ? [el('p', 'dim', `On average you cut ${Math.abs(early)} ms ${early < 0 ? 'before' : 'after'} the beat`)] : []),
      el('nav', 'acts', word('Songs', () => app.leave())));
  }

  // ---- how to get rid of Safari's bars ----

  home() {
    const { app, slab } = this;
    if (slab.firstChild) return;
    slab.append(
      el('div', 'top', el('h1', '', 'Full screen'), word('Songs', () => app.show('songs'))),
      el('p', 'say2', 'Safari only gives web pages the whole screen when they’re opened from the Home Screen.'),
      el('ol', 'steps',
        el('li', '', 'Tap ', el('b', '', 'Share'), ' in Safari. On newer iPhones it’s behind the ··· button.'),
        el('li', '', 'Pick ', el('b', '', 'Add to Home Screen'), '.'),
        el('li', '', 'Open Kerf from there.')),
      el('p', 'say2', 'Songs you downloaded here have to be downloaded again there.'));
  }

  // ---- settings ----

  settings() {
    const { app, slab, phone } = this;
    const at = slab.querySelector('.rows')?.scrollTop || 0;
    const step = (k, by, lo, hi, d = 2) => (dir) => { S[k] = +Math.min(hi, Math.max(lo, S[k] + by * dir)).toFixed(d); app.changed(k); };
    const flip = (k, a = false, b = true) => () => { S[k] = S[k] === a ? b : a; app.changed(k); };
    const pct = (v) => `${Math.round(v * 100)}%`;
    const row = (name, value, act, two) => el('div', 'row', el('span', '', name), two
      ? el('span', 'set', word('−', () => act(-1), 'key'), el('b', '', value), word('+', () => act(1), 'key'))
      : word(value, act, 'val'));
    slab.replaceChildren(
      el('div', 'top', el('h1', '', 'Settings'), word('Songs', () => app.show('songs'))),
      el('div', 'rows',
        row('Music', pct(S.music), step('music', 0.05, 0, 1), true),
        row('Hit volume', pct(S.hits), step('hits', 0.05, 0, 1), true),
        row('Hit sound', S.hit === 'own' ? S.hitName || 'Your own' : HITS[S.hit], () => { const k = S.hitName ? Object.keys(HITS) : ['slice', 'snap', 'spark']; S.hit = k[(k.indexOf(S.hit) + 1) % k.length]; app.changed('hit'); }),
        el('div', 'row', this.hitRow()),
        row('Sound delay', `${S.audioOffset > 0 ? '+' : ''}${S.audioOffset} ms`, step('audioOffset', 5, -200, 400, 0), true),
        el('div', 'row', word('Set the delay by tapping along', () => app.show('sync'), 'red')),
        row('Phone motion', { still: 'Off', tilt: 'Tilt', camera: 'Tilt and camera' }[S.move], () => { S.move = { still: 'tilt', tilt: 'camera', camera: 'still' }[S.move]; app.changed('move'); phone.setMove(); }),
        row('Fingers', S.fingers === 'any' ? 'Any color' : 'Left red, right blue', flip('fingers', 'any', 'sides')),
        ...(phone.canTick ? [row('Vibration', S.buzz > 0 ? 'On' : 'Off', () => { S.buzz = S.buzz > 0 ? 0 : 1; app.changed('buzz'); })] : []),
        row('Place', { hall: 'Quarry', shore: 'Pier' }[S.look], flip('look', 'hall', 'shore')),
        row('Lights', S.arena === 'moving' ? 'Follow the song' : 'Still', flip('arena', 'moving', 'still')),
        row('No fail', S.noFail ? 'On' : 'Off', flip('noFail')),
        row('Left-handed charts', S.mirror ? 'On' : 'Off', flip('mirror')),
        el('div', 'row', this.fileRow())));
    slab.querySelector('.rows').scrollTop = at;
  }

  hitRow() {
    const i = el('input');
    Object.assign(i, { type: 'file', accept: 'audio/*,.wav,.mp3,.ogg,.m4a,.flac' });
    const w = el('label', 'word red', 'Use your own hit sound', i);
    i.onchange = async () => { const f = i.files[0]; if (!f) return; const wrong = await this.app.openHit(f); if (wrong) w.firstChild.textContent = wrong; };
    return w;
  }

  fileRow() {
    const i = el('input');
    Object.assign(i, { type: 'file', accept: '.zip,application/zip' });
    i.onchange = async () => { const f = i.files[0]; if (f) this.app.openFile(new Uint8Array(await f.arrayBuffer()), f.name.replace(/\.zip$/i, '')); };
    return el('label', 'word', 'Open a chart file', i);
  }

  sync() {
    const { app, slab } = this;
    const { sync } = app;
    if (!slab.firstChild) {
      this.ticks = el('div', 'ticks');
      this.ms = el('b', 'sum');
      this.told = el('p', 'say2');
      const pad = el('button', 'pad', 'Tap on every tick');
      pad.type = 'button';
      pad.addEventListener('touchstart', (e) => { e.preventDefault(); app.audio.wake(); app.tap(e.timeStamp); }, { passive: false });
      slab.append(el('div', 'top', el('h1', '', 'Sound delay'), word('Done', () => app.show('settings'))), this.ms, this.ticks, this.told, pad);
    }
    this.ms.textContent = `${S.audioOffset} ms`;
    this.ticks.replaceChildren(...Array.from({ length: 16 }, (_, i) => el('i', i < sync.taps.length ? 'on' : '')));
    this.told.textContent = sync.result || '';
  }
}
