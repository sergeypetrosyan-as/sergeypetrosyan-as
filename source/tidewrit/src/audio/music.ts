import type { MusicMood } from '../game/api.ts';
import type { AudioCore, Shot } from './core.ts';
import { rand, tone } from './synth.ts';

/**
 * Generative score for the Shelf. One slow modal piece rooted on D, re-voiced per mood:
 * pad chords, a low drone, and a sparse plucked motif that wanders the scale.
 * Bars are scheduled a little ahead of the audio clock from `update`.
 */

interface Mood {
  /** Semitone offsets of the seven scale degrees from D. */
  scale: number[];
  /** Chord roots, as scale degrees, one per bar. */
  roots: number[];
  /** Chord shape, as degree offsets from the root. */
  shape: number[];
  bar: number;
  level: number;
  padLevel: number;
  padCutoff: number;
  /** Probability that an eighth-note slot carries a motif note. */
  density: number;
  /** Probability that a bar is left to the drone alone. */
  rest: number;
  ostinato: boolean;
  bowed: number;
}

const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const PHRYGIAN = [0, 1, 3, 5, 7, 8, 10];
const MIXO = [0, 2, 4, 5, 7, 9, 10];
const MAJOR = [0, 2, 4, 5, 7, 9, 11];

const MOODS: Record<Exclude<MusicMood, 'none'>, Mood> = {
  menu: { scale: DORIAN, roots: [0, 3, 5, 4], shape: [0, 2, 4, 8], bar: 8, level: 0.9, padLevel: 0.05, padCutoff: 900, density: 0.16, rest: 0.1, ostinato: false, bowed: 0.2 },
  explore: { scale: DORIAN, roots: [0, 5, 3, 0, 6, 3], shape: [0, 4, 8], bar: 10, level: 0.7, padLevel: 0.035, padCutoff: 700, density: 0.1, rest: 0.4, ostinato: false, bowed: 0.12 },
  tense: { scale: PHRYGIAN, roots: [0, 1, 0, 6], shape: [0, 1, 4], bar: 6, level: 0.95, padLevel: 0.04, padCutoff: 620, density: 0.12, rest: 0, ostinato: true, bowed: 0.55 },
  reveal: { scale: MIXO, roots: [3, 4, 0, 4], shape: [0, 3, 4, 8], bar: 7, level: 1, padLevel: 0.055, padCutoff: 1500, density: 0.26, rest: 0, ostinato: false, bowed: 0.3 },
  ending: { scale: MAJOR, roots: [0, 3, 4, 0, 5, 3, 4, 0], shape: [0, 2, 4, 7, 9], bar: 7, level: 1, padLevel: 0.05, padCutoff: 1300, density: 0.3, rest: 0, ostinato: false, bowed: 0.35 },
};

const D2 = 73.416;
const LOOKAHEAD = 0.7;

export class Music {
  private core: AudioCore;
  private out: GainNode | null = null;
  private echo: GainNode | null = null;
  private mood: MusicMood = 'none';
  private pending: MusicMood | null = null;
  private switchAt = 0;
  private nextBar = 0;
  private barIndex = 0;
  /** Scale-degree position of the wandering motif. */
  private walk = 7;
  private tension = 0;

  constructor(core: AudioCore) {
    this.core = core;
  }

  setTension(v: number): void {
    this.tension = v;
  }

  setMood(mood: MusicMood): void {
    if (mood === (this.pending ?? this.mood)) return;
    this.pending = mood;
    if (!this.core.ready) return;
    this.beginSwitch();
  }

  /** Fade the current material out; the new mood starts once it is nearly silent. */
  private beginSwitch(): void {
    const t = this.core.now;
    const fade = this.mood === 'none' ? 0.05 : 1.6;
    if (this.out) {
      this.out.gain.cancelScheduledValues(t);
      this.out.gain.setTargetAtTime(0, t, fade / 3);
    }
    this.switchAt = t + fade;
  }

  private build(): void {
    const ctx = this.core.ctx!;
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.out.connect(this.core.musicBus);
    // A dark feedback echo stands in for a room.
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.43;
    const fb = ctx.createGain();
    fb.gain.value = 0.46;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1900;
    this.echo = ctx.createGain();
    this.echo.gain.value = 0.5;
    this.echo.connect(delay);
    delay.connect(damp).connect(fb).connect(delay);
    damp.connect(this.out);
    if (this.pending) this.beginSwitch();
  }

  update(): void {
    const core = this.core;
    if (!core.ready || core.ctx!.state !== 'running') return;
    if (!this.out) this.build();
    const t = core.now;
    if (this.pending !== null && t >= this.switchAt) {
      this.mood = this.pending;
      this.pending = null;
      this.barIndex = 0;
      this.nextBar = t + 0.15;
      if (this.mood !== 'none') {
        this.out!.gain.cancelScheduledValues(t);
        this.out!.gain.setTargetAtTime(MOODS[this.mood].level, t, 0.9);
      }
    }
    if (this.mood === 'none' || this.pending !== null) return;
    // If the tab slept, do not try to catch up on missed bars.
    if (this.nextBar < t - 0.5) this.nextBar = t + 0.1;
    while (this.nextBar < t + LOOKAHEAD) {
      const m = MOODS[this.mood];
      this.scheduleBar(m, this.nextBar);
      this.nextBar += m.bar;
      this.barIndex++;
    }
  }

  /** Frequency of a scale degree (may exceed 6: wraps into higher octaves) above D2. */
  private freq(m: Mood, degree: number, octave: number): number {
    const d = ((degree % 7) + 7) % 7;
    const oct = octave + Math.floor(degree / 7);
    return D2 * Math.pow(2, oct + m.scale[d] / 12);
  }

  private voice(echo: boolean): Shot | null {
    const s = this.core.shot(this.out!, { counted: false });
    if (s && echo) s.input.connect(this.echo!);
    return s;
  }

  private scheduleBar(m: Mood, t: number): void {
    const core = this.core;
    const root = m.roots[this.barIndex % m.roots.length];
    const tense = m.ostinato ? 1 : this.tension * 0.5;

    // Drone: root and fifth of the piece, very low, always there.
    const drone = this.voice(false);
    if (drone) {
      tone(core, drone, { f0: D2, t, dur: m.bar + 2.5, peak: 0.1, attack: 2, sustain: true });
      tone(core, drone, { f0: D2 * 1.5, t, dur: m.bar + 2.5, peak: 0.03, attack: 3, sustain: true, detune: 4 });
    }
    if (Math.random() < m.rest) return;

    // Pad: each chord tone is a pair of detuned triangles behind a low-pass.
    const pad = this.voice(true);
    if (pad) {
      for (const off of m.shape) {
        const f = this.freq(m, root + off, 1);
        const dur = m.bar + 3;
        for (const det of [-6, 7]) {
          tone(core, pad, { type: 'triangle', f0: f, t: t + rand(0, 0.3), dur, peak: m.padLevel, attack: m.bar * 0.3, lp: m.padCutoff, detune: det, sustain: true });
        }
      }
    }

    // Motif: a random walk over the scale on an eighth-note grid, pulled toward chord tones.
    const slots = 16;
    const step = m.bar / slots;
    const pluck = this.voice(true);
    if (pluck) {
      for (let i = 0; i < slots; i++) {
        if (Math.random() > m.density) continue;
        this.walk += [-2, -1, -1, 1, 1, 2, 4][Math.floor(Math.random() * 7)];
        if (this.walk < 3) this.walk += 4;
        if (this.walk > 14) this.walk -= 5;
        if (Math.random() < 0.4) this.walk = root + m.shape[Math.floor(Math.random() * m.shape.length)] + 7;
        const f = this.freq(m, this.walk, 1);
        const at = t + i * step + rand(-0.015, 0.015);
        tone(core, pluck, { type: 'triangle', f0: f, t: at, dur: 2.4, peak: 0.075, attack: 0.006, lp: 2600 });
        tone(core, pluck, { f0: f * 2, t: at, dur: 0.9, peak: 0.02, attack: 0.004 });
      }
    }

    // Bowed line: one long note with vibrato; a semitone rub against the root when tense.
    if (Math.random() < m.bowed) {
      const bow = this.voice(true);
      if (bow) {
        const degree = tense > 0.6 && Math.random() < 0.5 ? root + 1 : root + m.shape[m.shape.length - 1];
        const f = this.freq(m, degree, 2);
        tone(core, bow, { type: 'sawtooth', f0: f, t: t + m.bar * 0.25, dur: m.bar * 0.7, peak: 0.022, attack: m.bar * 0.25, lp: 1100, vib: [4.6, f * 0.004], sustain: true });
      }
    }

    // Ostinato: a low heartbeat on the root, with the flat second leaning on it.
    if (tense > 0.35) {
      const ost = this.voice(false);
      if (ost) {
        const beats = 8;
        for (let i = 0; i < beats; i++) {
          const at = t + (i * m.bar) / beats;
          const f = this.freq(m, i === beats - 1 ? root + 1 : root, 0);
          tone(core, ost, { type: 'triangle', f0: f, t: at, dur: 0.5, peak: 0.13 * tense * (i % 2 ? 0.6 : 1), attack: 0.01, lp: 420 });
        }
      }
    }
  }
}
