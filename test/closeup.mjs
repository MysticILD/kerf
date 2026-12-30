// A block seen up close, whole and just cut. node test/closeup.mjs
import { launch } from './browser.mjs';
const { page, log, close } = await launch({ width: 1600, height: 1000 });
await page.evaluate(async (look) => {
  const k = kerf; k.settings.look = look; k.setLook(); await k.stage.place.ready;
  k.renderer.setAnimationLoop(null);
  k.panel.visible = false; k.offer.hide();
  k.offer.frame = () => null;
  k.flatCamera = function () { this.camera.position.set(-0.05, 1.42, 0.05); this.camera.rotation.set(-0.09, 0, 0); document.getElementById('bar').hidden = true; document.getElementById('bar').style.display = 'none'; this.camera.fov = 54; this.camera.updateProjectionMatrix(); };
  const E = kerf.camera.rotation.constructor, Q = kerf.camera.quaternion.constructor;
  const q = (x, y, z) => new Q().setFromEuler(new E(x, y, z)).toArray();
  const note = (c, x, y, z, r, dot = false) => ({ kind: 'note', chain: false, dot, c, id: 0, pos: [x, y, z], rot: q(...r) });
  k.offer.list = [note(1, -0.62, 1.42, -1.5, [0.05, 0.42, 0.0]), note(0, 0.02, 1.62, -2.4, [0.1, -0.12, 0.5], true)];
  let t = 100;
  const step = (dt) => { t += dt; k.frame(1e6 + t * 1000, null); };
  const draw = k.renderer.render; k.renderer.render = () => {};
  for (let i = 0; i < 200; i++) step(1 / 72);
  k.debris.split('arrow', note(0, 0.5, 1.36, -1.6, [0.05, -0.3, 0]), { nx: 0.93, ny: 0.36, nz: 0, side: 0.01, dx: 0.36, dy: -0.93, dz: 0, speed: 8, hand: 0 }, k.now % 3600, 0);
  k.renderer.render = draw;
  step(0.085);
}, process.env.LOOK || 'hall');
await page.screenshot({ path: 'shots/closeup.png' });
const err = log.filter((l) => !/404/.test(l)); if (err.length) console.log(err.slice(0, 4).join('\n').slice(0, 1500));
await close();
