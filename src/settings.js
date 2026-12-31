const KEY = 'kerf.settings';
export const DEFAULTS = {
  music: 0.8, hits: 0.7, audioOffset: 0, hitTiming: 'auto', hit: 'slice', hitName: '',
  angle: 5, toeIn: 7, reach: 6, buzz: 1,
  height: 0, rate: 90, sharp: 1, arena: 'moving', look: 'hall',
  noFail: false, mirror: false,
  move: 'still', lean: 'normal', leant: 0, dodged: 0, side: 0, top: 90, fingers: 'any', // on a phone
};
export const settings = { ...DEFAULTS };
try { Object.assign(settings, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* fresh start */ }
// The blades used to point 15 degrees further down. Whoever left that as it was gets the new angle, whoever chose
// one of their own keeps it.
if (!settings.straight) { if (settings.angle === 20) settings.angle = DEFAULTS.angle; settings.straight = 1; }
// Phones used to have a tilt that turned the view, and a mode that followed the camera.
if (settings.move === 'tilt') settings.move = 'lean';
if (settings.move !== 'lean') settings.move = 'still';
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* private window */ } };

const BEST = 'kerf.best';
let best = {};
try { best = JSON.parse(localStorage.getItem(BEST) || '{}'); } catch { /* none yet */ }
export const bestOf = (song, d) => best[`${song.hash}/${d.mode}/${d.name}`];
export function record(song, d, r) {
  const k = `${song.hash}/${d.mode}/${d.name}`;
  const old = best[k];
  if (old && old.score >= r.score) return false;
  best[k] = { score: r.score, percent: r.percent, rank: r.rank, full: r.full };
  try { localStorage.setItem(BEST, JSON.stringify(best)); } catch { /* private window */ }
  return true;
}
