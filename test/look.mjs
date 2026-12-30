import { readFileSync } from 'node:fs'; import { readBsor } from './bsor.js';
for (const f of process.argv.slice(2)) { const r = readBsor(readFileSync(f)); const c=[0,0,0,0]; r.notes.forEach(n=>c[n.type]++);
 console.log(f, r.info, r.frames.length, r.frames.at(-1).time, 'good/bad/miss/bomb', c, r.walls.length, r.heights.length);
 const g=r.notes.filter(n=>n.type===0); console.log(g[0], 'miss dt', r.notes.filter(n=>n.type===2).map(n=>(n.event-n.spawn).toFixed(3)).slice(0,8), 'z', g.slice(0,6).map(n=>n.point[2].toFixed(2)), 'head', r.frames[500].head.p);}
