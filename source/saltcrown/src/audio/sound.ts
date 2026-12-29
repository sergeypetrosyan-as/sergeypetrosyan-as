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
  /** 0..1 heat of the nearest fire as heard from the camera, and which side it is on (-1 left, 1 right). */
  fire: number;
  firePan: number;
  /** How hard the bow is driving down into the sea, 0..1. */
  plunge: number;
}

export interface Listener { x: number; y: number; z: number; fx: number; fz: number }

interface Loop { gain: GainNode; filter: BiquadFilterNode }

export class Sound {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private muffle!: BiquadFilterNode;
  private noise!: AudioBuffer;
  private brown!: AudioBuffer;
  private loops!: { surf: Loop; wash: Loop; wind: Loop; whistle: Loop; rain: Loop; harbour: Loop; deck: Loop; fire: Loop; roar: Loop };
  private firePan!: StereoPannerNode;
  private volume = 0.8;
  private listener: Listener = { x: 0, y: 0, z: 0, fx: 0, fz: 1 };
  private next = { creak: 2, gull: 4, bell: 3, flap: 0, chant: 12, swell: 0, crackle: 0, drip: 0, slam: 0, gust: 6, rope: 3 };
  private gust = 0;
  private lastEcho = -10;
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
    this.firePan = ctx.createStereoPanner();
    this.firePan.connect(this.master);
    const loop = (buffer: AudioBuffer, type: BiquadFilterType, frequency: number, q: number, out: AudioNode = this.master): Loop => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = frequency;
      filter.Q.value = q;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(filter).connect(gain).connect(out);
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
      // Rain drumming on the deck planks, under the hiss of it on the sea.
      deck: loop(this.brown, 'bandpass', 240, 0.8),
      fire: loop(this.noise, 'bandpass', 2100, 0.6, this.firePan),
      roar: loop(this.brown, 'lowpass', 300, 0.5, this.firePan),
    };
  }

  /** Leaving the sea for a menu: the burning stops with the voyage. */
  quiet(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.loops.fire.gain.gain.setTargetAtTime(0, t, 0.2);
    this.loops.roar.gain.gain.setTargetAtTime(0, t, 0.2);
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
    // The report rolls back off the water a moment later, and the carriage rumbles in across the deck.
    // One echo serves a whole broadside, and the extras give way when many guns speak at once.
    if (t - this.lastEcho > 0.5 && this.voices < 50) {
      this.lastEcho = t;
      this.burst(p.out, t + 0.32 + Math.random() * 0.12, this.brown, 'lowpass', 420, 70, p.level * 0.7, 0.2, 2.6);
    }
    if (p.level > 0.45 && this.voices < 45) this.burst(p.out, t + 0.05, this.brown, 'bandpass', 150, 90, p.level * 0.35, 0.03, 0.5, 2);
  }

  /** Canvas torn through by shot. */
  rip(x: number, z: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 60);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    this.burst(p.out, t, this.noise, 'bandpass', 3800, 1100, p.level * 0.4, 0.004, 0.32, 1.2);
    this.burst(p.out, t + 0.02, this.brown, 'lowpass', 800, 180, p.level * 0.35, 0.01, 0.2);
  }

  /** A mast going by the board: the crack, the long tearing fall, the crash. */
  mastFall(x: number, z: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 110);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    this.burst(p.out, t, this.noise, 'bandpass', 1700, 500, p.level * 1.1, 0.002, 0.12, 3);
    this.tone(p.out, t, 'triangle', 240, 70, p.level * 0.6, 0.003, 0.25);
    for (let i = 0; i < 14; i++) {
      const at = t + 0.15 + Math.pow(Math.random(), 0.7) * 1.9;
      this.burst(p.out, at, this.noise, 'bandpass', 700 + Math.random() * 2400, 500, p.level * 0.4, 0.002, 0.04 + Math.random() * 0.06, 6);
    }
    const f = 85 + Math.random() * 30;
    this.tone(p.out, t + 0.2, 'sawtooth', f * 1.5, f * 0.6, p.level * 0.25, 0.3, 1.9, 420);
    this.burst(p.out, t + 2.2, this.brown, 'lowpass', 600, 60, p.level * 1.3, 0.02, 1.4);
    this.burst(p.out, t + 2.25, this.noise, 'bandpass', 900, 2400, p.level * 0.45, 0.06, 1.3, 0.6);
  }

  /** A hull going down: timbers groaning under the load, and the air boiling out of her. */
  sinking(x: number, z: number): void {
    if (!this.ctx) return;
    const p = this.place(x, z, 150);
    if (!p) return;
    const t = this.ctx.currentTime + p.delay;
    for (let i = 0; i < 5; i++) {
      const f = 48 + Math.random() * 55;
      const at = t + 0.6 + i * 1.7 + Math.random() * 0.8;
      this.tone(p.out, at, 'sawtooth', f * (0.9 + Math.random() * 0.5), f * (0.6 + Math.random() * 0.5), p.level * 0.3, 0.5, 1.6 + Math.random() * 1.2, 260 + Math.random() * 260);
    }
    for (let i = 0; i < 26 && this.voices < 60; i++) {
      const at = t + 1 + Math.random() * 9;
      const f = 180 + Math.random() * 500;
      this.tone(p.out, at, 'sine', f, f * 1.9, p.level * 0.09, 0.01, 0.07 + Math.random() * 0.08);
    }
    this.burst(p.out, t + 1, this.noise, 'bandpass', 500, 1500, p.level * 0.3, 2.5, 9, 0.5);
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
    // Wreckage coming back down into the sea.
    for (let i = 0; i < 9; i++) {
      const at = t + 0.9 + Math.random() * 2.2;
      this.burst(p.out, at, this.noise, 'bandpass', 600 + Math.random() * 500, 2200, p.level * 0.14, 0.03, 0.5, 0.7);
      if (i % 3 === 0) this.tone(p.out, at, 'triangle', 150 + Math.random() * 90, 60, p.level * 0.16, 0.003, 0.18);
    }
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
    // Gusts arrive every so often, swell for a few seconds and die away.
    this.next.gust -= dt;
    if (this.next.gust <= 0) {
      this.next.gust = 5 + Math.random() * 11;
      this.gust = 0.5 + Math.random() * 0.5;
    }
    this.gust = Math.max(0, this.gust - dt * 0.22);
    const blow = Math.min(1.25, wind * (1 + Math.sin(Math.min(1, this.gust) * Math.PI) * 0.45));
    set(this.loops.wind, 0.05 + blow * blow * 0.55, 260 + blow * 420 + Math.sin(this.next.swell * 1.3) * 90);
    set(this.loops.whistle, Math.max(0, blow - 0.55) * 0.07, 800 + blow * 160 + Math.sin(this.next.swell * 0.9) * 240);
    set(this.loops.rain, a.rain * 0.16);
    set(this.loops.deck, a.rain * 0.11, 200 + a.rain * 90);
    const flicker = 0.75 + 0.25 * Math.sin(this.next.swell * 13.7) * Math.sin(this.next.swell * 5.1);
    set(this.loops.fire, a.fire * 0.05 * flicker, 1700 + a.fire * 900);
    set(this.loops.roar, a.fire * a.fire * 0.3 * flicker, 220 + a.fire * 160);
    this.firePan.pan.setTargetAtTime(Math.max(-0.8, Math.min(0.8, a.firePan)), t, 0.2);
    if (a.fire > 0.03) {
      this.next.crackle -= dt;
      if (this.next.crackle <= 0) {
        this.next.crackle = (0.02 + Math.random() * 0.16) / (0.4 + a.fire);
        const f = 1200 + Math.random() * 4200;
        this.burst(this.firePan, t, this.noise, 'bandpass', f, f * 0.6, a.fire * (0.05 + Math.random() * 0.16), 0.001, 0.012 + Math.random() * 0.03, 4);
        if (Math.random() < 0.06) this.tone(this.firePan, t, 'triangle', 300 + Math.random() * 200, 90, a.fire * 0.2, 0.002, 0.12);
      }
    }
    if (a.rain > 0.05 && !a.muffled) {
      this.next.drip -= dt;
      if (this.next.drip <= 0) {
        this.next.drip = (0.03 + Math.random() * 0.1) / a.rain;
        const f = 1500 + Math.random() * 3500;
        this.burst(this.master, t, this.noise, 'bandpass', f, f * 0.8, a.rain * (0.01 + Math.random() * 0.025), 0.001, 0.02, 9);
      }
    }
    // The bow coming down into a sea: a thump through the hull and the hiss of thrown water.
    this.next.slam -= dt;
    if (a.plunge > 0.35 && this.next.slam <= 0) {
      this.next.slam = 1.6 + Math.random() * 1.2;
      this.burst(this.master, t, this.brown, 'lowpass', 300, 50, a.plunge * 0.5, 0.03, 0.7);
      this.burst(this.master, t + 0.08, this.noise, 'bandpass', 900, 3200, a.plunge * 0.16, 0.12, 1.5, 0.5);
    }
    // Standing rigging working as she rolls: blocks knocking, hemp stretching.
    this.next.rope -= dt;
    if (this.next.rope <= 0) {
      this.next.rope = 1.5 + Math.random() * 5 / (0.4 + a.strain * 2 + wind);
      const f = 300 + Math.random() * 260;
      this.tone(this.master, t, 'sawtooth', f, f * (1.05 + Math.random() * 0.2), 0.008 + a.strain * 0.02, 0.06, 0.2 + Math.random() * 0.25, 1300 + Math.random() * 900);
      if (Math.random() < 0.5) this.burst(this.master, t + 0.1 + Math.random() * 0.3, this.noise, 'bandpass', 520 + Math.random() * 300, 400, 0.02 + a.strain * 0.04, 0.002, 0.03, 8);
    }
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
