// Small allocation-free vector helpers. Vectors are plain arrays or Float64Arrays.
export const RAD = Math.PI / 180;
export const DEG = 180 / Math.PI;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;

export function angleBetween(ax, ay, az, bx, by, bz) {
  const m = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz));
  if (m < 1e-12) return 0;
  return Math.acos(clamp((ax * bx + ay * by + az * bz) / m, -1, 1)) * DEG;
}

export function quatMul(o, a, b) {
  const [ax, ay, az, aw] = a;
  const [bx, by, bz, bw] = b;
  o[0] = aw * bx + ax * bw + ay * bz - az * by;
  o[1] = aw * by + ay * bw + az * bx - ax * bz;
  o[2] = aw * bz + az * bw + ax * by - ay * bx;
  o[3] = aw * bw - ax * bx - ay * by - az * bz;
  return o;
}

export function quatRotate(o, q, x, y, z) {
  const qx = q[0], qy = q[1], qz = q[2], qw = q[3];
  const tx = 2 * (qy * z - qz * y);
  const ty = 2 * (qz * x - qx * z);
  const tz = 2 * (qx * y - qy * x);
  o[0] = x + qw * tx + qy * tz - qz * ty;
  o[1] = y + qw * ty + qz * tx - qx * tz;
  o[2] = z + qw * tz + qx * ty - qy * tx;
  return o;
}

export function quatInvRotate(o, q, x, y, z) {
  const qx = -q[0], qy = -q[1], qz = -q[2], qw = q[3];
  const tx = 2 * (qy * z - qz * y);
  const ty = 2 * (qz * x - qx * z);
  const tz = 2 * (qx * y - qy * x);
  o[0] = x + qw * tx + qy * tz - qz * ty;
  o[1] = y + qw * ty + qz * tx - qx * tz;
  o[2] = z + qw * tz + qx * ty - qy * tx;
  return o;
}

export function nlerp(o, a, b, t) {
  const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1;
  const x = a[0] + (s * b[0] - a[0]) * t;
  const y = a[1] + (s * b[1] - a[1]) * t;
  const z = a[2] + (s * b[2] - a[2]) * t;
  const w = a[3] + (s * b[3] - a[3]) * t;
  const m = 1 / Math.sqrt(x * x + y * y + z * z + w * w);
  o[0] = x * m; o[1] = y * m; o[2] = z * m; o[3] = w * m;
  return o;
}

// Rotation of a basis given by its x, y and z axes.
export function quatFromBasis(o, xx, xy, xz, yx, yy, yz, zx, zy, zz) {
  const tr = xx + yy + zz;
  if (tr > 0) {
    const s = 0.5 / Math.sqrt(tr + 1);
    o[3] = 0.25 / s; o[0] = (yz - zy) * s; o[1] = (zx - xz) * s; o[2] = (xy - yx) * s;
  } else if (xx > yy && xx > zz) {
    const s = 2 * Math.sqrt(1 + xx - yy - zz);
    o[3] = (yz - zy) / s; o[0] = 0.25 * s; o[1] = (yx + xy) / s; o[2] = (zx + xz) / s;
  } else if (yy > zz) {
    const s = 2 * Math.sqrt(1 + yy - xx - zz);
    o[3] = (zx - xz) / s; o[0] = (yx + xy) / s; o[1] = 0.25 * s; o[2] = (zy + yz) / s;
  } else {
    const s = 2 * Math.sqrt(1 + zz - xx - yy);
    o[3] = (xy - yx) / s; o[0] = (zx + xz) / s; o[1] = (zy + yz) / s; o[2] = 0.25 * s;
  }
  return o;
}

/** Speed as an ear judges it: every doubling counts the same. least and most are where 0 and 1 are. */
export const rush = (speed, least, most) => Math.min(1, Math.max(0, Math.log(Math.max(speed, 1e-6) / least) / Math.log(most / least)));
