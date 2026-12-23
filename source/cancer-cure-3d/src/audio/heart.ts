/** Soft "lub-dub" body heartbeat, scheduled by the engine's lookahead timer. */
import type { Graph } from './core.ts';
import { clamp, release } from './core.ts';

const HORIZON = 0.35;

export interface Heart {
  set(bpm: number): void;
  tick(now: number): void;
  readonly active: boolean;
}

export function createHeart(g: Graph): Heart {
  const ac = g.ac;
  const lp = ac.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 180;
  const out = ac.createGain();
  out.gain.value = 0;
  lp.connect(out);
  out.connect(g.sfxDry);
  const send = ac.createGain();
  send.gain.value = 0.12;
  out.connect(send);
  send.connect(g.sfxWet);

  let target = 0;
  let bpm = 0;
  let next = 0;
  let voices: { end: number; nodes: AudioNode[] }[] = [];

  const thump = (t: number, f0: number, f1: number, dur: number, peak: number): void => {
    const osc = ac.createOscillator();
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const amp = ac.createGain();
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(peak, t + 0.014);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp);
    amp.connect(lp);
    osc.start(t);
    osc.stop(t + dur + 0.02);
    voices.push({ end: t + dur + 0.1, nodes: [osc, amp] });
  };

  const fade = (to: number, now: number, tc: number): void => {
    out.gain.cancelScheduledValues(now);
    out.gain.setTargetAtTime(to, now, tc);
  };

  return {
    get active() {
      return target > 0 || voices.length > 0;
    },

    set(value) {
      const v = value > 0 ? clamp(value, 20, 220) : 0;
      const now = ac.currentTime;
      if (v > 0 && target === 0) {
        bpm = v;
        next = now + 0.08;
        fade(1, now, 0.2);
      } else if (v === 0 && target > 0) {
        fade(0, now, 0.12);
      }
      target = v;
    },

    tick(now) {
      if (voices.length && voices.some((v) => v.end < now)) {
        voices = voices.filter((v) => {
          if (v.end >= now) return true;
          release(v.nodes);
          return false;
        });
      }
      if (target === 0) return;
      if (next < now) next = now + 0.05;
      while (next < now + HORIZON) {
        const interval = 60 / bpm;
        thump(next, 74, 46, 0.16, 0.5);
        thump(next + Math.min(0.3, interval * 0.36), 92, 56, 0.12, 0.34);
        bpm += (target - bpm) * 0.4; // ease toward the requested tempo, beat by beat
        next += interval;
      }
    },
  };
}
