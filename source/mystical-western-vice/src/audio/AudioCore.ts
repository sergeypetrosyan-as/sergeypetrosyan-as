/** MIDI note number → frequency in Hz. */
export const NOTE = (n: number): number => 440 * Math.pow(2, (n - 69) / 12);

export const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

export interface ToneOpts {
  type?: OscillatorType;
  f0: number;
  /** End frequency (exponential glide). Defaults to f0. */
  f1?: number;
  dur: number;
  vol: number;
  delay?: number;
  attack?: number;
  dest?: AudioNode;
  /** 0..1 send into the shared reverb. */
  reverb?: number;
  /** Vibrato depth in cents (5.5 Hz). */
  vibrato?: number;
}

export interface NoiseOpts {
  freq: number;
  q?: number;
  dur: number;
  vol: number;
  type?: BiquadFilterType;
  delay?: number;
  sweepTo?: number;
  attack?: number;
  dest?: AudioNode;
  reverb?: number;
}

const MAX_VOICES = 56;

/**
 * Owns the AudioContext, the bus graph (music / sfx / ambience → master →
 * limiter), the shared reverb and noise buffer, and the two one-shot
 * primitives every other audio module is built from.
 */
export class AudioCore {
  readonly master: GainNode;
  readonly musicBus: GainNode;
  readonly sfxBus: GainNode;
  readonly ambBus: GainNode;
  /** Input of the shared reverb. */
  readonly reverb: GainNode;
  readonly noise: AudioBuffer;
  private voices = 0;
  private readonly lastPlayed = new Map<string, number>();

  constructor(readonly ctx: AudioContext) {
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.knee.value = 8;
    limiter.ratio.value = 8;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.2;
    this.master = ctx.createGain();
    this.master.connect(limiter).connect(ctx.destination);
    this.musicBus = ctx.createGain();
    this.sfxBus = ctx.createGain();
    this.ambBus = ctx.createGain();
    this.musicBus.connect(this.master);
    this.sfxBus.connect(this.master);
    this.ambBus.connect(this.master);

    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

    const len = Math.floor(ctx.sampleRate * 2.2);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = ir.getChannelData(c);
      for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    const conv = ctx.createConvolver();
    conv.buffer = ir;
    this.reverb = ctx.createGain();
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    this.reverb.connect(conv).connect(wet).connect(this.master);
  }

  get now(): number {
    return this.ctx.currentTime;
  }

  get running(): boolean {
    return this.ctx.state === 'running';
  }

  /** Per-sound rate limit: true when `key` has not played within `minGap` seconds. */
  allow(key: string, minGap: number): boolean {
    const t = this.ctx.currentTime;
    const last = this.lastPlayed.get(key);
    if (last !== undefined && t - last < minGap) return false;
    this.lastPlayed.set(key, t);
    return true;
  }

  /** Click-free attack/decay envelope. */
  env(g: GainNode, t: number, attack: number, peak: number, decay: number): void {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }

  /** Destination for a positional one-shot: 0 = at the listener, 1 = barely audible and dull. */
  at(distance01: number, bus: AudioNode = this.sfxBus): AudioNode {
    const d = clamp01(distance01);
    if (d < 0.02) return bus;
    const k = (1 - d) * (1 - d);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 500 + 15000 * k;
    const g = this.ctx.createGain();
    g.gain.value = 0.06 + 0.94 * k;
    lp.connect(g).connect(bus);
    return lp;
  }

  private track(src: AudioScheduledSourceNode): void {
    this.voices++;
    src.onended = () => { this.voices--; };
  }

  private get saturated(): boolean {
    return this.voices >= MAX_VOICES;
  }

  tone(o: ToneOpts): void {
    if (!this.running || this.saturated) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + (o.delay ?? 0);
    const osc = ctx.createOscillator();
    osc.type = o.type ?? 'sine';
    osc.frequency.setValueAtTime(o.f0, t);
    if (o.f1 !== undefined && o.f1 !== o.f0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f1), t + o.dur);
    const g = ctx.createGain();
    this.env(g, t, o.attack ?? 0.004, o.vol, o.dur);
    osc.connect(g).connect(o.dest ?? this.sfxBus);
    if (o.reverb) {
      const send = ctx.createGain();
      send.gain.value = o.reverb;
      g.connect(send).connect(this.reverb);
    }
    const end = t + (o.attack ?? 0.004) + o.dur + 0.05;
    if (o.vibrato) {
      const vib = ctx.createOscillator();
      vib.frequency.value = 5.5;
      const vg = ctx.createGain();
      vg.gain.value = o.vibrato;
      vib.connect(vg).connect(osc.detune);
      vib.start(t);
      vib.stop(end);
    }
    this.track(osc);
    osc.start(t);
    osc.stop(end);
  }

  noiseHit(o: NoiseOpts): void {
    if (!this.running || this.saturated) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + (o.delay ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = o.type ?? 'bandpass';
    f.frequency.setValueAtTime(o.freq, t);
    if (o.sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(20, o.sweepTo), t + o.dur);
    f.Q.value = o.q ?? 1;
    const g = ctx.createGain();
    this.env(g, t, o.attack ?? 0.002, o.vol, o.dur);
    src.connect(f).connect(g).connect(o.dest ?? this.sfxBus);
    if (o.reverb) {
      const send = ctx.createGain();
      send.gain.value = o.reverb;
      g.connect(send).connect(this.reverb);
    }
    this.track(src);
    src.start(t, Math.random() * 1.2);
    src.stop(t + (o.attack ?? 0.002) + o.dur + 0.05);
  }

  /** Looping noise source through a filter into a (silent) gain; the caller owns the level. */
  noiseBed(type: BiquadFilterType, freq: number, q: number, dest: AudioNode): { src: AudioBufferSourceNode; filter: BiquadFilterNode; gain: GainNode } {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = this.ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(dest);
    src.start(0, Math.random() * 1.5);
    return { src, filter, gain };
  }

  /** LFO → depth gain → param. Returns the oscillator so it can be stopped. */
  lfo(freq: number, depth: number, target: AudioParam, type: OscillatorType = 'sine'): OscillatorNode {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.value = depth;
    o.connect(g).connect(target);
    o.start();
    return o;
  }
}
