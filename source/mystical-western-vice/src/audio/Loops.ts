import type { SurfaceKind, VehicleKind } from '../game/Types';
import { clamp01, type AudioCore } from './AudioCore';

interface EngineVoice {
  /** Idle fundamental and how far it climbs across a gear. */
  base: number;
  span: number;
  osc1: OscillatorType;
  osc2: OscillatorType;
  /** Second oscillator frequency ratio. */
  ratio: number;
  cutoff: number;
  q: number;
  /** 0..1 amplitude lope (V8 burble, diesel knock). */
  lump: number;
  /** Lope rate as a fraction of the fundamental. */
  lumpRate: number;
  vol: number;
  gears: number[];
}

const ENGINES: Record<VehicleKind, EngineVoice> = {
  sports: { base: 46, span: 92, osc1: 'sawtooth', osc2: 'square', ratio: 2, cutoff: 700, q: 2, lump: 0.08, lumpRate: 0.5, vol: 0.1, gears: [0, 9, 17, 25, 33, 60] },
  muscle: { base: 30, span: 58, osc1: 'sawtooth', osc2: 'sawtooth', ratio: 0.5, cutoff: 460, q: 3, lump: 0.5, lumpRate: 0.25, vol: 0.14, gears: [0, 11, 21, 31, 60] },
  sedan: { base: 40, span: 60, osc1: 'triangle', osc2: 'sawtooth', ratio: 0.5, cutoff: 380, q: 1, lump: 0.1, lumpRate: 0.5, vol: 0.09, gears: [0, 8, 15, 22, 30, 60] },
  taxi: { base: 42, span: 58, osc1: 'triangle', osc2: 'sawtooth', ratio: 0.5, cutoff: 400, q: 1, lump: 0.14, lumpRate: 0.5, vol: 0.09, gears: [0, 8, 15, 22, 30, 60] },
  pickup: { base: 26, span: 40, osc1: 'square', osc2: 'sawtooth', ratio: 0.5, cutoff: 300, q: 2.5, lump: 0.6, lumpRate: 0.5, vol: 0.14, gears: [0, 9, 18, 27, 60] },
  buggy: { base: 62, span: 110, osc1: 'square', osc2: 'sawtooth', ratio: 1.5, cutoff: 1500, q: 5, lump: 0.35, lumpRate: 1, vol: 0.075, gears: [0, 12, 24, 60] },
  cruiser: { base: 36, span: 66, osc1: 'sawtooth', osc2: 'sawtooth', ratio: 0.5, cutoff: 480, q: 2.2, lump: 0.28, lumpRate: 0.25, vol: 0.12, gears: [0, 9, 17, 25, 33, 60] },
};

interface EngineNodes {
  osc1: OscillatorNode;
  osc2: OscillatorNode;
  filter: BiquadFilterNode;
  lope: OscillatorNode;
  lopeDepth: GainNode;
  gain: GainNode;
  screech: GainNode;
  gravel: GainNode;
}

/**
 * Sustained voices driven by game state: the player's engine and tyres, the
 * marshal siren, the freight train, the crossing bell and the low-health
 * heartbeat. Node graphs are built once on first use and only re-tuned after.
 */
export class Loops {
  private readonly sources: AudioScheduledSourceNode[] = [];
  private engine: EngineNodes | null = null;
  private engineKind: VehicleKind | null = null;
  private engineOn = false;
  private sirenGain: GainNode | null = null;
  private train: { rumble: GainNode; clack: OscillatorNode } | null = null;
  private bellOn = false;
  private bellDistance = 0;
  private bellNext = 0;
  private bellFlip = false;
  private heartOn = false;
  private heartNext = 0;

  constructor(private readonly core: AudioCore) {}

  // ------------------------------------------------------------------ engine
  private buildEngine(): EngineNodes {
    const ctx = this.core.ctx;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const am = ctx.createGain();
    am.gain.value = 1;
    const lope = ctx.createOscillator();
    lope.frequency.value = 10;
    const lopeDepth = ctx.createGain();
    lopeDepth.gain.value = 0;
    lope.connect(lopeDepth).connect(am.gain);
    const gain = ctx.createGain();
    gain.gain.value = 0;
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(am).connect(gain).connect(this.core.sfxBus);
    osc1.start();
    osc2.start();
    lope.start();
    const screech = this.core.noiseBed('bandpass', 2400, 3, this.core.sfxBus);
    const gravel = this.core.noiseBed('bandpass', 900, 0.6, this.core.sfxBus);
    this.sources.push(osc1, osc2, lope, screech.src, gravel.src);
    return { osc1, osc2, filter, lope, lopeDepth, gain, screech: screech.gain, gravel: gravel.gain };
  }

  setEngine(active: boolean, speed: number, throttle: number, slip: number, kind: VehicleKind = 'sports', surface: SurfaceKind = 'asphalt'): void {
    if (!active) {
      if (this.engineOn && this.engine) {
        const t = this.core.now;
        this.engine.gain.gain.setTargetAtTime(0, t, 0.1);
        this.engine.screech.gain.setTargetAtTime(0, t, 0.05);
        this.engine.gravel.gain.setTargetAtTime(0, t, 0.08);
      }
      this.engineOn = false;
      return;
    }
    if (!this.core.running) return;
    const e = this.engine ?? (this.engine = this.buildEngine());
    const v = ENGINES[kind];
    const t = this.core.now;
    if (kind !== this.engineKind) {
      this.engineKind = kind;
      e.osc1.type = v.osc1;
      e.osc2.type = v.osc2;
      e.filter.Q.setTargetAtTime(v.q, t, 0.05);
      e.lopeDepth.gain.setTargetAtTime(v.lump, t, 0.05);
    }
    this.engineOn = true;
    const abs = Math.abs(speed);
    let g = 0;
    while (g < v.gears.length - 2 && abs > v.gears[g + 1]) g++;
    const rpm = 0.2 + 0.8 * clamp01((abs - v.gears[g]) / (v.gears[g + 1] - v.gears[g]));
    const f = v.base + rpm * v.span + g * 5;
    const load = Math.abs(throttle);
    e.osc1.frequency.setTargetAtTime(f, t, 0.05);
    e.osc2.frequency.setTargetAtTime(f * v.ratio, t, 0.05);
    e.lope.frequency.setTargetAtTime(f * v.lumpRate, t, 0.05);
    e.filter.frequency.setTargetAtTime(v.cutoff * (0.7 + load * 2 + rpm * 0.9), t, 0.08);
    e.gain.gain.setTargetAtTime(v.vol * (0.55 + load * 0.45 + rpm * 0.15), t, 0.08);
    const loose = surface === 'sand' || surface === 'dirt';
    const skid = Math.max(0, Math.abs(slip) - 2.5);
    e.screech.gain.setTargetAtTime(loose ? 0 : Math.min(0.2, skid * 0.04), t, 0.05);
    e.gravel.gain.setTargetAtTime(loose ? Math.min(0.16, abs * 0.004 + skid * 0.025) : 0, t, 0.08);
  }

  // ------------------------------------------------------------------- siren
  siren(on: boolean, distance01 = 0): void {
    if (!on) {
      this.sirenGain?.gain.setTargetAtTime(0, this.core.now, 0.15);
      return;
    }
    if (!this.core.running) return;
    if (!this.sirenGain) {
      const ctx = this.core.ctx;
      const osc = ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.value = 660;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1900;
      this.sirenGain = ctx.createGain();
      this.sirenGain.gain.value = 0;
      osc.connect(lp).connect(this.sirenGain).connect(this.core.sfxBus);
      osc.start();
      // Two-tone wail: a square LFO flips the pitch between two notes.
      this.sources.push(osc, this.core.lfo(1.5, 110, osc.frequency, 'square'));
    }
    const k = 1 - clamp01(distance01);
    this.sirenGain.gain.setTargetAtTime(0.012 + 0.075 * k * k, this.core.now, 0.2);
  }

  // ------------------------------------------------------------------- train
  trainRumble(level: number): void {
    const l = clamp01(level);
    if (!this.train) {
      if (l <= 0 || !this.core.running) return;
      const ctx = this.core.ctx;
      const rumble = ctx.createGain();
      rumble.gain.value = 0;
      rumble.connect(this.core.sfxBus);
      const bed = this.core.noiseBed('lowpass', 140, 0.8, rumble);
      bed.gain.gain.value = 1;
      const steel = this.core.noiseBed('bandpass', 2600, 4, rumble);
      steel.gain.gain.value = 0.12;
      const drone = ctx.createOscillator();
      drone.type = 'sawtooth';
      drone.frequency.value = 44;
      const droneGain = ctx.createGain();
      droneGain.gain.value = 0.3;
      drone.connect(droneGain).connect(rumble);
      drone.start();
      // Wheel clack: amplitude pulse on the noise bed.
      const clack = this.core.lfo(3.2, 0.45, bed.gain.gain, 'sawtooth');
      this.sources.push(bed.src, steel.src, drone, clack);
      this.train = { rumble, clack };
    }
    this.train.rumble.gain.setTargetAtTime(l * l * 0.4, this.core.now, 0.25);
  }

  trainHorn(distance01: number): void {
    if (!this.core.allow('trainHorn', 1.5)) return;
    const dest = this.core.at(distance01);
    for (const [d, dur] of [[0, 0.9], [1.1, 0.35], [1.6, 1.4]] as const) {
      for (const f of [277, 330, 415]) this.core.tone({ type: 'sawtooth', f0: f, f1: f * 0.985, dur, vol: 0.075, delay: d, attack: 0.06, dest, reverb: 0.9 });
    }
  }

  crossingBell(on: boolean, distance01 = 0): void {
    this.bellOn = on;
    this.bellDistance = distance01;
  }

  heartbeat(on: boolean): void {
    this.heartOn = on;
  }

  /** Timer-driven repeating one-shots (bell dings, heartbeat). */
  tick(): void {
    if (!this.core.running) return;
    const now = this.core.now;
    if (this.bellOn && now >= this.bellNext) {
      this.bellNext = now + 0.42;
      this.bellFlip = !this.bellFlip;
      const dest = this.core.at(this.bellDistance);
      const f = this.bellFlip ? 1320 : 1180;
      this.core.tone({ type: 'triangle', f0: f, dur: 0.3, vol: 0.09, dest, reverb: 0.3 });
      this.core.tone({ f0: f * 2.76, dur: 0.12, vol: 0.04, dest });
    }
    if (this.heartOn && now >= this.heartNext) {
      this.heartNext = now + 0.86;
      this.core.tone({ f0: 62, f1: 38, dur: 0.14, vol: 0.4 });
      this.core.tone({ f0: 54, f1: 34, dur: 0.16, vol: 0.28, delay: 0.24 });
    }
  }

  dispose(): void {
    for (const s of this.sources) {
      try { s.stop(); } catch { /* already stopped */ }
    }
  }
}
