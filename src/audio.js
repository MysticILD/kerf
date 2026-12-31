// Music, hit sounds and the song clock everything else follows.
import { clamp } from './core/vec.js';

const CHIPS = [0.05, 0.71, 0.33, 0.9, 0.18, 0.56, 0.82, 0.27, 0.64, 0.11, 0.47, 0.97, 0.39]; // when and how high the pieces ring

export class Audio {
  constructor() {
    this.ctx = null;
    this.source = null;
    this.playing = false;
    this.offset = null; // audio clock minus page clock, seconds
    this.latencies = [];
    this.latency = 0;
    this.userOffset = 0;
    this.startAt = 0;
    this.hits = {};
    this.volume = { music: 0.8, hits: 0.7 };
  }

  // Must be called from a press, or browsers keep the sound off.
  async wake() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      this.music = this.ctx.createGain();
      this.fx = this.ctx.createGain();
      this.out = this.ctx.createDynamicsCompressor();
      this.out.threshold.value = -4;
      this.out.ratio.value = 12;
      this.out.attack.value = 0.002;
      this.out.release.value = 0.08;
      this.music.connect(this.ctx.destination);
      this.fx.connect(this.out).connect(this.ctx.destination);
      this.makeSounds();
      this.setVolume(this.volume.music, this.volume.hits);
    }
    if (this.ctx.state !== 'running') await this.ctx.resume();
  }

  setVolume(music, hits) {
    this.volume = { music, hits };
    if (!this.ctx) return;
    this.music.gain.value = music * music;
    this.fx.gain.value = hits * hits * 1.4;
  }

  async decode(bytes) {
    try { return await this.ctx.decodeAudioData(bytes); } catch {
      // Charts carry their songs as Ogg Vorbis, which iPhones can play since iOS 18.4.
      throw new Error(/iPhone|iPad|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints ? 'This song needs iOS 18.4 or newer to play.' : "This chart's song file can't be played.");
    }
  }

  // Call every frame, playing or not. nowMs is on the performance.now() clock.
  tick(nowMs) {
    if (!this.ctx) return;
    const raw = this.ctx.currentTime - nowMs / 1000;
    if (this.offset === null || Math.abs(raw - this.offset) > 0.12) this.offset = raw;
    // currentTime moves in steps and is only ever behind, so trust the highest readings,
    // and never correct by more than a third of a millisecond per frame.
    const d = raw - this.offset;
    this.offset += clamp(d > 0 ? d * 0.2 : d * 0.004, -0.0003, this.playing ? 0.0003 : 0.01);
    if (!this.playing) {
      const l = this.ctx.outputLatency || this.ctx.baseLatency || 0;
      if (l > 0 && l < 1) {
        this.latencies.push(l);
        if (this.latencies.length > 90) this.latencies.shift();
      }
    }
  }

  measureLatency() {
    const s = [...this.latencies].sort((a, b) => a - b);
    this.latency = s.length ? s[s.length >> 1] : 0;
  }

  // Starts the song so that song time `from` is heard `lead` seconds from now.
  play(buffer, from, lead) {
    this.stop();
    this.measureLatency();
    const s = this.ctx.createBufferSource();
    s.buffer = buffer;
    s.connect(this.music);
    const when = this.ctx.currentTime + lead + 0.05;
    this.startAt = when - from;
    if (from >= 0) s.start(when, from);
    else s.start(when - from, 0);
    this.source = s;
    this.playing = true;
    this.music.gain.cancelScheduledValues(0);
    this.setVolume(this.volume.music, this.volume.hits);
  }

  // Song position the player hears at page time nowMs.
  songTime(nowMs) {
    return nowMs / 1000 + this.offset - this.startAt - this.latency - this.userOffset;
  }

  // Audio clock time that is heard at song time t.
  ctxAt(t) {
    return t + this.startAt;
  }

  get lead() {
    return this.latency + this.userOffset;
  }

  fadeOut(sec) {
    const g = this.music.gain;
    g.setValueAtTime(g.value, this.ctx.currentTime);
    g.linearRampToValueAtTime(0, this.ctx.currentTime + sec);
    if (this.source) {
      const r = this.source.playbackRate;
      r.setValueAtTime(1, this.ctx.currentTime);
      r.linearRampToValueAtTime(0.5, this.ctx.currentTime + sec);
    }
  }

  stop() {
    if (this.source) {
      try { this.source.stop(); } catch { /* was never started */ }
      this.source.disconnect();
    }
    this.source = null;
    this.playing = false;
  }

  sound(name, { at = 0, gain = 1, pan = 0, rate = 1 } = {}) {
    if (!this.ctx) return;
    const set = this.hits[name];
    const s = this.ctx.createBufferSource();
    s.buffer = set[(Math.random() * set.length) | 0];
    s.playbackRate.value = rate;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    s.connect(g);
    if (pan) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = pan;
      g.connect(p).connect(this.fx);
    } else g.connect(this.fx);
    s.start(Math.max(at, this.ctx.currentTime));
  }

  makeSounds() {
    const rate = this.ctx.sampleRate;
    const make = (len, fn) => {
      const b = this.ctx.createBuffer(1, Math.ceil(len * rate), rate);
      const d = b.getChannelData(0);
      const state = { lp: 0, bp: 0, bq: 0 };
      let peak = 0;
      for (let i = 0; i < d.length; i++) {
        d[i] = fn(i / rate, state);
        peak = Math.max(peak, Math.abs(d[i]));
      }
      for (let i = 0; i < d.length; i++) d[i] = (d[i] / peak) * 0.9;
      return b;
    };
    const noise = () => Math.random() * 2 - 1;
    // State-variable band pass, enough to colour noise.
    const band = (s, x, f, q) => {
      const k = 2 * Math.sin((Math.PI * Math.min(f, rate / 6)) / rate);
      s.lp += k * s.bp;
      const hp = x - s.lp - s.bp / q;
      s.bp += k * hp;
      return s.bp;
    };
    // A knock on wood with a blade edge on top: sharp first 3 ms, short body, gone in a tenth of a second.
    this.hits.cut = [1, 1.06, 0.95, 1.02].map((p) => make(0.16, (t, s) => {
      const click = noise() * Math.exp(-t * 900);
      const edge = band(s, noise(), (5200 - 26000 * t) * p, 1.6) * Math.exp(-t * 55) * 0.9;
      const f = 210 * p + 260 * p * Math.exp(-t * 60);
      const body = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 34) * 1.1;
      return click * 0.8 + edge + body;
    }));
    this.hits.link = [1, 1.1].map((p) => make(0.06, (t, s) => (
      noise() * Math.exp(-t * 1200) * 0.7 + band(s, noise(), 6200 * p, 2) * Math.exp(-t * 90)
    )));
    this.hits.bad = [1, 0.93].map((p) => make(0.22, (t, s) => (
      Math.sin(2 * Math.PI * 95 * p * t + 2 * Math.sin(2 * Math.PI * 141 * t)) * Math.exp(-t * 18) + band(s, noise(), 700, 1) * Math.exp(-t * 40) * 0.8
    )));
    this.hits.bomb = [make(0.5, (t, s) => (
      Math.sin(2 * Math.PI * (48 + 90 * Math.exp(-t * 14)) * t) * Math.exp(-t * 7) + band(s, noise(), 420, 0.8) * Math.exp(-t * 11)
    ))];
    // Small speakers swallow the body of a knock, so on a phone the glass is heard breaking on top of it.
    this.hits.glass = [0, 1, 2].map((n) => make(0.13, (t, s) => {
      let x = noise() * Math.exp(-t * 700) * 1.4 + band(s, noise(), 7000, 2.5) * Math.exp(-t * 80) * 0.5;
      for (let i = 0; i < 6; i++) { const at = CHIPS[(i * 5 + n * 7) % 13] * 0.03; if (t > at) x += Math.sin(2 * Math.PI * (2300 + 610 * CHIPS[(i + n * 3) % 13] * 7) * (t - at)) * Math.exp(-(t - at) * (60 + i * 14)) * 0.34; }
      return x;
    }));
    this.hits.tap = [make(0.03, (t) => Math.sin(2 * Math.PI * 1500 * t) * Math.exp(-t * 220))];
    this.hits.tick = [make(0.05, (t) => (Math.sin(2 * Math.PI * 1900 * t) + 0.5 * noise()) * Math.exp(-t * 160))];
  }
}
