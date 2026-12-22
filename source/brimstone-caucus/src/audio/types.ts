import type { ArenaId } from '../arenas/types.ts';

export type MusicTrack = 'none' | 'menu' | 'select' | 'victory' | ArenaId;

export type SfxName =
  | 'uiMove' | 'uiSelect' | 'uiBack' | 'uiLock'
  | 'whooshLight' | 'whooshHeavy' | 'hitLight' | 'hitHeavy' | 'hitBlock' | 'parry'
  | 'grab' | 'throw' | 'launch' | 'land' | 'step' | 'dash' | 'ko'
  | 'roundBell' | 'fightGong' | 'meterFull' | 'ultimateStart' | 'finisherStart' | 'finisherHit'
  | 'slowmoIn' | 'slowmoOut' | 'stinger'
  // character signatures
  | 'saber' | 'coin' | 'shout' | 'paper' | 'caw' | 'explosion' | 'thunder' | 'strings' | 'stamp' | 'fuse' | 'bell' | 'crowd'
  // voices (shape them with `pitch`)
  | 'voiceGrunt' | 'voiceHurt' | 'voiceLaugh' | 'voiceDeath';

export interface SfxOptions {
  /** -1 (left) .. 1 (right). */
  pan?: number;
  /** Linear gain multiplier, default 1. */
  gain?: number;
  /** Playback pitch multiplier, default 1 (0.7 = deep voice, 1.3 = light voice). */
  pitch?: number;
}

export interface AudioEngine {
  /** Call from the first user gesture; creates/resumes the AudioContext. Safe to call repeatedly. */
  unlock(): void;
  setVolumes(v: { master: number; music: number; sfx: number }): void;
  /** Crossfades (about 1.2 s) to the named track; calling with the current track is a no-op. */
  music(track: MusicTrack): void;
  /** Momentarily pulls the music down (amount 0..1) and low-passes it for `seconds`, then recovers. */
  duck(amount: number, seconds: number): void;
  /** Slow-motion: scales music tempo/pitch feel (1 = normal). */
  timeScale(scale: number): void;
  sfx(name: SfxName, opts?: SfxOptions): void;
}
