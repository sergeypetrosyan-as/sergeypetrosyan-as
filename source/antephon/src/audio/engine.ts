import type { V3 } from '../world/sdf';
import { impulse, note, setRate, speak, synth } from './dsp';

export interface PlayOpts { pos?: V3; gain?: number; rate?: number; loop?: boolean; reverse?: boolean; variants?: number; wet?: number; inner?: boolean; delay?: number; lowpass?: number; ref?: number }
export interface Voice { setPos(p: V3): void; setGain(g: number, t?: number): void; setRate(r: number): void; stop(fade?: number): void; readonly alive: boolean }
interface Live { pos: V3 | null; base: number; ref: number; g: GainNode; lp: BiquadFilterNode; pan: PannerNode | null; cap: number; user: number; loop: boolean; oc: number; at: number }
const DUD: Voice = { setPos() {}, setGain() {}, setRate() {}, stop() {}, alive: false };

export class Audio {
  ctx: AudioContext | null = null;
  private world!: GainNode; private send!: GainNode; private inner!: GainNode; private hush!: BiquadFilterNode; private hushG!: GainNode; private master!: GainNode;
  private leftLP!: BiquadFilterNode; private leftG!: GainNode; private leftB!: GainNode;
  private conv: { c: ConvolverNode; g: GainNode }[] = []; private which = 0; private irs = new Map<number, AudioBuffer>(); private zoneKey = '';
  private bufs = new Map<string, AudioBuffer>(); private live = new Set<Live>();
  private ear: V3 = [0, 1.6, 0]; private occT = 0;
  volume = 0.8; deaf = 1; hushed = 0;
  occluded: (a: V3, b: V3) => number = () => 0;
  caption: ((text: string, pos: V3 | null) => void) | null = null;

  /** Must be called from a user gesture. */
  start() {
    if (this.ctx) { void this.ctx.resume(); return; }
    const c = (this.ctx = new AudioContext({ latencyHint: 'interactive' })); setRate(c.sampleRate);
    this.master = c.createGain(); this.master.gain.value = this.volume;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.22;
    this.master.connect(comp).connect(c.destination);
    // Maud's left ear.
    const split = c.createChannelSplitter(2), merge = c.createChannelMerger(2), stereo = c.createGain(); stereo.channelCount = 2; stereo.channelCountMode = 'explicit';
    this.leftLP = c.createBiquadFilter(); this.leftLP.type = 'lowpass'; this.leftLP.frequency.value = 420; this.leftG = c.createGain(); this.leftB = c.createGain();
    stereo.connect(split); split.connect(this.leftLP, 0); this.leftLP.connect(this.leftG).connect(merge, 0, 0); split.connect(this.leftB, 0); this.leftB.connect(merge, 0, 0); split.connect(merge, 1, 1); merge.connect(this.master);
    this.setDeaf(this.deaf, 0);
    this.hush = c.createBiquadFilter(); this.hush.type = 'lowpass'; this.hush.frequency.value = 20000; this.hushG = c.createGain(); this.hush.connect(this.hushG).connect(stereo);
    this.world = c.createGain(); this.world.connect(this.hush); this.send = c.createGain();
    for (let i = 0; i < 2; i++) { const cv = c.createConvolver(), g = c.createGain(); g.gain.value = 0; this.send.connect(cv); cv.connect(g).connect(this.hush); this.conv.push({ c: cv, g }); }
    this.inner = c.createGain(); this.inner.connect(stereo);
  }
  get running() { return this.ctx?.state === 'running'; }
  suspend(on: boolean) { if (!this.ctx) return; void (on ? this.ctx.suspend() : this.ctx.resume()); }
  setVolume(v: number) { this.volume = v; if (this.ctx) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }
  /** 1 = deaf left ear, 0 = both ears whole. */
  setDeaf(k: number, t = 1) {
    this.deaf = k; if (!this.ctx) return; const n = this.ctx.currentTime, tc = Math.max(0.01, t / 3);
    this.leftG.gain.setTargetAtTime(k * 0.42, n, tc); this.leftB.gain.setTargetAtTime(1 - k, n, tc);
  }
  setHush(k: number) {
    if (!this.ctx || Math.abs(k - this.hushed) < 0.01) return; this.hushed = k; const n = this.ctx.currentTime;
    this.hush.frequency.setTargetAtTime(k > 0.5 ? 130 : 20000, n, 0.05); this.hushG.gain.setTargetAtTime(k > 0.5 ? 0.14 : 1, n, 0.06);
  }
  duck(g: number, t = 0.5) { if (this.ctx) { this.world.gain.setTargetAtTime(g, this.ctx.currentTime, t / 3); this.send.gain.setTargetAtTime(g, this.ctx.currentTime, t / 3); } }
  setRoom(id: string, wet: number, decay: number) {
    if (!this.ctx || id === this.zoneKey) return; this.zoneKey = id; const n = this.ctx.currentTime;
    this.conv[this.which]!.g.gain.setTargetAtTime(0, n, 0.35); if (wet <= 0) return; this.which ^= 1;
    let ir = this.irs.get(decay); if (!ir) { const [l, r] = impulse(decay); ir = this.ctx.createBuffer(2, l.length, this.ctx.sampleRate); ir.getChannelData(0).set(l); ir.getChannelData(1).set(r); this.irs.set(decay, ir); }
    this.conv[this.which]!.c.buffer = ir; this.conv[this.which]!.g.gain.setTargetAtTime(wet, n, 0.3);
  }
  private buffer(key: string, gen: () => Float32Array): AudioBuffer {
    let b = this.bufs.get(key); if (!b) { const d = gen(); b = this.ctx!.createBuffer(1, d.length, this.ctx!.sampleRate); b.getChannelData(0).set(d); this.bufs.set(key, b); } return b;
  }
  /** Render ahead of need so nothing hitches mid-scare. */
  warm(names: [string, number][]) { if (!this.ctx) return; for (const [n, v] of names) for (let i = 0; i < v; i++) this.buffer(n + i, () => synth(n, i)); }

  play(name: string, o: PlayOpts = {}): Voice {
    if (!this.ctx) return DUD; const v = o.variants ? (Math.random() * o.variants) | 0 : 0;
    return this.out(this.buffer(name + v, () => synth(name, v)), name + v, o);
  }
  say(text: string, how: Parameters<typeof speak>[1], o: PlayOpts = {}): Voice { if (!this.ctx) return DUD; return this.out(this.buffer('say:' + text, () => speak(text, how)), 'say:' + text, o); }
  tone(freq: number, sec: number, o: PlayOpts = {}): Voice { if (!this.ctx) return DUD; const k = `n${freq.toFixed(1)}:${sec}`; return this.out(this.buffer(k, () => note(freq, sec)), k, o); }

  private out(buf: AudioBuffer, key: string, o: PlayOpts): Voice {
    const c = this.ctx!;
    if (o.reverse) { const src = buf; buf = this.buffer('rev:' + key, () => src.getChannelData(0).slice().reverse()); }
    const s = c.createBufferSource(); s.buffer = buf; s.loop = !!o.loop; s.playbackRate.value = o.rate ?? 1;
    const g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = o.lowpass ?? 20000; s.connect(lp).connect(g);
    let pan: PannerNode | null = null;
    if (o.inner) g.connect(this.inner);
    else {
      if (o.pos) { pan = c.createPanner(); pan.panningModel = 'HRTF'; pan.distanceModel = 'linear'; pan.rolloffFactor = 0; g.connect(pan).connect(this.world); } else g.connect(this.world);
      const w = c.createGain(); w.gain.value = o.wet ?? 0.6; g.connect(w).connect(this.send);
    }
    const l: Live = { pos: o.pos ? [...o.pos] : null, base: o.gain ?? 1, ref: o.ref ?? 2.4, g, lp, pan, cap: o.lowpass ?? 20000, user: 1, loop: !!o.loop, oc: 0, at: -1 };
    this.place(l, 0); this.live.add(l); let alive = true;
    s.onended = () => { alive = false; this.live.delete(l); g.disconnect(); pan?.disconnect(); };
    s.start(c.currentTime + (o.delay ?? 0));
    const self = this;
    return {
      get alive() { return alive; }, setPos(p) { l.pos = [p[0], p[1], p[2]]; }, setRate(r) { s.playbackRate.setTargetAtTime(r, c.currentTime, 0.1); },
      setGain(v, t = 0.1) { l.user = v; self.place(l, t); }, stop(f = 0.05) { if (!alive) return; g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0, c.currentTime, f / 3); s.stop(c.currentTime + f + 0.05); },
    };
  }
  private place(l: Live, t: number) {
    const n = this.ctx!.currentTime; let gain = l.base * l.user;
    if (l.pos && l.pan) {
      const d = Math.hypot(l.pos[0] - this.ear[0], l.pos[1] - this.ear[1], l.pos[2] - this.ear[2]);
      if (n - l.at > 0.28 || l.at < 0) { l.at = n - Math.random() * 0.08; l.oc = d > 0.8 ? this.occluded(this.ear, l.pos) : 0; } const oc = l.oc; gain *= (l.ref / (l.ref + Math.max(0, d - 1))) * (1 - oc * 0.5);
      const f = Math.min(l.cap, oc > 0 ? 900 - 350 * oc : 20000 / (1 + d * 0.06));
      if (t) l.lp.frequency.setTargetAtTime(f, n, t); else l.lp.frequency.value = f;
      if (l.pan.positionX) { const px = l.pan; px.positionX.setTargetAtTime(l.pos[0], n, 0.02); px.positionY.setTargetAtTime(l.pos[1], n, 0.02); px.positionZ.setTargetAtTime(l.pos[2], n, 0.02); if (!t) { px.positionX.value = l.pos[0]; px.positionY.value = l.pos[1]; px.positionZ.value = l.pos[2]; } }
    }
    if (t) l.g.gain.setTargetAtTime(gain, n, t); else l.g.gain.value = gain;
  }
  listen(p: V3, fwd: V3, dt: number) {
    if (!this.ctx) return; this.ear = p; const L = this.ctx.listener, n = this.ctx.currentTime;
    if (L.positionX) { L.positionX.setTargetAtTime(p[0], n, 0.015); L.positionY.setTargetAtTime(p[1], n, 0.015); L.positionZ.setTargetAtTime(p[2], n, 0.015); L.forwardX.setTargetAtTime(fwd[0], n, 0.015); L.forwardY.setTargetAtTime(fwd[1], n, 0.015); L.forwardZ.setTargetAtTime(fwd[2], n, 0.015); }
    else { L.setPosition(...p); L.setOrientation(...fwd, 0, 1, 0); }
    this.occT -= dt; if (this.occT <= 0) { this.occT = 0.09; for (const l of this.live) if (l.pos) this.place(l, 0.06); }
  }
}
export const audio = new Audio();

/** The three-one-two, slowed until it is almost a melody. */
export function theme(kind: 'title' | 'reveal' | 'end' | 'dread', gain = 0.5) {
  const seqs: Record<string, [number, number, number][]> = {
    title: [[146.8, 0, 6], [146.8, 1.6, 6], [138.6, 3.2, 8], [110, 7.2, 9], [174.6, 11.4, 7], [164.8, 13, 10], [73.4, 0, 14]],
    reveal: [[73.4, 0, 9], [77.8, 0.3, 9], [220, 1.2, 5], [233.1, 2, 6], [311.1, 3.2, 7]],
    end: [[146.8, 0, 7], [146.8, 1.8, 7], [174.6, 3.6, 8], [220, 7.4, 9], [196, 11.2, 8], [174.6, 13.4, 12], [73.4, 0, 12], [87.3, 11, 14]],
    dread: [[55, 0, 10], [58.3, 1.5, 10], [116.5, 4, 7]],
  };
  return seqs[kind]!.map(([f, t, d]) => audio.tone(f, d, { gain, delay: t, wet: 1 }));
}
