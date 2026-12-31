// Music, hit sounds and the song clock everything else follows.
import { clamp } from './core/vec.js';
import { shapeOf, sounds } from './sounds.js';

// One hit that is sounding or about to. Its beat is fixed, what it sounds like is not: the sound may have to be on its
// way before the blade is there, so it goes by the swing so far and is put right when the cut comes.
class Hit {
  constructor(audio, one, at, { gain, pan, until, fade, rate }) {
    const { ctx } = audio;
    this.ctx = ctx; this.at = at; this.share = gain * one.gain; this.pitch = rate; this.until = until; this.fade = fade;
    const s = this.source = ctx.createBufferSource();
    s.buffer = one.buffer;
    this.low = ctx.createBiquadFilter(); this.low.type = 'lowshelf'; this.low.frequency.value = 230;
    this.top = ctx.createBiquadFilter(); this.top.type = 'lowpass'; this.top.Q.value = -1;
    this.level = ctx.createGain();
    this.end = ctx.createGain();
    this.pan = ctx.createStereoPanner();
    this.pan.pan.value = pan;
    s.connect(this.low).connect(this.top).connect(this.level).connect(this.end).connect(this.pan).connect(audio.fx);
  }

  // settle: seconds the change takes; none before the sound has begun
  shape(power, centre, settle = 0) {
    const w = shapeOf(power, centre);
    this.power = power;
    this.centre = centre;
    const now = this.ctx.currentTime;
    const put = (p, v) => { if (settle) p.setTargetAtTime(v, now, settle); else p.value = v; };
    put(this.level.gain, w.gain * this.share);
    put(this.top.frequency, Math.min(w.top, this.ctx.sampleRate * 0.45));
    put(this.low.gain, w.low);
    put(this.source.playbackRate, w.rate * this.pitch);
    const sinks = this.until < w.rings;
    this.stop(Math.max(now, this.at + (sinks ? this.until : w.rings)), sinks ? Math.min(this.fade, w.fade) : w.fade);
  }

  stop(when, fade) {
    const g = this.end.gain;
    g.cancelScheduledValues(0);
    g.setTargetAtTime(0, when, fade);
    this.ends = when;
  }

  // Sinks from here on, unless it is doing that already.
  hush(fade) { const now = this.ctx.currentTime; if (this.ends > now) this.stop(now, fade); }

  // The sound goes on in the direction of the blade.
  sweep(to) { this.pan.pan.setTargetAtTime(clamp(to, -0.8, 0.8), Math.max(this.ctx.currentTime, this.at), 0.06); }
}

// Songs differ by 10 dB and more. Hits that are right for a quiet one drown in a loud one, so they go up with it:
// by the level of the song's louder half, above 400 Hz, where a phone's speaker plays and hits have to be heard.
const known = new WeakMap();
function loudness(buffer) {
  if (known.has(buffer)) return known.get(buffer);
  const n = 4096, all = [], keep = Math.exp((-2 * Math.PI * 400) / buffer.sampleRate);
  const a = buffer.getChannelData(0), b = buffer.getChannelData(buffer.numberOfChannels - 1);
  for (let i = 0; i + n < a.length; i += n * 10) {
    let y = 0, last = 0, sum = 0;
    for (let k = i; k < i + n; k++) { const x = (a[k] + b[k]) / 2; y = keep * (y + x - last); last = x; sum += y * y; }
    all.push(sum / n);
  }
  all.sort((x, y) => y - x);
  const top = all.slice(0, Math.ceil(all.length / 2));
  const db = 10 * Math.log10(top.reduce((s, x) => s + x, 0) / (top.length || 1) + 1e-9);
  known.set(buffer, db);
  return db;
}

export class Audio {
  constructor() {
    this.ctx = null;
    this.source = null;
    this.playing = false;
    this.offset = null; // audio clock minus page clock, seconds
    this.latencies = [];
    this.latency = 0;
    this.userOffset = 0;
    this.asleep = false; // the page was out of sight, or the sound was taken away
    this.startAt = 0;
    this.hits = {};
    this.volume = { music: 0.8, hits: 0.7 };
    this.song = -40; // how loud the song is, dB
  }

  // Must be called from a press, or browsers keep the sound off.
  async wake() {
    if (this.asleep) await this.revive();
    if (!this.ctx) this.build();
    // On an iPhone the answer to this may never come, and nothing should wait for it forever.
    if (this.ctx.state !== 'running') await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 1000))]);
  }

  build() {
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
    if (!this.hits.bad) this.makeSounds();
    this.setVolume(this.volume.music, this.volume.hits);
    this.offset = null;
    this.moved = null;
  }

  // The page is about to be out of sight. An iPhone takes the sound away then, and afterwards the old clock often
  // stands still for good, whatever it says about itself. So it isn't trusted again.
  rest() {
    this.stop();
    if (!this.ctx) return;
    this.asleep = true;
    this.ctx.suspend().catch(() => {});
  }

  // A new clock instead of the old one. Browsers only let one start in a tap, so this may take more than one try:
  // asleep stays true until the clock was seen moving.
  revive() {
    const old = this.ctx;
    this.ctx = null;
    this.build();
    old?.close().catch(() => {});
    const { ctx } = this;
    ctx.resume().catch(() => {});
    return new Promise((done) => {
      let tries = 0;
      const look = () => {
        if (ctx !== this.ctx) done();
        else if (ctx.state === 'running' && ctx.currentTime > 0) { this.asleep = false; done(); } else if (++tries > 40) done();
        else setTimeout(look, 25);
      };
      look();
    });
  }

  // True when the clock of a playing song has stopped by itself, as when a call comes in.
  stalled(nowMs) {
    const c = this.ctx.currentTime;
    if (!this.moved || c !== this.moved.c) { this.moved = { c, at: nowMs, n: 0 }; return false; }
    return ++this.moved.n > 6 && nowMs - this.moved.at > (this.ctx.state === 'running' ? 900 : 250);
  }

  setVolume(music, hits) {
    this.volume = { music, hits };
    if (!this.ctx) return;
    this.music.gain.value = music * music;
    const over = clamp(this.song + 17.5 + 40 * Math.log10((music + 0.01) / 0.8), 0, 4);
    this.fx.gain.value = hits * hits * 1.25 * 10 ** (over / 20);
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
    this.song = loudness(buffer);
    const s = this.ctx.createBufferSource();
    s.buffer = buffer;
    s.connect(this.music);
    const when = this.ctx.currentTime + lead + 0.05;
    this.startAt = when - from;
    if (from >= 0) s.start(when, from);
    else s.start(when - from, 0);
    this.source = s;
    this.playing = true;
    this.moved = null;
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

  // Never the same one twice in a row
  one(set) {
    return set[set.length > 1 ? (set.last = ((set.last ?? 0) + 1 + ((Math.random() * (set.length - 1)) | 0)) % set.length) : 0];
  }

  // What comes before the hit itself is left out when there is no time for it.
  launch(s, one, at, rate) {
    const now = this.ctx.currentTime;
    const begin = Math.max(now, at) - one.lead / rate;
    s.start(Math.max(now, begin), Math.min(one.lead, Math.max(0, now - begin) * rate));
  }

  /** The sound of a cut. Returns it, so that it can be changed while it lasts. */
  hit({ at = 0, power = 0.75, centre = 0.8, gain = 1, pan = 0, until = 9, fade = 0.1, dice = Math.random() } = {}) {
    if (!this.ctx || !this.hits.cut) return null;
    const one = this.one(this.hits.cut);
    const h = new Hit(this, one, Math.max(at, this.ctx.currentTime), { gain, pan, until, fade, rate: 0.96 + dice * 0.08 });
    h.shape(power, centre);
    this.launch(h.source, one, at, h.source.playbackRate.value);
    return h;
  }

  // The air a blade moves, one for each hand, louder and higher the faster it goes. speed: 0 to 1
  air(i, speed, pan) {
    if (!this.ctx || !this.hits.air) return;
    let a = this.airs?.[i];
    if (!a || a.ctx !== this.ctx) {
      if (!speed) return;
      const { ctx } = this;
      a = { ctx, s: ctx.createBufferSource(), band: ctx.createBiquadFilter(), g: ctx.createGain(), p: ctx.createStereoPanner(), last: 0 };
      a.s.buffer = this.hits.air[0].buffer; a.s.loop = true;
      a.band.type = 'bandpass'; a.band.Q.value = 0.7;
      a.g.gain.value = 0;
      a.s.connect(a.band).connect(a.g).connect(a.p).connect(this.fx);
      a.s.start(0, i);
      (this.airs || (this.airs = []))[i] = a;
    }
    if (!speed && !a.last) return;
    a.last = speed;
    const now = this.ctx.currentTime;
    a.g.gain.setTargetAtTime(0.45 * speed * speed, now, speed ? 0.018 : 0.05);
    a.band.frequency.setTargetAtTime(300 + 2300 * speed * speed, now, 0.025);
    a.p.pan.setTargetAtTime(clamp(pan, -0.8, 0.8), now, 0.03);
  }

  // at: when it should be heard, on the audio clock.
  sound(name, { at = 0, gain = 1, pan = 0, rate = 1 } = {}) {
    const set = this.hits[name];
    if (!this.ctx || !set) return;
    const one = this.one(set);
    const s = this.ctx.createBufferSource();
    s.buffer = one.buffer;
    s.playbackRate.value = rate;
    const g = this.ctx.createGain();
    g.gain.value = gain * one.gain;
    s.connect(g);
    if (pan) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = pan;
      g.connect(p).connect(this.fx);
    } else g.connect(this.fx);
    this.launch(s, one, at, rate);
  }

  makeSounds() {
    for (const [name, list] of Object.entries(sounds(this.ctx.sampleRate))) {
      this.hits[name] = list.map((d) => {
        const b = this.ctx.createBuffer(1, d.length, this.ctx.sampleRate);
        b.getChannelData(0).set(d);
        return { buffer: b, lead: 0, gain: 1 };
      });
    }
  }
}
