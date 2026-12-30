// The place you play in: black space with striped murals. The chart's light events
// change how thick the stripes are, so the walls swell and thin with the music.
import * as THREE from 'three';
import { HANDS } from './colors.js';

const LEVELS = 6; // back, frames, left, right, floor, unused
const FRAMES = 12;

const STRIPES = [
  // Four wall patterns; each song gets one.
  'float f(vec2 p){ return p.y * 0.9 + abs(fract(p.x * 0.09) - 0.5) * 5.0; }', // zigzag
  'float f(vec2 p){ return length(vec2(mod(p.x, 14.0) - 7.0, p.y - 1.0)) * 0.95; }', // rounds
  'float f(vec2 p){ return p.y * 0.8 + sin(p.x * 0.42) * 1.25; }', // waves
  'float f(vec2 p){ return (p.y * 0.75 + p.x * 0.42) * (mod(floor(p.x / 9.0), 2.0) < 0.5 ? 1.0 : -1.0) + 40.0; }', // turned slats
];

function stripes(kind) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { lit: { value: 0 }, col: { value: new THREE.Color() }, shift: { value: 0 } },
    vertexShader: 'varying vec2 vP; varying float vZ; void main(){ vP = position.xy; vec4 e = modelViewMatrix * vec4(position, 1.0); vZ = -e.z; gl_Position = projectionMatrix * e; }',
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec2 vP; varying float vZ; uniform float lit; uniform vec3 col; uniform float shift;
      ${STRIPES[kind]}
      void main() {
        float v = f(vP) + shift;
        // Taken from the position and not from v, which jumps where the pattern turns.
        float w = (fwidth(vP.x) * 0.45 + fwidth(vP.y) * 0.9) + 0.0001;
        float d = abs(fract(v) - 0.5) * 2.0;
        float thick = 0.07 + 0.66 * lit;
        float line = smoothstep(1.0 - thick - w * 2.0, 1.0 - thick + w * 2.0, d);
        // Far away the stripes are thinner than a pixel, so show their average instead.
        line = mix(line, thick, smoothstep(0.35, 0.9, w));
        float far = 1.0 - smoothstep(14.0, 62.0, vZ);
        gl_FragColor = vec4(col * line * far * (0.13 + 0.4 * lit), 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

export class Hall {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    this.level = new Float32Array(LEVELS);
    this.target = new Float32Array(LEVELS);
    this.fade = new Float32Array(LEVELS);
    this.colors = Array.from({ length: LEVELS }, (_, i) => new THREE.Color().copy(HANDS[i % 2]));
    this.moving = true;

    const wall = new THREE.PlaneGeometry(80, 9);
    this.kinds = STRIPES.map((_, k) => stripes(k));
    this.left = new THREE.Mesh(wall, this.kinds[0].clone());
    this.left.position.set(-6.5, 3, -33);
    this.left.rotation.y = Math.PI / 2;
    this.right = new THREE.Mesh(wall, this.kinds[0].clone());
    this.right.position.set(6.5, 3, -33);
    this.right.rotation.y = -Math.PI / 2;
    this.group.add(this.left, this.right);

    // The round at the end of the hall.
    this.sun = new THREE.Mesh(new THREE.CircleGeometry(17, 72), new THREE.ShaderMaterial({
      uniforms: { lit: { value: 0 }, col: { value: new THREE.Color() }, turn: { value: 0 } },
      vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        precision highp float; varying vec2 vP; uniform float lit; uniform vec3 col; uniform float turn;
        void main() {
          float r = length(vP);
          float half_ = step(0.0, vP.x * cos(turn) + vP.y * sin(turn));
          float v = r * 0.72 + half_ * 0.5;
          float w = fwidth(r) * 0.72 + 0.0001;
          float d = abs(fract(v) - 0.5) * 2.0;
          float thick = 0.1 + 0.72 * lit;
          float line = smoothstep(1.0 - thick - w * 2.0, 1.0 - thick + w * 2.0, d);
          gl_FragColor = vec4(col * line * (0.13 + 0.3 * lit) * smoothstep(17.0, 16.8, r), 1.0);
          #include <colorspace_fragment>
        }`,
    }));
    this.sun.position.set(0, 4.5, -72);
    this.group.add(this.sun);

    // Square frames you look down through.
    const bar = 0.16;
    const shape = new THREE.Shape([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector2(x * 5, y * 5)));
    shape.holes.push(new THREE.Path([[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([x, y]) => new THREE.Vector2(x * (5 - bar), y * (5 - bar)))));
    this.frames = new THREE.InstancedMesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: '#000' }), FRAMES);
    this.frames.frustumCulled = false;
    this.group.add(this.frames);
    this.turn = 0;
    this.turnTo = 0;
    this.step = 0.06;
    this.stepTo = 0.06;
    this.gap = 5;
    this.gapTo = 5;

    // Runway: the four lanes, drawn as lines so that the way ahead is easy to read.
    const lane = [];
    const strip = (x, w, z0, z1) => lane.push(x - w, 0, z0, x + w, 0, z0, x + w, 0, z1, x - w, 0, z0, x + w, 0, z1, x - w, 0, z1);
    for (const x of [-1.2, 1.2]) strip(x, 0.022, -1.2, -60);
    for (const x of [-0.6, 0, 0.6]) strip(x, 0.006, -1.2, -60);
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(lane, 3));
    this.runway = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: { col: { value: new THREE.Color() }, lit: { value: 0 } },
      vertexShader: 'varying float vZ; void main(){ vZ = -position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision mediump float; varying float vZ; uniform vec3 col; uniform float lit;
        void main(){ gl_FragColor = vec4(mix(vec3(0.3), col, lit * 0.8) * (0.5 + 0.5 * lit) * (1.0 - smoothstep(8.0, 55.0, vZ)), 1.0);
        #include <colorspace_fragment>
        }`,
    }));
    this.runway.position.y = 0.002;
    this.group.add(this.runway);

    // Where you stand.
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.2), new THREE.MeshBasicMaterial({ color: '#17181a' }));
    mat.rotation.x = -Math.PI / 2;
    mat.position.set(0, -0.002, 0.1);
    this.group.add(mat);
    const feet = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.215, 40), new THREE.MeshBasicMaterial({ color: '#5a5c60' }));
    feet.rotation.x = -Math.PI / 2;
    feet.position.y = 0.001;
    this.group.add(feet);
    this.idle();
  }

  idle() {
    this.events = null;
    this.own = false;
    this.level.fill(0.05);
    this.target.fill(0.05);
    this.fade.fill(0);
    this.colors.forEach((c, i) => c.copy(HANDS[i === 3 ? 1 : i === 2 ? 0 : i % 2]));
  }

  // chart.lights, or the notes themselves when the chart has no plain light events
  start(chart, seed) {
    this.idle();
    const k = Math.abs(seed) % STRIPES.length;
    for (const m of [this.left, this.right]) m.material = this.kinds[k].clone();
    this.events = chart.lights;
    this.i = 0;
    this.own = chart.lights.filter((e) => e.type <= 4).length < 24 + chart.objects.length / 8;
  }

  seek(t) { this.i = 0; while (this.events && this.i < this.events.length && this.events[this.i].t < t) this.i++; }

  event(e) {
    const { type, v } = e;
    if (type <= 4) {
      const base = type;
      if (v === 0) { this.target[base] = 0; this.fade[base] = 14; return; }
      const hand = v >= 9 ? -1 : v >= 5 ? 0 : 1;
      if (hand >= 0) this.colors[base].copy(HANDS[hand]);
      else this.colors[base].set('#d8dade');
      const kind = (v - 1) % 4; // on, flash, fade out, smooth change
      const p = Math.min(1, e.f || 0) * 0.85;
      if (kind === 0 || kind === 3) { this.target[base] = p * 0.6; this.fade[base] = 9; if (kind === 0) this.level[base] = Math.max(this.level[base], p * 0.6); }
      if (kind === 1) { this.level[base] = p; this.target[base] = p * 0.55; this.fade[base] = 5; }
      if (kind === 2) { this.level[base] = p; this.target[base] = 0; this.fade[base] = 3; }
    } else if (type === 8) {
      this.turnTo += (Math.random() < 0.5 ? -1 : 1) * Math.PI / 2;
      this.stepTo = (Math.random() - 0.5) * 0.5;
    } else if (type === 9) this.gapTo = this.gapTo > 4 ? 3 : 5;
  }

  // A cut or a beat gives light to charts that bring none of their own.
  pulse(hand) {
    if (!this.own) return;
    const i = hand === 0 ? 2 : 3;
    this.level[i] = Math.min(0.8, this.level[i] + 0.28);
    this.fade[i] = 3;
    this.level[0] = Math.min(0.7, this.level[0] + 0.12);
    this.fade[0] = 2.2;
    this.target[i] = this.target[0] = 0.05;
  }

  frame(t, dt) {
    if (this.events) {
      while (this.i < this.events.length && this.events[this.i].t <= t) this.event(this.events[this.i++]);
    }
    const calm = this.moving ? 1 : 0;
    for (let i = 0; i < LEVELS; i++) this.level[i] += (this.target[i] - this.level[i]) * (1 - Math.exp(-dt * (this.fade[i] || 4)));
    const L = (i) => (calm ? this.level[i] : 0.12);
    this.sun.material.uniforms.lit.value = L(0);
    this.sun.material.uniforms.col.value.copy(this.colors[0]);
    this.left.material.uniforms.lit.value = L(2);
    this.left.material.uniforms.col.value.copy(this.colors[2]);
    this.right.material.uniforms.lit.value = L(3);
    this.right.material.uniforms.col.value.copy(this.colors[3]);
    this.runway.material.uniforms.lit.value = L(4);
    this.runway.material.uniforms.col.value.copy(this.colors[4]);
    const f = 1 - Math.exp(-dt * 5);
    if (calm) {
      this.turn += (this.turnTo - this.turn) * f;
      this.step += (this.stepTo - this.step) * f;
      this.gap += (this.gapTo - this.gap) * f;
    }
    const k = 0.05 + 0.9 * L(1);
    for (let i = 0; i < FRAMES; i++) {
      E.set(0, 0, this.turn + this.step * i);
      M.makeRotationFromEuler(E).setPosition(0, 3, -14 - i * this.gap);
      this.frames.setMatrixAt(i, M);
      C.copy(this.colors[1]).multiplyScalar(k * (1 - i / FRAMES));
      this.frames.setColorAt(i, C);
    }
    this.frames.material.color.set('#fff');
    this.frames.instanceMatrix.needsUpdate = true;
    this.frames.instanceColor.needsUpdate = true;
  }
}

const E = new THREE.Euler();
const M = new THREE.Matrix4();
const C = new THREE.Color();
