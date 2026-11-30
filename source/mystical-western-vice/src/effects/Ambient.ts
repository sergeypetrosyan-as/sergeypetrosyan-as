import * as THREE from 'three';
import type { AmbienceMix, MusicState } from '../audio/AudioManager';
import type { Ctx } from '../game/Context';
import { windUniform } from '../world/Uniforms';
import { ANCHORS, CITY, inCity, interiorAt, RAIL } from '../world/WorldMap';

const _col = new THREE.Color();
const SALOON = { x: -299, z: -15 };

/**
 * The world's background life that is neither geometry nor gameplay: smoke
 * and fire from emitters, rain splashes, and the mix of ambient sound beds and
 * music mood that follows where the player is and what is happening.
 */
export class Ambient {
  private emitTimer = 0;
  private mixTimer = 0;
  private music: MusicState = 'title';
  private readonly mix: AmbienceMix = { city: 0, desert: 0, ocean: 0, interior: 0, night: 0, rain: 0, wind: 0, crowd: 0, fire: 0, saloon: 0 };
  /** 0..1 how enclosed the listener is, eased. */
  interior = 0;

  constructor(private readonly c: Ctx) {}

  /** @param x,z the listener (player or title camera) */
  update(dt: number, x: number, z: number, title: boolean): void {
    const inside = interiorAt(x, z) !== null || (Math.abs(x + 75) < 14 && Math.abs(z - 75) < 14);
    this.interior += ((inside && !title ? 1 : 0) - this.interior) * Math.min(1, dt * 3);

    this.emitTimer -= dt;
    if (this.emitTimer <= 0) {
      this.emitTimer = 0.1;
      this.emit(x, z);
    }
    this.mixTimer -= dt;
    if (this.mixTimer <= 0) {
      this.mixTimer = 0.1;
      this.updateMix(x, z);
      this.updateTrain(x, z);
      if (!title) this.updateMusic();
    }
  }

  private emit(x: number, z: number): void {
    const c = this.c;
    const p = c.particles;
    const wind = windUniform.value;
    const cam = c.camera.position;
    for (const e of c.world.layout.emitters) {
      if (Math.abs(e.x - cam.x) > 70 || Math.abs(e.z - cam.z) > 70) continue;
      const s = e.scale;
      const rx = (Math.random() - 0.5) * 0.5 * s, rz = (Math.random() - 0.5) * 0.5 * s;
      switch (e.kind) {
        case 'steam':
          _col.setRGB(0.6, 0.52, 0.5);
          p.puff(e.x + rx, e.y + 0.1, e.z + rz, rx * 0.5, 1.1 + Math.random(), rz * 0.5, _col, 0.5 * s, 2.2, 0.22, 2.6);
          break;
        case 'smoke':
          if (Math.random() < 0.6) {
            _col.setRGB(0.1, 0.08, 0.08);
            p.puff(e.x + rx, e.y, e.z + rz, rx, 1.4 + Math.random() * 0.8, rz, _col, 0.6 * s, 3.4, 0.4, 3.2);
          }
          break;
        case 'fire':
          for (let i = 0; i < 2; i++) {
            _col.setRGB(1, 0.36 + Math.random() * 0.25, 0.08);
            p.emit(e.x + (Math.random() - 0.5) * 0.6 * s, e.y + Math.random() * 0.3, e.z + (Math.random() - 0.5) * 0.6 * s, (Math.random() - 0.5) * 0.4, (1.4 + Math.random() * 1.4) * s, (Math.random() - 0.5) * 0.4, _col, 0.34 * s, 0.55, -1.2, 1.2, 1.2);
          }
          if (Math.random() < 0.35) {
            _col.setRGB(0.09, 0.07, 0.07);
            p.puff(e.x, e.y + 1.2 * s, e.z, 0, 1.6, 0, _col, 0.6 * s, 3, 0.32, 3);
          }
          break;
        case 'embers':
          if (Math.random() < 0.5) {
            _col.setRGB(1, 0.5, 0.15);
            p.emit(e.x + rx, e.y + 0.3, e.z + rz, (Math.random() - 0.5) * 1.2 + wind.x * wind.y, 1.5 + Math.random() * 1.5, (Math.random() - 0.5) * 1.2 + wind.z * wind.y, _col, 0.06, 1.6, -0.4, 0.6);
          }
          break;
        case 'dust':
          if (wind.y > 0.25 && Math.random() < wind.y) {
            _col.setRGB(0.55, 0.38, 0.32);
            p.puff(e.x + rx * 6, 0.2, e.z + rz * 6, wind.x * 3, 0.3, wind.z * 3, _col, 0.9 * s, 2.6, 0.2, 3, -0.05, 0.6);
          }
          break;
      }
    }
    // Rain splashes on open ground around the listener.
    const rain = c.env.weather.now.rain * (1 - this.interior);
    if (rain > 0.2) {
      _col.setRGB(0.55, 0.5, 0.52);
      const n = Math.ceil(rain * 3);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 9;
        p.puff(x + Math.cos(a) * r, 0.05, z + Math.sin(a) * r, 0, 0.5, 0, _col, 0.12, 0.28, 0.35, 2.5, 2, 0);
      }
    }
  }

  private updateMix(x: number, z: number): void {
    const c = this.c;
    const m = this.mix;
    const w = c.env.weather.now;
    // The city thins out over ~80 m past the west gate.
    const out = Math.max(0, -CITY.half - x);
    m.city = inCity(x, z) ? 1 : Math.max(0, 1 - out / 80);
    m.desert = 1 - m.city;
    m.ocean = THREE.MathUtils.clamp(1 - (119 - x) / 70, 0, 1);
    m.interior = this.interior;
    m.night = c.env.state.night;
    m.rain = w.rain;
    m.wind = w.wind;
    m.crowd = Math.min(1, c.npcs.countNear(x, z, 24) / 6);
    let fire = 0;
    for (const e of c.world.layout.emitters) {
      if (e.kind !== 'fire') continue;
      fire = Math.max(fire, 1 - Math.hypot(e.x - x, e.z - z) / 16);
    }
    m.fire = Math.max(0, fire);
    const open = c.env.hour >= 16 || c.env.hour < 3;
    m.saloon = Math.max(0, 1 - Math.hypot(SALOON.x - x, SALOON.z - z) / 32) * (open ? 1 : 0.2);
    c.audio.setAmbience(m);
  }

  private updateTrain(x: number, z: number): void {
    const c = this.c;
    const d = c.train.distanceTo(x, z);
    c.audio.trainRumble(d < 140 ? 1 - d / 140 : 0);
    let bell = Infinity;
    for (const cz of RAIL.crossings) if (c.train.crossingClosed(cz)) bell = Math.min(bell, Math.hypot(RAIL.x - x, cz - z));
    c.audio.crossingBell(bell < 110, Math.min(1, bell / 110));
  }

  private updateMusic(): void {
    const c = this.c;
    let want: MusicState = 'explore';
    let danger = c.wanted.level > 0 && !c.wanted.cooling;
    if (!danger) {
      const p = c.player.position;
      for (const e of c.hostiles.pool) {
        if (e.alive && e.alerted && Math.hypot(e.position.x - p.x, e.position.z - p.z) < 60) { danger = true; break; }
      }
    }
    if (danger) want = 'combat';
    else if (c.fleet.current && c.audio.station >= 0) want = 'radio';
    else if (c.missions.active || c.wanted.level > 0) want = 'tension';
    this.setMusic(want);
  }

  setMusic(state: MusicState): void {
    if (state === this.music) return;
    this.music = state;
    this.c.audio.setMusicState(state);
  }

  /** Bell at the Dustwater tower on the hour (heard from town). */
  hourBell(x: number, z: number): void {
    const d = Math.hypot(ANCHORS.townBell.x - x, ANCHORS.townBell.z - z);
    if (d < 160) this.c.audio.bell(d / 160);
  }
}
