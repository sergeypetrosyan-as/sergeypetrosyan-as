import type { SurfaceKind, VehicleKind, WeaponId } from '../game/Types';
import { NOTE, clamp01, type AudioCore } from './AudioCore';

/**
 * Synthesized one-shots. Each sound is a few enveloped tones / noise bursts;
 * frequent ones are rate-limited so a firefight cannot flood the context.
 */
export class Sfx {
  constructor(private readonly c: AudioCore) {}

  private notes(type: OscillatorType, midi: readonly number[], gap: number, dur: number, vol: number, reverb = 0.4, dest?: AudioNode): void {
    midi.forEach((n, i) => this.c.tone({ type, f0: NOTE(n), dur, vol, delay: i * gap, reverb, dest }));
  }

  // ------------------------------------------------------------------ combat
  shoot(id: WeaponId, distance01 = 0): void {
    if (!this.c.allow(`shoot-${id}`, 0.04)) return;
    const c = this.c;
    const dest = c.at(distance01);
    if (id === 'pistol') {
      c.noiseHit({ freq: 2600, q: 0.8, sweepTo: 600, dur: 0.09, vol: 0.5, dest });
      c.tone({ type: 'square', f0: 900, f1: 120, dur: 0.12, vol: 0.2, dest });
      c.tone({ f0: 170, f1: 50, dur: 0.12, vol: 0.45, dest });
      c.noiseHit({ type: 'lowpass', freq: 1100, sweepTo: 300, dur: 0.4, vol: 0.1, delay: 0.03, dest, reverb: 1 });
    } else if (id === 'rifle') {
      c.noiseHit({ type: 'highpass', freq: 1700, dur: 0.06, vol: 0.34, dest });
      c.tone({ type: 'sawtooth', f0: 1300, f1: 220, dur: 0.08, vol: 0.15, dest });
      c.tone({ f0: 130, f1: 45, dur: 0.08, vol: 0.32, dest });
      c.noiseHit({ type: 'lowpass', freq: 1400, sweepTo: 400, dur: 0.25, vol: 0.06, delay: 0.02, dest, reverb: 0.8 });
    } else {
      c.noiseHit({ type: 'lowpass', freq: 1500, sweepTo: 180, dur: 0.3, vol: 0.75, dest, reverb: 0.5 });
      c.noiseHit({ freq: 3200, q: 0.6, dur: 0.05, vol: 0.35, dest });
      c.tone({ f0: 115, f1: 34, dur: 0.26, vol: 0.6, dest });
      c.noiseHit({ type: 'lowpass', freq: 700, sweepTo: 150, dur: 0.7, vol: 0.14, delay: 0.05, dest, reverb: 1.2 });
      // Pump action.
      c.noiseHit({ freq: 1600, q: 3, dur: 0.04, vol: 0.14, delay: 0.36, dest });
      c.noiseHit({ freq: 2200, q: 3, dur: 0.04, vol: 0.16, delay: 0.5, dest });
    }
  }

  enemyShoot(dist: number): void {
    if (!this.c.allow('enemyShoot', 0.05)) return;
    const dest = this.c.at(clamp01(dist / 70));
    this.c.noiseHit({ freq: 2000, q: 0.8, sweepTo: 500, dur: 0.08, vol: 0.3, dest });
    this.c.tone({ type: 'sawtooth', f0: 700, f1: 160, dur: 0.14, vol: 0.16, dest, reverb: 0.5 });
  }

  explosion(distance01: number): void {
    if (!this.c.allow('explosion', 0.08)) return;
    const c = this.c;
    const d = clamp01(distance01);
    const dest = c.at(d * 0.8);
    const delay = d * 0.35;
    c.noiseHit({ type: 'highpass', freq: 1200, dur: 0.1, vol: 0.5, delay, dest });
    c.noiseHit({ type: 'lowpass', freq: 1100, sweepTo: 60, dur: 1.3, vol: 0.95, delay, dest, reverb: 0.9 });
    c.tone({ f0: 95, f1: 26, dur: 0.9, vol: 0.85, delay, dest });
    c.noiseHit({ type: 'lowpass', freq: 300, sweepTo: 60, dur: 2.2, vol: 0.25, delay: delay + 0.3, attack: 0.2, dest });
  }

  dryFire(): void {
    this.c.tone({ type: 'square', f0: 1800, f1: 1700, dur: 0.03, vol: 0.12 });
    this.c.noiseHit({ freq: 3000, q: 4, dur: 0.02, vol: 0.1 });
  }

  reload(id: WeaponId): void {
    const c = this.c;
    c.tone({ type: 'square', f0: 300, f1: 260, dur: 0.04, vol: 0.14 });
    c.noiseHit({ freq: 3000, q: 3, dur: 0.05, vol: 0.2, delay: 0.12 });
    if (id === 'shotgun') {
      for (let i = 0; i < 3; i++) c.noiseHit({ freq: 1400, q: 4, dur: 0.05, vol: 0.18, delay: 0.3 + i * 0.28 });
    } else {
      c.tone({ type: 'square', f0: 520, f1: 480, dur: 0.04, vol: 0.14, delay: id === 'rifle' ? 0.5 : 0.3 });
    }
  }

  reloadDone(): void {
    this.c.tone({ type: 'square', f0: 700, f1: 900, dur: 0.05, vol: 0.14 });
    this.c.noiseHit({ freq: 2400, q: 4, dur: 0.04, vol: 0.18, delay: 0.05 });
  }

  switchWeapon(): void {
    this.c.noiseHit({ freq: 1800, q: 2, dur: 0.05, vol: 0.14 });
    this.c.tone({ type: 'triangle', f0: 600, f1: 900, dur: 0.06, vol: 0.14 });
  }

  holster(drawn: boolean): void {
    const c = this.c;
    c.noiseHit({ freq: drawn ? 900 : 1600, sweepTo: drawn ? 2200 : 700, q: 1.2, dur: 0.14, vol: 0.14, attack: 0.02 });
    c.noiseHit({ freq: 2600, q: 5, dur: 0.03, vol: 0.14, delay: drawn ? 0.14 : 0.1 });
  }

  hitMarker(head: boolean): void {
    if (!this.c.allow('hit', 0.03)) return;
    this.c.tone({ f0: head ? 2200 : 1500, f1: head ? 2600 : 1300, dur: 0.05, vol: head ? 0.24 : 0.13 });
    if (head) this.c.tone({ f0: 3300, f1: 3400, dur: 0.08, vol: 0.11, delay: 0.04 });
  }

  enemyDie(): void {
    if (!this.c.allow('die', 0.06)) return;
    this.c.tone({ type: 'sawtooth', f0: 420, f1: 70, dur: 0.38, vol: 0.18, reverb: 0.4 });
    this.c.noiseHit({ type: 'lowpass', freq: 1200, sweepTo: 200, dur: 0.3, vol: 0.18 });
  }

  melee(): void {
    this.c.noiseHit({ type: 'lowpass', freq: 400, dur: 0.15, vol: 0.4 });
    this.c.tone({ f0: 110, f1: 40, dur: 0.15, vol: 0.5 });
  }

  punch(): void {
    if (!this.c.allow('punch', 0.08)) return;
    this.c.noiseHit({ freq: 700, sweepTo: 1800, q: 1, dur: 0.07, vol: 0.12, attack: 0.02 });
    this.c.noiseHit({ type: 'lowpass', freq: 600, dur: 0.09, vol: 0.4, delay: 0.07 });
    this.c.tone({ f0: 150, f1: 60, dur: 0.1, vol: 0.4, delay: 0.07 });
  }

  playerHurt(): void {
    if (!this.c.allow('hurt', 0.1)) return;
    this.c.tone({ type: 'sawtooth', f0: 220, f1: 90, dur: 0.18, vol: 0.28 });
    this.c.noiseHit({ type: 'lowpass', freq: 800, dur: 0.12, vol: 0.24 });
  }

  // ---------------------------------------------------------------- movement
  footstep(run: boolean, surface: SurfaceKind = 'asphalt'): void {
    if (!this.c.allow('foot', 0.11)) return;
    const c = this.c;
    const v = run ? 1.5 : 1;
    switch (surface) {
      case 'sand':
        c.noiseHit({ type: 'lowpass', freq: 650, sweepTo: 250, dur: 0.11, vol: 0.11 * v, attack: 0.012 });
        break;
      case 'dirt':
        c.noiseHit({ freq: 600, q: 0.9, sweepTo: 220, dur: 0.08, vol: 0.1 * v });
        c.noiseHit({ type: 'highpass', freq: 3500, dur: 0.03, vol: 0.03 * v, delay: 0.02 });
        break;
      case 'wood':
        c.tone({ f0: 150, f1: 95, dur: 0.07, vol: 0.2 * v });
        c.noiseHit({ freq: 420, q: 3, dur: 0.05, vol: 0.12 * v });
        break;
      case 'plaza':
        c.noiseHit({ freq: 1200, q: 2, sweepTo: 500, dur: 0.045, vol: 0.1 * v });
        break;
      default:
        c.noiseHit({ freq: run ? 900 : 700, q: 1.4, sweepTo: 250, dur: 0.06, vol: 0.1 * v });
    }
  }

  jump(): void {
    this.c.noiseHit({ freq: 600, sweepTo: 1400, dur: 0.1, vol: 0.12 });
  }

  land(): void {
    this.c.tone({ f0: 120, f1: 50, dur: 0.1, vol: 0.3 });
    this.c.noiseHit({ type: 'lowpass', freq: 500, dur: 0.08, vol: 0.15 });
  }

  roll(): void {
    this.c.noiseHit({ type: 'lowpass', freq: 350, sweepTo: 900, dur: 0.3, vol: 0.2, attack: 0.05 });
    this.c.tone({ f0: 90, f1: 55, dur: 0.12, vol: 0.2, delay: 0.22 });
  }

  dynamiteFuse(): void {
    const c = this.c;
    c.noiseHit({ type: 'highpass', freq: 5000, dur: 1.4, vol: 0.05, attack: 0.05 });
    for (let i = 0; i < 6; i++) c.noiseHit({ type: 'highpass', freq: 3000 + Math.random() * 3000, dur: 0.02, vol: 0.06, delay: 0.1 + i * 0.2 + Math.random() * 0.1 });
  }

  throwWhoosh(): void {
    this.c.noiseHit({ freq: 500, sweepTo: 1900, q: 1.5, dur: 0.2, vol: 0.16, attack: 0.04 });
  }

  whoosh(): void {
    this.c.noiseHit({ freq: 300, sweepTo: 2400, q: 2, dur: 0.5, vol: 0.14, attack: 0.1, reverb: 0.4 });
  }

  spawnWhoosh(): void {
    if (!this.c.allow('spawn', 0.15)) return;
    this.c.noiseHit({ freq: 300, sweepTo: 2400, q: 2, dur: 0.6, vol: 0.12, attack: 0.08 });
  }

  bottleSmash(distance01 = 0): void {
    const c = this.c;
    const dest = c.at(distance01);
    c.noiseHit({ type: 'highpass', freq: 4200, dur: 0.12, vol: 0.34, dest });
    for (let i = 0; i < 4; i++) c.tone({ f0: 2600 + Math.random() * 3200, dur: 0.07 + Math.random() * 0.1, vol: 0.07, delay: 0.02 + i * 0.035, dest });
  }

  glass(): void {
    const c = this.c;
    c.noiseHit({ type: 'highpass', freq: 3000, dur: 0.3, vol: 0.4, reverb: 0.3 });
    for (let i = 0; i < 7; i++) c.tone({ f0: 1800 + Math.random() * 4200, dur: 0.1 + Math.random() * 0.2, vol: 0.06, delay: 0.03 + i * 0.05 });
  }

  pickup(kind: string): void {
    const base = kind === 'health' ? 660 : kind === 'armor' ? 520 : kind === 'boost' ? 440 : kind === 'cash' ? 990 : 780;
    this.c.tone({ type: 'triangle', f0: base, f1: base * 1.5, dur: 0.08, vol: 0.2 });
    this.c.tone({ type: 'triangle', f0: base * 1.5, f1: base * 2, dur: 0.1, vol: 0.18, delay: 0.07 });
  }

  shard(): void {
    this.notes('sine', [81, 88, 93, 100], 0.09, 1.4, 0.1, 1.4);
    this.c.tone({ type: 'triangle', f0: NOTE(57), dur: 1.6, vol: 0.08, attack: 0.2, reverb: 1.2 });
  }

  combo(level: number): void {
    this.c.tone({ f0: 600 + level * 120, f1: 900 + level * 160, dur: 0.08, vol: 0.1 });
  }

  // ---------------------------------------------------------------- vehicles
  carStart(kind: VehicleKind): void {
    const c = this.c;
    const low = kind === 'pickup' || kind === 'muscle' ? 0.7 : kind === 'buggy' ? 1.5 : 1;
    for (let i = 0; i < 4; i++) c.tone({ type: 'sawtooth', f0: 85 * low, f1: 110 * low, dur: 0.07, vol: 0.12, delay: i * 0.09 });
    c.tone({ type: 'sawtooth', f0: 60 * low, f1: 150 * low, dur: 0.35, vol: 0.16, delay: 0.38, attack: 0.05 });
    c.noiseHit({ type: 'lowpass', freq: 500, dur: 0.4, vol: 0.14, delay: 0.38, attack: 0.05 });
  }

  carDoor(): void {
    this.c.tone({ type: 'square', f0: 180, f1: 90, dur: 0.08, vol: 0.24 });
    this.c.noiseHit({ freq: 1200, q: 2, dur: 0.06, vol: 0.15, delay: 0.05 });
  }

  honk(distance01 = 0.3): void {
    if (!this.c.allow('honk', 0.5)) return;
    const dest = this.c.at(distance01);
    this.c.tone({ type: 'square', f0: 392, f1: 390, dur: 0.32, vol: 0.07, attack: 0.02, dest });
    this.c.tone({ type: 'square', f0: 494, f1: 492, dur: 0.32, vol: 0.06, attack: 0.02, dest });
  }

  crash(intensity: number): void {
    if (!this.c.allow('crash', 0.12)) return;
    const c = this.c;
    c.noiseHit({ type: 'lowpass', freq: 600, sweepTo: 120, dur: 0.28, vol: Math.min(0.65, 0.15 + intensity * 0.02) });
    c.tone({ type: 'square', f0: 140, f1: 50, dur: 0.2, vol: Math.min(0.35, intensity * 0.02) });
    if (intensity > 12) c.noiseHit({ freq: 2400, q: 2, dur: 0.12, vol: 0.2, delay: 0.03 });
  }

  // ---------------------------------------------------------------------- UI
  uiClick(): void { this.c.tone({ type: 'triangle', f0: 900, f1: 1200, dur: 0.05, vol: 0.14 }); }
  uiHover(): void { if (this.c.allow('hover', 0.04)) this.c.tone({ f0: 1400, f1: 1500, dur: 0.03, vol: 0.05 }); }
  uiOpen(): void { this.notes('triangle', [69, 76], 0.05, 0.1, 0.12, 0.3); }
  uiClose(): void { this.notes('triangle', [76, 69], 0.05, 0.1, 0.11, 0.3); }
  uiTab(): void { this.c.tone({ f0: 1050, f1: 1250, dur: 0.04, vol: 0.1 }); }

  deny(): void {
    if (!this.c.allow('deny', 0.15)) return;
    this.c.tone({ type: 'square', f0: 190, f1: 150, dur: 0.09, vol: 0.14 });
    this.c.tone({ type: 'square', f0: 150, f1: 120, dur: 0.12, vol: 0.14, delay: 0.1 });
  }

  purchase(): void {
    this.c.noiseHit({ freq: 2000, q: 4, dur: 0.04, vol: 0.14 });
    this.notes('triangle', [84, 88], 0.08, 0.12, 0.14, 0.3);
    this.c.tone({ f0: NOTE(96), dur: 0.6, vol: 0.12, delay: 0.2, reverb: 0.6 });
  }

  cash(): void {
    if (!this.c.allow('cash', 0.06)) return;
    for (let i = 0; i < 3; i++) this.c.tone({ f0: 1900 + i * 450 + Math.random() * 100, dur: 0.09, vol: 0.09, delay: i * 0.045 });
  }

  notify(): void { this.notes('sine', [79, 84], 0.09, 0.16, 0.12, 0.5); }
  objective(): void { this.notes('triangle', [69, 76, 81], 0.1, 0.22, 0.13, 0.7); }

  missionStart(): void {
    this.notes('square', [57, 64, 69], 0.14, 0.2, 0.09, 0.6);
    this.c.tone({ type: 'sawtooth', f0: NOTE(45), dur: 1.2, vol: 0.1, delay: 0.42, attack: 0.05, reverb: 1 });
  }

  missionPassed(): void {
    this.notes('triangle', [69, 73, 76, 81], 0.13, 0.3, 0.16, 0.7);
    for (const n of [69, 73, 76, 81, 85]) this.c.tone({ type: 'sawtooth', f0: NOTE(n), dur: 1.6, vol: 0.05, delay: 0.6, attack: 0.03, reverb: 1 });
    this.c.tone({ f0: NOTE(45), dur: 1.6, vol: 0.2, delay: 0.6 });
  }

  missionFailed(): void {
    [64, 62, 57, 52].forEach((n, i) => this.c.tone({ type: 'sawtooth', f0: NOTE(n), f1: NOTE(n - 1), dur: 0.5, vol: 0.12, delay: i * 0.28, reverb: 0.8 }));
  }

  wasted(): void {
    const c = this.c;
    c.tone({ type: 'sawtooth', f0: NOTE(52), f1: NOTE(33), dur: 2.4, vol: 0.18, attack: 0.05, reverb: 1 });
    c.tone({ type: 'sawtooth', f0: NOTE(59), f1: NOTE(39), dur: 2.4, vol: 0.1, attack: 0.05, reverb: 1 });
    c.noiseHit({ type: 'lowpass', freq: 900, sweepTo: 80, dur: 2, vol: 0.2, reverb: 0.5 });
  }

  discover(): void {
    this.notes('sine', [64, 69, 76], 0.16, 0.9, 0.11, 1.2);
    this.c.tone({ type: 'triangle', f0: NOTE(45), dur: 1.4, vol: 0.1, attack: 0.1, reverb: 0.8 });
  }

  waveClear(): void { this.notes('triangle', [72, 76, 79, 84], 0.1, 0.18, 0.16, 0.5); }
  missionComplete(): void { [0, 0.15, 0.3, 0.45, 0.7].forEach((d, i) => this.c.tone({ type: 'sawtooth', f0: NOTE([69, 72, 76, 81, 84][i]), dur: 0.35, vol: 0.13, delay: d, reverb: 0.7 })); }
  gameOver(): void { [0, 0.25, 0.5].forEach((d, i) => this.c.tone({ type: 'sawtooth', f0: NOTE([64, 60, 57][i]), f1: NOTE([63, 59, 45][i]), dur: 0.4, vol: 0.17, delay: d, reverb: 0.6 })); }

  heat(level: number): void {
    const root = 57 + Math.min(5, Math.max(1, level)) * 2;
    for (let i = 0; i < 2; i++) {
      for (const iv of [0, 3, 6]) this.c.tone({ type: 'sawtooth', f0: NOTE(root + iv), dur: 0.14, vol: 0.09, delay: i * 0.18, reverb: 0.5 });
    }
    this.c.tone({ f0: NOTE(root - 24), dur: 0.5, vol: 0.25 });
  }

  heatClear(): void { this.notes('triangle', [76, 72, 79], 0.12, 0.3, 0.12, 0.8); }

  /** Cast bell: inharmonic partials with a long tail. */
  bell(distance01 = 0): void {
    if (!this.c.allow('bell', 0.4)) return;
    const dest = this.c.at(distance01);
    const f = 196;
    for (const [ratio, vol, dur] of [[1, 0.2, 3], [2, 0.12, 2.4], [2.76, 0.09, 1.6], [5.4, 0.05, 0.8], [0.5, 0.1, 3.2]] as const) {
      this.c.tone({ f0: f * ratio, dur, vol, dest, reverb: 0.9 });
    }
    this.c.noiseHit({ freq: 2500, q: 2, dur: 0.03, vol: 0.12, dest });
  }

  duelBell(): void {
    const f = 660;
    for (const [ratio, vol, dur] of [[1, 0.26, 1.4], [2.76, 0.14, 0.8], [5.4, 0.08, 0.4]] as const) this.c.tone({ f0: f * ratio, dur, vol, reverb: 0.7 });
    this.c.noiseHit({ freq: 3500, q: 2, dur: 0.03, vol: 0.2 });
  }

  /** Two quick formant blips — a stand-in for a spoken syllable. */
  talk(pitch = 1): void {
    if (!this.c.allow('talk', 0.05)) return;
    const f = 150 * pitch * (0.92 + Math.random() * 0.16);
    this.c.tone({ type: 'sawtooth', f0: f, f1: f * 1.12, dur: 0.06, vol: 0.07 });
    this.c.tone({ type: 'triangle', f0: f * 5.2, f1: f * 4.4, dur: 0.05, vol: 0.03 });
  }

  save(): void { this.notes('sine', [72, 79, 84], 0.11, 0.5, 0.1, 0.9); }

  sleep(): void {
    [69, 64, 60, 57].forEach((n, i) => this.c.tone({ type: 'triangle', f0: NOTE(n), dur: 1.4, vol: 0.1, delay: i * 0.5, attack: 0.15, reverb: 1.2 }));
  }

  spirit(): void {
    const c = this.c;
    c.tone({ f0: NOTE(57), f1: NOTE(69), dur: 2.6, vol: 0.1, attack: 0.9, reverb: 1.6, vibrato: 24 });
    c.tone({ f0: NOTE(57) * 1.012, f1: NOTE(63), dur: 2.6, vol: 0.08, attack: 0.9, reverb: 1.6, vibrato: 30 });
    c.noiseHit({ freq: 1200, sweepTo: 5200, q: 6, dur: 2.4, vol: 0.06, attack: 0.8, reverb: 1.2 });
  }
}
