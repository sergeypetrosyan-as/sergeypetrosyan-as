/** Synthesized audio engine. No AudioContext exists until `unlock()`; before that every call is a no-op. */
import type { AudioEngine, MusicTrack } from './types.ts';
import type { Graph } from './core.ts';
import type { Music } from './music.ts';
import type { Sfx } from './sfx.ts';
import type { Heart } from './heart.ts';
import { buildGraph, clamp, createContext } from './core.ts';
import { createMusic } from './music.ts';
import { createSfx } from './sfx.ts';
import { createHeart } from './heart.ts';

export type { AudioEngine, MusicTrack, SfxName, SfxOptions } from './types.ts';

const TICK_MS = 120;

interface Live { g: Graph; music: Music; sfx: Sfx; heart: Heart }

export function createAudio(): AudioEngine {
  let live: Live | null = null;
  let unavailable = false;
  let timer: ReturnType<typeof setInterval> | null = null;

  // Requests made before unlock are remembered and applied once the context exists.
  let wantTrack: MusicTrack = 'none';
  let wantBpm = 0;
  let duckAmount = 0;
  const vol = { master: 0.8, music: 0.7, sfx: 0.9 };

  let warned = false;
  /** Sound must never break the game: failures are reported once and swallowed. */
  const guard = (fn: () => void): void => {
    try {
      fn();
    } catch (err) {
      if (!warned) {
        warned = true;
        console.warn('[audio]', err);
      }
    }
  };

  const applyMix = (l: Live, immediate = false): void => {
    const { g } = l;
    const now = g.ac.currentTime;
    const musicLevel = vol.music * (1 - 0.7 * duckAmount);
    const cutoff = 20000 * Math.pow(0.03, duckAmount); // 20 kHz open, 600 Hz fully ducked
    const set = (p: AudioParam, v: number, tc: number): void => {
      if (immediate) p.value = v;
      else p.setTargetAtTime(v, now, tc);
    };
    set(g.master.gain, vol.master, 0.05);
    set(g.musicDry.gain, musicLevel, 0.12);
    set(g.musicWet.gain, musicLevel, 0.12);
    set(g.sfxDry.gain, vol.sfx, 0.05);
    set(g.sfxWet.gain, vol.sfx, 0.05);
    set(g.musicLpDry.frequency, cutoff, 0.15);
    set(g.musicLpWet.frequency, cutoff, 0.15);
  };

  const tick = (): void => guard(() => {
    if (!live) return;
    const now = live.g.ac.currentTime;
    live.music.tick(now);
    live.heart.tick(now);
    if (!live.music.active && !live.heart.active && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  });

  const ensureTimer = (): void => {
    if (timer === null) timer = setInterval(tick, TICK_MS);
  };

  return {
    unlock() {
      guard(() => {
        if (unavailable) return;
        if (!live) {
          const ac = createContext();
          if (!ac) {
            unavailable = true;
            return;
          }
          const g = buildGraph(ac);
          live = { g, music: createMusic(g), sfx: createSfx(g), heart: createHeart(g) };
          applyMix(live, true);
          live.music.set(wantTrack);
          live.heart.set(wantBpm);
          ensureTimer();
          tick();
        }
        const ac = live.g.ac;
        if (ac.state === 'suspended') {
          const p = ac.resume() as Promise<void> | undefined;
          p?.catch?.(() => { /* still locked: the next gesture retries */ });
        }
      });
    },

    music(track) {
      wantTrack = track;
      guard(() => {
        if (!live) return;
        live.music.set(track);
        ensureTimer();
      });
    },

    sfx(name, opts) {
      guard(() => live?.sfx.play(name, opts));
    },

    heartbeat(bpm) {
      wantBpm = Number.isFinite(bpm) && bpm > 0 ? bpm : 0;
      guard(() => {
        if (!live) return;
        live.heart.set(wantBpm);
        ensureTimer();
        tick();
      });
    },

    setVolume(master, music, sfx) {
      vol.master = clamp(master, 0, 1);
      vol.music = clamp(music, 0, 1);
      vol.sfx = clamp(sfx, 0, 1);
      guard(() => {
        if (live) applyMix(live);
      });
    },

    duck(amount) {
      duckAmount = clamp(amount, 0, 1);
      guard(() => {
        if (live) applyMix(live);
      });
    },
  };
}
