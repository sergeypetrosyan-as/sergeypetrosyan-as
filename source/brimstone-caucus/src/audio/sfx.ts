// One-shot synthesized sound effects. Every recipe gets a Patch, a start time,
// a pitch multiplier `k` (already slightly randomised) and a random source.
import { BELL_RATIOS, Patch, swell } from './synth.ts';
import type { Dest, Graph } from './synth.ts';
import type { SfxName, SfxOptions } from './types.ts';

type R = () => number;
type Recipe = (p: Patch, t: number, k: number, r: R) => void;

const MAX_VOICES = 24;

// Vowel formant sets (F1, F2, F3).
const V_AH = [760, 1180, 2600];
const V_UH = [600, 1000, 2500];
const V_EH = [560, 1750, 2500];
const V_OH = [420, 800, 2400];
const V_AA = [850, 1400, 2700];
const F_Q = [7, 9, 10];
const F_LV = [1, 0.5, 0.22];

interface VoiceOpts {
  attack?: number;
  breath?: number;
  /** Vibrato depth in cents. */
  vib?: number;
  dest?: Dest;
}

/**
 * Formant voice: glottal saw -> parallel band-pass formants gliding from `fa` to `fb`.
 * `f` is the pitch contour: [start, end] or [start, peak, end].
 */
function voice(p: Patch, t: number, dur: number, f: number[], fa: number[], fb: number[], peak: number, o: VoiceOpts = {}): void {
  const end = t + dur + 0.05;
  const eg = p.gain(0, o.dest);
  swell(eg.gain, t, peak * 4, o.attack ?? 0.015, dur * 0.55, dur * 0.45);
  const bands = fa.map((fq, i) => {
    const bp = p.filter('bandpass', fq, F_Q[i], p.gain(F_LV[i], eg));
    bp.frequency.setValueAtTime(fq, t);
    bp.frequency.linearRampToValueAtTime(fb[i], t + dur);
    return bp;
  });
  const tilt = p.filter('lowpass', 3600, 0.5, bands);
  const osc = p.osc('sawtooth', f[0], t, end, tilt);
  osc.frequency.setValueAtTime(f[0], t);
  if (f.length > 2) osc.frequency.linearRampToValueAtTime(f[1], t + dur * 0.3);
  osc.frequency.linearRampToValueAtTime(f[f.length - 1], t + dur);
  // A touch of roughness: an octave-down square under the saw.
  p.osc('square', f[0] / 2, t, end, p.gain(0.15, tilt)).frequency.linearRampToValueAtTime(f[f.length - 1] / 2, t + dur);
  if (o.vib) p.lfo(6.2, o.vib, osc.detune, t, end);
  if (o.breath) p.noise(t, end, p.gain(o.breath, bands));
}

/** Noise shaped by a random amplitude curve: dense = rumble, sparse = crackle. */
function grain(p: Patch, r: R, t: number, dur: number, peak: number, ftype: BiquadFilterType, freq: number, q: number, density: number, res: number, dest?: Dest): BiquadFilterNode {
  const n = Math.max(4, Math.ceil(dur * res));
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) c[i] = (r() < density ? 0.3 + 0.7 * r() : 0.03) * Math.pow(1 - i / n, 1.5) * peak;
  c[n - 1] = 0;
  const g = p.gain(0, dest);
  g.gain.setValueCurveAtTime(c, t, dur);
  const f = p.filter(ftype, freq, q, g);
  p.noise(t, t + dur + 0.02, f);
  return f;
}

/** Noise swell that rises exponentially and cuts off (a "reversed" cymbal). */
function reverse(p: Patch, t: number, dur: number, peak: number, freq: number): void {
  const g = p.gain(0);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + dur);
  g.gain.linearRampToValueAtTime(0, t + dur + 0.03);
  p.noise(t, t + dur + 0.05, p.filter('highpass', freq, 0.7, g));
}

function pings(p: Patch, r: R, t: number, freqs: number[], gap: number, decay: number, peak: number): void {
  let at = t;
  for (const f of freqs) {
    p.tone('sine', f, f, at, decay, peak, 0.001);
    p.tone('sine', f * 1.51, f * 1.51, at, decay * 0.6, peak * 0.5, 0.001);
    at += gap * (0.6 + 0.8 * r());
  }
}

const SFX: Record<SfxName, Recipe> = {
  // ---- UI: small wooden ticks
  uiMove(p, t, k) {
    p.tone('sine', 1150 * k, 720 * k, t, 0.035, 0.22, 0.001);
    p.burst('bandpass', 2600, 2000, 3, t, 0.015, 0.18, 0.001);
  },
  uiSelect(p, t, k, r) {
    p.tone('sine', 820 * k, 520 * k, t, 0.05, 0.3, 0.001);
    p.burst('bandpass', 1900, 1500, 3, t, 0.02, 0.22, 0.001);
    pings(p, r, t + 0.03, [3300 * k, 4350 * k, 5600 * k, 4900 * k], 0.028, 0.14, 0.045); // spur jingle
  },
  uiBack(p, t, k) {
    p.tone('triangle', 620 * k, 300 * k, t, 0.07, 0.25, 0.001);
    p.burst('lowpass', 1200, 500, 1, t, 0.03, 0.15, 0.001);
  },
  uiLock(p, t, k) {
    p.tone('sine', 150 * k, 58 * k, t, 0.2, 0.75);
    p.burst('lowpass', 900, 250, 0.8, t, 0.06, 0.5);
    p.tone('sine', 480 * k, 330 * k, t, 0.05, 0.3, 0.001);
    p.bell(1750 * k, [1, 1.47, 2.3], t, 0.22, 0.06);
    p.send(0.25);
  },

  // ---- movement
  whooshLight(p, t, k) {
    p.burst('bandpass', 900 * k, 3400 * k, 1.3, t, 0.11, 0.4, 0.06);
  },
  whooshHeavy(p, t, k) {
    p.burst('bandpass', 280 * k, 1500 * k, 1, t, 0.2, 0.6, 0.12);
    p.burst('lowpass', 180 * k, 420 * k, 0.7, t, 0.2, 0.45, 0.1);
  },
  step(p, t, k) {
    p.burst('lowpass', 750 * k, 300, 0.8, t, 0.05, 0.3);
    p.tone('sine', 95 * k, 60, t, 0.05, 0.3);
    p.tone('sine', 5200 * k, 5200 * k, t + 0.012, 0.04, 0.025, 0.001); // spur
  },
  dash(p, t, k) {
    p.burst('bandpass', 1500 * k, 380 * k, 1.1, t, 0.2, 0.45, 0.02);
    p.burst('highpass', 3800, 2400, 0.7, t, 0.09, 0.15, 0.01);
  },
  land(p, t, k) {
    p.tone('sine', 115 * k, 40, t, 0.22, 0.9);
    p.burst('lowpass', 420, 140, 0.8, t, 0.16, 0.7);
    p.burst('bandpass', 2400, 1500, 0.8, t, 0.28, 0.12, 0.03); // dust
  },
  launch(p, t, k) {
    p.tone('sine', 110 * k, 50, t, 0.12, 0.7);
    p.tone('sine', 160 * k, 640 * k, t, 0.26, 0.25, 0.03);
    p.burst('bandpass', 500 * k, 3200 * k, 1.2, t, 0.26, 0.4, 0.05);
  },
  grab(p, t, k) {
    p.burst('bandpass', 620 * k, 420 * k, 1.4, t, 0.09, 0.6, 0.004);
    p.tone('sine', 185 * k, 120 * k, t, 0.08, 0.45);
    p.burst('highpass', 2800, 2200, 0.7, t + 0.025, 0.05, 0.18, 0.004); // cloth
  },
  throw(p, t, k) {
    p.burst('bandpass', 380 * k, 2300 * k, 1.1, t, 0.14, 0.55, 0.16);
    p.tone('sine', 125 * k, 62 * k, t + 0.04, 0.14, 0.5);
    p.burst('highpass', 3000, 5000, 0.7, t + 0.1, 0.12, 0.12, 0.05);
  },

  // ---- impacts
  hitLight(p, t, k) {
    p.burst('bandpass', 1900 * k, 1300 * k, 0.9, t, 0.065, 0.7, 0.001);
    p.tone('sine', 230 * k, 88 * k, t, 0.09, 0.7, 0.001);
  },
  hitHeavy(p, t, k) {
    const crunch = p.shaper(6, p.gain(0.5));
    p.burst('bandpass', 950 * k, 500 * k, 0.8, t, 0.15, 0.9, 0.001);
    p.tone('sine', 170 * k, 42 * k, t, 0.24, 1, 0.001);
    p.burst('highpass', 3200, 2600, 0.7, t, 0.022, 0.8, 0.001, crunch);
    p.tone('square', 95 * k, 40 * k, t, 0.07, 0.5, 0.001, crunch);
    p.send(0.15);
  },
  hitBlock(p, t, k) {
    p.tone('sine', 135 * k, 70 * k, t, 0.1, 0.55);
    p.burst('lowpass', 520, 260, 0.9, t, 0.06, 0.55);
    p.bell(1480 * k, [1, 1.46, 2.27], t, 0.2, 0.09);
  },
  parry(p, t, k) {
    p.bell(1240 * k, [1, 1.48, 2.09, 2.77, 3.6, 4.9], t, 0.7, 0.22);
    p.burst('highpass', 5000, 7000, 0.7, t, 0.03, 0.4, 0.001);
    reverse(p, t + 0.02, 0.26, 0.2, 4500);
    p.send(0.4);
  },
  ko(p, t, k, r) {
    p.tone('sine', 95 * k, 24, t, 1.5, 1, 0.004);
    p.burst('lowpass', 420, 60, 0.8, t, 0.9, 1, 0.004);
    p.burst('highpass', 2500, 2000, 0.7, t, 0.05, 0.5, 0.001);
    const lp = p.filter('lowpass', 1400, 1, p.gain(0.9));
    p.tone('sawtooth', 440 * k, 55 * k, t, 1.7, 0.22, 0.02, lp); // falling wail
    grain(p, r, t + 0.1, 1.6, 0.5, 'lowpass', 180, 0.7, 1, 10);
    p.send(0.9);
  },
  explosion(p, t, k, r) {
    const dirt = p.shaper(4, p.gain(0.7));
    p.tone('sine', 105 * k, 24, t, 1.2, 1, 0.003);
    p.burst('lowpass', 1300 * k, 90, 0.7, t, 1, 1, 0.004, dirt);
    grain(p, r, t + 0.03, 1.1, 0.5, 'highpass', 2600, 0.7, 0.16, 220); // crackle
    grain(p, r, t + 0.25, 1.1, 0.4, 'bandpass', 1300, 1.2, 0.1, 90); // debris
    p.send(0.6);
  },
  thunder(p, t, k, r) {
    // Electric zap first, then the roll.
    const zap = p.shaper(8, p.gain(0.35));
    p.tone('sawtooth', 2400 * k, 160 * k, t, 0.13, 0.7, 0.001, zap);
    grain(p, r, t, 0.22, 0.7, 'highpass', 3500, 0.7, 0.3, 260);
    grain(p, r, t + 0.14, 2.6, 1.1, 'lowpass', 260 * k, 0.8, 1, 9);
    grain(p, r, t + 0.14, 1.4, 0.3, 'bandpass', 700 * k, 0.8, 0.5, 30);
    p.tone('sine', 62, 34, t + 0.14, 1.6, 0.6, 0.05);
    p.send(0.7);
  },

  // ---- announcer / match flow
  roundBell(p, t, k) {
    p.bell(880 * k, [0.5, 1, 1.19, 1.56, 2, 2.51, 3.01, 4.17], t, 1.7, 0.3);
    p.burst('bandpass', 3200, 2400, 1.5, t, 0.02, 0.35, 0.001);
    p.send(0.4);
  },
  fightGong(p, t, k, r) {
    // Dense inharmonic pairs, each detuned by a hertz or so for slow beating.
    const base = 98 * k;
    const bloom = p.gain(0);
    bloom.gain.setValueAtTime(0.5, t);
    bloom.gain.linearRampToValueAtTime(1, t + 0.25);
    [1, 1.32, 1.58, 2.01, 2.39, 2.74, 3.3, 3.86, 4.55, 5.4, 6.3].forEach((ratio, i) => {
      const f = base * ratio;
      const d = 3.8 / (1 + i * 0.22);
      const lv = 0.3 / (1 + i * 0.3);
      p.tone('sine', f, f, t, d, lv, 0.012 + i * 0.006, bloom);
      p.tone('sine', f + 0.6 + r() * 1.6, f + 0.6, t, d, lv, 0.012 + i * 0.006, bloom);
    });
    p.burst('lowpass', 2800, 380, 0.7, t, 2, 0.3, 0.02);
    p.tone('sine', base / 2, base / 2, t, 2.5, 0.5, 0.01);
    p.send(0.55);
  },
  meterFull(p, t, k) {
    [587, 880, 1175].forEach((f, i) => {
      p.tone('sine', f * k, f * k, t + i * 0.07, 0.42, 0.2, 0.004);
      p.tone('triangle', f * 2 * k, f * 2 * k, t + i * 0.07, 0.25, 0.07, 0.004);
    });
    p.burst('highpass', 6000, 8000, 0.7, t + 0.14, 0.3, 0.06, 0.05);
    p.send(0.35);
  },
  ultimateStart(p, t, k) {
    const rise = p.filter('lowpass', 300, 3, p.gain(0.35));
    rise.frequency.setValueAtTime(300, t);
    rise.frequency.exponentialRampToValueAtTime(5000, t + 0.7);
    const eg = p.gain(0, rise);
    swell(eg.gain, t, 1, 0.6, 0.68, 0.05);
    const o = p.osc('sawtooth', 80 * k, t, t + 0.8, eg);
    o.frequency.setValueAtTime(80 * k, t);
    o.frequency.exponentialRampToValueAtTime(640 * k, t + 0.7);
    reverse(p, t, 0.7, 0.3, 3000);
    // Choir stab on a D minor chord.
    const hit = t + 0.7;
    for (const f of [146.8, 220, 293.7, 349.2]) voice(p, hit, 0.95, [f * k, f * k], V_AH, V_AH, 0.16, { attack: 0.02, vib: 10 });
    p.tone('sine', 110, 36, hit, 0.7, 0.9);
    p.burst('lowpass', 600, 150, 0.8, hit, 0.3, 0.6);
    p.send(0.6);
  },
  finisherStart(p, t, k) {
    p.tone('sine', 130 * k, 26, t, 1.25, 1, 0.01);
    p.burst('lowpass', 300, 60, 0.8, t, 0.5, 0.6, 0.01);
    reverse(p, t, 1.15, 0.45, 5000);
    p.tone('sine', 1760 * k, 1700 * k, t, 1.1, 0.03, 0.4); // thin dread tone
    p.send(0.6);
  },
  finisherHit(p, t, k, r) {
    const crunch = p.shaper(6, p.gain(0.5));
    p.tone('sine', 150 * k, 28, t, 0.95, 1, 0.001);
    p.burst('lowpass', 700, 90, 0.8, t, 0.55, 1, 0.001);
    p.burst('highpass', 2800, 2200, 0.7, t, 0.04, 0.9, 0.001, crunch);
    p.tone('square', 90 * k, 36, t, 0.12, 0.6, 0.001, crunch);
    p.bell(196 * k, BELL_RATIOS, t + 0.02, 3.2, 0.22);
    grain(p, r, t + 0.2, 2.6, 0.9, 'lowpass', 240, 0.8, 1, 9); // thunder tail
    p.send(0.85);
  },
  slowmoIn(p, t, k) {
    p.burst('bandpass', 3200 * k, 180 * k, 1.5, t, 0.55, 0.45, 0.05);
    p.tone('sine', 900 * k, 80 * k, t, 0.6, 0.25, 0.02);
    p.send(0.3);
  },
  slowmoOut(p, t, k) {
    p.burst('bandpass', 180 * k, 3600 * k, 1.5, t, 0.12, 0.45, 0.34);
    p.tone('sine', 80 * k, 950 * k, t, 0.1, 0.22, 0.34);
  },
  stinger(p, t, k) {
    const lp = p.filter('lowpass', 1500, 1);
    lp.frequency.setValueAtTime(1500, t);
    lp.frequency.exponentialRampToValueAtTime(260, t + 1);
    for (const f of [73.4, 110, 146.8, 155.6]) {
      p.tone('sawtooth', f * k, f * k, t, 1, 0.2, 0.02, lp).detune.value = -8;
      p.tone('sawtooth', f * k, f * k, t, 1, 0.2, 0.02, lp).detune.value = 9;
    }
    p.tone('sine', 120, 44, t, 0.5, 0.9);
    p.burst('lowpass', 500, 150, 0.8, t, 0.15, 0.6);
    p.bell(622 * k, BELL_RATIOS, t, 1.6, 0.07);
    p.send(0.55);
  },

  // ---- character signatures
  saber(p, t, k) {
    p.burst('bandpass', 3000 * k, 9000 * k, 7, t, 0.25, 0.9, 0.06);
    [1, 1.41, 2.2, 3.1].forEach((ratio, i) => {
      const f = 2300 * k * ratio;
      p.tone('sine', f * 0.94, f, t + 0.03, 0.5 / (1 + i * 0.3), 0.1 / (1 + i * 0.4), 0.02);
    });
    p.send(0.3);
  },
  coin(p, t, k, r) {
    pings(p, r, t, [4200 * k, 5650 * k, 4700 * k, 6800 * k, 5200 * k].map((f) => f * (0.97 + r() * 0.06)), 0.045, 0.16, 0.11);
    p.send(0.2);
  },
  shout(p, t, k) {
    // Megaphone: narrow band, then clipped.
    const horn = p.filter('bandpass', 1500, 1.1, p.shaper(8, p.gain(0.5)));
    voice(p, t, 0.42, [175 * k, 205 * k, 150 * k], V_EH, V_AA, 0.5, { attack: 0.01, breath: 0.15, dest: horn });
    p.send(0.25);
  },
  paper(p, t, k, r) {
    grain(p, r, t, 0.32, 0.5, 'highpass', 3200 * k, 0.7, 0.35, 160);
    p.burst('bandpass', 1500 * k, 5200 * k, 2, t + 0.1, 0.1, 0.35, 0.1); // rip
  },
  caw(p, t, k) {
    for (let i = 0; i < 2; i++) {
      const at = t + i * 0.3;
      const d = i === 0 ? 0.2 : 0.26;
      const eg = p.gain(0);
      swell(eg.gain, at, 0.9, 0.02, d * 0.7, d * 0.3);
      p.lfo(68, 0.45, eg.gain, at, at + d + 0.05); // raspy AM
      const bp = p.filter('bandpass', 1400 * k, 4, eg);
      bp.frequency.setValueAtTime(1400 * k, at);
      bp.frequency.linearRampToValueAtTime(2300 * k, at + d * 0.35);
      bp.frequency.linearRampToValueAtTime(1100 * k, at + d);
      const dirt = p.shaper(6, bp);
      const o = p.osc('sawtooth', 540 * k, at, at + d + 0.05, dirt);
      o.frequency.setValueAtTime(540 * k, at);
      o.frequency.linearRampToValueAtTime(380 * k, at + d);
      p.noise(at, at + d + 0.05, p.gain(0.35, dirt));
    }
    p.send(0.3);
  },
  strings(p, t, k, r) {
    // Taut wires: a tritone-laden cluster of bright plucks, each sagging slightly.
    [55, 61, 64].forEach((m, i) => {
      const { buf, rate } = p.g.pluckBuf(m, 1);
      const at = t + i * (0.05 + r() * 0.04);
      const eg = p.gain(0, p.filter('highpass', 350, 0.7));
      eg.gain.setValueAtTime(0.5, at);
      eg.gain.setTargetAtTime(0, at + 0.5, 0.18);
      const s = p.sample(buf, at, at + 1.3, rate * k * 1.03, eg);
      s.playbackRate.setValueAtTime(rate * k * 1.03, at);
      s.playbackRate.exponentialRampToValueAtTime(rate * k, at + 0.25);
    });
    p.send(0.55);
  },
  stamp(p, t, k) {
    p.tone('sine', 105 * k, 44, t, 0.24, 1, 0.001);
    p.burst('lowpass', 320, 120, 0.8, t, 0.12, 0.8, 0.001);
    p.tone('sine', 430 * k, 300 * k, t, 0.05, 0.5, 0.001); // wood knock
    p.burst('bandpass', 900 * k, 700 * k, 5, t, 0.04, 0.8, 0.001);
    p.send(0.2);
  },
  fuse(p, t, k, r) {
    grain(p, r, t, 0.9, 0.4, 'highpass', 4500 * k, 0.7, 0.55, 240);
    const bp = grain(p, r, t, 0.9, 0.3, 'bandpass', 7000 * k, 5, 0.2, 120);
    bp.frequency.linearRampToValueAtTime(5200 * k, t + 0.9);
  },
  bell(p, t, k) {
    p.bell(220 * k, [0.5, 1, 1.2, 1.5, 2, 2.67, 3, 4], t, 4.2, 0.32);
    p.burst('bandpass', 1200, 800, 1.2, t, 0.03, 0.35, 0.001);
    p.send(0.6);
  },
  crowd(p, t, k, r) {
    const dur = 1.9;
    const eg = p.gain(0);
    swell(eg.gain, t, 1, 0.5, 1.1, 0.8);
    const bands = [[640, 3], [1150, 3.5], [2500, 4]].map(([f, q], i) => p.filter('bandpass', f * k, q, p.gain(F_LV[i] * 1.6, eg)));
    const mix = p.gain(0.22, bands);
    for (let i = 0; i < 12; i++) {
      const f0 = (105 + r() * 170) * k;
      const o = p.osc('sawtooth', f0, t, t + dur + 0.05, mix);
      // Each voice wanders through its own inflection.
      o.frequency.setValueAtTime(f0, t);
      o.frequency.linearRampToValueAtTime(f0 * (0.85 + r() * 0.5), t + dur * (0.3 + r() * 0.3));
      o.frequency.linearRampToValueAtTime(f0 * (0.8 + r() * 0.4), t + dur);
    }
    grain(p, r, t, dur, 0.35, 'bandpass', 1300 * k, 0.7, 0.7, 14, eg);
    p.send(0.35);
  },

  // ---- voices (k carries the fighter's register)
  voiceGrunt(p, t, k) {
    voice(p, t, 0.16, [135 * k, 92 * k], V_UH, V_OH, 0.55, { attack: 0.008, breath: 0.2 });
  },
  voiceHurt(p, t, k) {
    voice(p, t, 0.3, [185 * k, 235 * k, 140 * k], V_AA, V_EH, 0.55, { attack: 0.01, breath: 0.15, vib: 12 });
  },
  voiceLaugh(p, t, k, r) {
    for (let i = 0; i < 5; i++) {
      const at = t + i * 0.15 * (0.95 + r() * 0.1);
      const f = (175 - i * 11) * k;
      p.burst('highpass', 2500, 2000, 0.7, at, 0.03, 0.05, 0.01); // aspirated "h"
      voice(p, at + 0.02, 0.1, [f * 1.08, f * 0.9], V_AH, V_UH, 0.5 - i * 0.05, { attack: 0.012, breath: 0.2 });
    }
  },
  voiceDeath(p, t, k) {
    voice(p, t, 1.15, [205 * k, 180 * k, 68 * k], V_AH, V_OH, 0.5, { attack: 0.03, breath: 0.3, vib: 28 });
    p.burst('bandpass', 1200, 500, 1, t + 0.7, 0.5, 0.08, 0.2); // last breath
    p.send(0.4);
  },
};

export class SfxPlayer {
  private active = 0;

  constructor(
    private readonly g: Graph,
    private readonly dest: AudioNode,
  ) {}

  play(name: SfxName, opts: SfxOptions = {}): void {
    if (this.active >= MAX_VOICES) return;
    const r = Math.random;
    // Slight per-play variation so repeats never machine-gun.
    const k = (opts.pitch ?? 1) * (0.96 + r() * 0.08);
    const gain = Math.max(0, opts.gain ?? 1) * (0.85 + r() * 0.15);
    const p = new Patch(this.g, this.dest, gain, opts.pan ?? 0);
    this.active++;
    try {
      SFX[name](p, this.g.ctx.currentTime + 0.004, k, r);
    } finally {
      p.done(() => {
        this.active--;
      });
    }
  }
}
