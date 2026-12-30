// The quarry, as shapes. An underground chamber where stone was sawn out block by block: low roof over
// your head, a higher room beyond, a beam of rock left standing across it, a side gallery on the right
// and a shaft to the open far ahead. Long light blades are still stuck in the cuts they made.
//
// The same file is read by the game and by bake/, which works out how light from every group of blades
// falls on every surface. Change anything here and the light has to be baked again (npm run bake).

export const GROUPS = { back: 0, over: 1, leftNear: 2, leftFar: 3, rightNear: 4, rightFar: 5, lane: 6, work: 7 };
export const ATLAS = 1024;

let seed = 3;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.hypot(...a);
const unit = (a) => { const l = len(a) || 1; return a.map((x) => x / l); };

export function buildQuarry() {
  seed = 3;
  const quads = [];
  // a, b, c, d around the face; n points out of the stone. kind: 0 stone, 1 floor, 2 wood, 3 steel, 4 lamp
  const quad = (p, out, kind, density, extra = {}) => {
    let n = unit(cross(sub(p[1], p[0]), sub(p[3], p[0])));
    if (len(sub(p[1], p[0])) < 1e-6) n = unit(cross(sub(p[2], p[1]), sub(p[3], p[1])));
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { p = [p[0], p[3], p[2], p[1]]; n = n.map((x) => -x); }
    quads.push({ p, n, kind, density, group: -1, ...extra });
  };
  const FACES = [
    [[0, 3, 7, 4], 'x0'], [[1, 5, 6, 2], 'x1'], [[0, 1, 2, 3], 'z0'], [[4, 7, 6, 5], 'z1'], [[3, 2, 6, 7], 'y1'], [[0, 4, 5, 1], 'y0'],
  ];
  // A sawn mass. top: how far each side of the top moves outwards [x0, x1, z0, z1]. yaw turns it.
  const stone = (x0, x1, y0, y1, z0, z1, { top = [0, 0, 0, 0], low = [0, 0], yaw = 0, skip = '', d = 7, kind = 0 } = {}) => {
    const c = [
      [x0, y0 + low[0], z0], [x1, y0 + low[1], z0], [x1 + top[1], y1, z0 + top[2]], [x0 - top[0], y1, z0 + top[2]],
      [x0, y0 + low[0], z1], [x1, y0 + low[1], z1], [x1 + top[1], y1, z1 - top[3]], [x0 - top[0], y1, z1 - top[3]],
    ];
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, a = (yaw * Math.PI) / 180;
    for (const q of c) { const x = q[0] - mx, z = q[2] - mz; q[0] = mx + x * Math.cos(a) + z * Math.sin(a); q[2] = mz - x * Math.sin(a) + z * Math.cos(a); }
    const mid = c.reduce((s, q) => s.map((v, i) => v + q[i] / 8), [0, 0, 0]);
    const id = rnd();
    for (const [f, name] of FACES) {
      if (skip.includes(name)) continue;
      const p = f.map((i) => c[i]);
      const m = p.reduce((s, q) => s.map((v, i) => v + q[i] / 4), [0, 0, 0]);
      quad(p, sub(m, mid), kind, d, { id });
    }
  };
  // A straight bar between two points: rails, ladders, cables, lamps.
  const bar = (a, b, w, h, kind, extra = {}) => {
    const t = unit(sub(b, a));
    const s = unit(cross(t, Math.abs(t[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0]));
    const u = cross(s, t);
    const at = (e, i, j) => e.map((v, k) => v + s[k] * i * w * 0.5 + u[k] * j * h * 0.5);
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const [p, q] = [c[i], c[(i + 1) % 4]];
      const out = s.map((v, k) => v * (p[0] + q[0]) + u[k] * (p[1] + q[1]));
      quad([at(a, ...p), at(a, ...q), at(b, ...q), at(b, ...p)], out, kind, extra.d || 6, extra);
    }
    for (const [e, k] of [[a, -1], [b, 1]]) quad(c.map((q) => at(e, ...q)), t.map((v) => v * k), kind, 6, extra);
  };

  // The room
  stone(-14, -8.2, 0, 9, 10, -8, { top: [0, 0.7, 0, 0], skip: 'x0 y0 z0 y1' });
  stone(7.4, 14, 0, 9, 10, -4.8, { top: [0.4, 0, 0, 0.5], skip: 'x1 y0 z0 y1' });
  stone(-22, -13.2, 0, 14.5, -8, -25, { skip: 'x0 y0 z0 z1 y1' });
  stone(-14, 14, 8.4, 9.4, 10, -6.4, { low: [0, 0.5], skip: 'x0 x1 y1 z0' }); // the low roof
  stone(-22, 30, 14, 15, -6.4, -26, { skip: 'x0 x1 y1 z0 z1', d: 4 });
  stone(-14, 14, 0, 9, 11, 10, { skip: 'x0 x1 y0 y1 z0', d: 4 }); // behind you
  // Left: two benches where slices were taken out, and a slice that was cut and never moved
  stone(-13.2, -7.3, 0, 1.55, -10.4, -24.6, { skip: 'x0 y0 z1' });
  stone(-13.2, -10, 1.55, 3.4, -15.2, -24.6, { skip: 'x0 y0 z1' });
  stone(-9.7, -8.1, 1.55, 2.65, -17, -20.4, { yaw: 7, skip: 'y0' });
  // The pillar and the beam it carries
  stone(-9.4, -5.1, 0, 14.5, -25.4, -30, { top: [1.6, 1.5, 0.5, 0], skip: 'y0 y1' });
  stone(-16, 13, 7.4, 14.5, -26, -29.6, { low: [-0.5, 1.4], skip: 'y1' });
  stone(-22, -9.4, 0, 14.5, -25, -30, { skip: 'x0 y0 y1 z1' });
  // Right: a gallery with a low roof, held up by one block
  stone(10.2, 30, 5.4, 14.5, -4.8, -24, { low: [0, -0.8], skip: 'x1 y1 z1' });
  stone(5.7, 9.6, 0, 14.5, -11.6, -15.6, { top: [1.1, 1.4, 0.7, 0.4], yaw: 5, skip: 'y0 y1' });
  stone(26, 30, 0, 6, -4.8, -24, { skip: 'x1 y0 y1 z0 z1', d: 4 });
  stone(14, 30, 0, 9, -3.8, -4.8, { skip: 'x0 x1 y0 y1 z0', d: 4 });
  stone(8.4, 30, 0, 14.5, -24, -34, { top: [0.6, 0, 0, 0], skip: 'x1 y0 y1' });
  stone(12.4, 15.6, 0, 1.3, -17.6, -20, { yaw: -11, skip: 'y0' });
  // The far room, open to the sky through a shaft
  const F = -61;
  stone(-22, -14.6, 0, 18, -30, F, { skip: 'x0 y0 y1 z0 z1', d: 4 });
  stone(10.4, 22, 0, 18, -34, F, { skip: 'x1 y0 y1 z0 z1', d: 4 });
  stone(-22, 22, 0, 18, F, F - 1, { skip: 'x0 x1 y0 y1 z1', d: 4 });
  stone(-14.6, -6.2, 0, 2.3, -38, F, { skip: 'x0 y0 z1', d: 4 });
  stone(-14.6, -9.4, 2.3, 4.9, -44, F, { skip: 'x0 y0 z1', d: 4 });
  stone(-14.6, -11.4, 4.9, 8.2, -50, F, { skip: 'x0 y0 z1', d: 4 });
  stone(4.4, 10.4, 0, 1.7, -46, F, { skip: 'x1 y0 z1', d: 4 });
  stone(6.6, 10.4, 1.7, 4.4, -52, F, { skip: 'x1 y0 z1', d: 4 });
  stone(-22, 0.5, 17, 18, -29.6, F, { skip: 'x0 y1 z0 z1', d: 3 });
  stone(7.6, 22, 17, 18, -29.6, F, { skip: 'x1 y1 z0 z1', d: 3 });
  stone(0.5, 7.6, 17, 24, -29.6, -46.5, { skip: 'x0 x1 y1 z0', d: 3 });
  stone(0.5, 7.6, 17, 24, -56.5, F, { skip: 'x0 x1 y1 z1', d: 3 });
  stone(-0.5, 0.5, 18, 24, -46.5, -56.5, { skip: 'x0 y1 y0 z0 z1', d: 3 });
  stone(7.6, 8.6, 18, 24, -46.5, -56.5, { skip: 'x1 y1 y0 z0 z1', d: 3 });

  // What stands around: two slabs that carry the numbers, offcuts, and the ladder someone left
  stone(-4.75, -2.5, 0.06, 2.62, -7.35, -7.62, { yaw: 13, d: 14 });
  stone(-4.4, -4.15, 0, 0.06, -7.2, -7.8, { yaw: 13, kind: 2, skip: 'y0' });
  stone(-3.1, -2.85, 0, 0.06, -7.2, -7.8, { yaw: 13, kind: 2, skip: 'y0' });
  stone(2.55, 4.35, 0, 2.1, -6.7, -7.5, { yaw: -10, d: 14, skip: 'y0' });
  stone(4.4, 6.3, 0, 1.2, -1.6, -4.3, { yaw: 5, d: 12, skip: 'y0' });
  stone(4.7, 5.9, 1.2, 1.95, -2.0, -3.7, { yaw: -8, d: 12, skip: 'y0' });
  stone(-5.9, -3.9, 0, 0.17, -1.1, -4.0, { yaw: -4, d: 12, skip: 'y0' });
  stone(-5.8, -3.85, 0.19, 0.36, -1.2, -4.05, { yaw: -1, d: 12 });
  stone(-5.95, -4.0, 0.38, 0.55, -1.05, -3.9, { yaw: -7, d: 12 });
  const L0 = [-7.0, 0, -5.4], L1 = [-7.75, 4.4, -5.7];
  for (const s of [-0.21, 0.21]) bar([L0[0], L0[1], L0[2] + s], [L1[0], L1[1], L1[2] + s], 0.035, 0.07, 3);
  for (let i = 1; i < 14; i++) { const k = i / 14.4; const p = L0.map((v, j) => v + (L1[j] - v) * k); bar([p[0], p[1], p[2] - 0.2], [p[0], p[1], p[2] + 0.2], 0.03, 0.03, 3, { d: 4 }); }

  // The track the blocks come in on
  for (const s of [-1, 1]) {
    bar([s * 1.24, 0.045, 0.9], [s * 1.24, 0.045, -30], 0.045, 0.07, 3, { d: 8 });
    bar([s * 1.24, 0.045, -30], [s * 1.24, 0.045, -60], 0.045, 0.07, 3, { d: 3 });
  }
  for (let z = 0.4; z > -44; z -= 0.86 + rnd() * 0.12) {
    const w = 1.5 + rnd() * 0.16, o = (rnd() - 0.5) * 0.12;
    stone(o - w, o + w, -0.02, 0.014, z + 0.085, z - 0.085, { yaw: (rnd() - 0.5) * 2.4, kind: 2, skip: 'y0', d: z > -20 ? 8 : 4 });
  }

  // The floor: fine where you look, coarser elsewhere
  const X = [-22, -6.5, 6.5, 30], Z = [11, 3, -14, -32, -61];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    quad([[X[i], 0, Z[j]], [X[i + 1], 0, Z[j]], [X[i + 1], 0, Z[j + 1]], [X[i], 0, Z[j + 1]]], [0, 1, 0], 1, i === 1 && j === 1 ? 12 : i === 1 && j === 2 ? 8 : 4, { id: 0.5 });
  }

  // The light. A blade is a square glass rod; power is how much light a metre of it gives.
  const lamps = [];
  const lamp = (g, a, b, power = 1, w = 0.07) => { lamps.push({ g: GROUPS[g], a, b, w }); bar(a, b, w, w, 4, { group: GROUPS[g], power, d: 0 }); };
  lamp('leftNear', [-8.0, 0.9, -1.2], [-7.62, 6.6, -4.4]);
  lamp('leftNear', [-7.75, 1.6, -12.2], [-9.5, 7.6, -14.4]);
  lamp('leftNear', [-13.0, 8.3, -11], [-13.0, 5.6, -20], 1);
  lamp('leftFar', [-8.3, 0.5, -25.1], [-6.3, 6.9, -25.1], 1.1);
  lamp('leftFar', [-9.0, 5.0, -45], [-13, 10.4, -49], 2);
  lamp('leftFar', [-14.4, 3.2, -36], [-14.4, 11.5, -33], 2);
  lamp('rightNear', [7.28, 6.6, 0.6], [7.25, 3.1, -4.0]);
  lamp('rightNear', [5.62, 0.05, -10.9], [6.35, 5.6, -11.35], 1.2);
  lamp('rightFar', [12.0, 0, -10.5], [12.5, 5.2, -11.6], 1.3);
  lamp('rightFar', [17, 0.1, -21.5], [21.5, 3.8, -22.6], 1.6);
  lamp('rightFar', [10.2, 4.6, -48], [10.2, 12, -44], 2);
  lamp('over', [-5.6, 10.6, -10.2], [-1.7, 9.6, -12.4], 1);
  lamp('over', [1.2, 11.6, -17.2], [4.9, 12.2, -15.2], 1);
  lamp('over', [-3.4, 9.9, -21.8], [0.2, 11.1, -21.0], 1);
  lamp('lane', [-1.78, 0.05, -2.6], [-1.66, 0.05, -6.0], 0.55, 0.05);
  lamp('lane', [1.72, 0.05, -9.6], [1.92, 0.05, -14.4], 0.7, 0.05);
  lamp('lane', [-1.7, 0.05, -19], [-1.95, 0.05, -25], 0.9, 0.05);
  quad([[1, 23.6, -47], [7.2, 23.6, -47], [7.2, 23.6, -56], [1, 23.6, -56]], [0, -1, 0], 4, 0, { group: GROUPS.back, power: 1.5, hidden: true });
  // Two caged bulbs for the people who work here
  for (const p of [[-6.6, 3.0, 2.0], [6.4, 2.75, -3.1], [15.5, 4.6, -15]]) {
    quad([[p[0] - 0.07, p[1], p[2] - 0.07], [p[0] + 0.07, p[1], p[2] - 0.07], [p[0] + 0.07, p[1], p[2] + 0.07], [p[0] - 0.07, p[1], p[2] + 0.07]], [0, -1, 0], 4, 0, { group: GROUPS.work, power: 26 });
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c = [p[0] + dx * 0.07, p[1] + 0.07, p[2] + dz * 0.07];
      quad([[c[0] - dz * 0.07, c[1] - 0.07, c[2] - dx * 0.07], [c[0] + dz * 0.07, c[1] - 0.07, c[2] + dx * 0.07], [c[0] + dz * 0.07, c[1] + 0.07, c[2] + dx * 0.07], [c[0] - dz * 0.07, c[1] + 0.07, c[2] - dx * 0.07]], [dx, 0, dz], 4, 0, { group: GROUPS.work, power: 26 });
    }
  }
  // Cables: the hanging blades and bulbs have to hang from something
  const wire = (a, b) => bar(a, b, 0.012, 0.012, 3, { d: 1, thin: true });
  for (const [p, y] of [[[-5.1, 10.5, -10.5], 14], [[-2.2, 9.75, -12.1], 14], [[1.7, 11.7, -16.9], 14], [[4.4, 12.1, -15.5], 14], [[-2.9, 10.1, -21.7], 14], [[-0.3, 10.95, -21.1], 14], [[-6.6, 3.14, 2.0], 8.45], [[6.4, 2.89, -3.1], 8.8], [[15.5, 4.74, -15], 5.2]]) wire(p, [p[0] + (rnd() - 0.5) * 0.2, y, p[2]]);

  pack(quads);
  return { quads, lamps };
}

// Gives every face its own patch of the light picture.
function pack(quads) {
  const G = 1;
  const list = [];
  for (const q of quads) {
    const e = unit(sub(q.p[1], q.p[0]));
    const f = cross(q.n, e);
    const uv = q.p.map((p) => { const d = sub(p, q.p[0]); return [d[0] * e[0] + d[1] * e[1] + d[2] * e[2], d[0] * f[0] + d[1] * f[1] + d[2] * f[2]]; });
    const u0 = Math.min(...uv.map((a) => a[0])), v0 = Math.min(...uv.map((a) => a[1]));
    q.local = uv.map(([a, b]) => [a - u0, b - v0]);
    q.size = [Math.max(...q.local.map((a) => a[0])), Math.max(...q.local.map((a) => a[1]))];
    q.origin = q.p[0].map((v, i) => v + e[i] * u0 + f[i] * v0);
    q.e = e; q.f = f;
    if (q.kind === 4) { q.rect = [0, 0, 0, 0]; continue; }
    q.tex = q.size.map((s) => Math.max(2, Math.ceil(s * q.density * 1.3) + 1));
    list.push(q);
  }
  list.sort((a, b) => b.tex[1] - a.tex[1] || b.tex[0] - a.tex[0]);
  let x = 0, y = 0, row = 0;
  for (const q of list) {
    const [w, h] = q.tex;
    if (x + w + G * 2 > ATLAS) { x = 0; y += row; row = 0; }
    q.rect = [x + G, y + G, w, h];
    x += w + G * 2;
    row = Math.max(row, h + G * 2);
  }
  quads.height = y + row;
  // Light sits at the middle of each texel, and the first and last texel lie on the edges of the face.
  for (const q of list) q.uv = q.local.map(([a, b]) => [
    (q.rect[0] + 0.5 + (a / (q.size[0] || 1)) * (q.rect[2] - 1)) / ATLAS,
    (q.rect[1] + 0.5 + (b / (q.size[1] || 1)) * (q.rect[3] - 1)) / ATLAS,
  ]);
}
