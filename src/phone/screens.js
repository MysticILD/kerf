// What a phone shows around the game: songs, settings, pause and results, painted on a sawn slab.
import { settings as S, bestOf, save } from '../settings.js';
import { cover, coverNow, plain } from '../beatsaver.js';
import { clock, diffName, modeName } from '../ui/screens.js';
import { HITS } from '../hits.js';
import { needsHome } from './full.js';
import { MID, WIDE } from './layout.js';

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

// The width of the track, a mark for the player, and red where the next wall is.
class Rail {
  constructor() {
    this.lanes = Array.from({ length: 4 }, () => el('i'));
    this.me = el('b');
    this.word = el('span');
    this.box = el('div', 'rail', ...this.lanes, this.me, this.word);
    this.box.hidden = true;
  }

  fit(p) {
    Object.assign(this, { w: p.w, h: p.h, at: p.at });
    const wide = WIDE * p.kx * p.px;
    const under = p.at + (MID - 0.33) * p.ky * p.px * 0.74 + 12;
    const y = Math.min(under, p.h - p.edge.bottom - 10);
    this.box.style.cssText = `width:${wide}px;left:${(p.w - wide) / 2}px;top:${y}px`;
  }

  // x: metres from the middle. d: what is coming, or null
  put(x, duck, d) {
    this.box.hidden = false;
    const near = d?.group ? Math.max(0, 1 - d.left / 1.1) : 0;
    this.lanes.forEach((l, i) => {
      const from = -1.2 + i * 0.6 + 0.05, to = from + 0.5;
      const hit = near > 0 && d.group.some((b) => b[0] < to && b[1] > from && (!duck || b[2] < 1.05));
      l.style.opacity = hit ? 0.35 + 0.65 * near : 0;
    });
    this.me.style.left = `${50 + (x / 2.4) * 100}%`;
    this.me.className = `${duck ? 'low' : ''}${d?.hit ? ' hit' : ''}`;
    // Said in words until it has been done a few times
    this.word.textContent = d && near > 0 && S.dodged < 4 && !d.safe ? { left: 'Lean left', right: 'Lean right', duck: 'Tip to duck' }[d.way] || '' : '';
  }
}

export class Screens {
  constructor(app, phone) {
    this.app = app;
    this.phone = phone;
    this.slab = el('main', 'slab');
    this.slab.id = 'slab';
    this.bar = el('div', 'ingame', word('Pause', () => app.pause()));
    this.guide = new Rail();
    phone.sheet.append(this.slab, this.bar, this.guide.box);
    plain.ok = true;
    this.key = '';
  }

  // The part of the screen that the slab leaves free, in pixels.
  free() {
    const { w, h, edge } = this.phone;
    const x = this.slab.offsetWidth, y = this.slab.offsetHeight;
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
    const done = () => { const ok = this.asking; this.asking = null; this.learn = null; ok(); };
    const say = el('p', 'say2', 'Lean the phone like a steering wheel to get past walls. Hold it however you like.');
    const acts = el('nav', 'acts');
    const still = word('Play without leaning', () => { S.move = 'still'; app.changed('move'); done(); });
    const go = word('Allow and play', () => {
      acts.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      phone.allow().then((moves) => {
        if (moves) { if (S.leant) done(); else practice(); return; }
        say.textContent = 'Your phone didn’t share its motion sensors, so walls won’t count. To change that, reload the page and allow motion when it asks.';
        acts.replaceChildren(word('Play', done, 'big'));
      });
    }, 'big');
    // A few seconds to try it before the first song
    const practice = () => {
      const strip = new Rail();
      const steps = [['Lean left', (m) => m.side < 0], ['Now right', (m) => m.side > 0], ['Tip it away from you to duck', (m) => m.duck && !m.side]];
      let i = 0, held = 0;
      phone.motion.centre();
      const start = word('Skip', () => { S.leant = 1; app.changed('leant'); done(); }, 'big');
      say.textContent = steps[0][0];
      say.className = 'say2 task';
      strip.box.classList.add('try');
      slab.insertBefore(strip.box, acts);
      acts.replaceChildren(start);
      this.learn = (dt) => {
        const m = phone.motion;
        strip.put(m.side * 0.72, m.duck, null);
        if (i >= steps.length) return;
        held = steps[i][1](m) ? held + dt : 0;
        if (held < 0.12) return;
        held = 0; i++;
        say.textContent = i < steps.length ? steps[i][0] : 'That’s all of it.';
        if (i === steps.length) start.textContent = 'Play';
      };
    };
    // Leaned far enough, an iPhone turns the page. The game holds its picture still through that, but it can be seen.
    const lie = phone.apple && !S.side ? el('p', 'dim tip', 'Does your iPhone turn the screen when you lean? Turn on its portrait lock and ', word('play sideways', () => { S.side = 1; app.changed('side'); lie.replaceChildren('Hold it sideways now, with the portrait lock on.'); }, 'inline'), '.') : null;
    slab.append(el('h1', '', 'Lean to dodge'), say, acts, ...(lie ? [lie] : []));
    if (phone.motion.live) practice(); else acts.append(go, still);
  }

  /** Every frame: the strip under the field that shows where the player is and what is in the way. */
  rail(game, dt) {
    this.learn?.(dt);
    const { guide, phone } = this;
    guide.box.hidden = !game;
    if (!game) return;
    if (guide.w !== phone.w || guide.h !== phone.h || guide.at !== phone.at) guide.fit(phone);
    const d = game.dodge;
    guide.put(d.x, phone.lean?.duck, d);
    if (d.passed > (this.seen || 0)) { S.dodged += 1; save(); }
    this.seen = d.passed;
  }

  // ---- pause and results ----

  pause() {
    const { app, slab } = this;
    if (slab.firstChild) return;
    slab.append(el('h1', '', app.song.title), el('p', 'dim', `${diffName(app.diff)}, ${clock(Math.max(0, app.t))} of ${clock(app.song.length)}`), this.turnTip(),
      el('nav', 'acts', word('Start over', () => app.again()), word('Songs', () => app.leave())));
  }

  // Said once it has happened, and not before
  turnTip() {
    if (!this.phone.turned || S.side) return '';
    return el('p', 'dim tip', 'Your phone turned the screen during the song. To stop that, turn on its portrait lock and ', word('play sideways', () => { S.side = 1; this.app.changed('side'); this.phone.turned = 0; this.slab.querySelector('.tip')?.remove(); }, 'inline'), '.');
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
      this.turnTip(),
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
        row('Lean to dodge walls', S.move === 'lean' ? 'On' : 'Off', () => { S.move = S.move === 'lean' ? 'still' : 'lean'; app.changed('move'); phone.setMove(); }),
        ...(S.move === 'lean' ? [row('How far to lean', { small: 'A little', normal: 'Normal', big: 'A lot' }[S.lean], () => { S.lean = { small: 'normal', normal: 'big', big: 'small' }[S.lean]; app.changed('lean'); })] : []),
        row('Play sideways', S.side ? 'Always' : 'When the phone is', () => { S.side = S.side ? 0 : 1; app.changed('side'); }),
        ...(S.side && !(S.move === 'lean' && phone.motion.live) ? [row('Top of the phone', S.top === 90 ? 'Left' : 'Right', () => { S.top = 360 - S.top; app.changed('top'); })] : []),
        ...(S.side && phone.apple ? [el('p', 'dim tip', 'Turn on your iPhone’s portrait lock, so that it never turns the screen itself.')] : []),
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
