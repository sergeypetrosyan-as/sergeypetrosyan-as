import { NOTE, type AudioCore } from './AudioCore';

/**
 * Synth voices for the sequencers. Every method schedules one note at an
 * absolute context time into the given destination and cleans up after itself.
 */
export class MusicVoices {
  private readonly ctx: AudioContext;

  constructor(private readonly core: AudioCore) {
    this.ctx = core.ctx;
  }

  private osc(type: OscillatorType, freq: number, t: number, stop: number, detune = 0): OscillatorNode {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    o.start(t);
    o.stop(stop);
    return o;
  }

  private noise(t: number, dur: number): AudioBufferSourceNode {
    const src = this.ctx.createBufferSource();
    src.buffer = this.core.noise;
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur);
    return src;
  }

  private filter(type: BiquadFilterType, freq: number, q = 1): BiquadFilterNode {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    return f;
  }

  private amp(t: number, attack: number, peak: number, decay: number): GainNode {
    const g = this.ctx.createGain();
    this.core.env(g, t, attack, peak, decay);
    return g;
  }

  private send(from: AudioNode, amount: number): void {
    const s = this.ctx.createGain();
    s.gain.value = amount;
    from.connect(s).connect(this.core.reverb);
  }

  kick(t: number, dest: AudioNode, vol = 0.9): void {
    const o = this.osc('sine', 140, t, t + 0.35);
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    o.connect(this.amp(t, 0.003, vol, 0.28)).connect(dest);
  }

  snare(t: number, dest: AudioNode, vol = 0.55): void {
    const g = this.amp(t, 0.002, vol, 0.22);
    this.noise(t, 0.3).connect(this.filter('bandpass', 1800, 0.7)).connect(g);
    g.connect(dest);
    this.send(g, 0.5);
    const o = this.osc('sine', 220, t, t + 0.15);
    o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
    o.connect(this.amp(t, 0.002, vol * 0.45, 0.1)).connect(dest);
  }

  hat(t: number, dest: AudioNode, vol = 0.04): void {
    this.noise(t, 0.07).connect(this.filter('highpass', 8000)).connect(this.amp(t, 0.001, vol, 0.04)).connect(dest);
  }

  /** Soft brushed snare for the shuffle. */
  brush(t: number, dest: AudioNode, vol = 0.1): void {
    this.noise(t, 0.2).connect(this.filter('bandpass', 3200, 0.5)).connect(this.amp(t, 0.012, vol, 0.13)).connect(dest);
  }

  bass(t: number, freq: number, dur: number, dest: AudioNode, vol = 0.32): void {
    const f = this.filter('lowpass', 900, 6);
    f.frequency.setValueAtTime(900, t);
    f.frequency.exponentialRampToValueAtTime(220, t + dur);
    this.osc('sawtooth', freq, t, t + dur + 0.05).connect(f).connect(this.amp(t, 0.005, vol, dur)).connect(dest);
  }

  /** Round upright / guitarrón style bass. */
  softBass(t: number, freq: number, dur: number, dest: AudioNode, vol = 0.34): void {
    const g = this.amp(t, 0.006, vol, dur);
    this.osc('triangle', freq, t, t + dur + 0.05).connect(g);
    this.osc('sine', freq * 2, t, t + dur + 0.05).connect(this.amp(t, 0.004, 0.25, dur * 0.4)).connect(g);
    g.connect(this.filter('lowpass', 700)).connect(dest);
  }

  arp(t: number, freq: number, dur: number, dest: AudioNode, vol = 0.06, echo?: AudioNode): void {
    const g = this.amp(t, 0.004, vol, dur);
    this.osc('square', freq, t, t + dur + 0.05).connect(this.filter('lowpass', 2400)).connect(g);
    g.connect(dest);
    if (echo) g.connect(echo);
  }

  pad(t: number, tones: readonly number[], dur: number, dest: AudioNode, vol = 0.05): void {
    const f = this.filter('lowpass', 1400);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.6, dur * 0.3));
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    f.connect(g);
    g.connect(dest);
    this.send(g, 0.8);
    for (const n of tones.slice(0, 3)) {
      for (const det of [-9, 9]) this.osc('sawtooth', NOTE(n), t, t + dur + 0.1, det).connect(f);
    }
  }

  lead(t: number, freq: number, dur: number, dest: AudioNode, vol = 0.07): void {
    const o = this.osc('sawtooth', freq, t, t + dur + 0.1);
    const vib = this.osc('sine', 5.5, t, t + dur + 0.1);
    const vg = this.ctx.createGain();
    vg.gain.value = 4;
    vib.connect(vg).connect(o.detune);
    const g = this.amp(t, 0.02, vol, dur);
    o.connect(this.filter('lowpass', 2600)).connect(g);
    g.connect(dest);
    this.send(g, 0.7);
  }

  /** Plucked string: bright attack that closes down quickly, like a baritone guitar. */
  pluck(t: number, freq: number, dur: number, dest: AudioNode, vol = 0.16, reverb = 0.5): void {
    const f = this.filter('lowpass', 3200, 2);
    f.frequency.setValueAtTime(Math.min(6000, freq * 14), t);
    f.frequency.exponentialRampToValueAtTime(Math.max(180, freq * 1.5), t + Math.min(dur, 0.5));
    const g = this.amp(t, 0.003, vol, dur);
    this.osc('sawtooth', freq, t, t + dur + 0.05).connect(f);
    this.osc('triangle', freq, t, t + dur + 0.05, 6).connect(f);
    f.connect(g);
    g.connect(dest);
    if (reverb > 0) this.send(g, reverb);
  }

  /** Distant slide-guitar cry gliding between two pitches. */
  slide(t: number, f0: number, f1: number, dur: number, dest: AudioNode, vol = 0.05): void {
    const o = this.osc('triangle', f0, t, t + dur + 0.1);
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.45);
    const vib = this.osc('sine', 4.6, t, t + dur + 0.1);
    const vg = this.ctx.createGain();
    vg.gain.setValueAtTime(0, t);
    vg.gain.linearRampToValueAtTime(14, t + dur * 0.7);
    vib.connect(vg).connect(o.detune);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + dur * 0.25);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(this.filter('lowpass', 1800)).connect(g);
    g.connect(dest);
    this.send(g, 1.4);
  }

  /** Brassy lead: saw through a formant band-pass with delayed vibrato. */
  trumpet(t: number, freq: number, dur: number, dest: AudioNode, vol = 0.08): void {
    const o = this.osc('sawtooth', freq, t, t + dur + 0.1);
    const vib = this.osc('sine', 6, t, t + dur + 0.1);
    const vg = this.ctx.createGain();
    vg.gain.setValueAtTime(0, t);
    vg.gain.linearRampToValueAtTime(12, t + dur);
    vib.connect(vg).connect(o.detune);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.03);
    g.gain.setValueAtTime(vol * 0.8, t + dur * 0.7);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(this.filter('bandpass', 1500, 1.1)).connect(g);
    g.connect(dest);
    this.send(g, 0.6);
  }

  /** Slightly out-of-tune upright piano. */
  piano(t: number, freq: number, dur: number, dest: AudioNode, vol = 0.12): void {
    const g = this.amp(t, 0.003, vol, dur);
    this.osc('triangle', freq, t, t + dur + 0.05, -7).connect(g);
    this.osc('triangle', freq, t, t + dur + 0.05, 8).connect(g);
    this.osc('square', freq * 2, t, t + dur + 0.05).connect(this.amp(t, 0.002, 0.12, dur * 0.3)).connect(g);
    g.connect(dest);
  }
}
