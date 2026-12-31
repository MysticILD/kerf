// Takes small pictures from the phone's back camera and hands them to the tracker.
// They are looked at once and thrown away; none of them leaves this page.
import * as THREE from 'three';
import { screenAngle } from './motion.js';

const LONG = 240; // pixels along the longer side
const LATE = 38; // a picture is about this old by the time the page gets it, in ms
const q = new THREE.Quaternion();
const m = new THREE.Matrix4();

export class Eye {
  constructor(motion) {
    this.motion = motion;
    this.on = false;
    this.busy = false;
    this.took = 0;
    this.angle = null;
  }

  /** Call from a tap, together with askTurning(). */
  async open() {
    if (this.on) return true;
    if (!navigator.mediaDevices?.getUserMedia) return false;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } } });
    } catch { return false; }
    const track = stream.getVideoTracks()[0];
    // A front camera would see the player's face, which moves on its own.
    if (track.getSettings?.().facingMode === 'user') { track.stop(); return false; }
    this.stream = stream;
    const el = this.video = document.createElement('video');
    el.muted = true; el.playsInline = true; el.setAttribute('playsinline', '');
    el.srcObject = stream;
    track.addEventListener('ended', () => this.close());
    el.play().catch(() => {});
    this.worker = new Worker(new URL('track-worker.js', document.baseURI));
    this.worker.onmessage = (e) => this.heard(e.data);
    this.worker.onerror = () => this.close();
    this.on = true;
    this.next();
    return true;
  }

  close() {
    this.on = false;
    this.busy = false;
    this.stream?.getTracks().forEach((t) => t.stop());
    this.worker?.terminate();
    this.stream = this.worker = this.video = null;
    this.motion.seen.ok = false;
  }

  next() {
    if (!this.on) return;
    const v = this.video;
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback((now, meta) => { this.take(meta.captureTime ?? now - LATE); this.next(); });
    else setTimeout(() => { this.take(performance.now() - LATE); this.next(); }, 33);
  }

  async take(t) {
    const v = this.video;
    if (!v?.videoWidth || this.busy || !this.motion.live || document.hidden) return;
    this.busy = true;
    const k = LONG / Math.max(v.videoWidth, v.videoHeight);
    const w = Math.round((v.videoWidth * k) / 8) * 8, h = Math.round((v.videoHeight * k) / 8) * 8;
    // x right, y down, z ahead, as pictures have it
    this.motion.was(t, q);
    const e = m.makeRotationFromQuaternion(q).elements;
    const R = new Float64Array([e[0], -e[4], -e[8], e[1], -e[5], -e[9], e[2], -e[6], -e[10]]);
    const msg = { w, h, R, t };
    // The browser turns the picture with the screen, so a new screen angle is a new camera.
    const angle = screenAngle();
    if (this.angle !== null && angle !== this.angle) this.worker.postMessage({ stop: true });
    this.angle = angle;
    try {
      if (typeof OffscreenCanvas !== 'undefined') {
        msg.img = await createImageBitmap(v);
        if (this.on) this.worker.postMessage(msg, [msg.img]);
      } else {
        this.c ||= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        if (this.c.canvas.width !== w || this.c.canvas.height !== h) { this.c.canvas.width = w; this.c.canvas.height = h; }
        this.c.drawImage(v, 0, 0, w, h);
        msg.px = this.c.getImageData(0, 0, w, h).data;
        this.worker.postMessage(msg, [msg.px.buffer]);
      }
    } catch { this.busy = false; }
  }

  heard(r) {
    this.busy = false;
    this.took += (r.ms - this.took) * 0.1;
    this.last = r;
    this.motion.place(r.p, r.v, r.ok, r.t);
  }
}
