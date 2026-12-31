// Leaning, with made-up hands: every way of holding a phone, and thumbs that shove it with every swipe.
import * as THREE from 'three';
const D = 180 / Math.PI;
globalThis.window = {}; globalThis.screen = { orientation: { angle: 0 } };
const { Lean, FAR, Dodge, spot } = await import('../src/phone/lean.js');
const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x / D, y / D, z / D, 'YXZ'));
let bad = 0, lies = 0;
const ok = (what, v, more = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'BAD ', what, more); };
// The phone in the room (y up, screen towards the player), as the angles a browser gives
function angles(q) {
  const m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion(Math.SQRT1_2, 0, 0, Math.SQRT1_2).multiply(q)).elements; // to x east, y north, z up
  const R = (r, c) => m[c * 4 + r];
  return { alpha: Math.atan2(-R(0, 1), R(1, 1)) * D, beta: Math.asin(Math.max(-1, Math.min(1, R(2, 1)))) * D, gamma: Math.atan2(-R(2, 0), R(2, 2)) * D };
}
// tilt: how far it leans back, 0 upright, -90 flat on a table. roll: how it is turned in the hand.
const player = (tilt, yaw, roll) => {
  const m = new Lean(); m.angle = lies; let t = 1000;
  return { m, hold(clockwise, tip, dt = 1 / 60, busy = false) {
    const q = Q(0, yaw, 0).multiply(Q(tilt, 0, 0)).multiply(Q(tip, 0, 0)).multiply(Q(0, 0, -clockwise)).multiply(Q(0, 0, roll));
    m.turn({ ...angles(q), timeStamp: (t += dt * 1000) }); m.frame(dt, FAR.normal, busy); return m; } };
};
let wrong = 0;
for (const [name, roll, angle] of [['upright', 0, 0], ['lying left', 90, 90], ['lying right', -90, 270], ['lying, rotation locked', 90, 0]]) {
  for (const tilt of [5, -20, -45, -65]) for (const yaw of [0, 130]) {
    lies = angle;
    const p = player(tilt, yaw, roll); const run = (c, x, s = 0.5) => { for (let i = 0; i < s * 60; i++) p.hold(c, x); return [p.m.side, p.m.duck]; };
    // Lying further back, the same turn of the wrist lowers one side less, so people lean further
    const l = 16 / Math.cos(tilt / D);
    const r = [run(0, 0, 2), run(-l, 0), run(0, 0), run(l, 0), run(0, 0), run(0, -19), run(0, 0)].map(String);
    if (String(r) !== String([[0, false], [-1, false], [0, false], [1, false], [0, false], [0, true], [0, false]])) { wrong++; console.log('BAD ', name, { tilt, yaw }, r.join(' | ')); }
  }
}
ok('every way of holding it works', !wrong);
// Which side it lies on is read from gravity alone, whatever the picture is doing
{ const r = []; for (const [roll, want] of [[90, 90], [-90, 270], [0, 0], [70, 90], [-65, 270], [20, 0]]) for (const angle of [0, 90, 270]) { lies = angle; const p = player(-30, 40, roll); p.hold(0, 0); r.push(p.m.lying === want); } ok('knows which side it lies on', r.every(Boolean), r.filter((x) => !x).length); }

// Thumbs. Every swipe shoves the phone by a few degrees within a tenth of a second and the hands bring it back.
lies = 90;
let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.2832 * rnd());
function thumbs(rate, shove) {
  const kicks = [];
  return (t, dt) => {
    if (rnd() < rate * dt) kicks.push({ t, r: gauss() * shove, p: gauss() * shove * 1.3 });
    let r = 0.35 * Math.sin(t * 50) + 1.5 * Math.sin(t * 0.7), p = 0.35 * Math.sin(t * 43) + 2 * Math.sin(t * 0.5);
    for (const k of kicks) { const u = (t - k.t) / 0.09; if (u < 9) { const s = u < 1 ? Math.sin(u * 1.571) : Math.exp(-(u - 1) * 0.8) * Math.cos((u - 1) * 1.6); r += k.r * s; p += k.p * s; } }
    while (kicks.length && t - kicks[0].t > 1) kicks.shift();
    return [r, p, kicks.some((k) => t - k.t < 0.13)];
  };
}
for (const [name, rate, shove, most, need] of [['calm', 2, 1.5, 0, 1], ['quick song', 6, 3, 0.5, 0.98], ['wild', 9, 4.5, 6, 0.93]]) {
  // A song without walls: how often would it have stepped aside by itself?
  let p = player(-30, 0, 90); let h = thumbs(rate, shove), steps = 0, ducks = 0, was = 0, wasD = false; const long = 240, dt = 1 / 60;
  for (let t = 0; t < long; t += dt) { const [r, x, busy] = h(t, dt); const m = p.hold(r, x, dt, busy); if (m.side && m.side !== was) steps++; if (m.duck && !wasD) ducks++; was = m.side; wasD = m.duck; }
  // And one with a wall every three seconds that has to be leaned away from. The player starts to lean a third to two
  // thirds of a second before it, by 14 to 24 degrees, in a fifth of a second.
  p = player(-30, 0, 90); h = thumbs(rate, shove); let got = 0, n = 0; const d = new Dodge(); let wait = [];
  for (let k = 0; k < 80; k++) {
    const t0 = 2 + k * 3, left = k % 2 === 0; const w = { t: t0, end: t0 + 0.6, box: left ? [0, 1.2, 0.1, 3, 0, 0] : [-1.2, 0, 0.1, 3, 0, 0] };
    const from = t0 - 0.33 - rnd() * 0.33, far = (14 + rnd() * 10) / Math.cos(30 / D) * (left ? -1 : 1); let hurt = false, over = null;
    for (let t = t0 - 2; t < t0 + 1; t += dt) {
      const [r, x, busy] = h(t, dt); const u = Math.min(1, Math.max(0, (t - from) / 0.2)) - Math.min(1, Math.max(0, (t - t0 - 0.65) / 0.2));
      const m = p.hold(r + far * u * u * (3 - 2 * u), x, dt, busy); if (over === null && m.side === (left ? -1 : 1)) { over = t - from; wait.push(over); }
      if (d.step(t, dt, [w], m.side, m.duck)) hurt = true;
    }
    n++; if (!hurt) got++;
  }
  wait.sort((a, b) => a - b);
  ok(`${name}: ${rate} swipes a second that shove it ${shove} degrees`, steps / (long / 60) <= most && got / n >= need, `stepped aside by itself ${(steps / (long / 60)).toFixed(1)} times a minute, ducked ${(ducks / (long / 60)).toFixed(1)}; got past ${got} of ${n} walls, over there ${(wait[wait.length >> 1] * 1000).toFixed(0)} ms after starting to lean`);
}

{ const p = player(-30, 0, 90); let r = []; const go = (c, s) => { for (let i = 0; i < s * 60; i++) p.hold(c, 0); r.push(p.m.side); };
  go(0, 0.1); go(-20, 0.4); go(0, 0.4); ok('leaning right after the start is a lean, not the new middle', String(r) === '0,-1,0', r);
  r = []; go(0, 3); go(17, 1); go(17, 6); go(0, 0.1); go(0, 7); go(0, 0.1); ok('a grip that has moved for good becomes the middle, and back', r[1] === 1 && r[2] === 0 && r[5] === 0, r); }

// Walls: standing in the middle, leaning, ducking
const W = (x, w, y = 0, h = 5) => [-1.2 + x * 0.6, -1.2 + (x + w) * 0.6, 0.1 + y * 0.6, 0.1 + (y + h) * 0.6];
ok('a wall in an outer lane leaves you alone', spot(0, false, [W(0, 1), W(3, 1)]) !== null);
ok('half the track has to be leaned away from', spot(0, false, [W(0, 2)]) === null && spot(1, false, [W(0, 2)]) > 0.3 && spot(-1, false, [W(0, 2)]) === null);
ok('in a narrow gap, leaning the right way is enough', Math.abs(spot(1, false, [W(0, 2), W(3, 1)]) - 0.3) < 0.17, spot(1, false, [W(0, 2), W(3, 1)]));
ok('a low ceiling has to be ducked', spot(0, false, [W(0, 4, 2, 3)]) === null && spot(0, true, [W(0, 4, 2, 3)]) !== null);
const all = new Dodge(); let hit = false; for (let t = 0; t < 1; t += 0.02) hit ||= all.step(t, 0.02, [{ t: 0, end: 1, box: [...W(0, 4), 0, 0] }], 0, false);
ok('no way out is nobody’s fault', !hit);
const blink = new Dodge(); for (let t = 0; t < 1; t += 0.02) hit ||= blink.step(t, 0.02, [{ t: 0.5, end: 0.52, box: [...W(0, 3), 0, 0] }], 0, false);
ok('walls that only flash by don’t count', !hit);
process.exit(bad ? 1 : 0);
