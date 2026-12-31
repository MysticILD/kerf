// The song list, against a pretend Beat Saver that lets charts with mods through, as the real one does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { browse } from '../src/beatsaver.js';

let asked = [];
const all = Array.from({ length: 50 }, (_, i) => ({
  id: String(i), name: `Song ${i}`, uploader: { name: 'm' }, metadata: { songName: `Song ${i}`, bpm: 100, duration: 100 },
  versions: [{ hash: `h${i}`, state: 'Published', downloadURL: '', coverURL: '', diffs: [{ characteristic: 'Standard', difficulty: 'Hard', notes: 9, njs: 10, nps: 1, ne: i < 23 || i % 3 === 0 }] }],
}));
globalThis.fetch = async (u) => {
  const url = new URL(u);
  asked.push(url);
  const page = +url.pathname.split('/').pop(), n = +url.searchParams.get('pageSize');
  return { ok: true, json: async () => ({ docs: all.slice(page * n, (page + 1) * n), info: { pages: Math.ceil(all.length / n) } }) };
};

test('charts that need mods are left out, and pages stay full', async () => {
  asked = [];
  const a = await browse('top', '', 0);
  assert.equal(a.songs.length, 6);
  assert.equal(a.songs[0].title, 'Song 23');
  assert.ok(a.pages > 1);
  const b = await browse('top', '', 1);
  assert.equal(b.songs.length, 6);
  assert.ok(!b.songs.some((s) => a.songs.some((x) => x.hash === s.hash)));
  const c = await browse('top', '', 2);
  assert.equal(c.songs.length, 6);
  assert.equal(c.pages, 3);
  assert.ok(asked.length <= 3);
});

test('a new search starts over', async () => {
  const a = await browse('top', 'x', 0);
  assert.equal(a.songs[0].title, 'Song 23');
  assert.equal(asked.at(-1).searchParams.get('q'), 'x');
});
