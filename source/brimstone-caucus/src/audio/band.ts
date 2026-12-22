// The music "orchestra": every instrument is a one-shot Patch scheduled at an absolute time.
import { BELL_RATIOS, Patch, mtof, perc, swell } from './synth.ts';
import type { Graph } from './synth.ts';

export type PadKind = 'strings' | 'choir' | 'organ';

// "Ah" vowel: [frequency, Q, level].
const AH: readonly (readonly number[])[] = [[680, 6, 1], [1090, 7, 0.55], [2650, 8, 0.22]];

export class Band {
  private readonly organWave: PeriodicWave;

  constructor(
    private readonly g: Graph,
    private readonly dest: AudioNode,
    private readonly bend: AudioNode | null,
  ) {
    // Drawbar-ish organ: fundamental plus a few footages.
    const real = new Float32Array([0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const imag = new Float32Array([0, 1, 0.55, 0.3, 0.22, 0, 0.1, 0, 0.06]);
    this.organWave = g.ctx.createPeriodicWave(real, imag);
  }

  private patch(pan = 0): Patch {
    return new Patch(this.g, this.dest, 1, pan, this.bend);
  }

  /** Karplus-Strong guitar. `mute` gives a palm-muted chug, `bright` 0..1 sets the twang. */
  pluck(t: number, midi: number, gain: number, bright = 0.6, mute = false, pan = 0, dur = 2.2): void {
    const { buf, rate } = this.g.pluckBuf(midi, bright);
    const p = this.patch(pan);
    const d = mute ? 0.12 : Math.min(dur, buf.duration / rate);
    const eg = p.gain(0);
    eg.gain.setValueAtTime(gain, t);
    eg.gain.setTargetAtTime(0, t + d * 0.55, d * 0.14);
    const body = p.filter('peaking', 220, 0.8, mute ? p.filter('lowpass', 1300, 0.7, eg) : eg);
    body.gain.value = 4;
    p.sample(buf, t, t + d + 0.05, rate, body);
    p.done();
  }

  drone(t: number, midi: number, dur: number, gain: number): void {
    const p = this.patch();
    const eg = p.gain(0);
    swell(eg.gain, t, gain, dur * 0.25, dur * 0.8, dur * 0.35);
    const end = t + dur * 1.15 + 0.1;
    const lp = p.filter('lowpass', 240, 1.2, eg);
    p.lfo(0.13, 90, lp.frequency, t, end);
    const f = mtof(midi);
    p.osc('sawtooth', f, t, end, lp).detune.value = -9;
    p.osc('sawtooth', f * 1.5, t, end, p.gain(0.35, lp)).detune.value = 6;
    p.osc('sawtooth', f * 2, t, end, p.gain(0.5, lp)).detune.value = 11;
    p.osc('sine', f, t, end, p.gain(1.4, eg));
    p.done();
  }

  /** Sustained chord. `trem` > 0 adds bowed tremolo at that rate (Hz). */
  pad(t: number, midis: readonly number[], dur: number, gain: number, kind: PadKind, trem = 0): void {
    const p = this.patch();
    const attack = kind === 'organ' ? 0.07 : Math.min(0.7, dur * 0.3);
    const release = kind === 'organ' ? 0.25 : Math.min(1.2, dur * 0.4);
    const end = t + Math.max(attack, dur) + release + 0.05;
    const eg = p.gain(0);
    swell(eg.gain, t, gain, attack, dur, release);
    let inp: AudioNode = eg;
    if (trem > 0) {
      const tg = p.gain(0.6, eg);
      p.lfo(trem, 0.4, tg.gain, t, end);
      inp = tg;
    }
    const n = Math.max(1, midis.length);
    if (kind === 'organ') {
      const mix = p.gain(0.9 / n, p.filter('lowpass', 2600, 0.5, inp));
      for (const m of midis) p.osc(this.organWave, mtof(m), t, end, mix);
    } else if (kind === 'strings') {
      const mix = p.gain(0.7 / n, p.filter('lowpass', 2300, 0.6, inp));
      for (const m of midis) {
        p.osc('sawtooth', mtof(m), t, end, mix).detune.value = -8;
        p.osc('sawtooth', mtof(m), t, end, mix).detune.value = 9;
      }
    } else {
      // Choir: detuned saws through parallel "ah" formants, shared slow vibrato.
      const bands = AH.map(([f, q, lv]) => p.filter('bandpass', f, q, p.gain(lv * 5, inp)));
      const mix = p.gain(1 / n, bands);
      let vib: GainNode | null = null;
      for (const m of midis) {
        for (const cents of [-11, 10]) {
          const o = p.osc('sawtooth', mtof(m), t, end, mix);
          o.detune.value = cents;
          if (vib) vib.connect(o.detune);
          else vib = p.lfo(4.8, 9, o.detune, t, end);
        }
      }
    }
    p.done();
  }

  /** Short bowed string note for ostinatos. */
  marcato(t: number, midi: number, dur: number, gain: number): void {
    const p = this.patch(-0.15);
    const eg = p.gain(0);
    swell(eg.gain, t, gain, 0.018, dur * 0.6, dur * 0.4);
    const lp = p.filter('lowpass', 1500, 1, eg);
    const end = t + dur + 0.08;
    p.osc('sawtooth', mtof(midi), t, end, lp).detune.value = -6;
    p.osc('sawtooth', mtof(midi), t, end, lp).detune.value = 7;
    p.done();
  }

  bass(t: number, midi: number, dur: number, gain: number): void {
    const p = this.patch();
    const eg = p.gain(0);
    swell(eg.gain, t, gain, 0.008, dur * 0.5, dur * 0.5);
    const lp = p.filter('lowpass', 900, 2, eg);
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.exponentialRampToValueAtTime(220, t + dur);
    const end = t + dur + 0.05;
    const f = mtof(midi);
    p.osc('sawtooth', f, t, end, p.gain(0.6, lp));
    p.osc('triangle', f, t, end, lp);
    p.done();
  }

  /** Out-of-tune upright: three strings that never quite agree. */
  piano(t: number, midi: number, gain: number, dur = 0.4): void {
    const p = this.patch(0.2);
    const eg = p.gain(0);
    perc(eg.gain, t, gain, 0.004, dur);
    const lp = p.filter('lowpass', 4200, 0.7, eg);
    lp.frequency.setValueAtTime(4200, t);
    lp.frequency.exponentialRampToValueAtTime(700, t + dur);
    const end = t + dur + 0.05;
    const f = mtof(midi);
    p.osc('triangle', f, t, end, lp);
    p.osc('sawtooth', f, t, end, p.gain(0.35, lp)).detune.value = 14;
    p.osc('square', f, t, end, p.gain(0.18, lp)).detune.value = -17;
    p.done();
  }

  /** Breathier-than-sine whistle; glides from `from` when given. */
  whistle(t: number, midi: number, dur: number, gain: number, from?: number): void {
    const p = this.patch(-0.1);
    const eg = p.gain(0);
    swell(eg.gain, t, gain, 0.06, dur * 0.75, dur * 0.25);
    const end = t + dur + 0.06;
    const f = mtof(midi);
    const o = p.osc('sine', f, t, end, eg);
    if (from !== undefined) {
      o.frequency.setValueAtTime(mtof(from), t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.07);
    }
    p.lfo(5.6, 14, o.detune, t + 0.12, end);
    p.noise(t, end, p.filter('bandpass', f, 25, p.gain(0.9, eg)));
    p.done();
  }

  brass(t: number, midis: readonly number[], dur: number, gain: number): void {
    const p = this.patch(0.15);
    const eg = p.gain(0);
    swell(eg.gain, t, gain, 0.03, dur * 0.7, dur * 0.3);
    const lp = p.filter('lowpass', 300, 1.5, eg);
    lp.frequency.setValueAtTime(300, t);
    lp.frequency.exponentialRampToValueAtTime(1900, t + 0.05);
    lp.frequency.exponentialRampToValueAtTime(750, t + Math.max(0.12, dur));
    const end = t + dur + 0.06;
    const mix = p.gain(0.8 / Math.max(1, midis.length), lp);
    for (const m of midis) {
      p.osc('sawtooth', mtof(m), t, end, mix).detune.value = -7;
      p.osc('sawtooth', mtof(m), t, end, mix).detune.value = 6;
    }
    p.done();
  }

  kick(t: number, gain: number, f = 52): void {
    const p = this.patch();
    p.tone('sine', f * 3.2, f, t, 0.26, gain);
    p.burst('lowpass', 1800, 300, 0.7, t, 0.025, gain * 0.5);
    p.done();
  }

  tom(t: number, f: number, gain: number, pan = 0): void {
    const p = this.patch(pan);
    p.tone('sine', f * 1.7, f, t, 0.24, gain);
    p.burst('lowpass', f * 5, f * 2, 0.8, t, 0.05, gain * 0.5);
    p.done();
  }

  taiko(t: number, gain: number): void {
    const p = this.patch();
    p.tone('sine', 135, 46, t, 0.55, gain);
    p.burst('lowpass', 520, 140, 0.8, t, 0.16, gain * 0.8);
    p.burst('bandpass', 2300, 2300, 2, t, 0.02, gain * 0.35);
    p.done();
  }

  brush(t: number, gain: number, dur: number): void {
    const p = this.patch(0.25);
    p.burst('bandpass', 4200, 2600, 0.9, t, dur, gain, 0.012);
    p.done();
  }

  clap(t: number, gain: number): void {
    const p = this.patch(-0.2);
    for (let i = 0; i < 3; i++) p.burst('bandpass', 1350, 1100, 1.6, t + i * 0.011, i === 2 ? 0.12 : 0.02, gain);
    p.done();
  }

  stomp(t: number, gain: number): void {
    const p = this.patch();
    p.tone('sine', 95, 44, t, 0.14, gain);
    p.burst('lowpass', 380, 160, 0.7, t, 0.08, gain * 0.8);
    p.done();
  }

  /** One exhaust beat of the locomotive. */
  chug(t: number, gain: number, f: number): void {
    const p = this.patch();
    p.burst('bandpass', f, f * 0.6, 1.3, t, 0.075, gain, 0.008);
    p.burst('lowpass', 220, 110, 0.7, t, 0.06, gain * 0.9, 0.006);
    p.done();
  }

  /** Wheel over a rail joint. */
  clack(t: number, gain: number): void {
    const p = this.patch(0.3);
    p.burst('bandpass', 2700, 2300, 6, t, 0.035, gain * 2);
    p.tone('square', 310, 170, t, 0.03, gain * 0.4);
    p.done();
  }

  /** Telegraph key. */
  blip(t: number, f: number, dur: number, gain: number): void {
    const p = this.patch(-0.35);
    const eg = p.gain(0);
    swell(eg.gain, t, gain, 0.003, dur, 0.012);
    p.osc('square', f, t, t + dur + 0.03, p.filter('bandpass', f, 6, eg));
    p.done();
  }

  bell(t: number, f: number, gain: number, decay: number): void {
    const p = this.patch();
    p.bell(f, BELL_RATIOS, t, decay, gain);
    p.burst('bandpass', f * 3, f * 2, 1.5, t, 0.02, gain * 0.5);
    p.done();
  }

  wind(t: number, dur: number, gain: number, f: number): void {
    const p = this.patch();
    const eg = p.gain(0);
    swell(eg.gain, t, gain, dur * 0.4, dur * 0.5, dur * 0.5);
    const bp = p.filter('bandpass', f, 3.5, eg);
    bp.frequency.setValueAtTime(f, t);
    bp.frequency.linearRampToValueAtTime(f * 1.7, t + dur * 0.5);
    bp.frequency.linearRampToValueAtTime(f * 0.9, t + dur);
    p.noise(t, t + dur + 0.05, bp);
    p.done();
  }

  trainWhistle(t: number, dur: number, gain: number): void {
    const p = this.patch(0.3);
    const eg = p.gain(0);
    swell(eg.gain, t, gain, 0.09, dur * 0.8, dur * 0.3);
    const bp = p.filter('bandpass', 1250, 1.1, eg);
    const end = t + dur * 1.1 + 0.08;
    for (const f of [311, 370, 466]) {
      const o = p.osc('sawtooth', f * 0.97, t, end, p.gain(0.5, bp));
      o.frequency.setValueAtTime(f * 0.97, t);
      o.frequency.linearRampToValueAtTime(f, t + 0.15);
    }
    p.noise(t, end, p.filter('highpass', 3000, 0.5, p.gain(0.12, eg)));
    p.done();
  }
}
