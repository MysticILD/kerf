// An underground quarry. All of its light comes from long blades still stuck in the cuts they made, and
// how that light falls and bounces was worked out beforehand (see bake/), one layer for each group.
import * as THREE from 'three';
import { COMMON, SCREEN, SHOW, U, behind } from '../shared.js';
import { ATLAS, GROUPS, buildQuarry } from './quarry-shape.js';

// How strongly each group lights the stone when it is fully on.
const GAIN = [26, 7, 13, 12, 13, 13, 6, 2.2];

const LIGHT = /* glsl */ `
  uniform sampler2D lightA; uniform sampler2D lightB; uniform vec3 lamp[8];
  vec3 baked(vec2 uv) {
    vec4 a = texture2D(lightA, uv), b = texture2D(lightB, uv);
    a *= a; b *= b;
    return lamp[0] * a.r + lamp[1] * a.g + lamp[2] * a.b + lamp[3] * a.a + lamp[4] * b.r + lamp[5] * b.g + lamp[6] * b.b + lamp[7] * b.a;
  }
  vec3 air(vec3 c, float dist) {
    vec3 dust = vec3(0.004, 0.0042, 0.0045) + lamp[0] * 0.012 + (lamp[3] + lamp[5]) * 0.0035;
    return mix(c, dust, 1.0 - exp(-dist * 0.013));
  }
`;

async function pictures(renderer) {
  const load = async (name, space) => {
    const b = await (await fetch(`quarry/${name}`)).blob();
    return createImageBitmap(b, { colorSpaceConversion: space, premultiplyAlpha: 'none', imageOrientation: 'none' });
  };
  const [sheet, stone] = await Promise.all([load('light.webp', 'none'), load('stone.webp', 'none')]);
  const c = document.createElement('canvas');
  c.width = sheet.width; c.height = sheet.height;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(sheet, 0, 0);
  const out = [];
  for (let k = 0; k < 2; k++) {
    const d = new Uint8Array(ATLAS * ATLAS * 4);
    for (let j = 0; j < 4; j++) {
      const s = g.getImageData(j * ATLAS, k * ATLAS, ATLAS, ATLAS).data;
      for (let i = 0; i < ATLAS * ATLAS; i++) d[i * 4 + j] = s[i * 4];
    }
    const t = new THREE.DataTexture(d, ATLAS, ATLAS, THREE.RGBAFormat);
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    out.push(t);
  }
  const t = new THREE.Texture(stone);
  t.flipY = false;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.needsUpdate = true;
  void renderer;
  return [...out, t];
}

const blank = (v) => { const t = new THREE.DataTexture(new Uint8Array([v, v, v, v]), 1, 1); t.needsUpdate = true; return t; };

export class Quarry {
  rest = 0.3;
  white = new THREE.Color(0.93, 0.95, 1);
  constructor(scene, mirror, lamps, renderer) {
    this.lamps = lamps;
    this.light = Array.from({ length: 8 }, () => new THREE.Vector3());
    this.solid = [];
    const u = this.u = { ...U, lightA: { value: blank(0) }, lightB: { value: blank(0) }, stone: { value: blank(150) }, lamp: { value: this.light } };
    this.ready = pictures(renderer).then(([a, b, s]) => { u.lightA.value = a; u.lightB.value = b; u.stone.value = s; });

    const { quads, lamps: blades } = buildQuarry();
    const mesh = (list, mat, order, parents) => {
      const g = new THREE.BufferGeometry();
      const put = { position: [], normal: [], uvL: [], face: [], kind: [] };
      for (const q of list) {
        for (const i of [0, 1, 2, 0, 2, 3]) {
          put.position.push(...q.p[i]); put.normal.push(...q.n); put.uvL.push(...(q.uv ? q.uv[i] : [0, 0]));
          put.face.push(q.local[i][0], q.local[i][1], q.size[0], q.size[1]);
          put.kind.push(q.kind === 4 ? 4 + q.group : q.kind, ((q.id ?? 0.3) * 7.31 + q.n[0] * 0.37 + q.n[2] * 0.21) % 1);
        }
      }
      for (const [k, n] of [['position', 3], ['normal', 3], ['uvL', 2], ['face', 4], ['kind', 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(put[k], n));
      for (const p of parents) {
        const m = behind(new THREE.Mesh(g, mat));
        m.frustumCulled = false;
        m.renderOrder = order;
        p.add(m);
        this.solid.push([p, m]);
      }
      return g;
    };
    const near = (q) => q.p.reduce((s, p) => s + Math.hypot(p[0], p[2] - 0) / 4, 0);
    const walls = quads.filter((q) => q.kind !== 1 && !q.hidden).sort((a, b) => near(a) - near(b));
    mesh(walls, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: u,
      vertexShader: /* glsl */ `
        attribute vec2 uvL; attribute vec4 face; attribute vec2 kind;
        varying vec2 vL; varying vec4 vF; varying vec2 vK; varying vec3 vP; varying float vD; varying vec3 vN; varying float vMirror;
        void main() {
          vL = uvL; vF = face; vK = kind; vP = position; vN = normal; vMirror = modelMatrix[1][1];
          vec4 e = modelViewMatrix * vec4(position, 1.0);
          vD = length(e.xyz);
          gl_Position = projectionMatrix * e;
        }`,
      fragmentShader: /* glsl */ `
        precision highp float; precision highp int;
        varying vec2 vL; varying vec4 vF; varying vec2 vK; varying vec3 vP; varying float vD; varying vec3 vN; varying float vMirror;
        uniform sampler2D stone;
        ${COMMON}${LIGHT}
        void main() {
          vec3 c;
          if (vK.x > 3.5) {
            // Blades of light, and the bulbs
            c = lamp[int(vK.x - 3.5)] * 1.5 + 0.02;
            c = min(c, vec3(9.0));
          } else {
            vec3 light = baked(vL);
            if (vK.x > 2.5) c = light * vec3(0.3, 0.29, 0.28);
            else if (vK.x > 1.5) {
              vec3 t = texture2D(stone, vF.xy * vec2(0.23, 0.9) + vK.y).rgb;
              c = light * vec3(0.15, 0.115, 0.085) * (0.35 + 1.1 * t.g);
            } else {
              vec3 rock = vec3(0.72, 0.68, 0.62);
              if (vMirror > 0.0) {
                // Every face was sawn on its own, so each gets its own piece of the stone and its own direction.
                float a = floor(vK.y * 6.0) * 0.26 - 0.5;
                vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * vF.xy;
                vec2 at = vec2(fract(vK.y * 17.3), fract(vK.y * 5.7));
                vec3 t = texture2D(stone, vF.xy * 0.19 + at).rgb;
                vec3 s = texture2D(stone, q * vec2(0.16, 0.42) + at.yx).rgb;
                rock *= 0.25 + 1.25 * t.r;
                rock *= 0.45 + 1.1 * s.g;
                rock *= mix(vec3(0.8, 0.74, 0.66), vec3(1.04), t.b);
                // Edges are chipped: a thin bright line, broken up
                vec2 e2 = min(vF.xy, vF.zw - vF.xy);
                float e = min(e2.x, e2.y) + (s.r - 0.6) * 0.09;
                float w = fwidth(e) + 0.002;
                rock *= 1.0 + 0.55 * smoothstep(0.022 + w, 0.004, e) * min(1.0, 0.03 / w);
                rock *= 0.72 + 0.28 * smoothstep(0.0, 0.5, vP.y);
              } else rock *= 0.85;
              c = light * rock + rock * bladeLight(vP, normalize(vN)) * 0.03;
            }
            c = air(c, vD);
          }
          if (vMirror < 0.0) c *= exp(-vP.y * 0.05);
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
        }`,
    }), 0, [scene, mirror]);

    mesh(quads.filter((q) => q.kind === 1), new THREE.ShaderMaterial({
      uniforms: u, side: THREE.DoubleSide,
      transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.SrcAlphaFactor,
      vertexShader: 'attribute vec2 uvL; varying vec2 vL; varying vec3 vP; void main(){ vP = position; vL = uvL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        precision highp float; varying vec2 vL; varying vec3 vP; uniform sampler2D stone;
        ${COMMON}${LIGHT}
        void main() {
          vec3 V = cameraPosition - vP; float dist = length(V); V /= dist;
          vec3 t = texture2D(stone, vP.xz * 0.17 + 0.13).rgb;
          float low = texture2D(noise, vP.xz * 0.043 + vec2(0.31, 0.12)).r;
          // Water has run to the right, where the floor was cut deepest, and stands in the track.
          float wet = smoothstep(0.44, 0.56, low + (vP.x - 3.2) * 0.045 + (abs(vP.x) < 1.15 ? 0.09 : 0.0) + (t.r - 0.6) * 0.25);
          vec3 light = baked(vL) + bladeLight(vP, vec3(0.0, 1.0, 0.0)) * 0.1;
          vec3 rock = vec3(0.4, 0.365, 0.32) * (0.2 + 1.2 * t.r) * (0.55 + 0.9 * t.g);
          // The floor was cut in strips
          float s = vP.x * 0.98 + vP.z * 0.06;
          float line = abs(fract(s / 1.55 + 0.21) - 0.5) * 1.55;
          float w = fwidth(s) + 0.001;
          rock *= 1.0 - 0.6 * smoothstep(0.012 + w, 0.004, line) * min(1.0, 0.02 / w);
          vec3 c = light * rock * mix(1.0, 0.3, wet);
          float f = pow(1.0 - max(V.y, 0.0), 4.0);
          float r = mix(0.02 + 0.09 * f, 0.09 + 0.8 * f, wet);
          c = air(c, dist);
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
          gl_FragColor.a = pow(r, 0.62);
        }`,
    }), 1, [scene]);

    // Daylight that falls through the shaft shows in the dust.
    const beam = new THREE.CylinderGeometry(1, 1, 1, 4, 1, true).rotateY(Math.PI / 4).scale(3.1 * Math.SQRT2, 23.5, 4.5 * Math.SQRT2).translate(4.1, 11.75, -51.5);
    const shaft = behind(new THREE.Mesh(beam, new THREE.ShaderMaterial({
      ...SCREEN, side: THREE.DoubleSide, uniforms: u,
      vertexShader: 'varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision highp float; varying vec3 vP; varying vec3 vN; uniform vec3 lamp[8]; uniform sampler2D noise;
        void main() { float d = texture2D(noise, vP.xy * vec2(0.02, 0.006)).r; float f = abs(dot(normalize(cameraPosition - vP), normalize(vN))); gl_FragColor = vec4(lamp[0] * 0.02 * (0.6 + 0.8 * d) * smoothstep(0.0, 0.5, f) * smoothstep(0.0, 9.0, vP.y), 1.0); ${SHOW} }`,
    })));
    shaft.frustumCulled = false;
    shaft.renderOrder = 2;
    scene.add(shaft);
    this.solid.push([scene, shaft]);

    // A soft glow around each blade: the dust in the air near it.
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setAttribute('from', new THREE.InstancedBufferAttribute(new Float32Array(blades.flatMap((l) => [...l.a, l.g])), 4));
    g.setAttribute('to', new THREE.InstancedBufferAttribute(new Float32Array(blades.flatMap((l) => [...l.b, l.g === GROUPS.lane ? 0.22 : 0.62])), 4));
    for (const p of [scene, mirror]) {
      const m = behind(new THREE.Mesh(g, this.solid.halo ??= new THREE.ShaderMaterial({
        ...SCREEN, side: THREE.DoubleSide, uniforms: u,
        vertexShader: /* glsl */ `
          attribute vec4 from; attribute vec4 to; uniform vec3 lamp[8]; varying vec3 vC; varying vec2 vU; varying float vL;
          void main() {
            vC = lamp[int(from.w + 0.5)];
            vec3 a = (modelViewMatrix * vec4(from.xyz, 1.0)).xyz, b = (modelViewMatrix * vec4(to.xyz, 1.0)).xyz;
            vec3 t = normalize(b - a);
            vec3 side = normalize(cross(t, (a + b) * 0.5));
            vL = distance(a, b) / to.w;
            vec3 p = mix(a - t * to.w, b + t * to.w, position.y) + side * position.x * to.w;
            p *= 0.985; // just in front of the wall it is stuck in
            vU = vec2(position.x, mix(-1.0, vL + 1.0, position.y));
            gl_Position = projectionMatrix * vec4(p, 1.0);
          }`,
        fragmentShader: `precision highp float; varying vec3 vC; varying vec2 vU; varying float vL;
          void main() { float d = length(vec2(vU.x, max(max(-vU.y, vU.y - vL), 0.0))); float k = max(0.03 / (0.03 + d * d) - 0.0291, 0.0) * smoothstep(1.0, 0.7, d); gl_FragColor = vec4(vC * k * 0.16, 1.0); ${SHOW} }`,
      })));
      m.frustumCulled = false;
      m.renderOrder = p === scene ? 2 : 0;
      p.add(m);
      this.solid.push([p, m]);
    }
  }

  frame() {
    const { lamps: L, light } = this;
    const from = [[0, 0], [1, 2], [2, 0], [2, 6], [3, 0], [3, 6], [4, 2]];
    from.forEach(([g, k], i) => light[i].copy(L[g][k]).multiplyScalar(GAIN[i]));
    light[7].set(1, 0.72, 0.46).multiplyScalar(GAIN[7]);
  }

  dispose() {
    for (const [parent, m] of this.solid) { parent.remove(m); m.geometry.dispose(); m.material.dispose(); }
    for (const k of ['lightA', 'lightB', 'stone']) this.u[k].value.dispose();
  }
}
