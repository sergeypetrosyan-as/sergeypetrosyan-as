// Generative scores. Each track is a step callback driven by the look-ahead scheduler in music.ts.
import type { Band } from './band.ts';
import { mtof } from './synth.ts';
import type { Rng } from './synth.ts';
import type { MusicTrack } from './types.ts';

export interface TrackDef {
  bpm: number;
  /** Steps per beat. */
  beat: number;
  /** Steps per bar. */
  steps: number;
  bars: number;
  /** Bar to jump back to after the last one (default 0). */
  loopFrom?: number;
  seed: number;
  /** Schedule everything that starts on this step. `sd` is the step duration in seconds. */
  play(b: Band, bar: number, s: number, t: number, sd: number, r: Rng): void;
}

// Chords are [bass root (midi), ...intervals].
type Ch = readonly number[];
const Dm: Ch = [38, 0, 3, 7];
const Gm: Ch = [43, 0, 3, 7];
const Bb: Ch = [34, 0, 4, 7];
const A: Ch = [33, 0, 4, 7];
const A7: Ch = [33, 0, 4, 7, 10];
const F: Ch = [41, 0, 4, 7];
const C: Ch = [36, 0, 4, 7];
const Eb: Ch = [39, 0, 4, 7];
const Edim: Ch = [40, 0, 3, 6];

/** Close voicing of a chord inside the octave starting at `base`. */
function voicing(ch: Ch, base: number): number[] {
  return ch.slice(1).map((iv) => {
    let n = ch[0] + iv;
    while (n < base) n += 12;
    while (n >= base + 12) n -= 12;
    return n;
  });
}

/** Notes keyed by bar: [step, midi, lengthInSteps?]. */
type Score = Readonly<Record<number, readonly (readonly number[])[]>>;

function each(score: Score, bar: number, s: number, fn: (midi: number, len: number) => void): void {
  const row = score[bar];
  if (!row) return;
  for (const n of row) if (n[0] === s) fn(n[1], n[2] ?? 1);
}

// ---------------------------------------------------------------- menu

const MENU_MOTIF: Score = {
  0: [[0, 38], [2, 45], [3, 50], [4, 51], [6, 50]],
  1: [[0, 45], [2, 46], [4, 45]],
  4: [[0, 38], [1, 41], [2, 45], [4, 49], [6, 50]],
  5: [[0, 51], [2, 50], [4, 46], [6, 45]],
  8: [[0, 31], [2, 46], [3, 50], [4, 55], [6, 53]],
  9: [[0, 51], [2, 50], [4, 49]],
  12: [[0, 33], [1, 37], [2, 40], [4, 45], [6, 46]],
  13: [[0, 45], [2, 41], [4, 38]],
};

function menu(): TrackDef {
  return {
    bpm: 60, beat: 2, steps: 8, bars: 16, seed: 0x5eed01,
    play(b, bar, s, t, sd, r) {
      if (s === 0 && bar % 2 === 0) b.drone(t, 26, sd * 16, 0.2);
      if (s === 0) b.wind(t, sd * 11, 0.05 + r() * 0.05, 280 + r() * 520);
      each(MENU_MOTIF, bar, s, (m) => {
        b.pluck(t, m, 0.5, 0.45, false, -0.15, 3);
        // Occasional ghost harmonic an octave up.
        if (r() < 0.22) b.pluck(t + sd * 0.5, m + 12, 0.14, 0.7, false, 0.3, 1.5);
      });
      if (bar % 4 === 3 && s === 4) {
        b.bell(t, mtof(bar === 15 ? 63 : 62), 0.07, 5);
        if (bar === 15) b.bell(t + sd, mtof(57), 0.05, 4);
      }
      if (bar === 15 && s === 6) b.pluck(t, 26, 0.5, 0.35, false, 0, 3);
    },
  };
}

// ---------------------------------------------------------------- select

const SELECT_CH: readonly Ch[] = [Dm, Dm, Bb, A, Dm, Dm, Gm, A];
const SELECT_OST: readonly number[] = [1, 0, 0.5, 0.6, 0, 0.7, 0, 0.5, 1, 0, 0.5, 0, 0.7, 0, 0.6, 0.5];

function select(): TrackDef {
  return {
    bpm: 96, beat: 4, steps: 16, bars: 8, seed: 0x5eed02,
    play(b, bar, s, t, sd, r) {
      const ch = SELECT_CH[bar];
      const acc = SELECT_OST[s];
      if (acc > 0) {
        const iv = s === 5 || s === 12 ? ch[3] : s === 3 ? ch[2] : 0;
        b.pluck(t, ch[0] + 12 + iv, 0.42 * acc * (0.85 + r() * 0.3), 0.5, true, -0.2);
      }
      if (s === 14 && r() < 0.35) b.pluck(t, ch[0] + 24 + ch[3], 0.2, 0.7, false, 0.3, 0.8);
      // Heartbeat: lub-dub twice a bar.
      if (s === 0 || s === 8) b.kick(t, 0.55, 48);
      if (s === 3 || s === 11) b.kick(t, 0.36, 44);
      if (s === 0 && bar % 2 === 0) b.pad(t, voicing(ch, 57), sd * 32, 0.07, 'strings', 7.5);
      if (s === 0 && bar % 2 === 1) b.pad(t, voicing(ch, 57), sd * 16, 0.045, 'strings', 7.5);
    },
  };
}

// ---------------------------------------------------------------- saloon

const SALOON_CH: readonly Ch[] = [Dm, Dm, Gm, Dm, Bb, A7, Dm, A7, Gm, Dm, Eb, A7, Dm, Bb, A7, Dm];
const BLUES: readonly number[] = [62, 65, 67, 68, 69, 72, 74, 77];

function saloon(): TrackDef {
  let lick = 3;
  return {
    bpm: 108, beat: 3, steps: 12, bars: 16, seed: 0x5eed03,
    play(b, bar, s, t, sd, r) {
      const ch = SALOON_CH[bar];
      const next = SALOON_CH[(bar + 1) % 16][0];
      const stopTime = bar >= 12 && bar < 15;
      // Walking bass, one note per dotted beat, chromatic approach into the next bar.
      if (s % 3 === 0) {
        const walk = [0, ch[2], ch[3], next === ch[0] ? ch[2] : next - ch[0] + (r() < 0.5 ? -1 : 1)];
        b.bass(t, ch[0] + walk[s / 3], sd * 2.6, 0.3);
      } else if (s === 11 && r() < 0.35) {
        b.bass(t, ch[0] + 12, sd * 0.9, 0.2);
      }
      // Honky-tonk comping on the backbeats, with swung pickups.
      const stab = (g: number, len: number): void => {
        for (const m of voicing(ch, 57)) b.piano(t, m, g, len);
      };
      if (stopTime) {
        if (s === 0) stab(0.2, 0.6);
      } else if (s === 3 || s === 9) {
        stab(0.15, 0.3);
      } else if ((s === 5 || s === 11) && r() < 0.5) {
        stab(0.09, 0.18);
      }
      // Right-hand licks: a seeded random walk on the blues scale.
      const lead = (bar >= 8 && bar < 12) || stopTime || bar % 4 === 3;
      if (lead && s % 3 !== 1 && r() < 0.6) {
        lick = Math.max(0, Math.min(BLUES.length - 1, lick + Math.floor(r() * 5) - 2));
        b.piano(t, BLUES[lick], 0.16, 0.32);
        if (r() < 0.3) b.piano(t, BLUES[lick] + 12, 0.08, 0.25);
      }
      // Brushes swing the triplet; stomp on 1 and 3, clap on 2 and 4.
      if (s % 3 === 0) b.brush(t, 0.1, sd * 1.6);
      else if (s % 3 === 2) b.brush(t, 0.07, sd * 0.6);
      if (!stopTime || s === 0) {
        if (s === 0 || s === 6) b.stomp(t, 0.5);
        if (s === 3 || s === 9) b.clap(t, 0.2);
      }
      if (bar === 15 && s >= 6) b.tom(t, 170 - (s - 6) * 14, 0.25 + r() * 0.2, (s - 8) * 0.1);
    },
  };
}

// ---------------------------------------------------------------- mesa

const MESA_CH: readonly Ch[] = [Dm, Dm, F, C, Dm, Dm, Bb, A, Gm, Gm, Dm, Dm, Bb, C, A, A];
const MESA_LEAD: Score = {
  0: [[0, 62], [2, 65], [4, 69], [8, 70], [10, 69], [14, 65]],
  1: [[0, 67], [4, 65], [8, 62], [14, 60]],
  2: [[0, 65], [2, 69], [4, 72], [8, 74], [10, 72], [14, 69]],
  3: [[0, 67], [4, 64], [8, 60], [12, 64]],
  4: [[0, 62], [2, 65], [4, 69], [8, 70], [10, 69], [14, 65]],
  5: [[0, 67], [4, 69], [8, 62]],
  6: [[0, 65], [4, 70], [8, 74], [12, 70]],
  7: [[0, 73], [6, 69], [8, 76], [12, 73]],
};
const MESA_WHISTLE: Score = {
  8: [[0, 79, 8], [8, 77, 4], [12, 74, 4]],
  9: [[0, 74, 6], [6, 70, 10]],
  10: [[0, 69, 4], [4, 74, 4], [8, 77, 8]],
  11: [[0, 76, 4], [4, 74, 12]],
  12: [[0, 77, 8], [8, 74, 4], [12, 70, 4]],
  13: [[0, 76, 8], [8, 72, 8]],
  14: [[0, 73, 14]],
  15: [[0, 69, 8]],
};

function mesa(): TrackDef {
  let prev: number | undefined;
  return {
    bpm: 132, beat: 4, steps: 16, bars: 16, seed: 0x5eed04,
    play(b, bar, s, t, sd, r) {
      const ch = MESA_CH[bar];
      const fill = (bar === 7 || bar === 15) && s >= 8;
      // Galloping toms: da-da-dum on every beat.
      if (fill) {
        if (r() < 0.85) b.tom(t, 190 - (s - 8) * 13, 0.3 + r() * 0.25, (s - 12) * 0.12);
      } else if (s % 4 === 0) {
        b.tom(t, 82, 0.5, -0.2);
      } else if (s % 4 >= 2) {
        b.tom(t, 112, s % 4 === 3 ? 0.34 : 0.26, 0.2);
      }
      if (s % 8 === 0) b.kick(t, 0.5);
      // Bass twang.
      if (s === 0 || s === 8) b.pluck(t, ch[0], 0.5, 0.75, false, 0, 1.2);
      else if (s === 6) b.pluck(t, ch[0] + ch[3], 0.35, 0.75, false, 0, 0.6);
      else if (s === 14 && r() < 0.6) b.pluck(t, ch[0] + 12, 0.3, 0.75, false, 0, 0.5);
      if (bar < 8) {
        each(MESA_LEAD, bar, s, (m) => {
          b.pluck(t, m, 0.42, 0.95, false, 0.2, 1.6);
          if (r() < 0.18) b.pluck(t + sd, m + (r() < 0.5 ? 12 : 7), 0.16, 0.95, false, 0.35, 0.6);
        });
      } else {
        // Strummed chords under the whistle.
        if (s === 0 || s === 8 || (s === 11 && r() < 0.5)) {
          voicing(ch, 57).forEach((m, i) => b.pluck(t + i * 0.014, m, 0.2, 0.85, false, 0.25, 1.2));
        }
        each(MESA_WHISTLE, bar, s, (m, len) => {
          b.whistle(t, m, sd * len, 0.13, prev);
          prev = m;
        });
      }
      if (s === 0 && bar >= 4) b.pad(t, voicing(ch, 55), sd * 16, 0.085, 'choir');
      if (s === 0 && (bar === 0 || bar === 8)) b.bell(t, mtof(62), 0.13, 4.5);
      if (s === 0 && bar >= 14) b.bell(t, mtof(57), 0.11, 4);
    },
  };
}

// ---------------------------------------------------------------- chapel

const CHAPEL_CH: readonly Ch[] = [
  Dm, Dm, Bb, Bb, Gm, Gm, A, A,
  F, F, Edim, Edim, Dm, Dm, A, A,
  Eb, Eb, Dm, Dm, Gm, A, Dm, Dm,
];

function chapel(): TrackDef {
  return {
    bpm: 104, beat: 2, steps: 6, bars: 24, seed: 0x5eed05,
    play(b, bar, s, t, sd, r) {
      const ch = CHAPEL_CH[bar];
      const section = Math.floor(bar / 8);
      // Organ (and later choir) re-strike only when the harmony moves or every other bar.
      if (s === 0 && (bar % 2 === 0 || CHAPEL_CH[bar - 1] !== ch)) {
        const two = bar % 2 === 0 && CHAPEL_CH[bar + 1] === ch;
        const dur = sd * (two ? 12 : 6);
        b.pad(t, [section === 0 ? 26 : ch[0] - 12, ch[0], ...voicing(ch, 50)], dur, 0.16, 'organ');
        if (section > 0) b.pad(t, voicing(ch, 60), dur, 0.07, 'choir');
      }
      // Slow taiko.
      if (s === 0) b.taiko(t, 0.8);
      else if (bar % 2 === 1 && s >= 4) b.taiko(t, s === 4 ? 0.32 : 0.45);
      else if (section === 2 && s === 2) b.taiko(t, 0.3);
      else if (s === 3 && r() < 0.18) b.taiko(t, 0.22);
      // Low string ostinato; rests for the first two bars so the loop breathes.
      if (bar >= 2) {
        const pat = [0, ch[3], 12, ch[3], ch[2], ch[3]];
        b.marcato(t, ch[0] + pat[s], sd * 0.85, s === 0 ? 0.15 : 0.1);
      }
      // Dissonant bell clusters: a minor second or tritone rubbing against D.
      if (s === 0 && bar % (section === 2 ? 2 : 4) === 0) {
        b.bell(t, mtof(74), 0.1, 5);
        b.bell(t + sd * 0.5, mtof(74 + (r() < 0.5 ? 1 : 6)), 0.07, 4);
      }
    },
  };
}

// ---------------------------------------------------------------- depot

const DEPOT_CH: readonly Ch[] = [Dm, Dm, Dm, F, Dm, Dm, Bb, A, Gm, Gm, Bb, Bb, Eb, Eb, A, A];
const STABS: readonly (readonly number[])[] = [[0, 6, 12], [0, 3, 10], [0, 4, 6, 12, 14]];

function depot(): TrackDef {
  let morse = 0;
  return {
    bpm: 126, beat: 4, steps: 16, bars: 16, seed: 0x5eed06,
    play(b, bar, s, t, sd, r) {
      const ch = DEPOT_CH[bar];
      // The locomotive is the drum kit.
      const acc = [1, 0.35, 0.6, 0.35][s % 4];
      b.chug(t, 0.3 * acc * (0.85 + r() * 0.3), s % 4 === 0 ? 520 : 900 + r() * 300);
      if (s % 8 >= 6) b.clack(t, 0.09);
      if (bar >= 4 && s % 8 === 0) b.kick(t, 0.5);
      if (s % 2 === 0) b.bass(t, ch[0] + (s % 8 === 6 && r() < 0.25 ? 12 : 0), sd * 1.6, 0.22);
      // Low brass stabs.
      const stabs = STABS[bar >= 8 ? 2 : bar % 2];
      if (bar === 14) {
        if (s === 0) b.brass(t, voicing(ch, 45), sd * 12, 0.17);
      } else if (stabs.includes(s)) {
        b.brass(t, voicing(ch, 45), sd * 1.5, s === 0 ? 0.17 : 0.13);
      }
      // Anxious tremolo strings, with a rubbing Eb in the second half.
      if (s === 0 && bar % 2 === 0) {
        const notes = voicing(ch, 69);
        if (bar >= 8) notes.push(75);
        b.pad(t, notes, sd * 32, 0.05, 'strings', 9);
      }
      // Telegraph chatter: a fresh seeded bit pattern every active bar.
      if (s === 0) morse = bar % 4 >= 2 ? Math.floor(r() * 65536) & 0xb6db : 0;
      if ((morse >> s) & 1) b.blip(t, 1760, sd * ((morse >> ((s + 5) % 16)) & 1 ? 0.75 : 0.35), 0.05);
      if (bar === 15 && s === 8) b.trainWhistle(t, sd * 8, 0.1);
      if (bar === 7 && s === 12) b.trainWhistle(t, sd * 3, 0.07);
    },
  };
}

// ---------------------------------------------------------------- victory

const FANFARE: Score = {
  0: [[0, 62, 2], [2, 62, 1], [3, 62, 1], [4, 69, 4]],
  1: [[0, 70, 2], [2, 69, 1], [3, 67, 1], [4, 69, 4]],
  2: [[0, 74, 3], [3, 72, 1], [4, 70, 2], [6, 73, 2]],
  3: [[0, 74, 8]],
};
// Harmony under the fanfare: [step, ...midis].
const FANFARE_CH: Readonly<Record<number, readonly (readonly number[])[]>> = {
  0: [[0, 50, 53, 57]],
  1: [[0, 46, 50, 53], [4, 45, 49, 52]],
  2: [[0, 43, 46, 50], [6, 45, 49, 55]],
  3: [[0, 38, 45, 50, 54]],
};
const HELD: readonly (readonly number[])[] = [[50, 57, 62, 65], [46, 55, 58, 63]];

function victory(): TrackDef {
  return {
    bpm: 90, beat: 2, steps: 8, bars: 8, loopFrom: 4, seed: 0x5eed07,
    play(b, bar, s, t, sd, r) {
      if (bar < 4) {
        each(FANFARE, bar, s, (m, len) => b.brass(t, [m, m - 12], sd * len * 0.92, 0.2));
        for (const c of FANFARE_CH[bar]) if (c[0] === s) b.brass(t, c.slice(1), sd * (bar === 3 ? 8 : 3.6), 0.15);
        if (s === 0 || (s === 4 && bar < 3) || (bar === 2 && s >= 6)) b.taiko(t, bar === 3 ? 1 : s === 0 ? 0.7 : 0.4);
        // The major resolution is soured by a bell a semitone above the tonic.
        if (bar === 3 && s === 0) b.bell(t, mtof(62), 0.14, 5);
        if (bar === 3 && s === 4) b.bell(t, mtof(63), 0.07, 5);
        return;
      }
      // Held loop: D minor sinking into an uneasy Eb colour.
      const notes = HELD[bar < 6 ? 0 : 1];
      if (s === 0 && bar % 2 === 0) {
        b.pad(t, notes, sd * 16, 0.09, 'strings');
        b.pad(t, notes.map((m) => m + 12), sd * 16, 0.05, 'choir');
        b.drone(t, bar < 6 ? 26 : 22, sd * 14, 0.12);
      }
      if (s % 2 === 0 && r() < 0.8) b.pluck(t, notes[Math.floor(r() * notes.length)] + 12, 0.16, 0.6, false, r() - 0.5, 2);
      if (bar === 4 && s === 0) b.taiko(t, 0.45);
      if (bar === 6 && s === 4) b.bell(t, mtof(75), 0.05, 5);
    },
  };
}

export const TRACKS: Readonly<Record<Exclude<MusicTrack, 'none'>, () => TrackDef>> = {
  menu, select, victory, saloon, mesa, chapel, depot,
};
