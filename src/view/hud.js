// Numbers in the world: combo, multiplier, energy, and the points that fly off each cut.
// Every glyph comes from one texture made at load, so nothing is uploaded while a song plays.
import * as THREE from 'three';
import { HANDS } from './colors.js';
import { sendRange } from './notes.js';

export const TITLE = '"Big Shoulders Stencil"';
const CHARS = '0123456789×.%,-:'.split('');
const WORDS = ['combo', 'miss', 'SS', 'S', 'A', 'B', 'C', 'D', 'E', 'wrong way', 'wrong hand', 'too slow', 'wrong finger'];
const MAX = 420;

function atlas() {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.textBaseline = 'alphabetic';
  const map = {};
  const px = 150;
  g.font = `800 ${px}px ${TITLE}`;
  let x = 8;
  let y = px;
  for (const s of [...CHARS, ...WORDS]) {
    const w = Math.ceil(g.measureText(s).width);
    if (x + w + 16 > size) { x = 8; y += px * 1.12; }
    g.fillText(s, x, y);
    map[s] = { u: (x - 6) / size, v: 1 - (y + px * 0.24) / size, w: (w + 12) / size, h: (px * 1.08) / size, adv: w / px, full: (w + 12) / px, tall: 1.08 };
    x += w + 16;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.anisotropy = 4;
  return { tex: t, map };
}

class Glyphs {
  constructor(scene) {
    const { tex, map } = atlas();
    this.map = map;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0], 3));
    const at = (n, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.a = { rect: at('rect', 4), place: at('place', 4), size: at('size', 2), tint: at('tint', 4) };
    this.geo = g;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { map: { value: tex } },
      vertexShader: /* glsl */ `
        attribute vec4 rect; attribute vec4 place; attribute vec2 size; attribute vec4 tint;
        varying vec2 vU; varying vec4 vC;
        void main() {
          vU = rect.xy + position.xy * rect.zw; vC = tint;
          vec2 q = position.xy * size;
          float c = cos(place.w), s = sin(place.w); // turned towards the player around y
          gl_Position = projectionMatrix * modelViewMatrix * vec4(place.x + q.x * c, place.y + q.y, place.z - q.x * s, 1.0);
        }`,
      fragmentShader: `precision mediump float; uniform sampler2D map; varying vec2 vU; varying vec4 vC;
        void main(){ float a = texture2D(map, vU).a * vC.a; if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, a);
        #include <colorspace_fragment>
        }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 8;
    scene.add(this.mesh);
    this.n = 0;
  }

  width(parts) { let w = 0; for (const p of parts) w += this.map[p]?.adv || 0; return w; }

  // parts: characters or whole words. align 0 left, 0.5 centre, 1 right
  text(parts, x, y, z, h, color, alpha = 1, align = 0.5, turn = 0) {
    let pen = -this.width(parts) * h * align;
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    for (const p of parts) {
      const m = this.map[p];
      if (!m || this.n >= MAX) continue;
      const i = this.n++;
      const px = pen - (6 / 150) * h;
      this.a.rect.setXYZW(i, m.u, m.v, m.w, m.h);
      this.a.place.setXYZW(i, x + px * c, y - 0.24 * h, z - px * s, turn);
      this.a.size.setXY(i, m.full * h, m.tall * h);
      this.a.tint.setXYZW(i, color.r, color.g, color.b, alpha);
      pen += m.adv * h;
    }
  }

  begin() { this.n = 0; }
  end() {
    this.geo.instanceCount = this.n;
    this.mesh.visible = this.n > 0;
    if (this.n) for (const k in this.a) sendRange(this.a[k], this.n * this.a[k].itemSize);
  }
}

const WHITE = new THREE.Color('#ffffff');
const GREY = new THREE.Color('#c3c4c6');
const DIGITS = new Map();
export function digits(n) {
  // Splitting numbers every frame would make garbage, so remember the short ones.
  let d = DIGITS.get(n);
  if (!d) { d = String(n).split(''); if (DIGITS.size < 4000) DIGITS.set(n, d); }
  return d;
}

// Where the numbers live: [x, y, z, turn, height]. In the quarry they are cut into the two slabs by the track.
const on = (cx, cz, half, deg, y, h, side = 0) => { const a = (deg * Math.PI) / 180; return [cx + Math.sin(a) * half + Math.cos(a) * side, y, cz + Math.cos(a) * half - Math.sin(a) * side, a, h]; };
const PLACES = {
  hall: { combo: on(-3.625, -7.485, 0.15, 13, 1.24, 1.15), word: on(-3.625, -7.485, 0.15, 13, 0.86, 0.34), mult: on(3.45, -7.1, 0.415, -10, 0.98, 1.0), pct: on(3.45, -7.1, 0.415, -10, 0.6, 0.34), bar: on(-3.625, -7.485, 0.15, 13, 0.6, 1.5) },
  shore: { combo: [-3.1, 1.95, -6.4, 0.42, 0.95], word: [-3.1, 1.52, -6.4, 0.42, 0.34], mult: [3.1, 1.95, -6.4, -0.42, 0.95], pct: [3.1, 1.52, -6.4, -0.42, 0.34], bar: [-3.1, 1.32, -6.4, 0.42, 1.3] },
};
const PHONE = {
  tall: { combo: [-1.0, 4.36, -6.4, 0, 0.66], word: [-1.0, 4.09, -6.4, 0, 0.28], mult: [1.0, 4.36, -6.4, 0, 0.66], pct: [1.0, 4.09, -6.4, 0, 0.28], bar: [0, 3.9, -6.4, 0, 2.9] },
  wide: { combo: [-3.1, 1.95, -6.4, 0.3, 0.8], word: [-3.1, 1.62, -6.4, 0.3, 0.3], mult: [3.1, 1.95, -6.4, -0.3, 0.8], pct: [3.1, 1.62, -6.4, -0.3, 0.3], bar: [-3.1, 1.42, -6.4, 0.3, 1.2] },
};
const DARK = new THREE.Color('#000000');

const POPS = 40;
const POP_LIFE = 0.65;

export class Hud {
  constructor(scene) {
    this.g = new Glyphs(scene);
    this.group = new THREE.Group();
    scene.add(this.group);
    this.pops = Array.from({ length: POPS }, () => ({ born: -9 }));
    this.pop = 0;
    // Energy: one bar that fills towards the player's right.
    this.bar = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: { k: { value: 0.5 } },
      vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision mediump float; varying vec2 vU; uniform float k;
        void main(){ float on = step(vU.x, k); vec3 c = k < 0.25 ? vec3(1.0, 0.76, 0.12) : vec3(1.0); gl_FragColor = vec4(mix(vec3(0.08), c, on), 1.0);
        #include <colorspace_fragment>
        }`,
    }));
    this.bar.scale.set(1.3, 0.045, 1);
    this.bar.position.set(-3.1, 1.32, -6.4);
    this.bar.rotation.y = 0.42;
    this.group.add(this.bar);
    this.group.visible = false;
  }

  // On a phone the numbers come nearer together, so that they fit on the screen: above the lanes when it
  // stands, beside them when it lies.
  stand(way) { this.way = way; this.setLook(this.look); }

  setLook(look) {
    this.look = look;
    this.at = this.way ? PHONE[this.way] : PLACES[look];
    const [x, y, z, a, w] = this.at.bar;
    this.bar.scale.set(w, 0.045, 1);
    this.bar.position.set(x, y, z);
    this.bar.rotation.y = a;
    GREY.set(look === 'hall' ? '#b4b5b8' : '#f3ece2'); }

  show(on) { this.group.visible = on; if (!on) { this.g.begin(); this.g.end(); this.pops.forEach((p) => { p.born = -9; }); } }

  add(parts, x, y, now, h, color) {
    const p = this.pops[this.pop];
    this.pop = (this.pop + 1) % POPS;
    p.parts = parts; p.x = x; p.y = y; p.born = now; p.h = h; p.color = color;
  }

  points(e, now) {
    const good = e.points / e.max;
    const h = good > 0.995 ? 0.32 : 0.2 + 0.08 * good;
    this.add(digits(e.points), e.x, e.y, now, h, good > 0.9 ? WHITE : GREY);
  }

  word(w, e, now) { this.add([w], e.x, e.y, now, 0.3, w === 'miss' ? GREY : HANDS[e.o.c] || GREY); }

  frame(game, now) {
    const { g } = this;
    g.begin();
    for (const p of this.pops) {
      const k = (now - p.born) / POP_LIFE;
      if (k < 0 || k > 1) continue;
      const out = 1 - (1 - k) ** 4;
      // They leave to the side, so that the lanes stay clear for what comes next, and keep the order of the cuts.
      const x = p.x + (Math.sign(p.x || 1) * (1.7 + Math.abs(p.x) * 1.05) - p.x) * out;
      const y = p.y + (0.12 + Math.max(p.y - 0.8, 0) * 0.45 - p.y) * out;
      g.text(p.parts, x, y, -1.6 - 6.8 * out, p.h * (1 + out * 0.5), p.color, Math.min(1, k * 14, (1 - k) * 4));
    }
    const put = (parts, [x, y, z, turn, h], color) => {
      // A cut has depth: its upper left wall lies in shadow.
      if (this.at === PLACES.hall) g.text(parts, x - h * 0.016, y + h * 0.018, z - 0.004, h, DARK, 0.75, 0.5, turn);
      g.text(parts, x, y, z, h, color, 1, 0.5, turn);
    };
    put(digits(game.combo), this.at.combo, WHITE);
    put(WORD_COMBO, this.at.word, GREY);
    put(MULT[game.meter.level], this.at.mult, WHITE);
    const pct = Math.round(game.percent * 1000);
    if (pct !== this.lastPct) { this.lastPct = pct; this.pctParts = `${(pct / 10).toFixed(1)}%`.split(''); }
    put(this.pctParts, this.at.pct, GREY);
    g.end();
    this.bar.material.uniforms.k.value = game.energy;
  }
}

const WORD_COMBO = ['combo'];
const MULT = [1, 2, 4, 8].map((n) => ['×', String(n)]);
