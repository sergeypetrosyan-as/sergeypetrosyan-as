import type { AudioApi, AudioEnv, MusicMood, SfxName, Surface } from '../game/api.ts';
import { Ambience } from './ambience.ts';
import { AudioCore } from './core.ts';
import { Music } from './music.ts';
import { SfxPlayer } from './sfx.ts';

/**
 * TIDEWRIT's audio engine. Everything is synthesised with the Web Audio API — no asset files.
 * Every method is a silent no-op until `unlock()` has run inside a user gesture.
 */
class AudioEngine implements AudioApi {
  private core = new AudioCore();
  private sfxPlayer = new SfxPlayer(this.core);
  private ambience = new Ambience(this.core, (name, at, gain) => this.sfx(name, at, gain));
  private score = new Music(this.core);

  unlock(): void {
    this.core.unlock();
  }
  suspend(on: boolean): void {
    this.core.suspend(on);
  }
  setVolumes(master: number, music: number, sfx: number): void {
    this.core.setVolumes(master, music, sfx);
  }
  setEnv(env: AudioEnv): void {
    this.ambience.setEnv(env);
    this.score.setTension(env.tension);
  }
  setListener(x: number, y: number, z: number, yaw: number): void {
    this.core.setListener(x, y, z, yaw);
  }
  sfx(name: SfxName, at?: { x: number; z: number }, gain = 1): void {
    this.sfxPlayer.play(name, at, gain);
  }
  footstep(surface: Surface): void {
    this.sfxPlayer.footstep(surface);
  }
  bell(count: number, x: number, z: number): void {
    this.sfxPlayer.bell(count, x, z);
  }
  music(mood: MusicMood): void {
    this.score.setMood(mood);
  }
  update(dt: number): void {
    if (!this.core.ready) return;
    this.ambience.update(dt);
    this.score.update();
  }
}

export function createAudio(): AudioApi {
  return new AudioEngine();
}
