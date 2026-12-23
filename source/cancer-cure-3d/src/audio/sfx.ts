/** One-shot synthesized effects: short, soft, sci-lab / biological in character. */
import type { SfxName, SfxOptions } from './types.ts';
import type { Graph } from './core.ts';
import { clamp, release } from './core.ts';

/** One playing effect: everything connects to `out`; times are offsets from `t`. */
interface Shot {
  g: Graph;
  t: number;
  /** Frequency / playback multiplier. */
  p: number;
  out: GainNode;
  /** Latest offset at which any voice of this shot is still sounding. */
  end: number;
}

interface ToneOpts { f1?: number; attack?: number; dest?: AudioNode }
interface NoiseOpts { type?: BiquadFilterType; f0: number; f1?: number; q?: number; attack?: number; dest?: AudioNode }

const hz = (f: number): number => clamp(f, 10, 18000);

function tone(
  s: Shot, type: OscillatorType, f0: number, at: number, dur: number, peak: number, o: ToneOpts = {},
): void {
  const ac = s.g.ac;
  const t0 = s.t + at;
  const osc = ac.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(hz(f0 * s.p), t0);
  if (o.f1) osc.frequency.exponentialRampToValueAtTime(hz(o.f1 * s.p), t0 + dur);
  const amp = ac.createGain();
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(peak, t0 + Math.min(o.attack ?? 0.004, dur * 0.85));
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp);
  amp.connect(o.dest ?? s.out);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
  s.end = Math.max(s.end, at + dur);
}

function noise(s: Shot, at: number, dur: number, peak: number, o: NoiseOpts): void {
  const ac = s.g.ac;
  const t0 = s.t + at;
  const src = ac.createBufferSource();
  src.buffer = s.g.noise;
  src.loop = true;
  src.playbackRate.value = clamp(s.p, 0.25, 4);
  const filter = ac.createBiquadFilter();
  filter.type = o.type ?? 'bandpass';
  filter.Q.value = o.q ?? 1;
  filter.frequency.setValueAtTime(hz(o.f0 * s.p), t0);
  if (o.f1) filter.frequency.exponentialRampToValueAtTime(hz(o.f1 * s.p), t0 + dur);
  const amp = ac.createGain();
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(peak, t0 + Math.min(o.attack ?? 0.003, dur * 0.85));
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(amp);
  amp.connect(o.dest ?? s.out);
  src.start(t0, Math.random() * 1.5);
  src.stop(t0 + dur + 0.02);
  s.end = Math.max(s.end, at + dur);
}

/** A gain stage whose level wobbles at `rate` Hz; use it as a voice's `dest`. */
function tremolo(s: Shot, rate: number, depth: number, at: number, dur: number): GainNode {
  const ac = s.g.ac;
  const stage = ac.createGain();
  stage.gain.value = 1 - depth;
  const lfo = ac.createOscillator();
  lfo.frequency.value = rate;
  const amount = ac.createGain();
  amount.gain.value = depth;
  lfo.connect(amount);
  amount.connect(stage.gain);
  stage.connect(s.out);
  lfo.start(s.t + at);
  lfo.stop(s.t + at + dur + 0.05);
  return stage;
}

/** [reverb send, recipe] */
const RECIPES: Record<SfxName, readonly [number, (s: Shot) => void]> = {
  uiHover: [0.05, (s) => tone(s, 'sine', 2400, 0, 0.035, 0.07, { f1: 1800, attack: 0.002 })],

  uiClick: [0.1, (s) => {
    tone(s, 'sine', 920, 0, 0.07, 0.2, { f1: 600, attack: 0.002 });
    noise(s, 0, 0.018, 0.1, { type: 'highpass', f0: 4000 });
  }],

  uiBack: [0.1, (s) => tone(s, 'sine', 620, 0, 0.12, 0.18, { f1: 310 })],

  select: [0.6, (s) => {
    tone(s, 'sine', 1250, 0, 0.55, 0.18);
    tone(s, 'sine', 1875, 0, 0.3, 0.05);
  }],

  inspect: [0.6, (s) => {
    [880, 1320, 1760].forEach((f, i) => tone(s, 'sine', f, i * 0.065, 0.5, 0.12 - i * 0.02));
    tone(s, 'sine', 3520, 0.13, 0.25, 0.025);
  }],

  objective: [0.35, (s) => {
    tone(s, 'triangle', 660, 0, 0.22, 0.18);
    tone(s, 'triangle', 990, 0.12, 0.34, 0.18);
  }],

  missionComplete: [0.7, (s) => {
    [293.66, 369.99, 440, 587.33, 739.99].forEach((f, i) => {
      tone(s, 'triangle', f, i * 0.07, 1.5 - i * 0.07, 0.11, { attack: 0.02 });
      tone(s, 'sine', f * 2, i * 0.07, 0.9, 0.035, { attack: 0.02 });
    });
    noise(s, 0.1, 1.1, 0.02, { type: 'highpass', f0: 6000, attack: 0.3 });
  }],

  achievement: [0.7, (s) => {
    [1568, 1975.5, 2349.3, 3136, 2349.3, 3136, 3951].forEach((f, i) => {
      tone(s, 'sine', f, i * 0.055, 0.32, 0.09);
    });
  }],

  quizRight: [0.4, (s) => {
    tone(s, 'sine', 783.99, 0, 0.2, 0.18);
    tone(s, 'sine', 1174.66, 0.11, 0.4, 0.18);
    tone(s, 'triangle', 2349.3, 0.11, 0.25, 0.04);
  }],

  quizWrong: [0.25, (s) => {
    tone(s, 'sine', 196, 0, 0.22, 0.24, { f1: 180, attack: 0.012 });
    tone(s, 'sine', 146.83, 0.14, 0.36, 0.24, { f1: 128, attack: 0.012 });
  }],

  whoosh: [0.4, (s) => {
    noise(s, 0, 0.3, 0.22, { f0: 300, f1: 2400, q: 0.8, attack: 0.2 });
    noise(s, 0.22, 0.32, 0.16, { f0: 2400, f1: 420, q: 0.8, attack: 0.06 });
  }],

  dive: [0.6, (s) => {
    noise(s, 0, 1.8, 0.26, { type: 'lowpass', f0: 3200, f1: 110, q: 0.7, attack: 0.25 });
    tone(s, 'sine', 110, 0, 1.8, 0.36, { f1: 28, attack: 0.3 });
  }],

  bind: [0.4, (s) => {
    noise(s, 0, 0.03, 0.2, { f0: 2500, q: 4 });
    tone(s, 'sine', 300, 0, 0.06, 0.2, { f1: 720, attack: 0.002 });
    tone(s, 'sine', 520, 0.04, 0.24, 0.13, { attack: 0.01 });
  }],

  release: [0.4, (s) => {
    tone(s, 'sine', 300, 0, 0.17, 0.2, { f1: 820, attack: 0.13 });
    noise(s, 0.13, 0.03, 0.1, { type: 'highpass', f0: 3000 });
  }],

  zap: [0.3, (s) => {
    tone(s, 'sawtooth', 1800, 0, 0.12, 0.12, { f1: 180, attack: 0.002 });
    tone(s, 'square', 3100, 0.02, 0.06, 0.04, { f1: 900, attack: 0.002 });
    noise(s, 0, 0.09, 0.14, { type: 'highpass', f0: 5000 });
  }],

  beam: [0.4, (s) => {
    const trem = tremolo(s, 31, 0.3, 0, 0.8);
    const lp = s.g.ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = hz(1300 * s.p);
    lp.connect(trem);
    tone(s, 'sawtooth', 110, 0, 0.8, 0.14, { attack: 0.08, dest: lp });
    tone(s, 'sawtooth', 220.8, 0, 0.8, 0.07, { attack: 0.08, dest: lp });
    noise(s, 0, 0.8, 0.035, { f0: 3200, q: 2, attack: 0.1, dest: trem });
  }],

  dnaBreak: [0.4, (s) => {
    noise(s, 0, 0.045, 0.3, { type: 'highpass', f0: 3200, attack: 0.001 });
    tone(s, 'square', 2200, 0, 0.03, 0.07, { f1: 1400, attack: 0.001 });
    tone(s, 'triangle', 900, 0.03, 0.45, 0.14, { f1: 170 });
  }],

  divide: [0.4, (s) => {
    tone(s, 'sine', 170, 0, 0.14, 0.24, { f1: 520, attack: 0.05 });
    tone(s, 'sine', 240, 0.17, 0.12, 0.22, { f1: 640, attack: 0.04 });
    noise(s, 0.12, 0.025, 0.07, { f0: 1800, q: 2 });
    noise(s, 0.27, 0.025, 0.07, { f0: 2200, q: 2 });
  }],

  apoptosis: [0.5, (s) => {
    for (let i = 0; i < 10; i++) {
      const f = 320 + Math.random() * 1100;
      tone(s, 'sine', f, Math.random() * 0.68, 0.06, 0.14 * (1 - i * 0.06), { f1: f * 1.6, attack: 0.008 });
    }
    noise(s, 0, 0.8, 0.07, { type: 'lowpass', f0: 1400, f1: 180, attack: 0.1 });
  }],

  pulse: [0.3, (s) => tone(s, 'sine', 72, 0, 0.38, 0.38, { f1: 44, attack: 0.03 })],

  inject: [0.35, (s) => {
    noise(s, 0, 0.36, 0.13, { type: 'highpass', f0: 5200, f1: 2200, attack: 0.02 });
    tone(s, 'sine', 380, 0.16, 0.2, 0.13, { f1: 900, attack: 0.03 });
    tone(s, 'sine', 700, 0.3, 0.07, 0.09, { f1: 1200, attack: 0.008 });
    tone(s, 'sine', 560, 0.38, 0.07, 0.07, { f1: 980, attack: 0.008 });
  }],

  warning: [0.25, (s) => {
    for (const at of [0, 0.26]) {
      tone(s, 'triangle', 330, at, 0.18, 0.2, { attack: 0.015 });
      tone(s, 'sine', 165, at, 0.18, 0.14, { attack: 0.015 });
    }
  }],

  scan: [0.5, (s) => {
    const trem = tremolo(s, 14, 0.35, 0, 1);
    tone(s, 'sine', 300, 0, 1, 0.15, { f1: 1800, attack: 0.12, dest: trem });
    noise(s, 0, 1, 0.03, { f0: 600, f1: 3600, q: 3, attack: 0.15, dest: trem });
  }],
};

const MIN_GAP = 0.04;

export interface Sfx {
  play(name: SfxName, opts?: SfxOptions): void;
}

export function createSfx(g: Graph): Sfx {
  const ac = g.ac;
  const last = new Map<SfxName, number>();

  return {
    play(name, opts = {}) {
      const recipe = RECIPES[name];
      if (!recipe || ac.state !== 'running') return;
      const now = ac.currentTime;
      const prev = last.get(name);
      if (prev !== undefined && now - prev < MIN_GAP) return;
      last.set(name, now);

      const out = ac.createGain();
      out.gain.value = clamp(opts.gain ?? 1, 0, 2);
      const nodes: AudioNode[] = [out];
      let tail: AudioNode = out;
      const pan = clamp(opts.pan ?? 0, -1, 1);
      if (pan !== 0 && typeof ac.createStereoPanner === 'function') {
        const panner = ac.createStereoPanner();
        panner.pan.value = pan;
        out.connect(panner);
        tail = panner;
        nodes.push(panner);
      }
      tail.connect(g.sfxDry);
      const send = ac.createGain();
      send.gain.value = recipe[0];
      tail.connect(send);
      send.connect(g.sfxWet);
      nodes.push(send);

      const shot: Shot = { g, t: now + 0.005, p: clamp(opts.pitch ?? 1, 0.25, 4), out, end: 0 };
      recipe[1](shot);
      // Every source has its own scheduled stop; this only unhooks the finished sub-graph.
      setTimeout(() => release(nodes), (shot.end + 0.3) * 1000);
    },
  };
}
