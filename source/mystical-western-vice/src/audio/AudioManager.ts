import type { SurfaceKind, VehicleKind, WeaponId } from '../game/Types';
import { Ambience, type AmbienceMix } from './Ambience';
import { AudioCore } from './AudioCore';
import { Loops } from './Loops';
import { Music, type MusicState } from './Music';
import { STATIONS } from './Stations';
import { Sfx } from './Sfx';

export type { AmbienceMix } from './Ambience';
export type { MusicState } from './Music';

interface Rig {
  core: AudioCore;
  music: Music;
  ambience: Ambience;
  loops: Loops;
  sfx: Sfx;
}

/**
 * Facade over the fully procedural audio engine: adaptive score and radio
 * (Music), environmental beds (Ambience), sustained voices such as engines and
 * sirens (Loops) and one-shots (Sfx). Nothing is created before `unlock()` is
 * called from a user gesture, and every method is a safe no-op until then.
 */
export class AudioManager {
  readonly stations: readonly string[] = STATIONS.map((s) => s.name);
  private rig: Rig | null = null;
  private timer: number | null = null;
  private musicVolume = 0.5;
  private sfxVolume = 0.8;
  private ambienceVolume = 0.7;
  private muted = false;
  private musicWanted = false;
  private musicState: MusicState = 'title';
  private stationIndex = 0;

  get ready(): boolean {
    return this.rig !== null && this.rig.core.running;
  }

  /** Must be called from a user gesture (click / keydown). Safe to call repeatedly. */
  unlock(): void {
    if (!this.rig) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      let ctx: AudioContext;
      try {
        ctx = new Ctor();
      } catch {
        return;
      }
      const core = new AudioCore(ctx);
      this.rig = { core, music: new Music(core), ambience: new Ambience(core), loops: new Loops(core), sfx: new Sfx(core) };
      this.applyVolumes();
      this.rig.music.setStation(this.stationIndex);
      this.rig.music.setState(this.musicState);
      if (this.musicWanted) this.rig.music.start();
      this.timer = window.setInterval(() => this.tick(), 25);
    }
    if (this.rig.core.ctx.state === 'suspended') void this.rig.core.ctx.resume();
  }

  private tick(): void {
    const r = this.rig;
    if (!r || !r.core.running) return;
    r.music.tick();
    r.ambience.tick();
    r.loops.tick();
  }

  dispose(): void {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    const r = this.rig;
    if (!r) return;
    r.music.stop();
    r.ambience.dispose();
    r.loops.dispose();
    void r.core.ctx.close();
    this.rig = null;
  }

  setVolumes(music: number, sfx: number, ambience: number, muted: boolean): void {
    this.musicVolume = music;
    this.sfxVolume = sfx;
    this.ambienceVolume = ambience;
    this.muted = muted;
    this.applyVolumes();
  }

  private applyVolumes(): void {
    const c = this.rig?.core;
    if (!c) return;
    const t = c.now;
    c.master.gain.setTargetAtTime(this.muted ? 0 : 1, t, 0.03);
    c.musicBus.gain.setTargetAtTime(this.musicVolume * 0.5, t, 0.05);
    c.sfxBus.gain.setTargetAtTime(this.sfxVolume, t, 0.05);
    c.ambBus.gain.setTargetAtTime(this.ambienceVolume, t, 0.05);
  }

  // -------------------------------------------------------------------- music
  startMusic(): void {
    this.musicWanted = true;
    this.rig?.music.start();
  }

  stopMusic(): void {
    this.musicWanted = false;
    this.rig?.music.stop();
  }

  setMusicState(state: MusicState): void {
    this.musicState = state;
    this.rig?.music.setState(state);
  }

  /** Compat: 0 = exploration bed, 1 = full combat arrangement. */
  setIntensity(v: number): void {
    this.setMusicState(v > 0.5 ? 'combat' : 'explore');
  }

  /** -1 switches the radio off. */
  setStation(index: number): void {
    this.stationIndex = index < 0 ? -1 : Math.floor(index) % STATIONS.length;
    this.rig?.music.setStation(this.stationIndex);
  }

  get station(): number {
    return this.stationIndex;
  }

  // ----------------------------------------------------------------- ambience
  setAmbience(a: AmbienceMix): void {
    if (this.ready) this.rig!.ambience.set(a);
  }

  thunder(distance01: number): void { if (this.ready) this.rig!.ambience.thunder(distance01); }

  // -------------------------------------------------------- sustained voices
  setEngine(active: boolean, speed: number, throttle: number, slip: number, kind?: VehicleKind, surface?: SurfaceKind): void {
    this.rig?.loops.setEngine(active, speed, throttle, slip, kind, surface);
  }

  siren(on: boolean, distance01?: number): void { this.rig?.loops.siren(on, distance01); }
  trainRumble(level: number): void { this.rig?.loops.trainRumble(level); }
  trainHorn(distance01: number): void { this.rig?.loops.trainHorn(distance01); }
  crossingBell(on: boolean, distance01?: number): void { this.rig?.loops.crossingBell(on, distance01); }
  heartbeat(on: boolean): void { this.rig?.loops.heartbeat(on); }

  // ----------------------------------------------------------------- vehicles
  carStart(kind: VehicleKind): void { this.rig?.sfx.carStart(kind); }
  carDoor(): void { this.rig?.sfx.carDoor(); }
  honk(distance?: number): void { this.rig?.sfx.honk(distance); }
  crash(intensity: number): void { this.rig?.sfx.crash(intensity); }
  glass(): void { this.rig?.sfx.glass(); }
  explosion(distance01: number): void { this.rig?.sfx.explosion(distance01); }

  // ---------------------------------------------------------- combat / player
  shoot(id: WeaponId, distance01?: number): void { this.rig?.sfx.shoot(id, distance01); }
  dryFire(): void { this.rig?.sfx.dryFire(); }
  reload(id: WeaponId): void { this.rig?.sfx.reload(id); }
  reloadDone(): void { this.rig?.sfx.reloadDone(); }
  switchWeapon(): void { this.rig?.sfx.switchWeapon(); }
  holster(drawn: boolean): void { this.rig?.sfx.holster(drawn); }
  hitMarker(head: boolean): void { this.rig?.sfx.hitMarker(head); }
  enemyDie(): void { this.rig?.sfx.enemyDie(); }
  enemyShoot(dist: number): void { this.rig?.sfx.enemyShoot(dist); }
  melee(): void { this.rig?.sfx.melee(); }
  punch(): void { this.rig?.sfx.punch(); }
  playerHurt(): void { this.rig?.sfx.playerHurt(); }
  footstep(run: boolean, surface?: SurfaceKind): void { this.rig?.sfx.footstep(run, surface); }
  jump(): void { this.rig?.sfx.jump(); }
  land(): void { this.rig?.sfx.land(); }
  roll(): void { this.rig?.sfx.roll(); }
  dynamiteFuse(): void { this.rig?.sfx.dynamiteFuse(); }
  throwWhoosh(): void { this.rig?.sfx.throwWhoosh(); }
  bottleSmash(distance01?: number): void { this.rig?.sfx.bottleSmash(distance01); }
  pickup(kind: string): void { this.rig?.sfx.pickup(kind); }
  shard(): void { this.rig?.sfx.shard(); }
  spawnWhoosh(): void { this.rig?.sfx.spawnWhoosh(); }
  combo(level: number): void { this.rig?.sfx.combo(level); }

  // -------------------------------------------------------------- feedback/UI
  uiClick(): void { this.rig?.sfx.uiClick(); }
  uiHover(): void { this.rig?.sfx.uiHover(); }
  uiOpen(): void { this.rig?.sfx.uiOpen(); }
  uiClose(): void { this.rig?.sfx.uiClose(); }
  uiTab(): void { this.rig?.sfx.uiTab(); }
  deny(): void { this.rig?.sfx.deny(); }
  purchase(): void { this.rig?.sfx.purchase(); }
  cash(): void { this.rig?.sfx.cash(); }
  notify(): void { this.rig?.sfx.notify(); }
  objective(): void { this.rig?.sfx.objective(); }
  missionStart(): void { this.rig?.sfx.missionStart(); }
  missionPassed(): void { this.rig?.sfx.missionPassed(); }
  missionFailed(): void { this.rig?.sfx.missionFailed(); }
  wasted(): void { this.rig?.sfx.wasted(); }
  discover(): void { this.rig?.sfx.discover(); }
  waveClear(): void { this.rig?.sfx.waveClear(); }
  missionComplete(): void { this.rig?.sfx.missionComplete(); }
  gameOver(): void { this.rig?.sfx.gameOver(); }
  heat(level: number): void { this.rig?.sfx.heat(level); }
  heatClear(): void { this.rig?.sfx.heatClear(); }
  bell(distance01?: number): void { this.rig?.sfx.bell(distance01); }
  duelBell(): void { this.rig?.sfx.duelBell(); }
  talk(pitch?: number): void { this.rig?.sfx.talk(pitch); }
  save(): void { this.rig?.sfx.save(); }
  sleep(): void { this.rig?.sfx.sleep(); }
  spirit(): void { this.rig?.sfx.spirit(); }
  whoosh(): void { this.rig?.sfx.whoosh(); }
}
