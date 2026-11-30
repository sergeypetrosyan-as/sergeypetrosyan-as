/**
 * Audio graph root: context, buses, shared noise buffers, listener, and the
 * bookkeeping that lets one-shot voices clean up after themselves.
 *
 *   sources → [sfx | music | ambience bus] → master → compressor → destination
 */

const MAX_VOICES = 24;

export interface ShotOptions {
  at?: { x: number; z: number };
  gain?: number;
  /** Panner reference distance; larger carries further. */
  ref?: number;
  maxDistance?: number;
  rolloff?: number;
  /** Counted voices are subject to the polyphony cap. */
  counted?: boolean;
}

/**
 * A short-lived group of sources sharing one output (and optionally one panner).
 * Every source registers with `add`; when the last one ends the whole group is disconnected.
 */
export class Shot {
  readonly input: GainNode;
  private pending = 0;
  private nodes: AudioNode[];
  private core: AudioCore;
  private counted: boolean;

  constructor(core: AudioCore, input: GainNode, nodes: AudioNode[], counted: boolean) {
    this.core = core;
    this.input = input;
    this.nodes = nodes;
    this.counted = counted;
    if (counted) core.voices++;
  }

  /** Register a scheduled source and the private nodes between it and `input`. */
  add(src: AudioScheduledSourceNode, chain: AudioNode[] = []): void {
    this.pending++;
    src.onended = () => {
      src.disconnect();
      for (const n of chain) n.disconnect();
      if (--this.pending === 0) this.dispose();
    };
  }

  private dispose(): void {
    for (const n of this.nodes) n.disconnect();
    if (this.counted) this.core.voices = Math.max(0, this.core.voices - 1);
  }
}

export class AudioCore {
  ctx: AudioContext | null = null;
  master!: GainNode;
  sfxBus!: GainNode;
  musicBus!: GainNode;
  ambBus!: GainNode;
  /** Low-pass on the ambience bus: indoor muffling and the underwater world. */
  ambFilter!: BiquadFilterNode;
  white!: AudioBuffer;
  brown!: AudioBuffer;
  voices = 0;
  listener = { x: 0, y: 0, z: 0, yaw: 0 };
  private volumes = { master: 0.8, music: 0.6, sfx: 0.8 };

  get ready(): boolean {
    return this.ctx !== null;
  }
  get now(): number {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended' && !this.suspended) void this.ctx.resume();
      return;
    }
    let ctx: AudioContext;
    try {
      ctx = new AudioContext({ latencyHint: 'interactive' });
    } catch {
      return; // No audio device / blocked: stay silent.
    }
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 3.5;
    comp.attack.value = 0.008;
    comp.release.value = 0.28;
    comp.connect(ctx.destination);
    this.master = ctx.createGain();
    this.master.connect(comp);
    this.sfxBus = ctx.createGain();
    this.musicBus = ctx.createGain();
    this.ambBus = ctx.createGain();
    this.ambFilter = ctx.createBiquadFilter();
    this.ambFilter.type = 'lowpass';
    this.ambFilter.frequency.value = 18000;
    this.ambFilter.Q.value = 0.4;
    this.sfxBus.connect(this.master);
    this.musicBus.connect(this.master);
    this.ambBus.connect(this.ambFilter).connect(this.master);
    this.white = this.makeNoise(2.5, false);
    this.brown = this.makeNoise(4, true);
    this.applyVolumes(0);
    void ctx.resume();
  }

  private suspended = false;
  suspend(on: boolean): void {
    this.suspended = on;
    if (!this.ctx) return;
    if (on && this.ctx.state === 'running') void this.ctx.suspend();
    else if (!on && this.ctx.state === 'suspended') void this.ctx.resume();
  }

  setVolumes(master: number, music: number, sfx: number): void {
    this.volumes = { master, music, sfx };
    this.applyVolumes(0.08);
  }

  private applyVolumes(tc: number): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const v = this.volumes;
    const set = (p: AudioParam, x: number): void => {
      if (tc <= 0) p.value = x;
      else p.setTargetAtTime(x, t, tc);
    };
    // Perceptual taper: sliders feel linear when gain follows the square.
    set(this.master.gain, v.master * v.master);
    set(this.musicBus.gain, v.music * v.music);
    set(this.sfxBus.gain, v.sfx * v.sfx);
    set(this.ambBus.gain, v.sfx * v.sfx * 0.9);
  }

  setListener(x: number, y: number, z: number, yaw: number): void {
    this.listener = { x, y, z, yaw };
    if (!this.ctx) return;
    const l = this.ctx.listener;
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    if (l.positionX) {
      const t = this.ctx.currentTime;
      l.positionX.setTargetAtTime(x, t, 0.03);
      l.positionY.setTargetAtTime(y, t, 0.03);
      l.positionZ.setTargetAtTime(z, t, 0.03);
      l.forwardX.setTargetAtTime(fx, t, 0.03);
      l.forwardY.value = 0;
      l.forwardZ.setTargetAtTime(fz, t, 0.03);
      l.upX.value = 0;
      l.upY.value = 1;
      l.upZ.value = 0;
    } else {
      l.setPosition(x, y, z);
      l.setOrientation(fx, 0, fz, 0, 1, 0);
    }
  }

  /** Open a one-shot voice group on a bus. Returns null when silent or over the polyphony cap. */
  shot(bus: GainNode, o: ShotOptions = {}): Shot | null {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return null;
    const counted = o.counted ?? true;
    if (counted && this.voices >= MAX_VOICES) return null;
    const input = ctx.createGain();
    input.gain.value = o.gain ?? 1;
    const nodes: AudioNode[] = [input];
    if (o.at) {
      const p = ctx.createPanner();
      p.panningModel = 'equalpower';
      p.distanceModel = 'inverse';
      p.refDistance = o.ref ?? 6;
      p.maxDistance = o.maxDistance ?? 220;
      p.rolloffFactor = o.rolloff ?? 1;
      p.positionX.value = o.at.x;
      p.positionY.value = this.listener.y;
      p.positionZ.value = o.at.z;
      input.connect(p).connect(bus);
      nodes.push(p);
    } else input.connect(bus);
    return new Shot(this, input, nodes, counted);
  }

  /** Looping noise source for persistent beds. Starts at a random offset so layers do not correlate. */
  noiseLoop(brown: boolean): AudioBufferSourceNode {
    const src = this.ctx!.createBufferSource();
    src.buffer = brown ? this.brown : this.white;
    src.loop = true;
    src.start(0, Math.random() * src.buffer.duration);
    return src;
  }

  private makeNoise(seconds: number, brown: boolean): AudioBuffer {
    const ctx = this.ctx!;
    const n = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      } else d[i] = w;
    }
    // Short crossfade across the loop seam so brown noise does not click.
    const fade = Math.min(2048, n >> 2);
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      d[n - fade + i] = d[n - fade + i] * (1 - k) + d[i] * k;
    }
    return buf;
  }
}
