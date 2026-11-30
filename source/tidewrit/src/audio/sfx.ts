import type { SfxName, Surface } from '../game/api.ts';
import type { AudioCore, Shot } from './core.ts';
import { jitter, noise, rand, tone } from './synth.ts';

type Recipe = (core: AudioCore, s: Shot, t: number) => void;

/** A struck coin: three inharmonic partials with a quick ring. */
function coin(core: AudioCore, s: Shot, t: number, level = 0.09): void {
  const k = jitter(120);
  for (const [f, g, d] of [[2380, 1, 0.28], [3650, 0.6, 0.2], [5120, 0.35, 0.13]] as const) {
    tone(core, s, { f0: f * k, t, dur: d, peak: level * g, attack: 0.001 });
  }
  noise(core, s, { t, dur: 0.02, peak: level * 0.5, filter: 'highpass', f0: 5000 });
}

function paper(core: AudioCore, s: Shot, t: number, level = 0.07): void {
  noise(core, s, { t, dur: 0.11, peak: level, f0: 2600, f1: 4200, q: 0.9, attack: 0.03 });
  noise(core, s, { t: t + 0.09, dur: 0.14, peak: level * 0.7, f0: 3800, f1: 2200, q: 0.9, attack: 0.04 });
}

const RECIPES: Record<SfxName, Recipe> = {
  ui_open: (c, s, t) => {
    tone(c, s, { f0: 520, t, dur: 0.09, peak: 0.04 });
    tone(c, s, { f0: 780, t: t + 0.055, dur: 0.14, peak: 0.04 });
  },
  ui_close: (c, s, t) => {
    tone(c, s, { f0: 700, t, dur: 0.08, peak: 0.035 });
    tone(c, s, { f0: 470, t: t + 0.05, dur: 0.13, peak: 0.035 });
  },
  ui_click: (c, s, t) => {
    tone(c, s, { f0: 940, f1: 700, t, dur: 0.035, peak: 0.045, attack: 0.001 });
    noise(c, s, { t, dur: 0.012, peak: 0.03, filter: 'highpass', f0: 3500 });
  },
  ui_tab: (c, s, t) => tone(c, s, { type: 'triangle', f0: 330, f1: 240, t, dur: 0.06, peak: 0.06, attack: 0.002 }),
  ui_hover: (c, s, t) => tone(c, s, { f0: 1400, t, dur: 0.03, peak: 0.014, attack: 0.002 }),
  coin: (c, s, t) => coin(c, s, t),
  coins: (c, s, t) => {
    for (let i = 0; i < 5; i++) coin(c, s, t + i * rand(0.045, 0.075), 0.07);
  },
  paper: (c, s, t) => paper(c, s, t),
  stamp: (c, s, t) => {
    tone(c, s, { f0: 120, f1: 52, t, dur: 0.16, peak: 0.3, attack: 0.002 });
    noise(c, s, { t, dur: 0.05, peak: 0.12, filter: 'lowpass', f0: 1400 });
  },
  deny: (c, s, t) => {
    tone(c, s, { type: 'triangle', f0: 196, t, dur: 0.13, peak: 0.1, lp: 900 });
    tone(c, s, { type: 'triangle', f0: 147, t: t + 0.12, dur: 0.22, peak: 0.1, lp: 800 });
  },
  rake: (c, s, t) => {
    noise(c, s, { t, dur: 0.32, peak: 0.16, f0: 800, f1: 1900, q: 1.4, attack: 0.05 });
    noise(c, s, { t: t + 0.05, dur: 0.26, peak: 0.07, filter: 'highpass', f0: 4200, attack: 0.04 });
  },
  cut: (c, s, t) => {
    noise(c, s, { t, dur: 0.08, peak: 0.16, filter: 'highpass', f0: 2600, attack: 0.001 });
    tone(c, s, { f0: 640, f1: 210, t, dur: 0.07, peak: 0.05 });
    noise(c, s, { t: t + 0.07, dur: 0.16, peak: 0.05, f0: 700, q: 0.7, attack: 0.02 });
  },
  splash: (c, s, t) => {
    noise(c, s, { t, dur: 0.5, peak: 0.26, filter: 'lowpass', f0: 2400, f1: 320, attack: 0.008 });
    noise(c, s, { t: t + 0.03, dur: 0.3, peak: 0.08, filter: 'highpass', f0: 3800, attack: 0.02 });
    for (let i = 0; i < 3; i++) {
      const f = rand(380, 900);
      tone(c, s, { f0: f, f1: f * 1.7, t: t + rand(0.1, 0.45), dur: 0.06, peak: 0.035 });
    }
  },
  pickup: (c, s, t) => {
    tone(c, s, { type: 'triangle', f0: 660, t, dur: 0.14, peak: 0.07 });
    tone(c, s, { type: 'triangle', f0: 990, t: t + 0.07, dur: 0.22, peak: 0.07 });
  },
  door: (c, s, t) => {
    tone(c, s, { type: 'sawtooth', f0: 310 * jitter(100), f1: 215, t, dur: 0.28, peak: 0.035, attack: 0.05, lp: 1200, vib: [23, 14], sustain: true });
    tone(c, s, { f0: 140, f1: 85, t: t + 0.3, dur: 0.14, peak: 0.22, attack: 0.002 });
    noise(c, s, { t: t + 0.3, dur: 0.05, peak: 0.08, filter: 'lowpass', f0: 900 });
  },
  lever: (c, s, t) => {
    for (let i = 0; i < 3; i++) noise(c, s, { t: t + i * 0.07, dur: 0.025, peak: 0.1, f0: 2400, q: 3, attack: 0.001 });
    tone(c, s, { f0: 190, f1: 68, t: t + 0.24, dur: 0.3, peak: 0.3, attack: 0.002 });
    noise(c, s, { t: t + 0.24, dur: 0.18, peak: 0.16, f0: 420, q: 2 });
    tone(c, s, { f0: 1270, t: t + 0.24, dur: 0.5, peak: 0.03 });
  },
  page: (c, s, t) => {
    paper(c, s, t, 0.08);
    tone(c, s, { f0: 1320, t: t + 0.16, dur: 0.9, peak: 0.035, attack: 0.01 });
    tone(c, s, { f0: 1980, t: t + 0.16, dur: 0.6, peak: 0.015, attack: 0.01 });
  },
  mission: (c, s, t) => {
    [587.3, 880, 1174.7].forEach((f, i) => {
      tone(c, s, { type: 'triangle', f0: f, t: t + i * 0.16, dur: 1.4, peak: 0.07, attack: 0.012 });
      tone(c, s, { f0: f * 2, t: t + i * 0.16, dur: 0.7, peak: 0.02, attack: 0.012 });
    });
  },
  gull: (c, s, t) => {
    const cries = 2 + Math.floor(Math.random() * 3);
    const base = rand(1250, 1650);
    for (let i = 0; i < cries; i++) {
      const t0 = t + i * rand(0.26, 0.36);
      const f = base * (1 - i * 0.04);
      tone(c, s, { type: 'sawtooth', f0: f * 1.3, f1: f * 0.8, t: t0, dur: 0.24, peak: 0.05, attack: 0.03, lp: 3200, vib: [31, 60], sustain: true });
    }
  },
  creak: (c, s, t) => {
    const f = rand(70, 110);
    tone(c, s, { type: 'sawtooth', f0: f * 1.25, f1: f, t, dur: 0.8, peak: 0.06, attack: 0.15, lp: 650, vib: [rand(9, 15), 9], sustain: true });
    tone(c, s, { type: 'sawtooth', f0: f * 3.02, f1: f * 2.7, t: t + 0.1, dur: 0.6, peak: 0.02, attack: 0.2, lp: 1400, sustain: true });
  },
  sail: (c, s, t) => {
    noise(c, s, { t, dur: 0.34, peak: 0.24, filter: 'lowpass', f0: 620, f1: 180, brown: true, attack: 0.02 });
    for (let i = 1; i < 4; i++) noise(c, s, { t: t + 0.12 * i, dur: 0.09, peak: 0.07 / i, filter: 'lowpass', f0: 900, attack: 0.01 });
  },
  thunder: (c, s, t) => {
    noise(c, s, { t, dur: 0.25, peak: 0.3, filter: 'lowpass', f0: 2600, f1: 300, attack: 0.004 });
    noise(c, s, { t: t + 0.05, dur: 3.6, peak: 0.55, filter: 'lowpass', f0: 170, f1: 55, brown: true, attack: 0.25 });
    noise(c, s, { t: t + rand(0.8, 1.4), dur: 2.2, peak: 0.3, filter: 'lowpass', f0: 120, f1: 50, brown: true, attack: 0.4 });
  },
  breath: (c, s, t) => {
    noise(c, s, { t, dur: 0.5, peak: 0.12, f0: 900, f1: 1900, q: 1.1, attack: 0.3 });
    noise(c, s, { t: t + 0.5, dur: 0.6, peak: 0.07, f0: 1300, f1: 600, q: 1, attack: 0.08 });
  },
};

const STEPS: Record<Surface, Recipe> = {
  wood: (c, s, t) => {
    const k = jitter(180);
    tone(c, s, { f0: 165 * k, f1: 96 * k, t, dur: 0.09, peak: 0.16, attack: 0.002 });
    noise(c, s, { t, dur: 0.045, peak: 0.07, filter: 'lowpass', f0: 1100 });
  },
  mud: (c, s, t) => {
    noise(c, s, { t, dur: 0.14, peak: 0.13, filter: 'lowpass', f0: 520 * jitter(250), f1: 260, attack: 0.015 });
    tone(c, s, { f0: 240, f1: 430 * jitter(200), t: t + 0.07, dur: 0.05, peak: 0.03 });
  },
  sand: (c, s, t) => noise(c, s, { t, dur: 0.11, peak: 0.07, f0: 2100 * jitter(300), q: 0.6, attack: 0.012 }),
  stone: (c, s, t) => {
    noise(c, s, { t, dur: 0.04, peak: 0.1, f0: 1900 * jitter(250), q: 1.6, attack: 0.001 });
    tone(c, s, { f0: 210 * jitter(150), f1: 150, t, dur: 0.05, peak: 0.06, attack: 0.001 });
  },
  grass: (c, s, t) => {
    noise(c, s, { t, dur: 0.1, peak: 0.05, f0: 3600 * jitter(300), q: 0.7, attack: 0.02 });
    noise(c, s, { t, dur: 0.06, peak: 0.04, filter: 'lowpass', f0: 500, attack: 0.008 });
  },
  water: (c, s, t) => {
    noise(c, s, { t, dur: 0.2, peak: 0.13, filter: 'lowpass', f0: 1700 * jitter(250), f1: 420, attack: 0.008 });
    const f = rand(420, 760);
    tone(c, s, { f0: f, f1: f * 1.6, t: t + rand(0.04, 0.12), dur: 0.05, peak: 0.025 });
  },
};

/** One-shot effects, footsteps and the Weir bell. */
export class SfxPlayer {
  private core: AudioCore;
  constructor(core: AudioCore) {
    this.core = core;
  }

  play(name: SfxName, at?: { x: number; z: number }, gain = 1): void {
    const far = name === 'thunder' || name === 'gull';
    const s = this.core.shot(this.core.sfxBus, { at, gain, ref: far ? 30 : 6, maxDistance: far ? 1200 : 220 });
    if (s) RECIPES[name](this.core, s, this.core.now + 0.005);
  }

  footstep(surface: Surface): void {
    const s = this.core.shot(this.core.sfxBus, { gain: rand(0.75, 1) });
    if (s) STEPS[surface](this.core, s, this.core.now + 0.003);
  }

  /** A large bronze bell: inharmonic partials over a long hum, struck `count` times. */
  bell(count: number, x: number, z: number): void {
    const core = this.core;
    const s = core.shot(core.sfxBus, { at: { x, z }, ref: 45, maxDistance: 3000, rolloff: 0.7, counted: false });
    if (!s) return;
    const f = 98;
    // [ratio, level, decay seconds] — hum, prime, tierce, quint, nominal and upper partials.
    const partials = [[0.5, 0.5, 9], [1, 1, 6.5], [1.19, 0.7, 5], [1.5, 0.35, 3.6], [2, 0.6, 3], [2.66, 0.28, 1.9], [3.01, 0.2, 1.4], [4.17, 0.12, 0.9]];
    const strokes = Math.max(1, Math.min(12, Math.round(count)));
    for (let i = 0; i < strokes; i++) {
      const t = core.now + 0.02 + i * 1.6;
      for (const [r, g, d] of partials) tone(core, s, { f0: f * r, t, dur: d, peak: 0.16 * g, attack: 0.004, detune: rand(-4, 4) });
      noise(core, s, { t, dur: 0.07, peak: 0.12, f0: 1500, q: 0.8, attack: 0.001 });
    }
  }
}
