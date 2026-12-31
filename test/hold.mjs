// Whichever way a phone is held when the song starts, the hall has to stand upright and lie straight ahead.
import * as THREE from 'three';
const D = 180 / Math.PI;
globalThis.window = {}; globalThis.screen = { orientation: { angle: 0 } };
const { Motion } = await import('../src/phone/motion.js');
const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x / D, y / D, z / D, 'YXZ'));
let bad = 0;
// The phone in the room (y up, screen towards the player), as the angles a browser gives
function angles(q) {
  const m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion(Math.SQRT1_2, 0, 0, Math.SQRT1_2).multiply(q)).elements; // to x east, y north, z up
  const R = (r, c) => m[c * 4 + r];
  const cb = R(2, 1);
  return { alpha: Math.atan2(-R(0, 1), R(1, 1)) * D, beta: Math.asin(Math.max(-1, Math.min(1, cb))) * D, gamma: Math.atan2(-R(2, 0), R(2, 2)) * D };
}
for (const [name, roll, angle] of [['upright', 0, 0], ['lying left', 90, 90], ['lying right', -90, 270], ['lying left, browser counts the other way', 90, 270], ['lying, rotation locked', 90, 0], ['lying right, rotation locked', -90, 0]]) {
  for (const tilt of [-5, -35, -60]) {
    for (const yaw of [0, 130]) {
      screen.orientation.angle = angle;
      const m = new Motion();
      let t = 1000;
      const hold = (dy, dx) => { const e = angles(Q(0, yaw, 0).multiply(Q(tilt, 0, 0)).multiply(Q(dx, dy, 0)).multiply(Q(0, 0, roll))); m.turn({ ...e, timeStamp: (t += 16) }); };
      hold(0, 0); m.centre();
      const go = (dy, dx, on) => { for (let i = 0; i < 120; i++) { hold(dy, dx); if (on) m.place([0, 0, 0], [0, 0, 0], true, t); m.frame(t, 0.016); } const f = new THREE.Vector3(0, 0, -1).applyQuaternion(m.look), u = new THREE.Vector3(0, 1, 0).applyQuaternion(m.look); return [Math.atan2(-f.x, -f.z) * D, Math.asin(f.y) * D, u.y].map((x) => +x.toFixed(1)); };
      const still = go(0, 0), left = go(12, 0), up = go(0, 12), cam = go(12, 0, true);
      const ok = Math.abs(still[0]) < 0.3 && Math.abs(still[1]) < 0.3 && left[0] > 4 && Math.abs(left[1]) < 2.5 && up[1] > 3 && Math.abs(up[0]) < 2.5 && cam[0] > 5 && cam[2] > 0.9;
      if (!ok) { bad++; console.log('BAD', name, { tilt, yaw }, { still, left, up, cam }); }
    }
  }
}
console.log(bad ? `${bad} wrong` : 'every way of holding it works');
process.exit(bad ? 1 : 0);
