// A flat board in the world, drawn with canvas and pressed with a pointer.
import * as THREE from 'three';

export const W = 1920;
export const H = 1200;
export const WIDTH = 2.5; // metres
const HEIGHT = (WIDTH * H) / W;

export const BIG = '"Sofia Sans Extra Condensed", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif';
export const TEXT = '"Sofia Sans", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif';

// The board is dark glass, so the place behind it shows through a little.
export const THEMES = {
  hall: { glass: 'rgba(5,5,6,0.92)', ink: '#f4f4f2', dim: '#a9aaac', tile: 'rgba(255,255,255,0.09)', on: 'rgba(255,255,255,0.17)', main: '#f4f4f2', onMain: '#000', round: 0 },
  shore: { glass: 'rgba(3,12,17,0.93)', ink: '#fff6ea', dim: '#b0b7b6', tile: 'rgba(255,238,214,0.1)', on: 'rgba(255,238,214,0.2)', main: '#ffb15c', onMain: '#1c0e00', round: 18 },
};

export class Panel {
  look = 'hall';
  get theme() { return THEMES[this.look]; }

  constructor(scene, renderer) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = W;
    this.canvas.height = H;
    this.c = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    this.tex.minFilter = THREE.LinearMipmapLinearFilter;
    this.group = new THREE.Group();
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(WIDTH, HEIGHT), new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false, transparent: true, depthWrite: false }));
    this.mesh.renderOrder = 10;
    this.group.add(this.mesh);
    // Hover is a frame of its own, so that pointing around never redraws the board.
    this.ring = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(8 * 3 * 3), 3)),
      new THREE.LineBasicMaterial({ color: '#ffffff', depthTest: false }),
    );
    this.ring.renderOrder = 11;
    this.ring.position.z = 0.002;
    this.ring.frustumCulled = false;
    this.group.add(this.ring);
    scene.add(this.group);
    this.group.position.set(0, 1.45, -2.1);
    this.areas = [];
    this.hover = null;
    this.dirty = true;
    this.screen = null;
    this.ray = new THREE.Raycaster();
  }

  set visible(v) { this.group.visible = v; if (!v) this.over(null); }
  get visible() { return this.group.visible; }

  setLook(look) { this.look = look; }

  refresh() { this.dirty = true; }

  draw() {
    if (!this.dirty || !this.visible || !this.screen) return false;
    this.dirty = false;
    this.areas.length = 0;
    const { c } = this;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, W, H);
    c.fillStyle = this.theme.glass;
    c.beginPath(); c.roundRect(0, 0, W, H, this.theme.round * 2.4); c.fill();
    this.screen(this);
    this.tex.needsUpdate = true;
    const id = this.hover?.id;
    this.hover = null;
    if (id) this.over(this.areas.find((a) => a.id === id) || null);
    return true;
  }

  // Marks a place that can be pressed. grow makes the target a little more forgiving than it looks.
  area(id, x, y, w, h, act, grow = 0) { this.areas.push({ id, x: x - grow, y: y - grow, w: w + grow * 2, h: h + grow * 2, act }); }

  /** Where a ray meets the board: {x, y, dist, point} in canvas pixels, or null. */
  meet(origin, dir) {
    if (!this.visible) return null;
    this.ray.set(origin, dir);
    this.group.updateWorldMatrix(true, true);
    const hit = this.ray.intersectObject(this.mesh, false)[0];
    if (!hit) return null;
    return { x: hit.uv.x * W, y: (1 - hit.uv.y) * H, dist: hit.distance, point: hit.point };
  }

  find(p) {
    if (!p) return null;
    for (let i = this.areas.length - 1; i >= 0; i--) {
      const a = this.areas[i];
      if (p.x >= a.x && p.x <= a.x + a.w && p.y >= a.y && p.y <= a.y + a.h) return a;
    }
    return null;
  }

  over(a) {
    if (a?.id === this.hover?.id) return false;
    this.hover = a;
    this.ring.visible = !!a;
    if (!a) return false;
    const k = WIDTH / W;
    const pos = this.ring.geometry.attributes.position;
    let n = 0;
    for (const o of [0, 2, 4]) {
      const x0 = (a.x - 4 - o - W / 2) * k, x1 = (a.x + a.w + 4 + o - W / 2) * k;
      const y0 = (H / 2 - a.y + 4 + o) * k, y1 = (H / 2 - a.y - a.h - 4 - o) * k;
      for (const [x, y] of [[x0, y0], [x1, y0], [x1, y0], [x1, y1], [x1, y1], [x0, y1], [x0, y1], [x0, y0]]) pos.setXYZ(n++, x, y, 0);
    }
    pos.needsUpdate = true;
    return true;
  }

  // Drawing helpers
  type(size, weight = 500, face = TEXT) { this.c.font = `${weight} ${size}px ${face}`; }

  text(s, x, y, { size = 36, weight = 500, face = TEXT, color = this.theme.ink, align = 'left', max = 0 } = {}) {
    const { c } = this;
    this.type(size, weight, face);
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = 'alphabetic';
    c.fillText(max ? this.fit(s, max) : s, x, y);
  }

  fit(s, max) {
    const { c } = this;
    if (c.measureText(s).width <= max) return s;
    let lo = 0;
    let hi = s.length;
    while (lo < hi) {
      const m = (lo + hi + 1) >> 1;
      if (c.measureText(`${s.slice(0, m).trimEnd()}…`).width <= max) lo = m; else hi = m - 1;
    }
    return `${s.slice(0, lo).trimEnd()}…`;
  }

  // Breaks a title over lines. Returns how many it used.
  wrap(s, x, y, step, max, lines, opt) {
    const { c } = this;
    this.type(opt.size, opt.weight, opt.face);
    const words = s.split(/(?<=\s)/);
    const out = [''];
    for (const w of words) {
      const cur = out[out.length - 1];
      if (cur && c.measureText((cur + w).trimEnd()).width > max && out.length < lines) out.push(w);
      else out[out.length - 1] = cur + w;
    }
    out.forEach((l, i) => this.text(l.trimEnd(), x, y + i * step, { ...opt, max }));
    return out.length;
  }

  rect(x, y, w, h, color, round = 0) {
    const { c } = this;
    c.fillStyle = color;
    if (!round) { c.fillRect(x, y, w, h); return; }
    c.beginPath(); c.roundRect(x, y, w, h, Math.min(round, w / 2, h / 2)); c.fill();
  }
}
