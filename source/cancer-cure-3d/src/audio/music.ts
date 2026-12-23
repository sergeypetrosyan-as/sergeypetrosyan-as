/** Generative looping score. Notes are scheduled a little ahead of the clock by the engine's lookahead timer. */
import type { MusicTrack } from './types.ts';
import type { Graph } from './core.ts';
import { mtof, release, stopAll } from './core.ts';

const FADE = 2;
const HORIZON = 1;
/** Ornaments (bells, plucks, pulses) are skipped above this many live oscillators; pads always play. */
const SOFT_CAP = 20;

type LiveTrack = Exclude<MusicTrack, 'none'>;

interface Voice { end: number; srcs: AudioScheduledSourceNode[]; nodes: AudioNode[] }

interface Track {
  def: TrackDef;
  dry: GainNode;
  wet: GainNode;
  voices: Voice[];
  step: number;
  next: number;
  /** 0 while alive; otherwise the time at which the faded-out track is torn down. */
  killAt: number;
}

interface ChordOpts { type?: OscillatorType; cutoff?: number; attack?: number; release?: number; wet?: number }
interface NoteOpts {
  f: number; peak: number; dur: number;
  type?: OscillatorType; f1?: number; attack?: number; cutoff?: number; wet?: number; dry?: number;
  /** Slow linear rise and fall instead of a struck decay. */
  swell?: boolean;
}
interface DroneOpts {
  f: number; peak: number; swell: number;
  type?: OscillatorType; cutoff?: number; wet?: number; lfoRate?: number; lfoDepth?: number;
}

interface Kit {
  chord(t: number, midi: readonly number[], dur: number, peak: number, o?: ChordOpts): void;
  note(t: number, o: NoteOpts): void;
  bell(t: number, f: number, peak: number, dur: number, wet?: number): void;
  drone(t: number, o: DroneOpts): void;
}

interface TrackDef {
  stepDur: number;
  init?(k: Kit, t: number): void;
  step(k: Kit, i: number, t: number): void;
}

const rnd = Math.random;
const pick = <T>(a: readonly T[]): T => a[Math.floor(rnd() * a.length)] as T;
const at = <T>(a: readonly T[], i: number): T => a[((i % a.length) + a.length) % a.length] as T;

/* ------------------------------------------------------------------ tracks */

const MENU_CHORDS = [[50, 57, 66, 68], [52, 59, 64, 68], [47, 54, 62, 66], [45, 57, 61, 68]] as const;
const MENU_BELLS = [74, 76, 78, 80, 81, 83, 85, 86, 90] as const; // D lydian

const INTRO_CHORDS = [[50, 57, 62, 65], [48, 57, 62, 64], [46, 53, 62, 65], [43, 55, 58, 62], [45, 52, 61, 64]] as const;

const EXPLORE_CHORDS = [[48, 55, 64, 71], [45, 55, 60, 71], [41, 57, 60, 64], [43, 55, 62, 64]] as const;
const EXPLORE_ARPS = [[72, 76, 79, 83, 86], [69, 72, 76, 79, 83], [69, 72, 76, 77, 81], [67, 71, 74, 76, 79]] as const;
const EXPLORE_ORDER = [0, 2, 1, 3, 2, 4, 3, 1] as const;

const TENSION_CHORDS = [[48, 55, 62, 63], [44, 55, 60, 63], [41, 56, 60, 62], [43, 53, 59, 68]] as const;
const TENSION_PULSES = new Set([0, 5, 8, 15, 19, 26]);
const TENSION_SHIMMER = [[987.8, 1046.5], [1244.5, 1318.5], [740, 784]] as const;

const HOPE_CHORDS = [[38, 57, 62, 66], [49, 57, 64, 69], [47, 59, 62, 66], [43, 59, 62, 67]] as const;
const HOPE_MOTIFS = [[74, 76, 78, 81], [73, 76, 78, 81], [74, 78, 81, 83], [74, 79, 83, 86]] as const;

const DEFS: Record<LiveTrack, TrackDef> = {
  // Calm, wondrous: slow D-lydian pads and sparse glass bells.
  menu: {
    stepDur: 1,
    step(k, i, t) {
      if (i % 8 === 0) {
        k.chord(t, at(MENU_CHORDS, i / 8), 11.5, 0.05, { cutoff: 950, attack: 4, release: 4.5, wet: 0.6 });
      }
      if (rnd() < 0.3) k.bell(t + rnd() * 0.6, mtof(pick(MENU_BELLS)), 0.045, 3, 0.9);
    },
  },

  // Cinematic descent: swelling sub drone, slowly opening pad, distant pulses.
  intro: {
    stepDur: 1,
    init(k, t) {
      k.drone(t, { f: 36.71, peak: 0.3, swell: 14, lfoRate: 0.06, lfoDepth: 0.08 });
      k.drone(t, { f: 55, peak: 0.12, swell: 20 });
      k.drone(t, { type: 'triangle', f: 73.42, peak: 0.07, swell: 10, cutoff: 300, wet: 0.4 });
    },
    step(k, i, t) {
      if (i % 8 === 0) {
        const n = i / 8;
        k.chord(t, at(INTRO_CHORDS, n), 11, 0.05, {
          cutoff: 480 + Math.min(n, 6) * 130, attack: 4, release: 4, wet: 0.7,
        });
      }
      if (i % 4 === 2) {
        k.note(t, { f: i % 8 === 2 ? 146.83 : 110, peak: 0.05, dur: 1.3, attack: 0.012, wet: 1, dry: 0.25 });
      }
      if (i % 16 === 8) k.note(t, { f: 587.33, f1: 880, peak: 0.014, dur: 10, swell: true, wet: 1, dry: 0.3 });
    },
  },

  // Ambient, curious, liquid: warm pad with soft filtered plucks.
  explore: {
    stepDur: 0.28,
    step(k, i, t) {
      const c = Math.floor(i / 32);
      if (i % 32 === 0) {
        k.chord(t, at(EXPLORE_CHORDS, c), 12.5, 0.07, {
          type: 'triangle', cutoff: 1300, attack: 3.5, release: 4, wet: 0.5,
        });
      }
      if (i % 4 === 0 || rnd() < 0.5) {
        const arp = at(EXPLORE_ARPS, c);
        k.note(t, {
          type: 'triangle', f: mtof(at(arp, at(EXPLORE_ORDER, i))), peak: 0.06, dur: 0.9, cutoff: 850, wet: 0.8,
        });
      }
      if (rnd() < 0.05) {
        const f = 1400 + rnd() * 900;
        k.note(t + 0.1, { f, f1: f * 0.5, peak: 0.022, dur: 0.16, wet: 1, dry: 0.4 });
      }
    },
  },

  // Tumour scenes: dark minor drone, irregular low pulses, a dissonant shimmer. Unsettling, not horror.
  tension: {
    stepDur: 0.5,
    init(k, t) {
      k.drone(t, { type: 'sawtooth', f: 65.41, peak: 0.1, swell: 4, cutoff: 180, lfoRate: 0.09, lfoDepth: 0.03, wet: 0.3 });
      k.drone(t, { f: 32.7, peak: 0.22, swell: 5 });
    },
    step(k, i, t) {
      if (i % 24 === 0) {
        k.chord(t, at(TENSION_CHORDS, i / 24), 15, 0.04, { cutoff: 520, attack: 5, release: 5, wet: 0.6 });
      }
      if (TENSION_PULSES.has(i % 32) || rnd() < 0.06) {
        k.note(t, { f: 62, f1: 40, peak: 0.2, dur: 0.5, attack: 0.015, wet: 0.3 });
      }
      if (i % 16 === 6) {
        for (const f of at(TENSION_SHIMMER, Math.floor(i / 16))) {
          k.note(t, { f, peak: 0.011, dur: 7, swell: true, wet: 1, dry: 0.4 });
        }
      }
    },
  },

  // Treatment working: bright major pads and a gentle rising motif.
  hope: {
    stepDur: 0.5,
    step(k, i, t) {
      const c = Math.floor(i / 16);
      if (i % 16 === 0) {
        k.chord(t, at(HOPE_CHORDS, c), 11, 0.05, { cutoff: 1350, attack: 3, release: 4, wet: 0.55 });
      }
      const s = i % 16;
      if (s >= 2 && s <= 8 && s % 2 === 0) {
        k.bell(t, mtof(at(at(HOPE_MOTIFS, c), s / 2 - 1)), 0.055, 1.8, 0.7);
      }
    },
  },
};

/* ------------------------------------------------------------------ engine */

export interface Music {
  set(track: MusicTrack): void;
  tick(now: number): void;
  readonly active: boolean;
}

export function createMusic(g: Graph): Music {
  const ac = g.ac;
  let tracks: Track[] = [];
  let current: Track | null = null;
  let currentName: MusicTrack = 'none';

  const oscCount = (): number => {
    let n = 0;
    for (const tr of tracks) for (const v of tr.voices) n += v.srcs.length;
    return n;
  };

  /** Connects a voice's output to the track's dry and reverb sends. */
  const route = (tr: Track, out: AudioNode, nodes: AudioNode[], wet = 0, dry = 1): void => {
    if (dry === 1) {
      out.connect(tr.dry);
    } else if (dry > 0) {
      const d = ac.createGain();
      d.gain.value = dry;
      out.connect(d);
      d.connect(tr.dry);
      nodes.push(d);
    }
    if (wet > 0) {
      const w = ac.createGain();
      w.gain.value = wet;
      out.connect(w);
      w.connect(tr.wet);
      nodes.push(w);
    }
  };

  const makeKit = (tr: Track): Kit => {
    const note = (t: number, o: NoteOpts, force = false): void => {
      if (!force && oscCount() >= SOFT_CAP) return;
      const osc = ac.createOscillator();
      osc.type = o.type ?? 'sine';
      osc.frequency.setValueAtTime(o.f, t);
      if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, t + o.dur);
      const amp = ac.createGain();
      amp.gain.setValueAtTime(0, t);
      if (o.swell) {
        amp.gain.linearRampToValueAtTime(o.peak, t + o.dur * 0.5);
        amp.gain.linearRampToValueAtTime(0, t + o.dur);
      } else {
        amp.gain.linearRampToValueAtTime(o.peak, t + Math.min(o.attack ?? 0.006, o.dur * 0.5));
        amp.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
      }
      const nodes: AudioNode[] = [osc, amp];
      if (o.cutoff) {
        const f = ac.createBiquadFilter();
        f.type = 'lowpass';
        f.Q.value = 1.2;
        f.frequency.setValueAtTime(o.cutoff * 3, t);
        f.frequency.exponentialRampToValueAtTime(o.cutoff, t + 0.25);
        osc.connect(f);
        f.connect(amp);
        nodes.push(f);
      } else {
        osc.connect(amp);
      }
      route(tr, amp, nodes, o.wet, o.dry);
      osc.start(t);
      osc.stop(t + o.dur + 0.03);
      tr.voices.push({ end: t + o.dur + 0.1, srcs: [osc], nodes });
    };

    return {
      note,

      bell(t, f, peak, dur, wet = 0.7) {
        if (oscCount() >= SOFT_CAP - 1) return;
        note(t, { f, peak, dur, wet, attack: 0.004 }, true);
        note(t, { f: f * 2.76, peak: peak * 0.22, dur: dur * 0.35, wet, attack: 0.003 }, true);
      },

      chord(t, midi, dur, peak, o = {}) {
        const attack = Math.min(o.attack ?? 3, dur * 0.45);
        const rel = Math.min(o.release ?? 3, dur * 0.45);
        const cutoff = o.cutoff ?? 900;
        const filter = ac.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.value = 0.4;
        filter.frequency.setValueAtTime(cutoff * 0.55, t);
        filter.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.5);
        filter.frequency.linearRampToValueAtTime(cutoff * 0.6, t + dur);
        const amp = ac.createGain();
        amp.gain.setValueAtTime(0, t);
        amp.gain.linearRampToValueAtTime(peak, t + attack);
        amp.gain.setValueAtTime(peak, t + dur - rel);
        amp.gain.linearRampToValueAtTime(0, t + dur);
        filter.connect(amp);
        const srcs: OscillatorNode[] = [];
        midi.forEach((m, n) => {
          const osc = ac.createOscillator();
          osc.type = o.type ?? 'sawtooth';
          osc.frequency.value = mtof(m);
          osc.detune.value = (n % 2 ? -6 : 6) + (rnd() * 4 - 2);
          osc.connect(filter);
          osc.start(t);
          osc.stop(t + dur + 0.05);
          srcs.push(osc);
        });
        const nodes: AudioNode[] = [...srcs, filter, amp];
        route(tr, amp, nodes, o.wet);
        tr.voices.push({ end: t + dur + 0.15, srcs, nodes });
      },

      drone(t, o) {
        const osc = ac.createOscillator();
        osc.type = o.type ?? 'sine';
        osc.frequency.value = o.f;
        const amp = ac.createGain();
        amp.gain.setValueAtTime(0, t);
        amp.gain.linearRampToValueAtTime(o.peak, t + o.swell);
        const srcs: AudioScheduledSourceNode[] = [osc];
        const nodes: AudioNode[] = [osc, amp];
        if (o.cutoff) {
          const f = ac.createBiquadFilter();
          f.type = 'lowpass';
          f.frequency.value = o.cutoff;
          osc.connect(f);
          f.connect(amp);
          nodes.push(f);
        } else {
          osc.connect(amp);
        }
        if (o.lfoRate && o.lfoDepth) {
          const lfo = ac.createOscillator();
          lfo.frequency.value = o.lfoRate;
          const depth = ac.createGain();
          depth.gain.value = o.lfoDepth;
          lfo.connect(depth);
          depth.connect(amp.gain);
          lfo.start(t);
          srcs.push(lfo);
          nodes.push(lfo, depth);
        }
        route(tr, amp, nodes, o.wet);
        osc.start(t);
        tr.voices.push({ end: Infinity, srcs, nodes });
      },
    };
  };

  const kill = (tr: Track): void => {
    for (const v of tr.voices) {
      stopAll(v.srcs);
      release(v.nodes);
    }
    tr.voices = [];
    release([tr.dry, tr.wet]);
  };

  const fadeOut = (tr: Track, now: number): void => {
    for (const p of [tr.dry.gain, tr.wet.gain]) {
      const v = p.value;
      p.cancelScheduledValues(now);
      p.setValueAtTime(v, now);
      p.linearRampToValueAtTime(0, now + FADE);
    }
    tr.killAt = now + FADE + 0.1;
  };

  const schedule = (now: number): void => {
    const tr = current;
    if (!tr) return;
    if (tr.next < now) tr.next = now + 0.05; // the timer stalled (hidden tab): resume from here
    const kit = makeKit(tr);
    while (tr.next < now + HORIZON) {
      tr.def.step(kit, tr.step, tr.next);
      tr.step++;
      tr.next += tr.def.stepDur;
    }
  };

  return {
    get active() {
      return tracks.length > 0;
    },

    set(name) {
      if (name === currentName) return;
      const now = ac.currentTime;
      if (current) fadeOut(current, now);
      current = null;
      currentName = name;
      if (name === 'none') return;

      const dry = ac.createGain();
      const wet = ac.createGain();
      for (const n of [dry, wet]) {
        n.gain.setValueAtTime(0, now);
        n.gain.linearRampToValueAtTime(1, now + FADE);
      }
      dry.connect(g.musicDry);
      wet.connect(g.musicWet);
      const tr: Track = { def: DEFS[name], dry, wet, voices: [], step: 0, next: now + 0.06, killAt: 0 };
      tracks.push(tr);
      current = tr;
      tr.def.init?.(makeKit(tr), tr.next);
      schedule(now);
    },

    tick(now) {
      for (const tr of tracks) {
        if (tr.killAt && now >= tr.killAt) {
          kill(tr);
          continue;
        }
        if (tr.voices.some((v) => v.end < now)) {
          tr.voices = tr.voices.filter((v) => {
            if (v.end >= now) return true;
            release(v.nodes);
            return false;
          });
        }
      }
      tracks = tracks.filter((tr) => !(tr.killAt && now >= tr.killAt));
      schedule(now);
    },
  };
}
