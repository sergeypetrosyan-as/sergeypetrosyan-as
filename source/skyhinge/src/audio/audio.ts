/**
 * Every sound is synthesised: bells are additive partials at the inharmonic
 * ratios of real cast bronze, the score is a slow drone whose chord follows
 * the Sky, and the wind is filtered noise. No audio files are loaded.
 */
import type { Choir } from '../engine/types.ts';

const PARTIALS: [ratio: number, amp: number, decay: number][] = [
  [0.5, 0.55, 1.6], [1, 1, 1], [1.183, 0.5, 0.7], [1.506, 0.38, 0.55], [2, 0.32, 0.45], [2.514, 0.2, 0.32], [2.662, 0.16, 0.28], [3.011, 0.12, 0.22], [4.166, 0.07, 0.15],
];
const CHOIR_ROOT: Record<Choir, number> = { ballast: 174.6, unsung: 261.6, ember: 233.1, quick: 392, lumen: 523.3 };

export interface Volumes {
  master: number;
  music: number;
  sfx: number;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private sfxBus!: GainNode;
  private verb!: ConvolverNode;
  private vol: Volumes = { master: 0.8, music: 0.6, sfx: 0.9 };
  private drone: { osc: OscillatorNode[]; filter: BiquadFilterNode } | null = null;
  private mood = 0;
  private noise: AudioBuffer | null = null;

  /** Browsers only allow audio after a gesture; call this from one. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.connect(ctx.destination);
    this.musicBus = ctx.createGain();
    this.sfxBus = ctx.createGain();
    this.verb = ctx.createConvolver();
    this.verb.buffer = this.impulse(2.8);
    const wet = ctx.createGain();
    wet.gain.value = 0.32;
    this.verb.connect(wet).connect(this.master);
    this.musicBus.connect(this.master);
    this.sfxBus.connect(this.master);
    this.sfxBus.connect(this.verb);
    this.musicBus.connect(this.verb);
    this.noise = this.makeNoise();
    this.apply();
    this.startMusic();
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) void this.ctx.suspend();
      else void this.ctx.resume();
    });
  }

  setVolumes(v: Volumes): void {
    this.vol = { ...v };
    this.apply();
  }

  private apply(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(this.vol.master, t, 0.05);
    this.musicBus.gain.setTargetAtTime(this.vol.music * 0.5, t, 0.2);
    this.sfxBus.gain.setTargetAtTime(this.vol.sfx, t, 0.05);
  }

  private impulse(seconds: number): AudioBuffer {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return buf;
  }

  private makeNoise(): AudioBuffer {
    const ctx = this.ctx!;
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  /** One cast-bronze strike. */
  bell(freq: number, gain = 0.3, length = 2.4, bus: 'sfx' | 'music' = 'sfx', bright = 1): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    const out = ctx.createGain();
    out.gain.value = gain;
    out.connect(bus === 'sfx' ? this.sfxBus : this.musicBus);
    for (const [ratio, amp, decay] of PARTIALS) {
      const f = freq * ratio;
      if (f > 9000) continue;
      const o = ctx.createOscillator();
      o.frequency.value = f * (1 + (Math.random() - 0.5) * 0.002);
      const g = ctx.createGain();
      const a = amp * (ratio > 2 ? bright : 1);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(a, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + length * decay);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + length * decay + 0.05);
    }
  }

  private burst(dur: number, freq: number, q: number, gain: number, type: BiquadFilterType = 'bandpass'): void {
    const ctx = this.ctx;
    if (!ctx || !this.noise) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.sfxBus);
    src.start(t, Math.random());
    src.stop(t + dur + 0.02);
  }

  private blip(freq: number, dur: number, gain: number, type: OscillatorType = 'sine', slide = 1): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.sfxBus);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  /* ---------------------------------------------------------- game sounds */

  strike(choir: Choir, tone: number, dusk: boolean): void {
    const root = CHOIR_ROOT[choir] * (dusk ? 0.8409 : 1);
    this.bell(root * Math.pow(2, Math.min(tone, 6) / 12), 0.18 + Math.min(tone, 6) * 0.03, 2.2 + tone * 0.2, 'sfx', choir === 'lumen' ? 1.4 : 1);
  }
  tick(): void {
    this.blip(1800, 0.03, 0.05, 'square', 0.6);
    this.burst(0.04, 3000, 4, 0.06);
  }
  recoil(): void {
    this.blip(900, 0.12, 0.06, 'triangle', 0.5);
  }
  hover(): void {
    this.blip(2400, 0.025, 0.012, 'sine', 1.05);
  }
  pick(): void {
    this.burst(0.08, 2400, 1.5, 0.08, 'highpass');
  }
  place(): void {
    this.blip(160, 0.18, 0.18, 'sine', 0.6);
    this.burst(0.12, 700, 1, 0.1);
  }
  stroke(): void {
    this.burst(0.35, 1200, 0.8, 0.12);
    this.blip(600, 0.3, 0.05, 'triangle', 2);
  }
  crack(): void {
    this.burst(0.09, 4200, 2, 0.22, 'highpass');
    this.blip(3100, 0.18, 0.05, 'sine', 0.92);
  }
  mend(): void {
    this.blip(660, 0.25, 0.06, 'sine', 1.5);
  }
  muffle(): void {
    this.burst(0.22, 300, 1, 0.16, 'lowpass');
  }
  silence(): void {
    this.bell(146.8, 0.12, 1.4, 'sfx', 0.4);
    this.burst(0.5, 500, 0.7, 0.06, 'lowpass');
  }
  deny(): void {
    this.blip(220, 0.12, 0.08, 'square', 0.8);
  }
  toll(): void {
    this.bell(98, 0.42, 4.5, 'sfx', 0.8);
    setTimeout(() => this.bell(98, 0.3, 4, 'sfx', 0.7), 900);
  }
  win(): void {
    [523.3, 659.3, 784, 1046.5].forEach((f, i) => setTimeout(() => this.bell(f, 0.2, 3), i * 220));
  }
  lose(): void {
    [392, 311.1, 261.6, 196].forEach((f, i) => setTimeout(() => this.bell(f, 0.18, 3, 'sfx', 0.6), i * 300));
  }

  /* ---------------------------------------------------------------- score */

  /** -1 (deep dusk) .. 1 (dawn). The drone's chord brightens toward Dawn. */
  setMood(m: number): void {
    this.mood = Math.max(-1, Math.min(1, m));
    if (!this.ctx || !this.drone) return;
    const t = this.ctx.currentTime;
    const third = this.mood >= 0 ? Math.pow(2, 4 / 12) : Math.pow(2, 3 / 12);
    const base = 73.4;
    const freqs = [base, base * 1.5, base * 2 * third, base * 2.0];
    this.drone.osc.forEach((o, i) => o.frequency.setTargetAtTime(freqs[i] * (1 + i * 0.0015), t, 1.5));
    this.drone.filter.frequency.setTargetAtTime(380 + (this.mood + 1) * 420, t, 2);
  }

  private startMusic(): void {
    const ctx = this.ctx!;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600;
    filter.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.value = 0.07;
    filter.connect(g).connect(this.musicBus);
    const osc = [0, 1, 2, 3].map((i) => {
      const o = ctx.createOscillator();
      o.type = i === 0 ? 'sine' : 'sawtooth';
      const og = ctx.createGain();
      og.gain.value = i === 0 ? 0.9 : 0.16;
      o.connect(og).connect(filter);
      o.start();
      return o;
    });
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05;
    const lg = ctx.createGain();
    lg.gain.value = 160;
    lfo.connect(lg).connect(filter.frequency);
    lfo.start();
    this.drone = { osc, filter };
    // Wind.
    if (this.noise) {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 500;
      bp.Q.value = 0.6;
      const wl = ctx.createOscillator();
      wl.frequency.value = 0.08;
      const wg = ctx.createGain();
      wg.gain.value = 300;
      wl.connect(wg).connect(bp.frequency);
      const ng = ctx.createGain();
      ng.gain.value = 0.05;
      src.connect(bp).connect(ng).connect(this.musicBus);
      src.start();
      wl.start();
    }
    this.setMood(this.mood);
    // Distant bells from the city, slower and lower at dusk.
    const scaleDawn = [0, 2, 4, 7, 9, 12];
    const scaleDusk = [0, 3, 5, 7, 10, 12];
    const loop = (): void => {
      const scale = this.mood >= 0 ? scaleDawn : scaleDusk;
      const n = scale[Math.floor(Math.random() * scale.length)];
      this.bell(293.7 * Math.pow(2, n / 12) * (Math.random() < 0.3 ? 0.5 : 1), 0.05, 3.5, 'music', 0.5);
      window.setTimeout(loop, 3800 + Math.random() * 5200 - this.mood * 1200);
    };
    window.setTimeout(loop, 2500);
  }

}

export const audio = new AudioEngine();
