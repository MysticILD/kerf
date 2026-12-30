// A cut block falls apart along the very plane the blade went through, with sparks along the edge.
// Halves are clipped once on the CPU and then move on the GPU.
import * as THREE from 'three';
import { BLOCK, KIND, buildShapes, surfaceCode } from './notes.js';
import { SHOW, U } from './shared.js';

const VERTS = 72000;
const LIFE = 0.5;
const SPARKS = 1536;

const q = new THREE.Quaternion();
const n = new THREE.Vector3();
const qi = new THREE.Quaternion();
const m4 = new THREE.Matrix4();

const material = (look) => new THREE.ShaderMaterial({
  uniforms: { ...U },
  vertexShader: /* glsl */ `
    uniform float time;
    attribute vec3 info; attribute vec3 origin; attribute vec3 vel; attribute vec4 axis; attribute vec4 inner; attribute vec3 innerN;
    varying vec3 vP; varying vec3 vN; varying vec3 vNW; varying vec3 vW; varying vec3 vV; varying vec4 vI; varying float vMirror;
    vec3 turn(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
    void main() {
      float age = time - info.z;
      vI = vec4(info.xy, age, inner.w); vP = inner.xyz; vN = innerN; vNW = normal; vW = vec3(0.0); vV = vec3(0.0); vMirror = modelMatrix[1][1];
      if (age < 0.0 || age > ${LIFE.toFixed(2)}) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      float a = axis.w * age;
      float size = 1.0 - smoothstep(0.05, ${LIFE.toFixed(2)}, age);
      vW = origin + turn(position, axis.xyz, a) * size + vel * age + vec3(0.0, -7.0, 0.0) * age * age;
      vNW = turn(normal, axis.xyz, a);
      vV = vec3(cameraPosition.x, cameraPosition.y * vMirror, cameraPosition.z) - vW;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    precision highp float;
    varying vec3 vP; varying vec3 vN; varying vec3 vNW; varying vec3 vW; varying vec3 vV; varying vec4 vI; varying float vMirror;
    ${surfaceCode(look)}
    void main() {
      if (vW.y < 0.0) discard;
      vec3 col = vI.y < 0.5 ? hands[0] : hands[1];
      vec3 N = normalize(vNW), V = normalize(vV);
      vec3 c;
      if (vI.x > 1.5) {
        // The cut face: a painted skin around a core that is still hot from the blade.
        vec3 h = vI.w > 2.5 ? vec3(0.43, 0.105, 0.43) : vec3(0.5, vI.w > 1.5 ? 0.36 : 0.5, 0.5);
        vec3 e = h * ${BLOCK.toFixed(3)} - abs(vP - vec3(0.0, vI.w > 1.5 && vI.w < 2.5 ? ${(BLOCK * 0.14).toFixed(4)} : 0.0, 0.0));
        float skin = min(min(e.x, e.y), e.z);
        float w = fwidth(skin) + 0.0005;
        float heat = exp(-vI.z * 11.0);
        // The blade leaves fine marks across the face it cut.
        float marks = texture2D(noise, vec2(vP.x + vP.z, vP.y - vP.z * 0.7) * vec2(0.8, 3.0)).b;
        ${look === 'hall' ? `
        c = mix(vec3(0.05), col, 0.3) * (0.25 + 0.3 * N.y + 0.9 * marks * marks) + env(reflect(-V, N), 0.3) * 0.12 * marks + (col * 1.7 * marks + vec3(0.5) * heat * heat) * heat;
        c = mix(col * 0.9, c, smoothstep(0.016 - w, 0.016 + w, skin));` : `
        c = col * (0.2 + 0.7 * marks * marks + 1.2 * heat * marks) + vec3(0.5) * heat * heat * heat + env(reflect(-V, N), 0.02) * 0.25;
        c += col * 1.4 * smoothstep(0.03, 0.0, skin);`}
      } else c = surface(vP, normalize(vN), N, V, vW, col, vI.w);
      if (vMirror < 0.0) c *= exp(-vW.y * 0.55);
      gl_FragColor = vec4(c, 1.0);
      ${SHOW}
    }`,
});

export class Debris {
  constructor(scene, mirror) {
    this.shapes = {};
    for (const [k, g] of Object.entries(buildShapes(1))) this.shapes[k] = { pos: g.attributes.position.array, nor: g.attributes.normal.array, kind: KIND[k] };
    const g = new THREE.BufferGeometry();
    const attr = (name, size) => {
      const a = new THREE.BufferAttribute(new Float32Array(VERTS * size), size).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(name, a);
      return a;
    };
    this.a = {
      position: attr('position', 3), normal: attr('normal', 3), info: attr('info', 3), // part, hand, birth
      inner: attr('inner', 4), innerN: attr('innerN', 3), // place and normal in the whole block, and which block
      origin: attr('origin', 3), vel: attr('vel', 3), axis: attr('axis', 4),
    };
    this.a.info.array.fill(-100);
    this.head = 0;
    this.born = -9;
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial());
    this.twin = new THREE.Mesh(g, this.mesh.material);
    this.mesh.frustumCulled = this.twin.frustumCulled = false;
    scene.add(this.mesh);
    mirror.add(this.twin);
    this.makeSparks(scene);
  }

  setLook(look) {
    this.mesh.material.dispose();
    this.mat = this.mesh.material = this.twin.material = material(look);
  }

  makeSparks(scene) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, 0, 1, 0], 3));
    const at = (name, size) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(SPARKS * size), size).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(name, a);
      return a;
    };
    this.s = { from: at('from', 4), dir: at('dir', 4) }; // xyz + birth, xyz + hand
    for (let i = 0; i < SPARKS; i++) this.s.from.array[i * 4 + 3] = -100;
    g.instanceCount = SPARKS;
    this.sparkHead = 0;
    this.sparkMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { ...U },
      vertexShader: /* glsl */ `
        uniform float time; attribute vec4 from; attribute vec4 dir; varying float vK; varying float vHand; varying float vX;
        void main() {
          float age = time - from.w; float life = 0.16 + 0.22 * fract(from.x * 91.7 + dir.y * 37.3);
          vK = age / life; vHand = dir.w; vX = position.x;
          if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          float drag = (1.0 - exp(-age * 7.0)) / 7.0;
          float drag2 = (1.0 - exp(-max(0.0, age - 0.022) * 7.0)) / 7.0;
          vec3 g = vec3(0.0, -2.5, 0.0);
          vec4 a = modelViewMatrix * vec4(from.xyz + dir.xyz * drag2 + g * age * age, 1.0);
          vec4 b = modelViewMatrix * vec4(from.xyz + dir.xyz * drag + g * age * age, 1.0);
          vec2 d = b.xy - a.xy; float m = length(d); vec2 side = m > 0.0001 ? vec2(-d.y, d.x) / m : vec2(0.0, 1.0);
          vec4 p = mix(a, b, position.x);
          p.xy += side * position.y * 0.003 * (1.0 - vK * 0.6);
          gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: /* glsl */ `
        precision highp float; uniform vec3 hands[2]; varying float vK; varying float vHand; varying float vX;
        void main() {
          vec3 c = vHand < 0.5 ? hands[0] : vHand < 1.5 ? hands[1] : vec3(1.0, 0.5, 0.12);
          gl_FragColor = vec4(mix(vec3(2.4), c * 2.2, clamp(vK * 2.4, 0.0, 1.0)) * (1.0 - vK) * (0.1 + 0.9 * vX), 1.0);
          ${SHOW}
        }`,
    });
    const mesh = new THREE.Mesh(g, this.sparkMat);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  /** Cuts one block. e is the game's cut event, speed the note's own speed in m/s. */
  split(shapeName, o, e, now, noteSpeed) {
    const sh = this.shapes[shapeName];
    this.born = now;
    q.set(o.rot[0], o.rot[1], o.rot[2], o.rot[3]);
    // Cut plane in the block's space: points p with n·p = d.
    n.set(e.nx, e.ny, e.nz).applyQuaternion(qi.copy(q).invert());
    let d = -e.side;
    d = Math.max(-0.2, Math.min(0.2, d)); // a graze still takes a visible slice off
    const dl = Math.hypot(e.dx, e.dy, e.dz) || 1;
    const push = Math.min(3.2, 0.9 + e.speed * 0.07);
    for (const s of [1, -1]) {
      const start = this.head;
      const count = this.clip(sh, n.x * s, n.y * s, n.z * s, d * s, e.hand, now);
      if (!count) continue;
      const vx = (e.dx / dl) * push + e.nx * s * 3.0;
      const vy = (e.dy / dl) * push + e.ny * s * 2.6 + 0.6;
      const vz = (e.dz / dl) * push * 0.5 + e.nz * s * 2.6 - 0.6;
      // Halves roll away from the blade, around the direction it travelled.
      const r = 4 + Math.min(5, e.speed * 0.25);
      this.fill(start, count, o.pos, [vx, vy, vz], [(e.dx / dl) * s, (e.dy / dl) * s, (e.dz / dl) * s, -r]);
    }
    const amount = o.kind === 'link' ? 4 : 10 + Math.min(26, Math.round(e.speed * 1.6));
    this.sparks(o.pos, [e.dx / dl, e.dy / dl, e.dz / dl], [e.nx, e.ny, e.nz], amount, e.speed, e.hand, now);
  }

  fill(start, count, pos, vel, axis) {
    const { origin, vel: V, axis: A } = this.a;
    for (let i = start; i < start + count; i++) {
      origin.array.set(pos, i * 3);
      V.array.set(vel, i * 3);
      A.array.set(axis, i * 4);
    }
    for (const k in this.a) {
      const at = this.a[k];
      at.addUpdateRange(start * at.itemSize, count * at.itemSize);
      at.needsUpdate = true;
    }
  }

  // Keeps the side of the block where n·p >= d and closes it with a cap.
  clip(sh, nx, ny, nz, d, hand, now) {
    const { pos, nor, kind: shape } = sh;
    const need = (pos.length / 3) * 4 + 12; // every triangle can become two, and add two points to the cap
    if (this.head + need > VERTS) this.head = 0;
    const start = this.head;
    let w = start;
    const P = this.a.position.array, N = this.a.normal.array, I = this.a.info.array, L = this.a.inner.array, LN = this.a.innerN.array;
    const cap = [];
    const M = m4.makeRotationFromQuaternion(q).elements;
    const put = (x, y, z, a, b, c, kind) => {
      for (let r = 0; r < 3; r++) {
        P[w * 3 + r] = M[r] * x + M[4 + r] * y + M[8 + r] * z;
        N[w * 3 + r] = M[r] * a + M[4 + r] * b + M[8 + r] * c;
      }
      L[w * 4] = x; L[w * 4 + 1] = y; L[w * 4 + 2] = z; L[w * 4 + 3] = shape;
      LN[w * 3] = a; LN[w * 3 + 1] = b; LN[w * 3 + 2] = c;
      I[w * 3] = kind; I[w * 3 + 1] = hand; I[w * 3 + 2] = now;
      w++;
    };
    const px = [], py = [], pz = [], qx = [], qy = [], qz = [];
    for (let i = 0; i < pos.length; i += 9) {
      px.length = py.length = pz.length = qx.length = qy.length = qz.length = 0;
      for (let k = 0; k < 3; k++) {
        const a = i + k * 3;
        const b = i + ((k + 1) % 3) * 3;
        const da = nx * pos[a] + ny * pos[a + 1] + nz * pos[a + 2] - d;
        const db = nx * pos[b] + ny * pos[b + 1] + nz * pos[b + 2] - d;
        if (da >= 0) { px.push(pos[a]); py.push(pos[a + 1]); pz.push(pos[a + 2]); qx.push(nor[a]); qy.push(nor[a + 1]); qz.push(nor[a + 2]); }
        if (da >= 0 !== db >= 0) {
          const t = da / (da - db);
          const x = pos[a] + (pos[b] - pos[a]) * t;
          const y = pos[a + 1] + (pos[b + 1] - pos[a + 1]) * t;
          const z = pos[a + 2] + (pos[b + 2] - pos[a + 2]) * t;
          px.push(x); py.push(y); pz.push(z);
          qx.push(nor[a] + (nor[b] - nor[a]) * t); qy.push(nor[a + 1] + (nor[b + 1] - nor[a + 1]) * t); qz.push(nor[a + 2] + (nor[b + 2] - nor[a + 2]) * t);
          cap.push([x, y, z]);
        }
      }
      for (let k = 1; k + 1 < px.length; k++) {
        for (const j of [0, k, k + 1]) put(px[j], py[j], pz[j], qx[j], qy[j], qz[j], 0);
      }
    }
    if (cap.length > 2) {
      // The block is convex, so its cut face is too: sort the rim by angle and fan it.
      let cx = 0, cy = 0, cz = 0;
      for (const c of cap) { cx += c[0]; cy += c[1]; cz += c[2]; }
      cx /= cap.length; cy /= cap.length; cz /= cap.length;
      const u = Math.abs(nx) < 0.8 ? [0, -nz, ny] : [nz, 0, -nx];
      const m = Math.hypot(...u);
      u[0] /= m; u[1] /= m; u[2] /= m;
      const v = [ny * u[2] - nz * u[1], nz * u[0] - nx * u[2], nx * u[1] - ny * u[0]];
      for (const c of cap) {
        const x = c[0] - cx, y = c[1] - cy, z = c[2] - cz;
        c[3] = Math.atan2(x * v[0] + y * v[1] + z * v[2], x * u[0] + y * u[1] + z * u[2]);
      }
      cap.sort((a, b) => b[3] - a[3]);
      let last = cap[cap.length - 1];
      for (const c of cap) {
        if (Math.abs(c[3] - last[3]) < 1e-4) continue;
        if (w + 3 > start + need) break;
        put(cx, cy, cz, -nx, -ny, -nz, 2);
        put(last[0], last[1], last[2], -nx, -ny, -nz, 2);
        put(c[0], c[1], c[2], -nx, -ny, -nz, 2);
        last = c;
      }
    }
    this.head = w;
    return w - start;
  }

  sparks(pos, dir, side, amount, speed, hand, now) {
    const { from, dir: D } = this.s;
    if (this.sparkHead + amount > SPARKS) this.sparkHead = 0;
    const start = this.sparkHead;
    const f = Math.min(9, 2.5 + speed * 0.35);
    for (let i = 0; i < amount; i++) {
      const k = (start + i) * 4;
      const along = Math.random() - 0.5;
      from.array[k] = pos[0] + dir[0] * along * 0.42;
      from.array[k + 1] = pos[1] + dir[1] * along * 0.42;
      from.array[k + 2] = pos[2] + dir[2] * along * 0.42 + 0.2;
      from.array[k + 3] = now;
      const s = f * (0.35 + Math.random() * 0.9);
      const o = (Math.random() - 0.5) * f * 0.9;
      D.array[k] = dir[0] * s + side[0] * o + (Math.random() - 0.5) * 1.6;
      D.array[k + 1] = dir[1] * s + side[1] * o + (Math.random() - 0.5) * 1.6;
      D.array[k + 2] = dir[2] * s + side[2] * o + Math.random() * 1.8;
      D.array[k + 3] = hand;
    }
    this.sparkHead += amount;
    for (const a of [from, D]) {
      a.addUpdateRange(start * 4, amount * 4);
      a.needsUpdate = true;
    }
  }

  burst(pos, now) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      this.sparks(pos, [Math.cos(a), Math.sin(a), 0.2], [-Math.sin(a), Math.cos(a), 0], 10, 12, 2, now);
    }
  }

  frame(now) {
    this.mesh.visible = this.twin.visible = now - this.born < LIFE + 0.1 && now >= this.born;
  }

  clear() {
    for (let i = 2; i < this.a.info.array.length; i += 3) this.a.info.array[i] = -100;
    this.a.info.clearUpdateRanges();
    this.a.info.needsUpdate = true;
  }
}
