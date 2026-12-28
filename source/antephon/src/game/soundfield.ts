import { audio } from '../audio/engine';
import type { PlayOpts } from '../audio/engine';
import { MAX_WAVES, U } from '../render/materials';
import type { V3 } from '../world/sdf';
import { surfaceAt } from '../world/layout';

/** Seconds between a sound and its return. */
export const RETURN = 14;
export type Kind = 'live' | 'return' | 'ante' | 'echo' | 'world';
export interface Noise { pos: V3; loud: number; kind: Kind; what: string; t: number; born: number }
export interface Make { what: string; snd: string; pos: V3; loud: number; gain?: number; variants?: number; wave?: number; rate?: number; quiet?: boolean; keep?: boolean }

const COL: Record<Kind | 'body', V3> = { live: [0.42, 0.74, 1.05], return: [0.6, 0.3, 1.1], ante: [1.25, 0.78, 0.18], echo: [0.75, 0.2, 0.75], world: [0.5, 0.5, 0.55], body: [0.55, 0.47, 0.42] };
interface Wave { pos: V3; r: number; max: number; speed: number; k: number; col: V3; pri: number }

/** Everything audible that matters: made once, heard by whoever is there, kept by the salt, given back. */
export class SoundField {
  time = 0; private due: { at: number; m: Make; born: number }[] = []; private waves: Wave[] = []; private subs: ((n: Noise) => void)[] = [];
  /** 0..1: something louder is covering small sounds. */
  mask = 0; returned = 0; dead = false;
  on(f: (n: Noise) => void) { this.subs.push(f); }
  get pending() { return this.due; }

  emit(m: Make, kind: Kind = 'live', born = this.time) {
    const dead = this.dead || surfaceAt(m.pos[0], m.pos[1], m.pos[2]) === 'dead';
    if (!m.quiet) {
      const g = m.gain ?? 1, o: PlayOpts = { pos: m.pos, gain: g, variants: m.variants, rate: (m.rate ?? 1) * (0.96 + Math.random() * 0.08), wet: dead ? 0 : 0.6 };
      if (kind === 'return') Object.assign(o, { gain: g * 0.9, rate: (m.rate ?? 1) * 0.93, wet: 1.25, lowpass: 3400 });
      if (kind === 'echo') Object.assign(o, { gain: g * 0.8, rate: 0.8, wet: 1.4, lowpass: 2400 });
      audio.play(m.snd, o);
      // A return is preceded by itself, very faintly, backwards.
      if (kind === 'return' && m.loud > 10) audio.play(m.snd, { pos: m.pos, gain: g * 0.18, reverse: true, rate: 0.7, wet: 1.2, lowpass: 1800 });
    }
    if (!dead && (m.wave ?? m.loud) > 0.5) this.wave(m.pos, m.wave ?? m.loud, kind, m.loud);
    if (kind === 'live' && !dead && m.keep !== false) this.due.push({ at: this.time + RETURN, m, born: this.time });
    const n: Noise = { pos: m.pos, loud: dead ? 0 : m.loud, kind, what: m.what, t: this.time, born };
    for (const s of this.subs) s(n);
  }
  wave(pos: V3, max: number, kind: Kind | 'body', pri = max, k = 1) {
    const w: Wave = { pos: [...pos], r: 0.05, max, speed: 5 + max * 0.42, k: k * Math.min(1.5, 0.3 + max * 0.055), col: COL[kind], pri };
    if (this.waves.length >= MAX_WAVES) { let lo = 0; this.waves.forEach((q, i) => { if (q.pri * (1 - q.r / q.max * 0.6) < this.waves[lo]!.pri * (1 - this.waves[lo]!.r / this.waves[lo]!.max * 0.6)) lo = i; }); if (this.waves[lo]!.pri * 0.5 > pri) return; this.waves.splice(lo, 1); }
    this.waves.push(w);
  }
  forgetAll() { this.due.length = 0; this.waves.length = 0; this.mask = 0; }
  update(dt: number) {
    this.time += dt;
    while (this.due.length && this.due[0]!.at <= this.time) { const d = this.due.shift()!; if (d.m.loud > 3) this.returned++; this.emit(d.m, 'return', d.born); }
    for (const w of this.waves) { w.r += w.speed * dt * (1 - 0.55 * Math.min(1, w.r / w.max)); if (w.r > w.max * 0.7) w.k *= Math.exp(-dt * 1.5); }
    this.waves = this.waves.filter((w) => w.k > 0.02 && w.r < w.max * 1.4);
    for (let i = 0; i < MAX_WAVES; i++) { const w = this.waves[i], a = U.uWaves.value[i]!, b = U.uWaveC.value[i]!; if (w) { a.set(w.pos[0], w.pos[1], w.pos[2], w.r); b.set(w.col[0], w.col[1], w.col[2], w.k * Math.max(0, 1 - (w.r / w.max) * 0.55)); } else b.w = 0; }
  }
}
