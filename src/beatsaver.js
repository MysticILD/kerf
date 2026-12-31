// Finding and downloading charts, and keeping the downloaded ones on the device.
import { unzip } from 'fflate';
import { parseInfo, parseJson, buildChart } from './core/chart.js';

const API = 'https://api.beatsaver.com';
export const PAGE = 6;

function tidy(doc) {
  const v = (doc.versions || []).find((x) => x.state === 'Published') || doc.versions?.[0];
  if (!v) return null;
  const m = doc.metadata || {};
  const diffs = (v.diffs || [])
    .filter((d) => d.characteristic !== 'Lightshow' && !d.ne && !d.me && !d.vivify && d.notes > 0)
    .map((d) => ({ mode: d.characteristic, name: d.difficulty, label: d.label || '', njs: d.njs, nps: d.nps, notes: d.notes }));
  if (!diffs.length) return null;
  return {
    id: doc.id, hash: v.hash, title: m.songName || doc.name, sub: m.songSubName || '', artist: m.songAuthorName || '',
    mapper: m.levelAuthorName || doc.uploader?.name || '', bpm: m.bpm, length: m.duration, cover: v.coverURL, zip: v.downloadURL, diffs,
  };
}

const ORDER = { top: 'Rating', new: 'Latest', picked: 'Curated' };

const ASK = 20; // songs asked for at a time
const TRIES = 8; // and how often in a row, when hardly any of them can be played here

// What the last search has brought so far. Beat Saver has filters for charts that need mods, but lets many of
// them through, so they are sorted out here and the pages are made of what is left.
let found = null;

async function ask(tab, query, page) {
  const p = new URLSearchParams({ sortOrder: query ? 'Relevance' : ORDER[tab] || 'Rating', noodle: 'false', me: 'false', vivify: 'false', pageSize: String(ASK) });
  if (query) p.set('q', query);
  else if (tab === 'picked') p.set('curated', 'true');
  let r;
  try {
    r = await fetch(`${API}/search/text/${page}?${p}`);
  } catch {
    throw new Error("Can't reach Beat Saver. Check your connection.");
  }
  if (!r.ok) throw new Error(r.status === 429 ? 'Beat Saver is asking for a short break. Try again in a minute.' : `Beat Saver answered with error ${r.status}.`);
  const j = await r.json();
  const docs = j.docs || [];
  return { songs: docs.map(tidy).filter(Boolean), last: docs.length < ASK || (j.info?.pages !== undefined && page + 1 >= j.info.pages) };
}

export async function browse(tab, query, page) {
  const key = `${tab}|${query}`;
  if (page === 0 || found?.key !== key) found = { key, songs: [], next: 0, end: false };
  const f = found;
  for (let n = 0; n < TRIES && !f.end && f.songs.length < (page + 1) * PAGE; n++) {
    const r = await ask(tab, query, f.next);
    f.next++;
    f.end = r.last;
    for (const s of r.songs) if (!f.songs.some((x) => x.hash === s.hash)) f.songs.push(s);
  }
  const full = Math.ceil(f.songs.length / PAGE);
  return { songs: f.songs.slice(page * PAGE, (page + 1) * PAGE), pages: f.end ? full : Math.max(full, page + 2) };
}

export async function download(url, onPart) {
  let r;
  try {
    r = await fetch(url);
  } catch {
    throw new Error("The download didn't start. Check your connection.");
  }
  if (!r.ok) throw new Error(r.status === 404 ? 'This chart was removed from Beat Saver.' : `The download failed with error ${r.status}.`);
  const total = +r.headers.get('content-length') || 0;
  if (!r.body) return new Uint8Array(await r.arrayBuffer());
  const reader = r.body.getReader();
  const parts = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    got += value.length;
    onPart?.(got, total);
  }
  const out = new Uint8Array(got);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

const text = (b) => new TextDecoder().decode(b);

/** An opened chart archive. */
export class Pack {
  static async open(bytes) {
    const files = await new Promise((ok, no) => {
      unzip(bytes, { filter: (f) => f.originalSize < 200e6 }, (e, d) => (e ? no(new Error("This file isn't a chart archive.")) : ok(d)));
    });
    return new Pack(files);
  }

  constructor(files) {
    this.files = new Map();
    for (const [k, v] of Object.entries(files)) this.files.set(k.split('/').pop().toLowerCase(), v);
    const info = this.files.get('info.dat');
    if (!info) throw new Error('There is no Info.dat in this archive, so it holds no chart.');
    this.info = parseInfo(parseJson(text(info)));
    this.info.diffs = this.info.diffs.filter((d) => d.mode !== 'Lightshow' && this.get(d.file)
      && !(d.requires || []).some((r) => /noodle|mapping ext|vivify/i.test(r)));
    if (!this.info.diffs.length) throw new Error('Every difficulty of this chart needs a mod that only runs in Beat Saber.');
  }

  get(name) { return name ? this.files.get(name.split('/').pop().toLowerCase()) : undefined; }
  json(name) { const b = this.get(name); return b ? parseJson(text(b)) : undefined; }

  chart(d, mirror) {
    return buildChart(this.json(d.file), this.info, { audioData: this.json(this.info.audioData), lightshow: this.json(d.lights), mirror });
  }

  audio() {
    const b = this.get(this.info.audioFile);
    if (!b) throw new Error("This chart's song file is missing.");
    return b.slice().buffer;
  }

  coverBlob() { const b = this.get(this.info.cover); return b ? new Blob([b]) : null; }
}

// Downloaded archives, in the browser's own storage.
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open('kerf', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('songs', { keyPath: 'key' }); r.result.createObjectStore('zips'); };
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
const run = async (stores, mode, fn) => {
  const db = await open();
  return new Promise((ok, no) => {
    const tx = db.transaction(stores, mode);
    const out = fn(tx);
    tx.oncomplete = () => { db.close(); ok(out?.result); };
    tx.onerror = tx.onabort = () => { db.close(); no(tx.error); };
  });
};

export const shelf = {
  async list() {
    try { return (await run(['songs'], 'readonly', (t) => t.objectStore('songs').getAll())).sort((a, b) => b.at - a.at); } catch { return []; }
  },
  async zip(key) {
    try { return await run(['zips'], 'readonly', (t) => t.objectStore('zips').get(key)); } catch { return null; }
  },
  async keep(key, bytes) {
    try { await run(['zips'], 'readwrite', (t) => { t.objectStore('zips').put(bytes, key); }); } catch { /* it lasts until the page is closed */ }
  },
  async add(song, bytes) {
    try {
      await run(['songs', 'zips'], 'readwrite', (t) => {
        t.objectStore('songs').put({ ...song, key: song.hash, at: Date.now() });
        t.objectStore('zips').put(bytes, song.hash);
      });
      return true;
    } catch { return false; }
  },
  async remove(key) {
    try { await run(['songs', 'zips'], 'readwrite', (t) => { t.objectStore('songs').delete(key); t.objectStore('zips').delete(key); }); } catch { /* nothing to remove */ }
  },
};

const covers = new Map();
export const plain = { ok: false };
export function cover(url, done) {
  if (!url) return null;
  const hit = covers.get(url);
  if (hit !== undefined) return hit.ready ? hit.img : null;
  const e = { ready: false, img: null };
  covers.set(url, e);
  fetch(url).then((r) => r.blob()).then((b) => createImageBitmap(b, { resizeWidth: 512, resizeHeight: 512, resizeQuality: 'high' }))
    .then((img) => { e.img = img; e.ready = true; done(); })
    .catch(() => {
      // Without leave to read it, a picture can still be shown on a page, but not in the hall.
      if (!plain.ok) { e.ready = true; done(); return; }
      const i = new Image();
      i.onload = () => { e.img = i; e.ready = true; done(); };
      i.onerror = () => { e.ready = true; done(); };
      i.src = url;
    });
  return null;
}

export async function coverFromPack(pack, key, done) {
  const b = pack.coverBlob();
  if (!b || covers.get(key)?.img) return;
  try {
    const img = await createImageBitmap(b, { resizeWidth: 512, resizeHeight: 512, resizeQuality: 'high' });
    covers.set(key, { ready: true, img });
    done?.();
  } catch { /* the archive's cover isn't a picture */ }
}
export const coverNow = (key) => covers.get(key)?.img || null;
