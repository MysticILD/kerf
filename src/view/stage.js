// The light of the place you play in. The chart's light events raise and lower five groups of lamps,
// and the place itself decides what those lamps are.
import * as THREE from 'three';
import { HANDS } from './colors.js';
import { U } from './shared.js';
import { Quarry } from './places/quarry.js';
import { Shore } from './places/shore.js';

const LEVELS = 5; // back, overhead, left, right, lane
const ROWS = 12; // lamps in a row down each side
const PAST = 96; // how much of each group's light is remembered, in steps of 1/72 s
const LAG = 3; // steps between one lamp and the next, so that light runs away from the player

export const LOOKS = { hall: Quarry, shore: Shore };

export class Stage {
  constructor(scene, mirror, renderer) {
    this.white = REST;
    this.scene = scene;
    this.renderer = renderer;
    this.mirror = mirror;
    this.level = new Float32Array(LEVELS);
    this.target = new Float32Array(LEVELS);
    this.fade = new Float32Array(LEVELS);
    this.colors = Array.from({ length: LEVELS }, (_, i) => new THREE.Color().copy(HANDS[i % 2]));
    this.moving = true;
    this.past = Array.from({ length: LEVELS }, () => new Float32Array(PAST * 3));
    this.at = 0;
    this.clock = 0;
    // What the places read: colour times brightness for every lamp in every row.
    this.lamps = Array.from({ length: LEVELS }, () => Array.from({ length: ROWS }, () => new THREE.Vector3()));
    this.step = 0;
    this.wide = 0;
    this.idle();
  }

  setLook(look) {
    this.place?.dispose();
    this.place = new LOOKS[look](this.scene, this.mirror, this.lamps, this.renderer);
    this.still = true;
    this.white = this.place.white ?? REST;
  }

  idle() {
    this.events = null;
    this.own = false;
    this.target.fill(this.place?.rest ?? 0.3);
    this.fade.fill(2);
    this.colors.forEach((c) => c.copy(this.white));
  }

  // chart.lights, or the notes themselves when the chart has no plain light events
  start(chart) {
    this.events = chart.lights;
    this.i = 0;
    this.own = chart.lights.filter((e) => e.type <= 4).length < 24 + chart.objects.length / 8;
    if (this.own) { this.colors[2].copy(HANDS[0]); this.colors[3].copy(HANDS[1]); this.colors[4].copy(this.white); }
    this.target.fill(0.06);
    this.target[0] = 0.25;
  }

  seek(t) { this.i = 0; while (this.events && this.i < this.events.length && this.events[this.i].t < t) this.i++; }

  event(e) {
    const { type, v } = e;
    if (type <= 4) {
      const base = type;
      if (v === 0) { this.target[base] = 0; this.fade[base] = 14; return; }
      const hand = v >= 9 ? -1 : v >= 5 ? 0 : 1;
      if (hand >= 0) this.colors[base].copy(HANDS[hand]);
      else this.colors[base].copy(this.white);
      const kind = (v - 1) % 4; // on, flash, fade out, smooth change
      const p = Math.min(1, e.f || 0) * 0.85;
      if (kind === 0 || kind === 3) { this.target[base] = p * 0.6; this.fade[base] = 9; if (kind === 0) this.level[base] = Math.max(this.level[base], p * 0.6); }
      if (kind === 1) { this.level[base] = p; this.target[base] = p * 0.55; this.fade[base] = 5; }
      if (kind === 2) { this.level[base] = p; this.target[base] = 0; this.fade[base] = 3; }
    } else if (type === 8) {
      this.step ^= 1;
    } else if (type === 9) this.wide ^= 1;
  }

  // A cut or a beat gives light to charts that bring none of their own.
  pulse(hand) {
    if (!this.own) return;
    const i = hand === 0 ? 2 : 3;
    this.level[i] = Math.min(0.8, this.level[i] + 0.28);
    this.fade[i] = 3;
    this.level[0] = Math.min(0.7, this.level[0] + 0.12);
    this.fade[0] = 2.2;
    this.target[i] = 0.1; this.target[0] = 0.25;
  }

  frame(t, dt) {
    if (this.events) while (this.i < this.events.length && this.events[this.i].t <= t) this.event(this.events[this.i++]);
    for (let i = 0; i < LEVELS; i++) this.level[i] += (this.target[i] - this.level[i]) * (1 - Math.exp(-dt * (this.fade[i] || 4)));
    this.clock += dt * 72;
    while (this.clock >= 1) {
      this.clock -= 1;
      this.at = (this.at + 1) % PAST;
      for (let i = 0; i < LEVELS; i++) {
        const c = this.moving ? this.colors[i] : this.white;
        const l = this.moving ? this.level[i] : 0.25;
        this.past[i][this.at * 3] = c.r * l; this.past[i][this.at * 3 + 1] = c.g * l; this.past[i][this.at * 3 + 2] = c.b * l;
      }
    }
    for (let i = 0; i < LEVELS; i++) {
      for (let k = 0; k < ROWS; k++) {
        const j = ((this.at - k * LAG + PAST * 2) % PAST) * 3;
        // Never quite dark: a chart may switch every lamp off, but the place should still be there.
        const b = BASE[i] * Math.max(0, 1 - 6 * Math.max(this.past[i][j], this.past[i][j + 1], this.past[i][j + 2]));
        this.lamps[i][k].set(this.past[i][j] + this.white.r * b, this.past[i][j + 1] + this.white.g * b, this.past[i][j + 2] + this.white.b * b);
      }
    }
    const v = (u, i) => { const p = this.lamps[i][1]; u.value.setRGB(p.x, p.y, p.z); };
    v(U.sideL, 2); v(U.sideR, 3); v(U.back, 0); v(U.over, 1);
    this.place?.frame(dt);
  }
}

const BASE = [0.17, 0.05, 0.07, 0.07, 0.03];
const REST = new THREE.Color(1, 0.86, 0.68);
