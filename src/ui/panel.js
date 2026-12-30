// The menu is a sawn slab that stands on the track in front of you, with paint on it. The songs of one
// page stand on a block before it, like offcuts on a bench.
import * as THREE from 'three';
import { SHOW } from '../view/shared.js';

export const W = 1920;
export const H = 1200;
export const WIDTH = 2.5; // metres
const HEIGHT = (WIDTH * H) / W;
const SLAB = [0, 1.5, -2.35];
const LEDGE = { y: 0.68, z: -1.93, w: 2.86, d: 0.36 };
const TILE = 0.36;
const STEP = 0.46;
const LW = 2048;
const LH = 176;

const PAINT = '"Big Shoulders Stencil", ';
export const BIG = '"Sofia Sans Extra Condensed", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif';
export const TEXT = '"Sofia Sans", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif';
export const INK = '#1b1917';
export const DIM = '#5d574f';
export const STONE = '#c9c2b6';
export const RED = '#a32a1c';

const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// Worn paint: small spots where the stone shows through.
function wear(w, h) {
  const c = canvas(w / 2, h / 2);
  const g = c.getContext('2d');
  const d = g.createImageData(c.width, c.height);
  let s = 9;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const cell = 24;
  const nx = Math.ceil(c.width / cell) + 2;
  const grid = Float32Array.from({ length: nx * (Math.ceil(c.height / cell) + 2) }, rnd);
  for (let y = 0; y < c.height; y++) {
    for (let x = 0; x < c.width; x++) {
      const i = Math.floor(x / cell), j = Math.floor(y / cell), a = (x % cell) / cell, b = (y % cell) / cell;
      const n = (grid[j * nx + i] * (1 - a) + grid[j * nx + i + 1] * a) * (1 - b) + (grid[(j + 1) * nx + i] * (1 - a) + grid[(j + 1) * nx + i + 1] * a) * b;
      const v = rnd() * 0.75 + n * 0.55;
      d.data[(y * c.width + x) * 4 + 3] = v > 1.02 ? 130 : v > 0.93 ? 45 : 14;
    }
  }
  g.putImageData(d, 0, 0);
  return c;
}

const rock = (map, lit) => new THREE.ShaderMaterial({
  uniforms: { map, size: { value: new THREE.Vector2(1, 1) } },
  vertexShader: 'varying vec3 vP; varying vec3 vN; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `precision highp float; varying vec3 vP; varying vec3 vN; uniform sampler2D map;
    void main() { vec2 q = abs(vN.y) > 0.6 ? vP.xz : abs(vN.x) > 0.6 ? vP.zy : vP.xy; vec3 t = texture2D(map, q * 0.31 + 0.2).rgb;
      float l = 0.2 + 0.62 * max(vN.y, 0.0) + 0.3 * max(vN.z, 0.0); l *= 0.25 + 0.75 * smoothstep(0.0, ${lit.toFixed(2)}, vP.y);
      gl_FragColor = vec4(vec3(0.62, 0.57, 0.5) * (0.3 + 1.1 * t.r) * (0.5 + t.g) * l, 1.0); ${SHOW} }`,
});

export class Panel {
  constructor(scene, renderer) {
    this.canvas = canvas(W, H);
    this.out = this.canvas.getContext('2d');
    this.paint = canvas(W, H);
    this.c = this.paint.getContext('2d');
    this.wear = wear(W, H);
    this.ground = null;
    const texture = (c) => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      t.minFilter = THREE.LinearMipmapLinearFilter;
      return t;
    };
    this.tex = texture(this.canvas);
    this.group = new THREE.Group();
    const grey = new THREE.DataTexture(new Uint8Array([150, 130, 128, 255]), 1, 1);
    grey.needsUpdate = true;
    this.rock = { value: grey };
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(WIDTH, HEIGHT), new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false }));
    this.mesh.position.set(...SLAB);
    const body = new THREE.Mesh(new THREE.BoxGeometry(WIDTH, HEIGHT, 0.16).translate(SLAB[0], SLAB[1], SLAB[2] - 0.0815), rock(this.rock, 1.0));
    // It stands on a rough footing.
    const foot = new THREE.Mesh(new THREE.BoxGeometry(WIDTH + 0.5, 0.74, 0.42).translate(SLAB[0] - 0.06, 0.37, SLAB[2] - 0.05), rock(this.rock, 1.1));
    this.group.add(this.mesh, body, foot);

    this.shelf = new THREE.Group();
    this.group.add(this.shelf);
    this.shelf.add(new THREE.Mesh(new THREE.BoxGeometry(LEDGE.w, LEDGE.y, LEDGE.d).translate(0, LEDGE.y / 2, LEDGE.z), rock(this.rock, 0.7)));
    this.labels = canvas(LW, LH);
    this.lc = this.labels.getContext('2d');
    this.labelTex = texture(this.labels);
    const front = new THREE.Mesh(new THREE.PlaneGeometry(LEDGE.w, (LEDGE.w * LH) / LW), new THREE.MeshBasicMaterial({ map: this.labelTex, transparent: true, depthWrite: false, toneMapped: false }));
    front.position.set(0, LEDGE.y - (LEDGE.w * LH) / LW / 2 - 0.012, LEDGE.z + LEDGE.d / 2 + 0.002);
    this.shelf.add(front);
    this.tiles = Array.from({ length: 6 }, (_, i) => {
      const c = canvas(256, 256);
      const t = texture(c);
      const m = new THREE.Mesh(new THREE.BoxGeometry(TILE, TILE, 0.035), [0, 1, 2, 3, 4, 5].map((s) => (s === 4 ? new THREE.MeshBasicMaterial({ map: t, toneMapped: false }) : rock(this.rock, 0.1))));
      m.rotation.x = -0.2;
      m.position.set((i - 2.5) * STEP, 0, 0);
      this.shelf.add(m);
      return { mesh: m, c, tex: t, up: 0, id: null, act: null, key: null };
    });
    // A shadow on the ground, so that the stone stands on it
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2).rotateX(-Math.PI / 2).translate(0, 0.02, -2.1), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'precision mediump float; varying vec2 vU; void main(){ vec2 d = max(abs(vU) - vec2(0.6, 0.12), 0.0) / vec2(0.4, 0.88); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.85 * pow(max(1.0 - length(d), 0.0), 1.6)); }',
    }));
    shade.renderOrder = 3;
    this.group.add(shade);

    // Hover is a frame of its own, so that pointing around never redraws the slab.
    this.ring = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(10 * 3 * 3), 3)),
      new THREE.LineBasicMaterial({ color: INK }),
    );
    this.ring.position.set(SLAB[0], SLAB[1], SLAB[2] + 0.004);
    this.ring.frustumCulled = false;
    this.group.add(this.ring);
    scene.add(this.group);
    this.areas = [];
    this.songs = [];
    this.hover = null;
    this.dirty = true;
    this.screen = null;
    this.ray = new THREE.Raycaster();
  }

  setLook() {}

  /** The picture of the stone the slab and the bench are made of. */
  async setStone(url) {
    const img = await createImageBitmap(await (await fetch(url)).blob());
    const t = new THREE.Texture(img);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    this.rock.value = t;
    // The face of the slab: pale stone, saw marks, and the light of a lamp from the upper left.
    const g = canvas(W, H);
    const c = g.getContext('2d', { willReadFrequently: true });
    c.drawImage(img, 0, 0, W, W * 0.85);
    const d = c.getImageData(0, 0, W, H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const k = (0.62 + 0.62 * (d.data[i] / 255)) * (0.8 + 0.4 * (d.data[i + 1] / 255));
        const l = 1.06 - 0.26 * Math.hypot(x / W - 0.36, (y / H - 0.3) * 0.9) - Math.max(0, y / H - 0.72) * 0.9;
        d.data[i] = 196 * k * l; d.data[i + 1] = 187 * k * l; d.data[i + 2] = 173 * k * l; d.data[i + 3] = 255;
      }
    }
    c.putImageData(d, 0, 0);
    this.ground = g;
    this.refresh();
  }

  set visible(v) { this.group.visible = v; if (!v) this.over(null); }
  get visible() { return this.group.visible; }

  refresh() { this.dirty = true; }

  draw() {
    if (!this.visible || !this.screen) return false;
    for (const t of this.tiles) {
      const want = this.hover?.id === t.id && t.id ? 1 : t.on ? 0.55 : 0;
      t.up += (want - t.up) * 0.25;
      t.mesh.position.y = LEDGE.y + TILE / 2 - 0.004 + t.up * 0.055;
      t.mesh.position.z = LEDGE.z + 0.02 + t.up * 0.05;
    }
    if (!this.dirty) return false;
    this.dirty = false;
    this.areas.length = 0;
    this.songs = [];
    this.c.clearRect(0, 0, W, H);
    this.pictures = [];
    this.screen(this);
    const { c, out } = this;
    c.globalCompositeOperation = 'destination-out';
    c.drawImage(this.wear, 0, 0, W, H);
    c.globalCompositeOperation = 'source-over';
    if (this.ground) out.drawImage(this.ground, 0, 0);
    else { out.fillStyle = STONE; out.fillRect(0, 0, W, H); }
    out.drawImage(this.paint, 0, 0);
    for (const f of this.pictures) f(out);
    this.tex.needsUpdate = true;
    this.shelf.visible = this.songs.length > 0;
    this.drawShelf();
    const id = this.hover?.id;
    this.hover = null;
    if (id) this.over(this.areas.find((a) => a.id === id) || this.tiles.find((t) => t.id === id) || null);
    return true;
  }

  drawShelf() {
    const { lc } = this;
    lc.clearRect(0, 0, LW, LH);
    const k = LW / LEDGE.w;
    this.tiles.forEach((t, i) => {
      const s = this.songs[i];
      t.mesh.visible = !!s;
      t.id = s ? s.id : null;
      t.act = s?.act;
      t.on = s?.on;
      if (!s) return;
      const key = `${s.id}${!!s.img}`;
      if (t.key !== key) { t.key = key; s.paint(t.c.getContext('2d'), 256); t.tex.needsUpdate = true; }
      const x = LW / 2 + (i - 2.5) * STEP * k;
      const w = (STEP - 0.03) * k;
      lc.textAlign = 'center';
      if (s.on) { lc.fillStyle = INK; lc.fillRect(x - w / 2 - 4, 6, w + 8, 156); }
      const line = (text, size, y, color, weight, face) => { lc.font = `${weight} ${size}px ${face}`; lc.fillStyle = color; lc.fillText(this.fit(text, w - 18, lc), x, y); };
      lc.font = `800 62px ${BIG}`;
      const words = s.title.split(' ');
      if (words.length > 1 && lc.measureText(s.title).width > w - 18) {
        // Too long for one line: two smaller ones, split where they come out most even
        let at = 1, best = Infinity;
        for (let j = 1; j < words.length; j++) {
          const m = Math.max(lc.measureText(words.slice(0, j).join(' ')).width, lc.measureText(words.slice(j).join(' ')).width);
          if (m < best) { best = m; at = j; }
        }
        lc.font = `800 44px ${BIG}`;
        if (best * 44 / 62 > w - 18) for (at = words.length - 1; at > 1 && lc.measureText(words.slice(0, at).join(' ')).width > w - 18;) at--;
        line(words.slice(0, at).join(' '), 44, 46, s.on ? STONE : INK, 800, BIG);
        line(words.slice(at).join(' '), 44, 88, s.on ? STONE : INK, 800, BIG);
      } else line(s.title, 62, 74, s.on ? STONE : INK, 800, BIG);
      line(s.by, 36, 126, s.on ? '#a69f94' : '#3d3832', 700, TEXT);
    });
    this.labelTex.needsUpdate = true;
  }

  // Marks a place that can be pressed. grow makes the target a little more forgiving than it looks.
  area(id, x, y, w, h, act, grow = 0) { this.areas.push({ id, x: x - grow, y: y - grow, w: w + grow * 2, h: h + grow * 2, act }); }

  /** Where a ray meets the slab or one of the songs: {x, y, tile, dist, point}, or null. */
  meet(origin, dir) {
    if (!this.visible) return null;
    this.ray.set(origin, dir);
    this.group.updateWorldMatrix(true, true);
    const list = [this.mesh];
    if (this.shelf.visible) for (const t of this.tiles) if (t.mesh.visible) list.push(t.mesh);
    const hit = this.ray.intersectObjects(list, false)[0];
    if (!hit) return null;
    const tile = this.tiles.find((t) => t.mesh === hit.object);
    return { x: hit.uv.x * W, y: (1 - hit.uv.y) * H, tile, dist: hit.distance, point: hit.point };
  }

  find(p) {
    if (!p) return null;
    if (p.tile) return p.tile;
    for (let i = this.areas.length - 1; i >= 0; i--) {
      const a = this.areas[i];
      if (p.x >= a.x && p.x <= a.x + a.w && p.y >= a.y && p.y <= a.y + a.h) return a;
    }
    return null;
  }

  over(a) {
    if (a?.id === this.hover?.id) return false;
    this.hover = a;
    this.ring.visible = !!a && !a.mesh;
    if (!a) return false;
    if (a.mesh) return true;
    const k = WIDTH / W;
    const pos = this.ring.geometry.attributes.position;
    let n = 0;
    for (const o of [0, 1.5, 3]) {
      const x0 = (a.x - 4 - o - W / 2) * k, x1 = (a.x + a.w + 4 + o - W / 2) * k;
      const y0 = (H / 2 - a.y + 4 + o) * k, y1 = (H / 2 - a.y - a.h - 4 - o) * k;
      for (const [x, y] of [[x0, y0], [x1, y0], [x1, y0], [x1, y1], [x1, y1], [x0, y1], [x0, y1], [x0, y0]]) pos.setXYZ(n++, x, y, 0);
    }
    this.ring.geometry.setDrawRange(0, n);
    pos.needsUpdate = true;
    return true;
  }

  // Drawing helpers. Big letters are cut as a stencil where the stencil has them.
  type(size, weight = 700, face = TEXT, s = '') { this.c.font = `${weight} ${size}px ${face === BIG && /^[ -~]*$/.test(s) ? PAINT + BIG : face}`; }

  text(s, x, y, { size = 36, weight = 700, face = TEXT, color = INK, align = 'left', max = 0 } = {}) {
    const { c } = this;
    this.type(size, weight, face, s);
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = 'alphabetic';
    c.fillText(max ? this.fit(s, max) : s, x, y);
  }

  measure(s, size, weight, face) { this.type(size, weight, face, s); return this.c.measureText(s).width; }

  fit(s, max, c = this.c) {
    if (c.measureText(s).width <= max) return s;
    let lo = 0;
    let hi = s.length;
    while (lo < hi) {
      const m = (lo + hi + 1) >> 1;
      if (c.measureText(`${s.slice(0, m).trimEnd()}…`).width <= max) lo = m; else hi = m - 1;
    }
    return `${s.slice(0, lo).trimEnd()}…`;
  }

  // Sets a title as large as the space allows, over at most `lines` lines. Returns the height it took.
  title(s, x, y, w, h, lines, sizes) {
    let best = null;
    for (const size of sizes) {
      this.type(size, 800, BIG, s);
      const out = [''];
      for (const word of s.split(/(?<=\s)/)) {
        const cur = out[out.length - 1];
        if (cur && this.c.measureText((cur + word).trimEnd()).width > w && out.length < lines) out.push(word);
        else out[out.length - 1] = cur + word;
      }
      best = { size, out };
      if (out.length * size * 0.9 <= h && out.every((l) => this.c.measureText(l.trimEnd()).width <= w)) break;
    }
    best.out.forEach((l, i) => this.text(l.trimEnd(), x, y + best.size * (0.78 + i * 0.9), { size: best.size, weight: 800, face: BIG, max: w }));
    return best.out.length * best.size * 0.9;
  }

  rect(x, y, w, h, color) { this.c.fillStyle = color; this.c.fillRect(x, y, w, h); }
}
