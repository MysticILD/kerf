// Exact pictures of play at a steady 72 frames a second, from the player's eyes: every frame is worked
// out, and only the wanted moments are drawn. node test/frames.mjs <Bad|Angel|were|0..> <diff> <name> <t> [t ...]
import { launch } from './browser.mjs';
import './tour-songs.mjs';
const [title, diff, name, ...times] = process.argv.slice(2);
const { page, log, close } = await launch({ width: 1100, height: 1000 });
const look = process.env.LOOK || 'hall';
await page.evaluate(async (title, diff, from, look) => {
  const k = kerf;
  k.settings.look = look; k.setLook();
  k.flatCamera = function () { this.camera.position.set(0, 1.72, 0); this.camera.rotation.set(-0.08, 0, 0); this.camera.fov = 92; this.camera.updateProjectionMatrix(); };
  k.pick(/^\d+$/.test(title) ? k.list[+title] : k.list.find((s) => s.title.startsWith(title)));
  k.setDiff(k.song.diffs[diff]);
  const g = k.go.bind(k);
  k.go = function () { delete this.go; this.from = from; this.game.reset(from); g(); k.renderer.setAnimationLoop(null); };
  k.play({ watch: true });
}, title, +diff, +times[0] - 5, look);
await page.evaluate(() => kerf.stage.place.ready);
await page.waitForFunction('kerf.state === "playing" || kerf.message', { timeout: 30000 });
let i = 0;
for (const T of times) {
  await page.evaluate((T, from) => {
    const k = kerf;
    if (window.vt === undefined) { window.vt = from; k.t = from; window.draw = k.renderer.render.bind(k.renderer); k.renderer.render = () => {}; k.audio.songTime = () => window.vt; }
    while (window.vt < T) { window.vt += 1 / 72; k.frame(1e6 + window.vt * 1000, null); }
    window.draw(k.scene, k.camera);
  }, +T, +times[0] - 5);
  await page.screenshot({ path: `shots/${look}-${name}-${i++}.png` });
}
console.log(name, await page.evaluate(() => JSON.stringify([kerf.message, kerf.state, kerf.game?.tally, kerf.renderer.info.render])));
const err = log.filter((l) => !/404/.test(l)); if (err.length) console.log(err.slice(0, 4).join('\n'));
await close();
