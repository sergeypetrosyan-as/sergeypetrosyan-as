import type { AudioCore, Shot } from './core.ts';

/** Small building blocks every synthesised sound is assembled from. */

export interface ToneOpts {
  type?: OscillatorType;
  /** Start and end frequency (exponential glide). */
  f0: number;
  f1?: number;
  t: number;
  dur: number;
  peak: number;
  attack?: number;
  /** Optional low-pass cutoff. */
  lp?: number;
  detune?: number;
  /** Vibrato: [rate Hz, depth Hz]. */
  vib?: [number, number];
  /** Linear fade instead of exponential decay (for bowed / sustained notes). */
  sustain?: boolean;
}

export function tone(core: AudioCore, s: Shot, o: ToneOpts): void {
  const ctx = core.ctx!;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  const chain: AudioNode[] = [g];
  osc.type = o.type ?? 'sine';
  osc.frequency.setValueAtTime(o.f0, o.t);
  if (o.f1 && o.f1 !== o.f0) osc.frequency.exponentialRampToValueAtTime(o.f1, o.t + o.dur);
  if (o.detune) osc.detune.value = o.detune;
  const a = o.attack ?? 0.004;
  g.gain.setValueAtTime(0, o.t);
  g.gain.linearRampToValueAtTime(o.peak, o.t + a);
  if (o.sustain) {
    g.gain.setValueAtTime(o.peak, o.t + Math.max(a, o.dur * 0.55));
    g.gain.linearRampToValueAtTime(0, o.t + o.dur);
  } else g.gain.exponentialRampToValueAtTime(0.0001, o.t + o.dur);
  let tail: AudioNode = osc;
  if (o.lp) {
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = o.lp;
    tail.connect(f);
    tail = f;
    chain.push(f);
  }
  tail.connect(g).connect(s.input);
  if (o.vib) {
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = o.vib[0];
    depth.gain.value = o.vib[1];
    lfo.connect(depth).connect(osc.frequency);
    lfo.start(o.t);
    lfo.stop(o.t + o.dur + 0.05);
    chain.push(depth, lfo);
  }
  s.add(osc, chain);
  osc.start(o.t);
  osc.stop(o.t + o.dur + 0.05);
}

export interface NoiseOpts {
  t: number;
  dur: number;
  peak: number;
  filter?: BiquadFilterType;
  f0: number;
  f1?: number;
  q?: number;
  brown?: boolean;
  attack?: number;
}

export function noise(core: AudioCore, s: Shot, o: NoiseOpts): void {
  const ctx = core.ctx!;
  const src = ctx.createBufferSource();
  src.buffer = o.brown ? core.brown : core.white;
  const f = ctx.createBiquadFilter();
  f.type = o.filter ?? 'bandpass';
  f.Q.value = o.q ?? 0.8;
  f.frequency.setValueAtTime(o.f0, o.t);
  if (o.f1 && o.f1 !== o.f0) f.frequency.exponentialRampToValueAtTime(o.f1, o.t + o.dur);
  const g = ctx.createGain();
  const a = o.attack ?? 0.003;
  g.gain.setValueAtTime(0, o.t);
  g.gain.linearRampToValueAtTime(o.peak, o.t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, o.t + o.dur);
  src.connect(f).connect(g).connect(s.input);
  s.add(src, [f, g]);
  src.loop = true;
  src.start(o.t, Math.random() * src.buffer.duration);
  src.stop(o.t + o.dur + 0.03);
}

export const rand = (a: number, b: number): number => a + Math.random() * (b - a);
/** Random pitch factor within ±`cents`. */
export const jitter = (cents: number): number => Math.pow(2, rand(-cents, cents) / 1200);
