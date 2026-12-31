import { App } from './app.js';
import { TITLE } from './view/hud.js';

const $ = (id) => document.getElementById(id);

async function start() {
  // Text on the board is drawn once, so its letters have to be there first.
  await Promise.all([`800 100px ${TITLE}`, '800 100px "Sofia Sans Extra Condensed"', '500 40px "Sofia Sans"', '700 40px "Sofia Sans"'].map((f) => document.fonts.load(f, 'Aa0')));
  let app;
  try { app = new App($('view')); } catch (e) {
    console.error(e);
    $('bar').replaceChildren('Kerf needs 3D graphics, and this browser has them turned off or doesn’t have them.');
    return;
  }
  window.kerf = app;

  if (app.phone) { $('bar').remove(); return; }
  const vr = $('vr');
  const ok = navigator.xr && (await navigator.xr.isSessionSupported('immersive-vr').catch(() => false));
  if (ok) {
    app.vrReady = true;
    app.panel.refresh();
    vr.hidden = false;
    vr.onclick = () => app.enter().catch((e) => { $('note').textContent = `VR didn't start: ${e.message}`; });
  } else $('note').textContent = 'No headset found. You can still watch charts being played.';
  app.onSession = (on) => document.body.classList.toggle('in-vr', on);

  const open = async (f) => { if (f) app.openFile(new Uint8Array(await f.arrayBuffer()), f.name.replace(/\.zip$/i, '')); };
  $('file').onchange = (e) => { open(e.target.files[0]); e.target.value = ''; };
  $('hit').onchange = async (e) => { const f = e.target.files[0]; if (f) $('note').textContent = (await app.openHit(f)) || `Hit sound: ${f.name}`; e.target.value = ''; };
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', (e) => { e.preventDefault(); open(e.dataTransfer.files[0]); });
}
start();
