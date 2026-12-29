/** All sound is synthesised: surf, wind, timber, canvas, gunnery, weather, gulls, crew and harbour. */

export interface Ambience {
  wind: number;
  sea: number;
  speed: number;
  rain: number;
  strain: number;
  luff: number;
  /** 0..1 closeness to a harbour and to any coast. */
  harbour: number;
  coast: number;
  night: number;
  muffled: boolean;
}

export interface Listener { x: number; y: number; z: number; fx: number; fz: number }

interface Loop { gain: GainNode; filter: BiquadFilterNode }

export class Sound {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private muffle!: BiquadFilterNode;
  private noise!: AudioBuffer;
  private brown!: AudioBuffer;
  private loops!: { surf: Loop; wash: Loop; wind: Loop; whistle: Loop; rain: Loop; harbour: Loop };
  private volume = 0.8;
  private listener: Listener = { x: 0, y: 0, z: 0, fx: 0, fz: 1 };
  private next = { creak: 2, gull: 4, bell: 3, flap: 0, chant: 12, swell: 0 };
  private voices = 0;

  /** Browsers only allow audio after a gesture. */
  unlock(): void {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const ctx = (this.ctx = new AudioContext());
    this.muffle = ctx.createBiquadFilter();
    this.muffle.type = 'lowpass';
    this.muffle.frequency.value = 18000;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    this.master.connect(this.muffle).connect(comp).connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    this.brown = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate);
    const n = this.noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    const b = this.brown.getChannelData(0);
    let v = 0;
    for (let i = 0; i < b.length; i++) {
      v = (v + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      b[i] = v * 3.4;
    }
    const loop = (buffer: AudioBuffer, type: BiquadFilterType, frequency: number, q: number): Loop => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = frequency;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(filter).connect(gain).connect(this.master);
      src.start(0, Math.random() * 2);
      return { gain, filter };
    };
    this.loops = {
      surf: loop(this.brown, 'lowpass', 520, 0.4),
      wash: loop(this.noise, 'bandpass', 1500, 0.5),
      wind: loop(this.brown, 'bandpass', 420, 0.9),
      whistle: loop(this.noise, 'bandpass', 900, 9),
      rain: loop(this.noise, 'highpass', 2600, 0.3),
      harbour: loop(this.brown, 'bandpass', 330, 2.5),
    };
  }

  setVolume(v: number): void {
    this.volume = v;
    if (this.ctx) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  suspend(hidden: boolean): void {
    if (!this.ctx) return;
    if (hidden) void this.ctx.suspend();
    else void this.ctx.resume();
  }

  setListener(l: Listener): void {
    this.listener = l;
  }

  /** Gain, pan and delay for something happening at a place in the world. */
  private place(x: number, z: number, reach: number): { out: AudioNode; level: number; delay: number } | null {
    const ctx = this.ctx!;
    const dx = x - this.listener.x;
    const dz = z - this.listener.z;
    const d = Math.hypot(dx, dz);
    const level = 1 / (1 + d / reach);
    if (level < 0.04) return null;
    const pan = ctx.createStereoPanner();
    // Screen right is the listener's forward turned clockwise.
    pan.pan.value = Math.max(-0.9, Math.min(0.9, (-dx * this.listener.fz + dz * this.listener.fx) / (d + 20)));
    const air = ctx.createBiquadFilter();
    air.type = 'lowpass';
    air.frequency.value = Math.max(500, 16000 / (1 + d / 90));
    air.connect(pan).connect(this.master);
    return { out: air, level, delay: Math.min(3, d / 343) };
  }

  private burst(out: AudioNode, at: number, buffer: AudioBuffer, type: BiquadFilterType, from: number, to: number, gain: number, attack: number, length: number, q = 0.7): void {
    const ctx = this.ctx!;
    if (this.voices > 90) return;
    this.voices++;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, to), at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    src.connect(f).connect(g).connect(out);
    src.onended = () => this.voices--;
    src.start(at, Math.random() * 2);
    src.stop(at + length + 0.05);
  }

  private tone(out: AudioNode, at: number, type: OscillatorType, from: number, to: number, gain: number, attack: number, length: number, filter?: number): void {
    const ctx = this.ctx!;
    if (this.voices > 90) return;
    this.voices++;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, at);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    if (filter) {
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = filter;
      f.Q.value = 3;
      o.connect(f).connect(g).connect(out);
    } else o.connect(g).connect(out);
    o.onended = () => this.voices--;
    o.start(at);
    o.stop(at + length + 0.05);
  }

  cannon(x: number, z: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 90);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    const k = 0.9 + Math.random() * 0.25;
    this.burst(p.out, t, this.noise, 'lowpass', 5000 * k, 300, p.level * 0.9, 0.004, 0.22);
    this.burst(p.out, t, this.brown, 'lowpass', 700 * k, 60, p.level * 1.5, 0.008, 1.7);
    this.tone(p.out, t, 'sine', 95 * k, 28, p.level * 1.1, 0.005, 0.55);
  }

  impact(x: number, z: number, size: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 70);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    this.tone(p.out, t, 'triangle', 190, 55, p.level * 0.55 * size, 0.003, 0.3);
    this.burst(p.out, t, this.noise, 'bandpass', 2400, 500, p.level * 0.7 * size, 0.003, 0.35, 1.4);
    // Splintering timber.
    for (let i = 0; i < 5; i++) this.burst(p.out, t + Math.random() * 0.28, this.noise, 'bandpass', 900 + Math.random() * 2600, 700, p.level * 0.35 * size, 0.002, 0.05, 7);
  }

  splash(x: number, z: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 55);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    this.burst(p.out, t, this.noise, 'bandpass', 700, 2600, p.level * 0.4, 0.05, 1.1, 0.6);
    this.burst(p.out, t, this.brown, 'lowpass', 500, 120, p.level * 0.5, 0.01, 0.4);
  }

  explosion(x: number, z: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 220);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    this.burst(p.out, t, this.noise, 'lowpass', 7000, 200, p.level, 0.004, 0.7);
    this.burst(p.out, t, this.brown, 'lowpass', 900, 35, p.level * 1.8, 0.01, 3.2);
    this.tone(p.out, t, 'sine', 70, 22, p.level * 1.2, 0.008, 1.3);
  }

  thunder(x: number, z: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 900);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    this.burst(p.out, t, this.noise, 'bandpass', 3000, 300, p.level * 0.7, 0.01, 0.6, 0.5);
    for (let i = 0; i < 4; i++) this.burst(p.out, t + i * 0.45 + Math.random() * 0.3, this.brown, 'lowpass', 360, 45, p.level * (1.4 - i * 0.22), 0.09, 2.4);
  }

  /** A short gang shout, built from buzzing voices through vowel filters. */
  shout(gain = 0.25, vowel = 700): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const f = 105 + Math.random() * 70;
      this.tone(this.master, t + Math.random() * 0.09, 'sawtooth', f * 1.15, f * 0.82, gain * 0.5, 0.05, 0.45 + Math.random() * 0.15, vowel + Math.random() * 180);
    }
  }

  coin(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const [i, f] of [1760, 2350, 2790].entries()) this.tone(this.master, t + i * 0.07, 'sine', f, f * 0.995, 0.12, 0.004, 0.5);
  }

  click(): void {
    if (!this.ctx) return;
    this.burst(this.master, this.ctx.currentTime, this.noise, 'bandpass', 1900, 900, 0.14, 0.002, 0.06, 5);
  }

  update(a: Ambience, dt: number): void {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime;
    const set = (l: Loop, gain: number, freq?: number): void => {
      l.gain.gain.setTargetAtTime(gain, t, 0.3);
      if (freq) l.filter.frequency.setTargetAtTime(freq, t, 0.4);
    };
    this.muffle.frequency.setTargetAtTime(a.muffled ? 450 : 18000, t, 0.1);
    this.next.swell += dt;
    const swell = 0.75 + 0.25 * Math.sin(this.next.swell * 0.7) * Math.sin(this.next.swell * 0.23 + 1);
    const wind = Math.min(1, a.wind / 22);
    set(this.loops.surf, (0.14 + a.sea * 0.09 + a.coast * 0.08) * swell, 420 + a.sea * 160);
    set(this.loops.wash, Math.min(0.16, a.speed * 0.011) + a.coast * 0.03 * swell);
    set(this.loops.wind, 0.05 + wind * wind * 0.55, 260 + wind * 420 + Math.sin(this.next.swell * 1.3) * 90);
    set(this.loops.whistle, Math.max(0, wind - 0.55) * 0.07, 800 + Math.sin(this.next.swell * 0.9) * 240);
    set(this.loops.rain, a.rain * 0.16);
    set(this.loops.harbour, a.harbour * 0.12 * (0.7 + 0.3 * Math.sin(this.next.swell * 5.3) * Math.sin(this.next.swell * 2.1)));

    this.next.creak -= dt;
    if (this.next.creak <= 0) {
      this.next.creak = 1.2 + Math.random() * 4 / (0.5 + a.strain * 3);
      const f = 70 + Math.random() * 120;
      this.tone(this.master, t, 'sawtooth', f, f * (0.7 + Math.random() * 0.6), 0.03 + a.strain * 0.05, 0.12, 0.35 + Math.random() * 0.6, 500 + Math.random() * 700);
      if (Math.random() < 0.3) this.tone(this.master, t + 0.2, 'triangle', 640, 910, 0.012, 0.1, 0.3, 900);
    }
    this.next.flap -= dt;
    if (a.luff > 0.3 && this.next.flap <= 0) {
      this.next.flap = 0.12 + Math.random() * 0.3;
      this.burst(this.master, t, this.brown, 'lowpass', 900, 200, 0.18 * a.luff, 0.01, 0.14);
    }
    this.next.gull -= dt;
    if (this.next.gull <= 0) {
      this.next.gull = 2 + Math.random() * 7;
      if (a.coast > 0.15 && a.night < 0.5 && a.rain < 0.4) {
        const f = 1300 + Math.random() * 500;
        for (let i = 0; i < 1 + Math.floor(Math.random() * 3); i++) this.tone(this.master, t + i * 0.28, 'sawtooth', f * 1.25, f * 0.8, 0.02 * a.coast, 0.04, 0.24, f * 1.4);
      }
    }
    this.next.bell -= dt;
    if (this.next.bell <= 0) {
      this.next.bell = 9 + Math.random() * 14;
      if (a.harbour > 0.3) {
        for (const [m, g] of [[1, 0.09], [2.76, 0.04], [5.4, 0.015]] as const) this.tone(this.master, t, 'sine', 520 * m, 519 * m, g * a.harbour, 0.005, 2.6);
      }
    }
    this.next.chant -= dt;
    if (this.next.chant <= 0) {
      this.next.chant = 14 + Math.random() * 18;
      if (a.speed > 2) this.shout(0.07, 520);
    }
  }
}
