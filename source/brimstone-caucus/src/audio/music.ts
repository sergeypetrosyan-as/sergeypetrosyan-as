// Look-ahead scheduler that plays one generative track at a time and crossfades between them.
import { Band } from './band.ts';
import { mulberry32 } from './synth.ts';
import type { Graph, Rng } from './synth.ts';
import { TRACKS } from './tracks.ts';
import type { TrackDef } from './tracks.ts';
import type { MusicTrack } from './types.ts';

const TICK_MS = 50;
const AHEAD = 0.2;
const FADE = 1.2;

interface Playing {
  def: TrackDef;
  band: Band;
  gain: GainNode;
  rng: Rng;
  bar: number;
  step: number;
  next: number;
}

export class MusicPlayer {
  private cur: Playing | null = null;
  private name: MusicTrack = 'none';
  private timer: number | null = null;
  private scale = 1;

  constructor(
    private readonly g: Graph,
    private readonly dest: AudioNode,
    private readonly bend: AudioNode | null,
  ) {}

  play(name: MusicTrack): void {
    if (name === this.name) return;
    this.name = name;
    const ctx = this.g.ctx;
    const now = ctx.currentTime;
    const old = this.cur;
    this.cur = null;
    if (old) {
      const og = old.gain;
      og.gain.cancelScheduledValues(now);
      og.gain.setValueAtTime(og.gain.value, now);
      og.gain.linearRampToValueAtTime(0, now + FADE);
      window.setTimeout(() => og.disconnect(), (FADE + 0.3) * 1000);
    }
    if (name === 'none') {
      if (this.timer !== null) window.clearInterval(this.timer);
      this.timer = null;
      return;
    }
    const def = TRACKS[name]();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(1, now + (old ? FADE : 0.4));
    gain.connect(this.dest);
    this.cur = {
      def, gain,
      band: new Band(this.g, gain, this.bend),
      rng: mulberry32(def.seed),
      bar: 0, step: 0,
      next: now + 0.06,
    };
    if (this.timer === null) this.timer = window.setInterval(() => this.tick(), TICK_MS);
    this.tick();
  }

  /** Slow motion: tempo follows the scale; already-scheduled notes simply play out. */
  setScale(scale: number): void {
    this.scale = Math.max(0.15, Math.min(2, scale));
  }

  private tick(): void {
    const c = this.cur;
    if (!c) return;
    const now = this.g.ctx.currentTime;
    // Timer was throttled (background tab): skip ahead instead of bursting.
    if (c.next < now - 0.05) c.next = now + 0.02;
    while (c.next < now + AHEAD) {
      const sd = 60 / c.def.bpm / c.def.beat / this.scale;
      c.def.play(c.band, c.bar, c.step, c.next, sd, c.rng);
      c.next += sd;
      if (++c.step >= c.def.steps) {
        c.step = 0;
        if (++c.bar >= c.def.bars) c.bar = c.def.loopFrom ?? 0;
      }
    }
  }
}
