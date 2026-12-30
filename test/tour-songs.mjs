// Example charts that ship with bsmap, added to the pretend Beat Saver with silent audio.
import { extra, doc, zipMap } from './browser.mjs';
import { unzipSync, zipSync } from 'fflate';
const EX = '/home/user/ref/bsmap/tests/resources/examples/';
const silent = new Uint8Array(44 + 8000 * 400); { const d = new DataView(silent.buffer); const s = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); d.setUint32(4, silent.length - 8, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 4000, true); d.setUint32(28, 8000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); s(36, 'data'); d.setUint32(40, silent.length - 44, true); }
let k = 10;
const add = (dir, title, artist, mapper, bpm, diffs) => {
  const z = unzipSync(zipMap(EX + dir));
  const i = Object.keys(z).find((n) => n.toLowerCase() === 'info.dat'); const j = JSON.parse(new TextDecoder().decode(z[i]));
  z[j._songFilename || j.audio.songFilename] = silent;
  const d = doc([String(k), '', title, artist, mapper, bpm, 220, diffs], k++); d.versions[0].hash = `e${k}`.padEnd(40, 'b'); d.versions[0].coverURL = ''; d.versions[0].downloadURL = `https://r2cdn.beatsaver.com/${d.versions[0].hash}.zip`;
  extra.push({ doc: d, zip: zipSync(z, { level: 0 }) });
};
add('Bad Apple!!', 'Bad Apple!!', 'Alstroemeria Records', 'Kival Evan', 138, [['ExpertPlus', 16.8, 2152, 9.8]]);
add('Angel Voices', 'Angel Voices', 'Virtual Self', 'Kival Evan', 160, [['Easy', 10, 709, 2.2], ['Hard', 13, 1431, 4.5], ['ExpertPlus', 17, 2186, 6.9]]);
add('werewolf howls', 'werewolf howls. (a very long title that has to be cut somewhere)', 'xi', 'Kival Evan', 190, [['Easy', 12, 258, 1.9], ['ExpertPlus', 20, 909, 6.8]]);
