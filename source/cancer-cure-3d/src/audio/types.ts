/** Everything the game asks of sound. All audio is synthesized with Web Audio: no sample files. */
export type MusicTrack = 'menu' | 'intro' | 'explore' | 'tension' | 'hope' | 'none';

export type SfxName =
  | 'uiHover' | 'uiClick' | 'uiBack' | 'select' | 'inspect' | 'objective' | 'missionComplete' | 'achievement'
  | 'quizRight' | 'quizWrong' | 'whoosh' | 'dive' | 'bind' | 'release' | 'zap' | 'beam' | 'dnaBreak'
  | 'divide' | 'apoptosis' | 'pulse' | 'inject' | 'warning' | 'scan';

export interface SfxOptions { gain?: number; pitch?: number; pan?: number }

export interface AudioEngine {
  /** Call from the first user gesture: creates/resumes the AudioContext. Safe to call repeatedly. */
  unlock(): void;
  /** Cross-fades to a looping ambient score. */
  music(track: MusicTrack): void;
  sfx(name: SfxName, opts?: SfxOptions): void;
  /** A soft body heartbeat under everything; 0 stops it. */
  heartbeat(bpm: number): void;
  /** 0..1 each. */
  setVolume(master: number, music: number, sfx: number): void;
  /** Muffles and lowers the mix (e.g. while a quiz or pause sheet is open). 0 = normal, 1 = fully ducked. */
  duck(amount: number): void;
}
