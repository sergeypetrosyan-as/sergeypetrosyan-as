import { NOTE, clamp01, type AudioCore } from './AudioCore';
import { MusicVoices } from './MusicVoices';

/** Listener surroundings, each 0..1. Sent by the game roughly ten times a second. */
export interface AmbienceMix {
  city: number;
  desert: number;
  ocean: number;
  interior: number;
  night: number;
  rain: number;
  wind: number;
  crowd: number;
  fire: number;
  saloon: number;
}

interface Bed {
  filter: BiquadFilterNode;
  level: GainNode;
}

const SMOOTH = 0.35;

// Honky-tonk rag: eight bars of eighth notes. Left hand strides, right hand syncopates.
const RAG_STEP = 0.15;
const RAG_BARS: Array<{ root: number; chord: number[]; mel: number[] }> = [
  { root: 48, chord: [60, 64, 67], mel: [72, -1, 76, 79, -1, 76, 72, 76] },
  { root: 48, chord: [60, 64, 67], mel: [79, 76, -1, 72, 76, -1, 79, 84] },
  { root: 53, chord: [60, 65, 69], mel: [77, -1, 81, 84, -1, 81, 77, 81] },
  { root: 48, chord: [60, 64, 67], mel: [79, 76, -1, 72, 76, -1, 79, 84] },
  { root: 55, chord: [59, 62, 65], mel: [79, -1, 83, 86, -1, 83, 79, 77] },
  { root: 55, chord: [59, 62, 65], mel: [74, 77, -1, 79, 83, -1, 79, 74] },
  { root: 48, chord: [60, 64, 67], mel: [72, -1, 76, 79, -1, 76, 72, 76] },
  { root: 48, chord: [60, 64, 67], mel: [72, -1, -1, 67, 72, -1, -1, -1] },
];

/**
 * Continuous environmental beds (always running, levels cross-faded from the
 * mix), a room-filtered saloon piano, and sparse wildlife one-shots.
 */
export class Ambience {
  private readonly sources: AudioScheduledSourceNode[] = [];
  private readonly city: Bed;
  private readonly wind: Bed;
  private readonly ocean: Bed;
  private readonly rain: Bed;
  private readonly crowd: Bed;
  private readonly fire: Bed;
  private readonly cicada: Bed;
  private readonly crickets: GainNode;
  private readonly saloonBus: GainNode;
  private readonly saloonIn: BiquadFilterNode;
  private readonly voices: MusicVoices;
  private readonly mix: AmbienceMix = { city: 0, desert: 0, ocean: 0, interior: 0, night: 0, rain: 0, wind: 0, crowd: 0, fire: 0, saloon: 0 };
  private nextWild = 0;
  private ragNext = 0;
  private ragStep = 0;

  constructor(private readonly core: AudioCore) {
    const ctx = core.ctx;
    this.voices = new MusicVoices(core);
    this.city = this.bed('lowpass', 320, 0.5, 0.07, 0.3);
    const hum = ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 58;
    const humGain = ctx.createGain();
    humGain.gain.value = 0.25;
    hum.connect(humGain).connect(this.city.level);
    hum.start();
    this.sources.push(hum);

    this.wind = this.bed('bandpass', 420, 0.9, 0.17, 0.45);
    this.sources.push(core.lfo(0.07, 160, this.wind.filter.frequency));
    this.ocean = this.bed('lowpass', 650, 0.5, 0.12, 0.45);
    this.rain = this.bed('lowpass', 9000, 0.4, 0, 0, 900);
    this.crowd = this.bed('bandpass', 520, 0.7, 0.9, 0.3);
    this.sources.push(core.lfo(2.3, 120, this.crowd.filter.frequency));
    this.fire = this.bed('lowpass', 380, 0.6, 3.1, 0.3);
    this.cicada = this.bed('bandpass', 6200, 9, 68, 0.5, 0, 'square');

    // Crickets: a high tone chopped at chirp rate, then gated into phrases.
    const chirp = ctx.createOscillator();
    chirp.frequency.value = 4350;
    const chop = ctx.createGain();
    chop.gain.value = 0.5;
    const phrase = ctx.createGain();
    phrase.gain.value = 0.5;
    this.crickets = ctx.createGain();
    this.crickets.gain.value = 0;
    chirp.connect(chop).connect(phrase).connect(this.crickets).connect(core.ambBus);
    chirp.start();
    this.sources.push(chirp, core.lfo(31, 0.5, chop.gain, 'square'), core.lfo(1.15, 0.5, phrase.gain));

    // Saloon piano heard through walls: band-limited with a little room.
    this.saloonIn = ctx.createBiquadFilter();
    this.saloonIn.type = 'highpass';
    this.saloonIn.frequency.value = 240;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2100;
    this.saloonBus = ctx.createGain();
    this.saloonBus.gain.value = 0;
    this.saloonIn.connect(lp).connect(this.saloonBus);
    this.saloonBus.connect(core.ambBus);
    const room = ctx.createGain();
    room.gain.value = 0.35;
    this.saloonBus.connect(room).connect(core.reverb);
    this.nextWild = core.now + 8;
  }

  /** Noise bed with optional amplitude LFO (`lfoHz` > 0) and optional pre-high-pass. */
  private bed(type: BiquadFilterType, freq: number, q: number, lfoHz: number, lfoDepth: number, highpass = 0, lfoType: OscillatorType = 'sine'): Bed {
    const ctx = this.core.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.core.noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const mod = ctx.createGain();
    mod.gain.value = 1 - lfoDepth;
    const level = ctx.createGain();
    level.gain.value = 0;
    if (highpass > 0) {
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = highpass;
      src.connect(hp).connect(filter);
    } else {
      src.connect(filter);
    }
    filter.connect(mod).connect(level).connect(this.core.ambBus);
    src.start(0, Math.random() * 1.5);
    this.sources.push(src);
    if (lfoHz > 0) this.sources.push(this.core.lfo(lfoHz, lfoDepth, mod.gain, lfoType));
    return { filter, level };
  }

  set(a: AmbienceMix): void {
    const m = this.mix;
    m.city = clamp01(a.city); m.desert = clamp01(a.desert); m.ocean = clamp01(a.ocean); m.interior = clamp01(a.interior);
    m.night = clamp01(a.night); m.rain = clamp01(a.rain); m.wind = clamp01(a.wind); m.crowd = clamp01(a.crowd);
    m.fire = clamp01(a.fire); m.saloon = clamp01(a.saloon);
    const t = this.core.now;
    const outdoor = 1 - m.interior * 0.75;
    const to = (p: AudioParam, v: number) => p.setTargetAtTime(v, t, SMOOTH);
    to(this.city.level.gain, m.city * 0.1 * outdoor);
    to(this.wind.level.gain, (m.desert * 0.035 + m.wind * 0.13) * outdoor);
    to(this.wind.filter.Q, 0.7 + m.wind * 1.6);
    to(this.ocean.level.gain, m.ocean * 0.11 * outdoor);
    to(this.rain.level.gain, m.rain * 0.17 * (1 - m.interior * 0.45));
    to(this.rain.filter.frequency, 9000 - m.interior * 8100);
    to(this.crowd.level.gain, m.crowd * 0.055);
    to(this.fire.level.gain, m.fire * 0.06);
    to(this.cicada.level.gain, m.desert * (1 - m.night) * (1 - m.rain) * 0.011 * outdoor);
    to(this.crickets.gain, (m.desert + m.city * 0.2) * m.night * (1 - m.rain) * 0.022 * outdoor);
    to(this.saloonBus.gain, m.saloon * 0.55);

    if (m.fire > 0.05 && Math.random() < m.fire * 0.5) {
      this.core.noiseHit({ type: 'highpass', freq: 2500 + Math.random() * 3000, dur: 0.015 + Math.random() * 0.03, vol: 0.03 + 0.06 * m.fire * Math.random(), dest: this.core.ambBus });
    }
    if (t >= this.nextWild) {
      this.nextWild = t + 14 + Math.random() * 24;
      if (m.desert > 0.4 && m.interior < 0.4 && m.rain < 0.4) this.wildlife(m.night);
    }
  }

  private wildlife(night: number): void {
    const far = 0.25 + Math.random() * 0.4;
    if (night < 0.4) this.crow(far);
    else if (night > 0.6) (Math.random() < 0.55 ? this.coyote(far) : this.owl(far));
  }

  private crow(distance01: number): void {
    const dest = this.core.at(distance01, this.core.ambBus);
    const n = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < n; i++) {
      const d = i * 0.32;
      this.core.tone({ type: 'sawtooth', f0: 760, f1: 520, dur: 0.2, vol: 0.07, delay: d, attack: 0.02, dest, reverb: 0.4 });
      this.core.noiseHit({ freq: 1500, q: 2.5, dur: 0.2, vol: 0.06, delay: d, attack: 0.02, dest });
    }
  }

  private coyote(distance01: number): void {
    const dest = this.core.at(distance01, this.core.ambBus);
    const base = 420 + Math.random() * 60;
    this.core.tone({ f0: base, f1: base * 1.9, dur: 0.7, vol: 0.07, attack: 0.15, dest, reverb: 1.2, vibrato: 10 });
    this.core.tone({ f0: base * 1.9, f1: base * 1.2, dur: 1.5, vol: 0.07, delay: 0.75, attack: 0.05, dest, reverb: 1.4, vibrato: 18 });
    for (let i = 0; i < 3; i++) this.core.tone({ f0: base * 1.5, f1: base * 1.8, dur: 0.1, vol: 0.04, delay: 2.5 + i * 0.16, dest, reverb: 1 });
  }

  private owl(distance01: number): void {
    const dest = this.core.at(distance01, this.core.ambBus);
    [0, 0.34, 0.9].forEach((d, i) => this.core.tone({ f0: 345, f1: 325, dur: i === 2 ? 0.5 : 0.22, vol: 0.07, delay: d, attack: 0.04, dest, reverb: 0.8 }));
  }

  thunder(distance01: number): void {
    if (!this.core.allow('thunder', 0.8)) return;
    const d = clamp01(distance01);
    const delay = d * 1.6;
    const vol = 0.55 * (1 - d * 0.75);
    const amb = this.core.ambBus;
    if (d < 0.45) this.core.noiseHit({ type: 'highpass', freq: 1800, dur: 0.18, vol: vol * 0.6, delay, dest: amb, reverb: 0.8 });
    this.core.noiseHit({ type: 'lowpass', freq: 420 - d * 200, sweepTo: 70, dur: 2.4 + d * 1.6, vol, delay, attack: 0.03, dest: amb, reverb: 0.6 });
    this.core.noiseHit({ type: 'lowpass', freq: 160, sweepTo: 50, dur: 3.5, vol: vol * 0.7, delay: delay + 0.5, attack: 0.3, dest: amb });
  }

  /** Schedules the saloon piano while it is audible. */
  tick(): void {
    const now = this.core.now;
    if (this.mix.saloon < 0.03) {
      this.ragNext = 0;
      return;
    }
    if (this.ragNext < now - 0.2) this.ragNext = now + 0.05;
    while (this.ragNext < now + 0.15) {
      this.playRag(this.ragStep, this.ragNext);
      this.ragNext += RAG_STEP;
      this.ragStep = (this.ragStep + 1) % 64;
    }
  }

  private playRag(step: number, t: number): void {
    const bar = RAG_BARS[Math.floor(step / 8)];
    const s = step % 8;
    const out = this.saloonIn;
    if (s === 0 || s === 4) this.voices.piano(t, NOTE(bar.root - (s === 4 ? 5 : 0)), RAG_STEP * 1.8, out, 0.16);
    if (s === 2 || s === 6) for (const n of bar.chord) this.voices.piano(t, NOTE(n), RAG_STEP * 1.2, out, 0.06);
    const n = bar.mel[s];
    if (n > 0) this.voices.piano(t + (s % 2 ? 0.012 : 0), NOTE(n), RAG_STEP * 2.2, out, 0.11);
  }

  dispose(): void {
    for (const s of this.sources) {
      try { s.stop(); } catch { /* already stopped */ }
    }
  }
}
