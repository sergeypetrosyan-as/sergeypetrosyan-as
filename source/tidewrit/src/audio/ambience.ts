import type { AudioEnv, SfxName } from '../game/api.ts';
import type { AudioCore } from './core.ts';
import { rand, tone } from './synth.ts';

/** One persistent noise bed: noise → filter → (swell LFO) → gain → ambience bus. */
interface Bed {
  filter: BiquadFilterNode;
  gain: GainNode;
}

type PlaySfx = (name: SfxName, at?: { x: number; z: number }, gain?: number) => void;

const QUIET: AudioEnv = { sea: 0, wind: 0, rain: 0, night: 0, tideRate: 0, indoor: 0, crowd: 0, underwater: false, tension: 0, skim: 0 };

/**
 * The continuous soundscape. `setEnv` only records targets; `update` eases the
 * live values toward them and writes filter / gain parameters, so nothing ever steps.
 */
export class Ambience {
  private core: AudioCore;
  private playSfx: PlaySfx;
  private target: AudioEnv = { ...QUIET };
  private cur: AudioEnv = { ...QUIET };
  private under = 0;
  private built = false;

  private seaLow!: Bed;
  private seaHiss!: Bed;
  private flood!: Bed;
  private wind!: Bed;
  private rain!: Bed;
  private night!: Bed;
  private crowdA!: Bed;
  private crowdB!: Bed;
  private hull!: Bed;
  private sailHum!: GainNode;
  private sailOsc!: OscillatorNode;

  private gust = 0.5;
  private gustTarget = 0.5;
  private gustTimer = 0;
  private murmur = 0;
  private gullTimer = 8;
  private creakTimer = 14;
  private bubbleTimer = 0;
  private clock = 0;

  constructor(core: AudioCore, playSfx: PlaySfx) {
    this.core = core;
    this.playSfx = playSfx;
  }

  setEnv(env: AudioEnv): void {
    this.target = env;
  }

  private bed(brown: boolean, type: BiquadFilterType, freq: number, q: number, swell?: [number, number]): Bed {
    const ctx = this.core.ctx!;
    const src = this.core.noiseLoop(brown);
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    if (swell) {
      // Swell: an LFO breathes the level between (1 − depth) and 1.
      const vca = ctx.createGain();
      vca.gain.value = 1 - swell[1] / 2;
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.frequency.value = swell[0];
      depth.gain.value = swell[1] / 2;
      lfo.connect(depth).connect(vca.gain);
      lfo.start();
      src.connect(filter).connect(vca).connect(gain);
    } else src.connect(filter).connect(gain);
    gain.connect(this.core.ambBus);
    return { filter, gain };
  }

  private build(): void {
    const ctx = this.core.ctx!;
    this.seaLow = this.bed(true, 'lowpass', 500, 0.5, [0.085, 0.7]);
    this.seaHiss = this.bed(false, 'bandpass', 3200, 0.6, [0.13, 0.8]);
    this.flood = this.bed(true, 'lowpass', 190, 0.7, [0.06, 0.5]);
    this.wind = this.bed(false, 'bandpass', 500, 1.1);
    this.rain = this.bed(false, 'highpass', 2400, 0.4, [0.31, 0.25]);
    this.night = this.bed(true, 'bandpass', 150, 2.2, [0.04, 0.6]);
    this.crowdA = this.bed(true, 'bandpass', 380, 1.3);
    this.crowdB = this.bed(false, 'bandpass', 1150, 1.6);
    this.hull = this.bed(false, 'bandpass', 1700, 0.8, [0.9, 0.3]);
    // Sail hum: a low reed-like tone that rises with speed.
    this.sailOsc = ctx.createOscillator();
    this.sailOsc.type = 'sawtooth';
    this.sailOsc.frequency.value = 70;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;
    this.sailHum = ctx.createGain();
    this.sailHum.gain.value = 0;
    this.sailOsc.connect(lp).connect(this.sailHum).connect(this.core.ambBus);
    this.sailOsc.start();
    this.built = true;
  }

  update(dt: number): void {
    const core = this.core;
    if (!core.ready) return;
    if (!this.built) this.build();
    const t = core.now;
    this.clock += dt;

    // Ease every parameter toward its target (≈0.6 s time constant).
    const k = 1 - Math.exp(-dt / 0.6);
    const c = this.cur;
    const g = this.target;
    c.sea += (g.sea - c.sea) * k;
    c.wind += (g.wind - c.wind) * k;
    c.rain += (g.rain - c.rain) * k;
    c.night += (g.night - c.night) * k;
    c.tideRate += (g.tideRate - c.tideRate) * k;
    c.indoor += (g.indoor - c.indoor) * k;
    c.crowd += (g.crowd - c.crowd) * k;
    c.tension += (g.tension - c.tension) * k;
    c.skim += (g.skim - c.skim) * k;
    this.under += ((g.underwater ? 1 : 0) - this.under) * (1 - Math.exp(-dt / 0.12));

    // Gusts: wander between random targets every few seconds.
    this.gustTimer -= dt;
    if (this.gustTimer <= 0) {
      this.gustTimer = rand(1.5, 5);
      this.gustTarget = rand(0.25, 1);
    }
    this.gust += (this.gustTarget - this.gust) * (1 - Math.exp(-dt / 1.2));
    // Crowd murmur swells irregularly, like overlapping conversations.
    this.murmur = 0.7 + 0.3 * Math.sin(this.clock * 1.7) * Math.sin(this.clock * 0.53 + 1.3);

    const set = (p: AudioParam, v: number): void => {
      p.setTargetAtTime(v, t, 0.08);
    };
    const ebb = Math.max(0, -c.tideRate);
    const fld = Math.max(0, c.tideRate);
    const day = 1 - c.night;
    const open = 1 - c.indoor * 0.55;

    // Sea: body, plus a bright trickle on the ebb and a heavy wash on the flood.
    set(this.seaLow.gain.gain, c.sea * (0.2 + 0.22 * c.wind + 0.1 * fld) * (1 - 0.25 * c.night));
    set(this.seaLow.filter.frequency, 320 + 700 * c.wind + 260 * c.sea);
    set(this.seaHiss.gain.gain, c.sea * (0.02 + 0.05 * c.wind + 0.085 * ebb));
    set(this.seaHiss.filter.frequency, 2600 + 2600 * ebb + 800 * c.wind);
    set(this.flood.gain.gain, c.sea * fld * (0.3 + 0.2 * c.wind));
    set(this.flood.filter.frequency, 150 + 140 * fld);

    set(this.wind.gain.gain, open * (0.015 + 0.2 * c.wind * c.wind) * (0.45 + 0.55 * this.gust));
    set(this.wind.filter.frequency, 280 + 620 * c.wind * this.gust + 120 * this.gust);
    set(this.rain.gain.gain, c.rain * (0.05 + 0.13 * c.rain) * (1 - 0.4 * c.indoor));
    set(this.rain.filter.frequency, 3200 - 1400 * c.rain);
    set(this.night.gain.gain, c.night * 0.07 * (1 - 0.5 * c.wind));

    const crowd = c.crowd * this.murmur * (1 - 0.6 * this.under);
    set(this.crowdA.gain.gain, crowd * 0.16);
    set(this.crowdB.gain.gain, crowd * 0.035);
    set(this.crowdA.filter.frequency, 330 + 110 * Math.sin(this.clock * 2.3));
    set(this.crowdB.filter.frequency, 1050 + 320 * Math.sin(this.clock * 3.1 + 0.7));

    set(this.hull.gain.gain, c.skim * c.skim * 0.14);
    set(this.hull.filter.frequency, 1100 + 1600 * c.skim);
    set(this.sailHum.gain, c.skim * 0.05);
    set(this.sailOsc.frequency, 62 + 52 * c.skim + 6 * this.gust);

    // Bus colour: walls muffle, water swallows almost everything.
    const cutoff = Math.exp(Math.log(18000) + (Math.log(1100) - Math.log(18000)) * c.indoor);
    set(core.ambFilter.frequency, cutoff * (1 - this.under) + 340 * this.under);

    this.randomEvents(dt, c, day);
  }

  private randomEvents(dt: number, c: AudioEnv, day: number): void {
    const core = this.core;
    const l = core.listener;
    if (this.under > 0.5) {
      this.bubbleTimer -= dt;
      if (this.bubbleTimer <= 0) {
        this.bubbleTimer = rand(0.12, 0.7);
        const s = core.shot(core.ambBus, { gain: 1 });
        if (s) {
          const f = rand(260, 720);
          tone(core, s, { f0: f, f1: f * rand(1.5, 2.2), t: core.now + 0.01, dur: rand(0.05, 0.12), peak: rand(0.05, 0.14), attack: 0.008 });
        }
      }
      return;
    }
    const around = (min: number, max: number): { x: number; z: number } => {
      const a = Math.random() * Math.PI * 2;
      const r = rand(min, max);
      return { x: l.x + Math.cos(a) * r, z: l.z + Math.sin(a) * r };
    };
    this.gullTimer -= dt;
    if (this.gullTimer <= 0) {
      // Gulls: by day, near the water, scarcer in rain.
      this.gullTimer = rand(7, 22) / Math.max(0.25, day * (1 - 0.6 * c.rain));
      if (day > 0.35 && c.sea > 0.25 && c.indoor < 0.5) this.playSfx('gull', around(30, 140), rand(0.5, 1) * c.sea);
    }
    this.creakTimer -= dt;
    if (this.creakTimer <= 0) {
      this.creakTimer = rand(11, 30) / (0.6 + c.wind);
      if (c.sea > 0.35 && c.indoor < 0.6) {
        if (Math.random() < 0.55) this.playSfx('creak', around(12, 50), 0.5 + 0.5 * c.wind);
        else this.buoy(around(90, 260));
      }
    }
  }

  /** A far-off channel buoy: one or two dull clanks carried on the wind. */
  private buoy(at: { x: number; z: number }): void {
    const core = this.core;
    const s = core.shot(core.ambBus, { at, ref: 40, maxDistance: 1500, rolloff: 0.8 });
    if (!s) return;
    const n = Math.random() < 0.5 ? 1 : 2;
    for (let i = 0; i < n; i++) {
      const t = core.now + 0.02 + i * rand(0.9, 1.5);
      for (const [r, g, d] of [[1, 1, 2.2], [2.41, 0.5, 1.3], [3.9, 0.25, 0.7]]) tone(core, s, { f0: 392 * r, t, dur: d, peak: 0.07 * g, attack: 0.003 });
    }
  }
}
