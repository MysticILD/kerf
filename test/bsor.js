// Reads recorded plays (BS Open Replay) and turns them to this game's axes.
export function readBsor(buf) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let p = 0;
  const i32 = () => ((p += 4), dv.getInt32(p - 4, true));
  const f32 = () => ((p += 4), dv.getFloat32(p - 4, true));
  const i64 = () => ((p += 8), Number(dv.getBigInt64(p - 8, true)));
  const u8 = () => dv.getUint8(p++);
  const str = () => { const n = i32(); const s = new TextDecoder().decode(buf.subarray(p, p + n)); p += n; return s; };
  if (i32() !== 0x442d3d69) throw new Error('not a replay');
  u8();
  u8();
  const info = {};
  for (const k of ['version', 'gameVersion', 'timestamp', 'playerID', 'playerName', 'platform', 'trackingSystem', 'hmd', 'controller', 'hash', 'songName', 'mapper', 'difficulty']) info[k] = str();
  info.score = i32();
  for (const k of ['mode', 'environment', 'modifiers']) info[k] = str();
  info.jumpDistance = f32();
  info.leftHanded = !!u8();
  for (const k of ['height', 'startTime', 'failTime', 'speed']) info[k] = f32();
  u8();
  const pose = () => { const v = [f32(), f32(), f32(), f32(), f32(), f32(), f32()]; return { p: [v[0], v[1], -v[2]], q: [-v[3], -v[4], v[5], v[6]] }; };
  const frames = Array.from({ length: i32() }, () => ({ time: f32(), fps: i32(), head: pose(), left: pose(), right: pose() }));
  u8();
  const notes = Array.from({ length: i32() }, () => {
    const n = { id: i32(), event: f32(), spawn: f32(), type: i32() };
    if (n.type < 2) {
      n.speedOK = !!u8(); n.directionOK = !!u8(); n.saberTypeOK = !!u8(); n.tooSoon = !!u8();
      n.speed = f32(); n.dir = [f32(), f32(), -f32()]; n.saber = i32(); n.timeDev = f32(); n.dirDev = f32();
      n.point = [f32(), f32(), -f32()]; n.normal = [f32(), f32(), -f32()];
      n.dist = f32(); n.angle = f32(); n.before = f32(); n.after = f32();
    }
    return n;
  });
  u8();
  const walls = Array.from({ length: i32() }, () => ({ id: i32(), energy: f32(), time: f32(), spawn: f32() }));
  u8();
  const heights = Array.from({ length: i32() }, () => ({ height: f32(), time: f32() }));
  return { info, frames, notes, walls, heights };
}
