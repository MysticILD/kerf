// A made-up chart with walls to dodge and a click on every beat, for the tests of the phone version. Import it before launch().
import { extra, doc } from './browser.mjs';
import { zipSync, strToU8 } from 'fflate';
const rate = 22050, bpm = 120, beats = 64, secs = beats / 2 + 3;
const pcm = new Int16Array(rate * secs);
for (let b = 0; b < beats; b++) for (let k = 0; k < 900; k++) pcm[Math.round(b * 0.5 * rate) + k] += 9000 * Math.exp(-k / 160) * Math.sin(k * (b % 4 ? 0.09 : 0.05));
const wav = new Uint8Array(44 + pcm.length * 2), dv = new DataView(wav.buffer);
const str = (o, s) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
str(0, 'RIFF'); dv.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); str(36, 'data'); dv.setUint32(40, pcm.length * 2, true); wav.set(new Uint8Array(pcm.buffer), 44);
const _notes = [], _obstacles = [];
// Every eight beats another wall: left half, right half, a ceiling, the two lanes in the middle
export const WALLS = [];
for (let b = 4; b < beats; b++) {
  const w = (b >> 3) % 4, inside = b % 8 >= 4 && b >= 8;
  const lanes = inside ? [[2, 3], [0, 1], [1, 2], [0, 3]][w] : [1, 2];
  const down = b % 2 ? 0 : 1;
  _notes.push({ _time: b, _lineIndex: lanes[b % 2], _lineLayer: down ? 0 : b % 3 ? 0 : 1, _type: b % 2, _cutDirection: down });
  if (b % 8 === 4 && b >= 8) {
    _obstacles.push({ _time: b, _duration: 2.5, _lineIndex: [0, 2, 0, 1][w], _type: w === 2 ? 1 : 0, _width: [2, 2, 4, 2][w] });
    WALLS.push({ t: b / 2, end: (b + 2.5) / 2, way: ['right', 'left', 'duck', 'left'][w] });
  }
}
const info = { _version: '2.0.0', _songName: 'Walls', _songAuthorName: '', _levelAuthorName: 'test', _beatsPerMinute: bpm, _songFilename: 'c.egg', _difficultyBeatmapSets: [{ _beatmapCharacteristicName: 'Standard', _difficultyBeatmaps: [{ _difficulty: 'Easy', _beatmapFilename: 'e.dat', _noteJumpMovementSpeed: 11, _noteJumpStartBeatOffset: 0 }] }] };
extra.push({ doc: doc(['c', '', 'Walls', '', 'test', bpm, secs, [['Easy', 11, _notes.length, 2]]], 7), zip: zipSync({ 'Info.dat': strToU8(JSON.stringify(info)), 'e.dat': strToU8(JSON.stringify({ _version: '2.2.0', _notes, _obstacles, _events: [] })), 'c.egg': wav }) });
