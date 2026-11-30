import { NOTE } from './AudioCore';
import type { MusicVoices } from './MusicVoices';

/** A radio station: an original loop described as a pure step function. */
export interface Station {
  name: string;
  /** Seconds per sequencer step. */
  stepDur: number;
  /** Loop length in steps. */
  steps: number;
  play(v: MusicVoices, step: number, t: number, out: AudioNode): void;
}

// ---------------------------------------------------------------- RETROWAVE
const RW_CHORDS = [
  { root: 38, tones: [62, 65, 69, 74] }, // Dm
  { root: 34, tones: [58, 62, 65, 70] }, // Bb
  { root: 41, tones: [60, 65, 69, 72] }, // F
  { root: 36, tones: [60, 64, 67, 72] }, // C
];
const RW_ARP = [0, 2, 1, 3, 2, 1, 3, 2, 0, 3, 2, 1, 3, 1, 2, 3];
const RW_LEAD = [74, -1, -1, 77, 76, -1, 74, -1, 72, -1, 69, -1, 72, 74, -1, -1, 77, -1, 81, -1, 79, -1, 77, -1, 76, -1, 72, -1, 74, -1, -1, -1];

const retrowave: Station = {
  name: 'RETROWAVE 88.6',
  stepDur: 60 / 112 / 4,
  steps: 128,
  play(v, step, t, out) {
    const d = this.stepDur;
    const s = step % 16;
    const chord = RW_CHORDS[Math.floor(step / 16) % 4];
    if (s % 4 === 0) v.kick(t, out, 0.8);
    if (s === 4 || s === 12) v.snare(t, out, 0.45);
    v.hat(t, out, s % 4 === 2 ? 0.07 : 0.03);
    if (s % 2 === 0) v.bass(t, NOTE(chord.root + (s % 8 === 6 ? 12 : 0)), d * 1.8, out, 0.3);
    v.arp(t, NOTE(chord.tones[RW_ARP[s]] + 12), d * 0.9, out, 0.045);
    if (s === 0) v.pad(t, chord.tones, d * 16, out, 0.045);
    if (step >= 64 && s % 2 === 0) {
      const n = RW_LEAD[((step - 64) / 2) % RW_LEAD.length];
      if (n > 0) v.lead(t, NOTE(n), d * 1.9, out, 0.07);
    }
  },
};

// -------------------------------------------------------------- BASIN BLUES
// 12-bar shuffle in E on a triplet grid (12 steps per bar).
const BLUES_BARS = [40, 40, 40, 40, 45, 45, 40, 40, 47, 45, 40, 47];
const BLUES_WALK = [0, 4, 7, 9];
const BLUES_LICKS = [
  [-1, -1, 3, 5, -1, 5, 7, -1, -1, 10, 7, -1],
  [12, -1, 10, 7, -1, 5, 3, -1, 0, -1, -1, -1],
  [-1, -1, -1, 7, -1, 10, 12, -1, 10, 7, -1, 5],
];

const blues: Station = {
  name: 'BASIN BLUES 94.1',
  stepDur: 60 / 96 / 3,
  steps: 144,
  play(v, step, t, out) {
    const d = this.stepDur;
    const bar = Math.floor(step / 12) % 12;
    const s = step % 12;
    const root = BLUES_BARS[bar];
    const beat = Math.floor(s / 3);
    if (s % 3 === 0) {
      v.softBass(t, NOTE(root - 12 + BLUES_WALK[beat]), d * 2.6, out, 0.36);
      if (beat % 2 === 1) v.brush(t, out, 0.16);
      else v.kick(t, out, 0.4);
    }
    if (s % 3 === 2) v.hat(t, out, 0.035);
    if (s % 3 === 0) v.hat(t, out, 0.02);
    // Comping stabs on the off-beats of the first and third beat.
    if (s === 2 || s === 8) {
      for (const iv of [4, 7, 10]) v.pluck(t, NOTE(root + 12 + iv), d * 1.2, out, 0.045, 0.2);
    }
    const lick = BLUES_LICKS[bar % 4 === 3 ? 2 : bar % 2];
    const n = lick[s];
    if (n >= 0 && bar % 4 !== 0) v.pluck(t, NOTE(52 + n), d * 2.4, out, 0.13, 0.6);
    if (bar % 4 === 0 && s === 0) v.slide(t, NOTE(64 + (root - 40)), NOTE(67 + (root - 40)), d * 10, out, 0.06);
  },
};

// ---------------------------------------------------------------- RADIO LUNA
// Waltz in A minor: guitarrón on one, strummed chords on two and three, twin trumpets.
const LUNA_CHORDS = [
  { root: 45, tones: [57, 60, 64] }, { root: 45, tones: [57, 60, 64] },
  { root: 40, tones: [56, 59, 62] }, { root: 40, tones: [56, 59, 62] },
  { root: 40, tones: [56, 59, 62] }, { root: 40, tones: [56, 59, 62] },
  { root: 45, tones: [57, 60, 64] }, { root: 45, tones: [57, 60, 64] },
  { root: 38, tones: [57, 62, 65] }, { root: 38, tones: [57, 62, 65] },
  { root: 45, tones: [57, 60, 64] }, { root: 45, tones: [57, 60, 64] },
  { root: 40, tones: [56, 59, 62] }, { root: 40, tones: [56, 59, 62] },
  { root: 45, tones: [57, 60, 64] }, { root: 45, tones: [57, 60, 64] },
];
const LUNA_MELODY: number[][] = [
  [69, 72, 76], [76, -1, 72], [71, 74, 76], [80, -1, 76], [77, 76, 74], [71, -1, 68], [69, 72, 76], [81, -1, -1],
  [77, 74, 77], [81, -1, 77], [76, 72, 76], [81, -1, 76], [80, 76, 74], [71, 74, 76], [69, -1, -1], [-1, -1, -1],
];

const luna: Station = {
  name: 'RADIO LUNA 101.3',
  stepDur: 60 / 150 / 2,
  steps: 96,
  play(v, step, t, out) {
    const d = this.stepDur;
    const bar = Math.floor(step / 6) % 16;
    const s = step % 6;
    const chord = LUNA_CHORDS[bar];
    if (s === 0) v.softBass(t, NOTE(chord.root - 12 + (bar % 2 ? 7 : 0)), d * 3, out, 0.4);
    if (s === 2 || s === 4) {
      chord.tones.forEach((n, i) => v.pluck(t + i * 0.012, NOTE(n), d * 1.4, out, 0.06, 0.25));
      v.hat(t, out, 0.02);
    }
    if (s % 2 === 0) {
      const n = LUNA_MELODY[bar][s / 2];
      if (n > 0) {
        const next = LUNA_MELODY[bar][s / 2 + 1];
        const len = d * (next === -1 ? 3.8 : 1.9);
        v.trumpet(t, NOTE(n), len, out, 0.075);
        v.trumpet(t, NOTE(n - (chord.root === 40 ? 4 : 3)), len, out, 0.04);
      }
    }
  },
};

export const STATIONS: readonly Station[] = [retrowave, blues, luna];
