import { clamp, rng } from '../core/math';
import type { Settings } from '../state/save';

export type LoopName = 'drill' | 'polish' | 'scale' | 'water' | 'laser' | 'creak' | 'motor';
export type SfxName = 'hover' | 'click' | 'open' | 'pickup' | 'drop' | 'tick' | 'good' | 'bad' | 'beep' | 'pop' | 'clink' | 'coin' | 'fanfare' | 'squish' | 'doorbell' | 'shutter' | 'stamp';
export type Utterance = 'hm' | 'ah' | 'ow' | 'thanks' | 'talk';

interface Loop { gain: GainNode; tune(level: number, load: number): void }

/** Fully synthesised sound: no audio files, one graph, four buses. */
export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode; private music!: GainNode; private fx!: GainNode; private voice!: GainNode;
  private noise!: AudioBuffer;
  private readonly loops = new Map<LoopName, Loop>();
  private level: Pick<Settings, 'master' | 'music' | 'effects' | 'voices'> = { master: 0.8, music: 0.5, effects: 0.8, voices: 0.8 };
  private timer = 0;
  private bar = 0;
  private nextBar = 0;
  /** Lower while treating a patient, so instruments stay in front. */
  private duck = 1;

  /** Must be called from a user gesture. Safe to call repeatedly. */
  unlock(): void {
    if (this.ctx) { if (this.ctx.state === 'suspended' && !document.hidden) void this.ctx.resume(); return; }
    if (typeof AudioContext === 'undefined') return;
    const c = (this.ctx = new AudioContext());
    const limiter = new DynamicsCompressorNode(c, { threshold: -14, ratio: 5, attack: 0.004, release: 0.18 });
    this.master = c.createGain(); this.music = c.createGain(); this.fx = c.createGain(); this.voice = c.createGain();
    for (const b of [this.music, this.fx, this.voice]) b.connect(this.master);
    this.master.connect(limiter).connect(c.destination);
    const r = rng(9);
    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1;
    this.setLevels(this.level);
    this.buildLoops();
    this.ambience();
    this.nextBar = c.currentTime + 0.3;
    this.timer = window.setInterval(() => this.schedule(), 400);
    document.addEventListener('visibilitychange', () => { if (document.hidden) void c.suspend(); else void c.resume(); });
  }

  setLevels(l: typeof this.level): void {
    this.level = { master: l.master, music: l.music, effects: l.effects, voices: l.voices };
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(l.master ** 1.6, t, 0.05);
    this.music.gain.setTargetAtTime(l.music ** 1.6 * 0.5 * this.duck, t, 0.4);
    this.fx.gain.setTargetAtTime(l.effects ** 1.6 * 0.85, t, 0.05);
    this.voice.gain.setTargetAtTime(l.voices ** 1.6, t, 0.05);
  }
  setDuck(k: number): void { this.duck = k; this.setLevels(this.level); }

  private noiseNode(rate = 1): AudioBufferSourceNode {
    const n = (this.ctx as AudioContext).createBufferSource();
    n.buffer = this.noise; n.loop = true; n.playbackRate.value = rate;
    n.start(0, Math.random() * 1.5);
    return n;
  }

  private buildLoops(): void {
    const c = this.ctx as AudioContext;
    const make = (name: LoopName, build: (out: GainNode) => (level: number, load: number, t: number) => void, peak: number) => {
      const gain = c.createGain();
      gain.gain.value = 0;
      gain.connect(this.fx);
      const set = build(gain);
      this.loops.set(name, { gain, tune: (level, load) => { const t = c.currentTime; gain.gain.setTargetAtTime(level * peak, t, level > 0 ? 0.03 : 0.07); if (level > 0) set(level, load, t); } });
    };
    const osc = (type: OscillatorType, f: number) => { const o = new OscillatorNode(c, { type, frequency: f }); o.start(); return o; };
    const filt = (type: BiquadFilterType, f: number, q = 1) => new BiquadFilterNode(c, { type, frequency: f, Q: q });

    make('drill', (out) => {
      const a = osc('sawtooth', 900), b = osc('sawtooth', 1370), lp = filt('lowpass', 2600, 0.7), n = this.noiseNode(), bp = filt('bandpass', 4200, 2.2), g = c.createGain(), w = c.createGain(), grit = c.createGain();
      w.gain.value = 0.32; g.gain.value = 0.25; grit.gain.value = 0;
      a.connect(w); b.connect(w); w.connect(lp).connect(out);
      n.connect(bp).connect(g).connect(out);
      const crunch = filt('bandpass', 700, 1.4); n.connect(crunch).connect(grit).connect(out);
      return (_l, load, t) => { a.frequency.setTargetAtTime(980 - load * 330, t, 0.06); b.frequency.setTargetAtTime(1475 - load * 520, t, 0.05); grit.gain.setTargetAtTime(load * 1.3, t, 0.04); };
    }, 0.16);
    make('polish', (out) => {
      const a = osc('triangle', 150), b = osc('sawtooth', 302), lp = filt('lowpass', 900), n = this.noiseNode(0.7), bp = filt('bandpass', 1500, 0.8), g = c.createGain();
      g.gain.value = 0.25; a.connect(lp); b.connect(lp); lp.connect(out); n.connect(bp).connect(g).connect(out);
      return (_l, load, t) => { a.frequency.setTargetAtTime(165 - load * 40, t, 0.08); b.frequency.setTargetAtTime(330 - load * 85, t, 0.08); g.gain.setTargetAtTime(0.1 + load * 0.8, t, 0.05); };
    }, 0.17);
    make('scale', (out) => {
      const n = this.noiseNode(1.2), bp = filt('bandpass', 3100, 4), hp = filt('highpass', 6000), g = c.createGain(), o = osc('sine', 5200), og = c.createGain();
      n.connect(bp).connect(g).connect(out); n.connect(hp).connect(g); og.gain.value = 0.035; o.connect(og).connect(out);
      return (_l, load, t) => { g.gain.setTargetAtTime(0.12 + load * 1.5, t, 0.02); bp.frequency.setTargetAtTime(2500 + load * 1800, t, 0.03); };
    }, 0.3);
    make('water', (out) => {
      const n = this.noiseNode(), bp = filt('bandpass', 2400, 0.5), lfo = osc('sine', 9), lg = c.createGain();
      lg.gain.value = 500; lfo.connect(lg).connect(bp.frequency); n.connect(bp).connect(out);
      return () => undefined;
    }, 0.26);
    make('laser', (out) => {
      const a = osc('square', 88), lp = filt('lowpass', 620), n = this.noiseNode(1.6), hp = filt('highpass', 5200), g = c.createGain();
      g.gain.value = 0.12; a.connect(lp).connect(out); n.connect(hp).connect(g).connect(out);
      return (_l, load, t) => g.gain.setTargetAtTime(0.05 + load * 0.3, t, 0.03);
    }, 0.1);
    make('creak', (out) => {
      const a = osc('sawtooth', 62), bp = filt('bandpass', 480, 7), n = this.noiseNode(0.35), nb = filt('bandpass', 320, 3);
      a.connect(bp).connect(out); n.connect(nb).connect(out);
      return (_l, load, t) => { a.frequency.setTargetAtTime(38 + load * 70, t, 0.04); bp.frequency.setTargetAtTime(330 + load * 620, t, 0.04); };
    }, 0.5);
    make('motor', (out) => {
      const a = osc('triangle', 96), b = osc('square', 48), lp = filt('lowpass', 520);
      a.connect(lp); b.connect(lp); lp.connect(out);
      return (_l, load, t) => { a.frequency.setTargetAtTime(120 - load * 52, t, 0.08); b.frequency.setTargetAtTime(60 - load * 26, t, 0.08); };
    }, 0.2);
  }

  /** Sets a continuous sound. level 0 stops it; load is how hard the instrument works. */
  loop(name: LoopName, level: number, load = 0): void { this.loops.get(name)?.tune(clamp(level), clamp(load)); }
  silence(): void { for (const l of this.loops.values()) l.tune(0, 0); }

  private tone(f: number, dur: number, o: { type?: OscillatorType; gain?: number; at?: number; to?: number; out?: AudioNode; attack?: number } = {}): void {
    const c = this.ctx as AudioContext, t = c.currentTime + (o.at ?? 0);
    const osc = new OscillatorNode(c, { type: o.type ?? 'sine', frequency: f }), g = c.createGain();
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.gain ?? 0.2, t + (o.attack ?? 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(o.out ?? this.fx);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  private burst(f: number, q: number, dur: number, gain: number, at = 0, type: BiquadFilterType = 'bandpass'): void {
    const c = this.ctx as AudioContext, t = c.currentTime + at, n = c.createBufferSource(), b = new BiquadFilterNode(c, { type, frequency: f, Q: q }), g = c.createGain();
    n.buffer = this.noise;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(b).connect(g).connect(this.fx);
    n.start(t, Math.random()); n.stop(t + dur + 0.02);
  }

  play(name: SfxName): void {
    if (!this.ctx) return;
    // Enamel is glass on steel: most interface sounds are short struck partials.
    const tink = (f: number, g: number, at = 0) => { this.tone(f, 0.22, { gain: g, at }); this.tone(f * 2.76, 0.12, { gain: g * 0.4, at }); this.tone(f * 5.4, 0.05, { gain: g * 0.2, at }); };
    switch (name) {
      case 'hover': tink(1900, 0.018); break;
      case 'click': tink(1250, 0.09); this.burst(2600, 1, 0.02, 0.1); break;
      case 'open': tink(820, 0.08); tink(1230, 0.06, 0.07); break;
      case 'pickup': tink(2300, 0.07); this.burst(5200, 3, 0.05, 0.08); break;
      case 'drop': tink(1500, 0.07); tink(1420, 0.04, 0.06); break;
      case 'tick': this.tone(1700, 0.04, { type: 'square', gain: 0.03 }); break;
      case 'good': [784, 988, 1319].forEach((f, i) => tink(f, 0.085, i * 0.075)); break;
      case 'bad': this.tone(233, 0.28, { type: 'triangle', gain: 0.17, to: 165 }); this.tone(220, 0.28, { type: 'triangle', gain: 0.1, to: 150 }); break;
      case 'beep': this.tone(2093, 0.09, { type: 'square', gain: 0.045 }); break;
      case 'pop': this.burst(900, 1.2, 0.09, 0.8); this.tone(310, 0.16, { gain: 0.4, to: 90 }); this.burst(2800, 1, 0.05, 0.3, 0.02); break;
      case 'clink': tink(2637, 0.14); tink(2480, 0.08, 0.09); tink(2710, 0.04, 0.16); break;
      case 'coin': tink(1568, 0.08); tink(2093, 0.08, 0.06); break;
      case 'squish': this.burst(420, 1.5, 0.16, 0.45); this.tone(190, 0.14, { gain: 0.12, to: 120 }); break;
      case 'doorbell': this.tone(1318, 1.4, { gain: 0.1 }); this.tone(2640, 0.7, { gain: 0.03 }); this.tone(1046, 1.7, { gain: 0.1, at: 0.42 }); this.tone(2093, 0.8, { gain: 0.03, at: 0.42 }); break;
      case 'shutter': for (let i = 0; i < 16; i++) this.burst(520 + i * 18, 2, 0.07, 0.26, i * 0.09); break;
      case 'stamp': this.burst(180, 1, 0.12, 1.1, 0, 'lowpass'); this.tone(120, 0.14, { gain: 0.3, to: 60 }); break;
      case 'fanfare': [523, 659, 784, 1046, 1318].forEach((f, i) => { tink(f, 0.09, i * 0.11); this.tone(f / 2, 0.9, { type: 'triangle', gain: 0.05, at: i * 0.11 }); }); break;
    }
  }

  /** Formant voice: a buzzing glottis through two vowel resonances. */
  say(kind: Utterance, pitch: number): void {
    if (!this.ctx) return;
    const c = this.ctx;
    const syllable = (at: number, dur: number, f0: number, f1: number, v: [number, number], gain: number, breath = 0.05) => {
      const t = c.currentTime + at, o = new OscillatorNode(c, { type: 'sawtooth', frequency: f0 }), g = c.createGain();
      o.frequency.linearRampToValueAtTime(f1, t + dur);
      const vib = new OscillatorNode(c, { frequency: 5.5 }), vg = c.createGain(); vg.gain.value = f0 * 0.012; vib.connect(vg).connect(o.frequency);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.04); g.gain.setValueAtTime(gain, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      const n = c.createBufferSource(); n.buffer = this.noise; const ng = c.createGain(); ng.gain.value = breath; n.connect(ng);
      v.forEach((f, i) => { const b = new BiquadFilterNode(c, { type: 'bandpass', frequency: f, Q: 6 }), bg = c.createGain(); bg.gain.value = i ? 0.5 : 1; o.connect(b); ng.connect(b); b.connect(bg).connect(g); });
      const low = new BiquadFilterNode(c, { type: 'lowpass', frequency: 420 }), lg = c.createGain(); lg.gain.value = 0.35; o.connect(low).connect(lg).connect(g);
      g.connect(this.voice);
      for (const s of [o, vib]) { s.start(t); s.stop(t + dur + 0.05); }
      n.start(t, Math.random()); n.stop(t + dur + 0.05);
    };
    const p = pitch, V: [number, number][] = [[700, 1150], [400, 2000], [320, 850], [530, 1750], [450, 900]];
    if (kind === 'hm') syllable(0, 0.34, p, p * 0.93, [260, 1000], 0.3);
    else if (kind === 'ah') syllable(0, 0.5, p * 1.05, p * 0.92, [740, 1180], 0.32);
    else if (kind === 'ow') { syllable(0, 0.32, p * 1.65, p * 1.3, [780, 1300], 0.62, 0.12); syllable(0.24, 0.28, p * 1.35, p, [380, 800], 0.4); }
    else if (kind === 'thanks') { syllable(0, 0.17, p * 1.2, p * 1.3, [530, 1750], 0.36); syllable(0.2, 0.34, p * 1.4, p, [420, 1900], 0.36); }
    else { let at = 0; const n = 4 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) { const d = 0.09 + Math.random() * 0.1, f = p * (0.92 + Math.random() * 0.3); syllable(at, d, f, f * 0.96, V[Math.floor(Math.random() * V.length)], 0.28); at += d + 0.02; } }
  }

  /** Sea wash, wall clock and a distant buoy bell. */
  private ambience(): void {
    const c = this.ctx as AudioContext;
    const n = this.noiseNode(0.5), lp = new BiquadFilterNode(c, { type: 'lowpass', frequency: 420 }), g = c.createGain(), lfo = new OscillatorNode(c, { frequency: 0.09 }), lg = c.createGain();
    g.gain.value = 0.045; lg.gain.value = 0.03; lfo.connect(lg).connect(g.gain); lfo.start();
    n.connect(lp).connect(g).connect(this.fx);
    let k = 0;
    window.setInterval(() => {
      if (c.state !== 'running') return;
      this.burst(k++ % 2 ? 2900 : 3500, 9, 0.025, 0.035);
      if (Math.random() < 0.035) { this.tone(587, 2.6, { gain: 0.012 }); this.tone(1408, 1.4, { gain: 0.005 }); }
    }, 1000);
  }

  /** A slow waltz for electric piano, bass and brushes. Phrases vary but never repeat a bar exactly. */
  private schedule(): void {
    const c = this.ctx as AudioContext;
    if (c.state !== 'running') return;
    const beat = 60 / 84;
    if (this.nextBar < c.currentTime) this.nextBar = c.currentTime + 0.1;
    while (this.nextBar < c.currentTime + 1.4) {
      const chords = [[50, 57, 60, 64, 65], [43, 53, 59, 62, 64], [48, 55, 59, 62, 64], [45, 55, 59, 60, 64], [41, 52, 57, 60, 64], [47, 53, 57, 62, 65], [40, 55, 59, 62, 67], [45, 55, 58, 61, 64]];
      const scale = [72, 74, 76, 79, 81, 84, 86];
      const b = this.bar, chord = chords[b % 8], r = rng(b * 131 + 7), at = this.nextBar - c.currentTime;
      const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
      const piano = (m: number, t: number, len: number, g: number) => {
        const f = hz(m), s = c.currentTime + t, car = new OscillatorNode(c, { frequency: f }), mod = new OscillatorNode(c, { frequency: f * 2 }), mg = c.createGain(), out = c.createGain(), lp = new BiquadFilterNode(c, { type: 'lowpass', frequency: 2200 });
        mg.gain.setValueAtTime(f * 0.9, s); mg.gain.exponentialRampToValueAtTime(f * 0.05, s + len * 0.7);
        out.gain.setValueAtTime(0.0001, s); out.gain.exponentialRampToValueAtTime(g, s + 0.012); out.gain.exponentialRampToValueAtTime(0.0001, s + len);
        mod.connect(mg).connect(car.frequency); car.connect(lp).connect(out).connect(this.music);
        car.start(s); mod.start(s); car.stop(s + len + 0.05); mod.stop(s + len + 0.05);
      };
      piano(chord[0] - 12, at, beat * 2.6, 0.2);
      for (const q of [1, 2]) chord.slice(1).forEach((m, i) => piano(m, at + beat * q + i * 0.012 + r() * 0.01, beat * 1.3, 0.042));
      if (b % 16 >= 4) {
        let q = r() > 0.4 ? 0 : 0.5;
        while (q < 3) { if (r() > 0.32) piano(scale[Math.floor(r() * scale.length)], at + beat * q, beat * 1.7, 0.055); q += r() > 0.55 ? 0.5 : 1; }
      }
      for (const q of [0, 1, 2, 2.5]) if (r() > 0.15) {
        const n = c.createBufferSource(), hp = new BiquadFilterNode(c, { type: 'highpass', frequency: 5500 }), g = c.createGain(), s = c.currentTime + at + beat * q;
        n.buffer = this.noise; g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(0.022, s + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.18);
        n.connect(hp).connect(g).connect(this.music); n.start(s, r()); n.stop(s + 0.2);
      }
      this.nextBar += beat * 3;
      this.bar++;
    }
  }

  dispose(): void { clearInterval(this.timer); void this.ctx?.close(); }
}

export const audio = new GameAudio();
