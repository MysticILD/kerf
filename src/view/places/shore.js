// A black timber pier that runs out over still water at dusk. Lamps on thin poles stand in the water on
// both sides. The sky, the hills and the water are one big dome, so all of it costs a single draw.
import * as THREE from 'three';
import { COMMON, ENV, SHOW, U, behind } from '../shared.js';

const HALF = 1.34; // half the pier's width
const DEEP = 0.9; // how far the water lies under the boards
const POLES = 12;

const DOME = /* glsl */ `
  float hills(float a, float seed, float rough) {
    float h = texture2D(noise, vec2(a * 0.11 + seed, seed * 3.1)).r * 0.75 + texture2D(noise, vec2(a * 0.5 + seed, seed * 1.7)).r * 0.18 * rough + texture2D(noise, vec2(a * 2.6, seed)).r * 0.05 * rough;
    return h;
  }
  vec3 sky(vec3 d, vec3 glow) {
    float h = max(d.y, 0.0);
    float a = atan(d.x, -d.z);
    float west = 0.5 + 0.5 * cos(a * 0.9);
    west *= west;
    // The sun is gone. What is left of it lies along the horizon.
    vec3 c = mix(vec3(0.004, 0.02, 0.036), vec3(0.02, 0.105, 0.15), exp(-h * 2.4));
    c += (vec3(2.6, 0.72, 0.12) * exp(-h * 15.0) + vec3(0.42, 0.15, 0.05) * exp(-h * 5.5)) * west;
    c += glow * 0.3 * exp(-h * 9.0) * west;
    // Long bands of cloud, lit from below
    float l = texture2D(noise, vec2(a * 0.12, h * 0.9 + 0.21)).r * 0.62 + texture2D(noise, vec2(a * 0.24 + 0.4, h * 3.4)).r * 0.38;
    float band = smoothstep(0.46, 0.68, l) * smoothstep(0.02, 0.12, h) * smoothstep(0.75, 0.25, h);
    vec3 under = vec3(0.008, 0.03, 0.045) + (vec3(1.0, 0.24, 0.08) * exp(-h * 6.0) + glow * 0.3 * exp(-h * 4.0)) * west;
    c = mix(c, under, band * 0.75);
    // Three rows of hills, each one paler with distance
    float w = fwidth(h) + 0.0004;
    float h3 = 0.004 + 0.075 * hills(a, 0.13, 0.6);
    float h2 = -0.004 + 0.06 * hills(a + 2.0, 0.47, 0.9);
    float h1 = -0.006 + 0.045 * hills(a * 1.3 + 5.0, 0.81, 1.2) * (0.35 + 0.65 * smoothstep(0.1, 0.9, abs(a)));
    vec3 air = vec3(0.02, 0.05, 0.066) + (vec3(0.42, 0.13, 0.045) + glow * 0.12) * west;
    c = mix(c, air, smoothstep(h3 + w, h3 - w, h));
    c = mix(c, air * 0.42 + vec3(0.004, 0.012, 0.016), smoothstep(h2 + w, h2 - w, h));
    c = mix(c, vec3(0.008, 0.013, 0.016) + air * 0.08, smoothstep(h1 + w, h1 - w, h));
    return c;
  }
`;

// The sky never changes shape, only how strongly the horizon glows. So it is painted once into a
// picture: its colour, and in alpha how much of the glow each spot takes.
function paintSky(renderer) {
  const target = new THREE.WebGLRenderTarget(4096, 512, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping });
  const scene = new THREE.Scene();
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { ...U },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; varying vec2 vU; ${COMMON}${DOME}
      void main() {
        float a = (vU.x - 0.5) * 6.2831853, y = vU.y * vU.y, r = sqrt(max(1.0 - y * y, 0.0));
        vec3 d = vec3(sin(a) * r, y, -cos(a) * r);
        vec3 c = sky(d, vec3(0.0));
        gl_FragColor = vec4(c, sky(d, vec3(1.0)).r - c.r);
      }`,
  }));
  mesh.frustumCulled = false;
  scene.add(mesh);
  const xr = renderer.xr.enabled;
  const was = renderer.getRenderTarget();
  renderer.xr.enabled = false;
  renderer.setRenderTarget(target);
  renderer.render(scene, new THREE.Camera());
  renderer.setRenderTarget(was);
  renderer.xr.enabled = xr;
  mesh.geometry.dispose();
  mesh.material.dispose();
  return target;
}

export class Shore {
  rest = 0.42;
  constructor(scene, mirror, lamps, renderer) {
    this.scene = scene;
    this.solid = [];
    const u = { ...U, left: { value: lamps[2] }, right: { value: lamps[3] }, over: { value: lamps[1] }, end: { value: lamps[0][0] }, lane: { value: lamps[4] } };
    const add = (g, m, order) => {
      const mesh = behind(new THREE.Mesh(g, m));
      mesh.frustumCulled = false;
      mesh.renderOrder = order;
      scene.add(mesh);
      this.solid.push([scene, mesh]);
      return mesh;
    };

    this.sky = paintSky(renderer);
    add(new THREE.SphereGeometry(200, 48, 32), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { ...u, painted: { value: this.sky.texture } },
      vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p; }',
      fragmentShader: /* glsl */ `
        precision highp float; varying vec3 vD; uniform vec3 end; uniform sampler2D painted;
        ${COMMON}
        vec3 sky(vec3 d, vec3 glow) {
          // No mip levels here: the seam behind the player would show as a line.
          vec4 t = textureLod(painted, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, sqrt(max(d.y, 0.0))), 0.0);
          return t.rgb + glow * t.a;
        }
        void main() {
          vec3 d = normalize(vD);
          vec3 c;
          if (d.y >= 0.0) c = sky(d, end);
          else {
            // Water: find the spot on its surface and mirror the sky there, a little out of line.
            float down = max(-d.y, 0.0008);
            vec2 at = cameraPosition.xz + d.xz / down * (cameraPosition.y + ${DEEP.toFixed(1)});
            float far = 1.0 / down;
            float s = exp(-far * 0.012);
            vec2 r = (texture2D(noise, at * vec2(0.016, 0.055) + vec2(0.002, 0.009) * time).rg + texture2D(noise, at * vec2(0.05, 0.17) - vec2(0.004, 0.013) * time).rg - 1.0);
            vec3 m = normalize(vec3(d.x + r.x * 0.05 * s, down + (0.012 + abs(r.y) * 0.1 + r.x * 0.035) * s, d.z));
            float f = 0.06 + 0.86 * pow(1.0 - down, 5.0);
            c = sky(m, end) * f + vec3(0.003, 0.008, 0.01);
          }
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
        }`,
    }), -10);

    // The pier: boards laid across, on two long beams.
    const L = 74;
    const z0 = 1.5;
    const pos = [], nor = [];
    const quad = (a, b, c, d, n) => { for (const p of [a, b, c, a, c, d]) { pos.push(...p); nor.push(...n); } };
    quad([-HALF, 0, z0], [HALF, 0, z0], [HALF, 0, z0 - L], [-HALF, 0, z0 - L], [0, 1, 0]);
    for (const s of [-1, 1]) quad([s * HALF, 0, z0], [s * HALF, -0.05, z0], [s * HALF, -0.05, z0 - L], [s * HALF, 0, z0 - L], [s, 0, 0]);
    const box = (x0, x1, y0, y1, a, b) => {
      quad([x0, y0, a], [x1, y0, a], [x1, y1, a], [x0, y1, a], [0, 0, 1]);
      quad([x0, y0, a], [x0, y1, a], [x0, y1, b], [x0, y0, b], [-1, 0, 0]);
      quad([x1, y0, a], [x1, y1, a], [x1, y1, b], [x1, y0, b], [1, 0, 0]);
    };
    for (const s of [-1, 1]) {
      box(s * 1.12 - 0.07, s * 1.12 + 0.07, -0.3, -0.05, z0 - 0.1, z0 - L);
      for (let z = -0.5; z > z0 - L; z -= 4.2) box(s * 1.12 - 0.09, s * 1.12 + 0.09, -DEEP - 1.2, -0.05, z, z - 0.18);
    }
    const pier = new THREE.BufferGeometry();
    pier.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    pier.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    add(pier, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, uniforms: u,
      vertexShader: 'varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        precision highp float; varying vec3 vP; varying vec3 vN; uniform vec3 end; uniform vec3 lane[12]; uniform vec3 left[12]; uniform vec3 right[12];
        ${COMMON}${ENV.shore}
        void main() {
          vec3 V = cameraPosition - vP; float dist = length(V); V /= dist;
          vec3 c;
          int i = int(clamp(-vP.z / 6.0, 0.0, 11.0));
          if (vN.y > 0.5) {
            float n = vP.z / 0.215;
            float id = floor(n);
            float r = fract(sin(id * 91.17) * 43758.5);
            float e = (0.5 - abs(fract(n) - 0.5)) * 0.215; // distance to the gap
            float w = fwidth(vP.z) + 0.0002;
            float gap = smoothstep(0.004 + w, 0.004, e) * min(1.0, 0.007 / w);
            vec2 g = vec2(vP.x * 0.32 + r * 7.0, vP.z * 2.1 + r * 3.0);
            float grain = texture2D(noise, g).b;
            float fine = texture2D(noise, g * vec2(2.0, 3.0)).b;
            // Charred oak: black, with the ridges of the grain standing out.
            float ridge = smoothstep(0.35, 0.75, grain * 0.6 + fine * 0.4);
            vec3 a = vec3(0.028, 0.025, 0.023) * (0.55 + 0.9 * r) * (0.6 + 0.9 * ridge);
            vec3 N = normalize(vec3((r - 0.5) * 0.035 + (fine - 0.5) * 0.16, 1.0, (fract(r * 7.3) - 0.5) * 0.06 + (grain - 0.5) * 0.3 + (0.5 - fract(n)) * 0.05));
            c = a * (vec3(0.3, 0.42, 0.5) + (left[i] + right[i]) * 0.6 + bladeLight(vP, vec3(0.0, 1.0, 0.0)) * 2.2);
            float f = 0.025 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
            c += env(reflect(-V, N), 0.25) * f * (0.35 + 0.65 * ridge) * (0.55 + 0.6 * r);
            // Lanes: brass pins at every board, and a brass strip along each side.
            float x = abs(vP.x);
            float wx = fwidth(vP.x) + 0.0002;
            float strip = smoothstep(0.009 + wx, 0.009, abs(x - 1.24)) * min(1.0, 0.018 / wx);
            float pin = smoothstep(0.011 + wx, 0.011, length(vec2(min(abs(x - 0.6), x), (abs(fract(n) - 0.5)) * 0.215))) * min(1.0, 0.02 / w);
            c *= 1.0 - gap;
            vec3 brass = vec3(0.34, 0.2, 0.09) * (0.35 + 2.2 * f) + lane[i] * 1.5;
            c = mix(c, brass, max(strip, pin * 0.8) * (1.0 - gap));
          } else c = vec3(0.006, 0.008, 0.009) + vec3(0.02, 0.016, 0.013) * (0.3 + texture2D(noise, vP.zy * vec2(0.2, 1.3)).b) + (vN.x < 0.0 ? left[i] : vN.x > 0.0 ? right[i] : vec3(0.0)) * 0.012;
          c = mix(vec3(0.05, 0.035, 0.028) + end * 0.03, c, exp(-dist * 0.016));
          gl_FragColor = vec4(c, 1.0);
          ${SHOW}
        }`,
    }), 0);

    // Poles with a long lamp each, and their images in the water.
    const place = [];
    for (let k = 0; k < POLES; k++) {
      for (const s of [-1, 1]) {
        const j = Math.sin(k * 12.9 + s * 4.1) * 0.5;
        place.push([s, k, s * ((k < 3 ? 5.8 + k * 1.3 : 7.3 + k * 0.3) + j * 0.5), -3.2 - k * 5.6 - j, 3.2 + 1.5 * Math.abs(Math.sin(k * 5.3 + s)) + k * 0.12]);
        if (k < 7) place.push([s * 2, k, s * (11 + k * 1.1 - j * 2), -9 - k * 9 + j * 3, 4.6 + 1.8 * Math.abs(Math.sin(k * 3.1 + s * 2))]);
      }
    }
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setAttribute('pole', new THREE.InstancedBufferAttribute(new Float32Array(place.flatMap(([, , x, z, h]) => [x, z, h, 0])), 4));
    g.setAttribute('who', new THREE.InstancedBufferAttribute(new Float32Array(place.flatMap(([s, k]) => [s, k])), 2));
    for (const wet of [true, false]) {
      add(g, new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
        uniforms: u,
        vertexShader: /* glsl */ `
          attribute vec4 pole; attribute vec2 who; varying vec2 vU; varying vec3 vC; varying float vH; varying float vD; varying float vW;
          uniform vec3 left[12]; uniform vec3 right[12]; uniform vec3 over[12];
          void main() {
            int i = int(who.y);
            vC = abs(who.x) > 1.5 ? over[i] : who.x < 0.0 ? left[i] : right[i];
            vH = pole.z + ${DEEP.toFixed(1)};
            vec3 base = vec3(pole.x, ${(-DEEP).toFixed(1)}, pole.y);
            vec3 to = cameraPosition - base; to.y = 0.0;
            vD = length(to);
            vec3 side = normalize(vec3(to.z, 0.0, -to.x));
            vW = 0.85;
            vU = vec2(position.x * vW, position.y * (vH + 0.8));
            gl_Position = projectionMatrix * viewMatrix * vec4(base + side * vU.x + vec3(0.0, ${wet ? '-' : ''}vU.y, 0.0), 1.0);
          }`,
        fragmentShader: /* glsl */ `
          precision highp float; varying vec2 vU; varying vec3 vC; varying float vH; varying float vD; varying float vW;
          ${COMMON}
          void main() {
            float x = vU.x; float y = vU.y;
            float air = exp(-vD * 0.014);
            ${wet ? `
            // Ripples pull the image from side to side, more the further it is from the pole's foot.
            float n = texture2D(noise, vec2(vD * 0.13, y * 0.42 + time * 0.03)).r - 0.5;
            x += n * (0.05 + 0.07 * y);
            float broken = smoothstep(-0.28, 0.1, texture2D(noise, vec2(vD * 0.31, y * 1.1 - time * 0.05)).r - 0.5);` : ''}
            float w = fwidth(x) + 0.0005;
            float shaft = smoothstep(0.02 + w, 0.02 - w, abs(x)) * step(y, vH) * min(1.0, 0.045 / w);
            float t0 = vH - ${(1.9).toFixed(1)}, t1 = vH - 0.08;
            float tube = smoothstep(0.03 + w, 0.03 - w, abs(x)) * step(t0, y) * step(y, t1);
            float d = length(vec2(x, max(max(t0 + 0.05 - y, y - t1 + 0.05), 0.0)));
            float halo = max(0.018 / (0.018 + d * d) - 0.0243, 0.0) * smoothstep(vW, 0.0, abs(x));
            float s = ${wet ? '0.8 * broken * exp(-y * 0.12)' : '1.0'};
            vec3 c = vC * (tube * 7.0 + halo * 0.75) * air + tube * vec3(0.05);
            gl_FragColor = vec4(c * s, 1.0);
            ${SHOW}
            gl_FragColor.a = max(shaft, tube) * ${wet ? '0.6 * broken' : 'mix(0.35, 1.0, air)'};
          }`,
      }), wet ? -9 : -8);
    }
  }

  frame() {}

  dispose() {
    this.sky.dispose();
    for (const [parent, m] of this.solid) { parent.remove(m); m.geometry.dispose(); m.material.dispose(); } }
}
