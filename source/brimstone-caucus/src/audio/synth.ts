// Low-level synthesis toolkit shared by the sfx and music layers.

export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const mtof = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

export interface PluckBuffer {
  buf: AudioBuffer;
  /** Playback rate that corrects the integer-period tuning error. */
  rate: number;
}

/** Shared resources every patch can reach. */
export interface Graph {
  readonly ctx: AudioContext;
  readonly noise: AudioBuffer;
  /** Input of the shared reverb (for extra per-patch sends). */
  readonly reverb: AudioNode;
  pluckBuf(midi: number, bright: number): PluckBuffer;
}

export function makeNoiseBuffer(ctx: BaseAudioContext, seconds = 2): AudioBuffer {
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

/** Stereo, darkening exponential noise tail for the convolver. */
export function makeImpulse(ctx: BaseAudioContext, seconds = 2.8): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  const pre = Math.floor(ctx.sampleRate * 0.012);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = pre; i < len; i++) {
      const x = (i - pre) / (len - pre);
      const n = (Math.random() * 2 - 1) * Math.pow(1 - x, 3.4);
      const k = 0.55 - 0.45 * x; // one-pole gets darker toward the tail
      lp += k * (n - lp);
      d[i] = lp;
    }
  }
  return buf;
}

/** Karplus-Strong plucked string rendered straight into a buffer. */
export function makePluck(ctx: BaseAudioContext, freq: number, bright: number, rng: Rng): PluckBuffer {
  const sr = ctx.sampleRate;
  const period = Math.max(2, Math.round(sr / freq));
  const seconds = Math.min(3, Math.max(1.2, 220 / freq));
  const len = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  const line = new Float32Array(period);
  let lp = 0;
  // Low strings get a darker excitation, otherwise they buzz for seconds.
  const k = Math.min(1, (0.25 + 0.75 * bright) * (0.35 + freq / 300));
  let peak = 0.001;
  for (let i = 0; i < period; i++) {
    lp += k * (rng() * 2 - 1 - lp);
    line[i] = lp;
    peak = Math.max(peak, Math.abs(lp));
  }
  for (let i = 0; i < period; i++) line[i] /= peak;
  // Per-loop loss chosen for a pitch-independent ring time.
  const decay = Math.exp(-6.9 / (freq * (1.4 + 2.2 * bright)));
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const cur = line[idx];
    const nxt = line[(idx + 1) % period];
    out[i] = cur;
    line[idx] = (cur + nxt) * 0.5 * decay;
    idx = (idx + 1) % period;
  }
  return { buf, rate: freq / (sr / period) };
}

const curves = new Map<number, Float32Array>();
function driveCurve(drive: number): Float32Array {
  let c = curves.get(drive);
  if (!c) {
    c = new Float32Array(257);
    const norm = Math.tanh(drive);
    for (let i = 0; i < 257; i++) c[i] = Math.tanh(((i - 128) / 128) * drive) / norm;
    curves.set(drive, c);
  }
  return c;
}

/** Percussive envelope: fast rise, exponential fall. */
export function perc(p: AudioParam, t: number, peak: number, attack: number, decay: number): void {
  p.setValueAtTime(0.0001, t);
  p.linearRampToValueAtTime(Math.max(0.0002, peak), t + attack);
  p.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

/** Sustained envelope: rise, hold until t+hold, linear release. */
export function swell(p: AudioParam, t: number, peak: number, attack: number, hold: number, release: number): void {
  const h = Math.max(attack, hold);
  p.setValueAtTime(0, t);
  p.linearRampToValueAtTime(peak, t + attack);
  p.setValueAtTime(peak, t + h);
  p.linearRampToValueAtTime(0, t + h + release);
}

export type Dest = AudioNode | AudioNode[];
export type Wave = OscillatorType | PeriodicWave;

export const BELL_RATIOS: readonly number[] = [0.5, 1, 1.19, 1.5, 2, 2.51, 2.66, 3.01, 4.1];

/**
 * A one-shot voice: nodes are built output-first (each creator connects to `dest`),
 * and everything is disconnected when the longest-lived source ends.
 */
export class Patch {
  readonly ctx: AudioContext;
  readonly out: GainNode;
  private readonly nodes: AudioNode[] = [];
  private readonly bent: AudioParam[] = [];
  private last: AudioScheduledSourceNode | null = null;
  private lastEnd = 0;

  constructor(
    readonly g: Graph,
    dest: AudioNode,
    gain = 1,
    pan = 0,
    /** Optional cents signal added to every source's detune (slow-motion pitch bend). */
    private readonly bend: AudioNode | null = null,
  ) {
    this.ctx = g.ctx;
    this.out = this.ctx.createGain();
    this.out.gain.value = gain;
    this.nodes.push(this.out);
    if (pan !== 0 && typeof this.ctx.createStereoPanner === 'function') {
      const sp = this.ctx.createStereoPanner();
      sp.pan.value = Math.max(-1, Math.min(1, pan));
      this.out.connect(sp);
      sp.connect(dest);
      this.nodes.push(sp);
    } else {
      this.out.connect(dest);
    }
  }

  private link<T extends AudioNode>(n: T, dest: Dest | undefined): T {
    if (Array.isArray(dest)) for (const d of dest) n.connect(d);
    else n.connect(dest ?? this.out);
    this.nodes.push(n);
    return n;
  }

  private sched(n: AudioScheduledSourceNode, t1: number, detune: AudioParam | undefined): void {
    n.stop(t1);
    if (t1 > this.lastEnd) {
      this.lastEnd = t1;
      this.last = n;
    }
    if (this.bend && detune) {
      this.bend.connect(detune);
      this.bent.push(detune);
    }
  }

  osc(type: Wave, freq: number, t0: number, t1: number, dest?: Dest): OscillatorNode {
    const o = this.ctx.createOscillator();
    if (typeof type === 'string') o.type = type as OscillatorType;
    else o.setPeriodicWave(type);
    o.frequency.value = freq;
    this.link(o, dest);
    o.start(t0);
    this.sched(o, t1, o.detune);
    return o;
  }

  noise(t0: number, t1: number, dest?: Dest, rate = 1): AudioBufferSourceNode {
    const s = this.ctx.createBufferSource();
    s.buffer = this.g.noise;
    s.loop = true;
    s.playbackRate.value = rate;
    this.link(s, dest);
    s.start(t0, Math.random() * (this.g.noise.duration - 0.05));
    this.sched(s, t1, undefined);
    return s;
  }

  sample(buf: AudioBuffer, t0: number, t1: number, rate: number, dest?: Dest): AudioBufferSourceNode {
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    s.playbackRate.value = rate;
    this.link(s, dest);
    s.start(t0);
    this.sched(s, t1, s.detune);
    return s;
  }

  gain(v: number, dest?: Dest): GainNode {
    const n = this.ctx.createGain();
    n.gain.value = v;
    return this.link(n, dest);
  }

  filter(type: BiquadFilterType, freq: number, q: number, dest?: Dest): BiquadFilterNode {
    const n = this.ctx.createBiquadFilter();
    n.type = type;
    n.frequency.value = Math.min(freq, this.ctx.sampleRate * 0.45);
    n.Q.value = q;
    return this.link(n, dest);
  }

  shaper(drive: number, dest?: Dest): WaveShaperNode {
    const n = this.ctx.createWaveShaper();
    n.curve = driveCurve(drive);
    return this.link(n, dest);
  }

  /** Sine LFO scaled by `depth` into a param; returns the depth gain so it can feed more params. */
  lfo(freq: number, depth: number, target: AudioParam, t0: number, t1: number): GainNode {
    const g = this.ctx.createGain();
    g.gain.value = depth;
    g.connect(target);
    this.nodes.push(g);
    this.osc('sine', freq, t0, t1, g);
    return g;
  }

  /** Enveloped oscillator with an exponential pitch sweep f0 -> f1. */
  tone(type: Wave, f0: number, f1: number, t: number, dur: number, peak: number, attack = 0.002, dest?: Dest): OscillatorNode {
    const g = this.gain(0, dest);
    perc(g.gain, t, peak, attack, dur);
    const o = this.osc(type, f0, t, t + attack + dur + 0.03, g);
    if (f1 !== f0) {
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + attack + dur);
    }
    return o;
  }

  /** Enveloped filtered noise with an exponential filter sweep f0 -> f1. */
  burst(ftype: BiquadFilterType, f0: number, f1: number, q: number, t: number, dur: number, peak: number, attack = 0.002, dest?: Dest): BiquadFilterNode {
    const g = this.gain(0, dest);
    perc(g.gain, t, peak, attack, dur);
    const f = this.filter(ftype, f0, q, g);
    if (f1 !== f0) {
      f.frequency.setValueAtTime(f.frequency.value, t);
      f.frequency.exponentialRampToValueAtTime(Math.min(Math.max(20, f1), this.ctx.sampleRate * 0.45), t + attack + dur);
    }
    this.noise(t, t + attack + dur + 0.03, f);
    return f;
  }

  /** Struck-metal partial stack; higher partials are quieter and die sooner. */
  bell(base: number, ratios: readonly number[], t: number, decay: number, peak: number, dest?: Dest): void {
    const top = this.ctx.sampleRate * 0.45;
    ratios.forEach((r, i) => {
      const f = base * r;
      if (f < top) this.tone('sine', f, f, t, decay / (1 + i * 0.45), peak / (1 + i * 0.55), 0.003, dest);
    });
  }

  /** Extra send of this patch into the shared reverb. */
  send(amount: number): void {
    const s = this.ctx.createGain();
    s.gain.value = amount;
    this.out.connect(s);
    s.connect(this.g.reverb);
    this.nodes.push(s);
  }

  /** Arms cleanup; call once after all sources are scheduled. */
  done(onEnd?: () => void): void {
    const dispose = (): void => {
      for (const n of this.nodes) n.disconnect();
      if (this.bend) {
        for (const p of this.bent) {
          try {
            this.bend.disconnect(p);
          } catch {
            // already gone
          }
        }
      }
      this.nodes.length = 0;
      this.bent.length = 0;
      onEnd?.();
    };
    if (this.last) this.last.onended = dispose;
    else dispose();
  }
}
