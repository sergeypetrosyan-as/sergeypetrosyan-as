import * as THREE from 'three';
import { CLOCK } from '../game/GameConfig';
import { Precipitation } from './sky/Precipitation';
import { createOcean, createSkyDome, createSkyUniforms, type SkyUniforms } from './sky/Sky';
import { createSkyState, sampleSky, type SkyState } from './sky/SkyPalette';
import { Weather } from './sky/Weather';
import { nightUniform, sunDirUniform, timeUniform, wetUniform, windUniform } from './Uniforms';

const SHADOW_HALF = 46;
const _c = new THREE.Color();
const _luma = (c: readonly number[]) => c[0] * 0.3 + c[1] * 0.5 + c[2] * 0.2;

function mix3(out: [number, number, number], r: number, g: number, b: number, t: number): void {
  out[0] += (r - out[0]) * t;
  out[1] += (g - out[1]) * t;
  out[2] += (b - out[2]) * t;
}

/**
 * Sky, sun and moon, fog, weather and the clock. Samples the day palette,
 * bends it by the blended weather, and pushes the result into lights, fog and
 * the shared uniforms that every time-aware material reads.
 */
export class Environment {
  readonly weather = new Weather();
  readonly state: SkyState = createSkyState();
  readonly sunDir = new THREE.Vector3();
  readonly moonDir = new THREE.Vector3();
  /** Direction toward the body currently lighting the scene. */
  readonly lightDir = new THREE.Vector3(0, 1, 0);
  readonly hemi: THREE.HemisphereLight;
  readonly sun: THREE.DirectionalLight;
  readonly precipitation: Precipitation;
  hour: number = CLOCK.startHour;
  day = 1;
  /** Clock multiplier; time-lapses (sleeping, mission skips) raise it. */
  rate = 1;
  /** 0..1 how enclosed the camera is; dims sky light and hides rain. */
  interior = 0;
  exposure = 1;
  /** Strength of direct light after weather and elevation, for effects that follow the sun. */
  directLight = 0;
  onThunder: ((distance01: number) => void) | null = null;
  private readonly uniforms: SkyUniforms = createSkyUniforms();
  private readonly sky: THREE.Mesh;
  private readonly ocean: THREE.Mesh;
  private readonly fog: THREE.FogExp2;
  private envNight: THREE.WebGLRenderTarget | null = null;
  private envDay: THREE.WebGLRenderTarget | null = null;
  private lapseTarget = -1;
  private flash = 0;
  private lightningTimer = 6;
  private thunderDelay = -1;
  private thunderDist = 0;
  private windAngle = 0.6;

  constructor(private readonly scene: THREE.Scene, rainDrops: number) {
    this.fog = new THREE.FogExp2(0x1f0709, 0.006);
    scene.fog = this.fog;
    scene.background = new THREE.Color(0x150607);

    this.sky = createSkyDome(this.uniforms);
    this.ocean = createOcean(this.uniforms);
    this.precipitation = new Precipitation(rainDrops);
    scene.add(this.sky, this.ocean, this.precipitation.group);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 1);
    this.sun = new THREE.DirectionalLight(0xffffff, 1);
    const sc = this.sun.shadow.camera;
    sc.left = -SHADOW_HALF; sc.right = SHADOW_HALF; sc.top = SHADOW_HALF; sc.bottom = -SHADOW_HALF; sc.near = 1; sc.far = 260;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    scene.add(this.hemi, this.sun, this.sun.target);
    this.apply(0);
  }

  /** 1 = deep night, 0 = day (also raised by heavy weather). */
  get night(): number {
    return nightUniform.value;
  }

  get isNight(): boolean {
    return this.state.night > 0.6;
  }

  setTime(hour: number, day = this.day): void {
    this.hour = ((hour % 24) + 24) % 24;
    this.day = day;
    this.lapseTarget = -1;
    this.rate = 1;
    this.apply(0);
  }

  /** Runs the clock fast until `hour`, taking roughly `seconds` of real time. */
  lapseTo(hour: number, seconds: number): void {
    const ahead = (((hour - this.hour) % 24) + 24) % 24;
    this.lapseTarget = hour;
    this.rate = Math.max(1, (ahead * CLOCK.hourSeconds) / Math.max(0.5, seconds));
  }

  get lapsing(): boolean {
    return this.lapseTarget >= 0;
  }

  setShadows(enabled: boolean, mapSize: number): void {
    this.sun.castShadow = enabled;
    if (this.sun.shadow.mapSize.x !== mapSize) {
      this.sun.shadow.mapSize.set(mapSize, mapSize);
      this.sun.shadow.map?.dispose();
      this.sun.shadow.map = null;
    }
  }

  /** Bakes one environment map for night and one for day so glossy surfaces follow the cycle. */
  bakeEnvironment(renderer: THREE.WebGLRenderer): void {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const sky = this.sky.clone();
    sky.scale.setScalar(0.05);
    envScene.add(sky);
    const panel = new THREE.PlaneGeometry(1, 1);
    const lamps: THREE.Mesh[] = [];
    const glow: Array<[number, number, number, number, number, number]> = [
      [0xab0b1a, 30, 6, -12, 16, 4], [0xf1ede7, -26, 8, 18, 14, 3], [0x72151d, 10, 14, 32, 22, 6],
      [0xaf7d7e, -14, 5, -30, 10, 3], [0xd3b9b7, -34, 10, -6, 8, 8], [0xd3b9b7, 22, 18, 24, 12, 5],
    ];
    for (const [color, x, y, z, w, h] of glow) {
      const m = new THREE.Mesh(panel, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.7), side: THREE.DoubleSide }));
      m.position.set(x, y, z);
      m.scale.set(w, h, 1);
      m.lookAt(0, y, 0);
      envScene.add(m);
      lamps.push(m);
    }
    const hour = this.hour;
    this.hour = 0;
    this.apply(0);
    this.envNight = pmrem.fromScene(envScene, 0.035);
    for (const m of lamps) m.visible = false;
    this.hour = 13;
    this.apply(0);
    this.envDay = pmrem.fromScene(envScene, 0.03);
    this.hour = hour;
    this.apply(0);
    pmrem.dispose();
    panel.dispose();
    for (const m of lamps) (m.material as THREE.Material).dispose();
  }

  /** Advances the clock and weather, then refreshes every light and uniform. Returns in-game hours elapsed. */
  update(dt: number, camera: THREE.Camera, focusX: number, focusZ: number): number {
    let hours = (dt * this.rate) / CLOCK.hourSeconds;
    if (this.lapseTarget >= 0) {
      const left = (((this.lapseTarget - this.hour) % 24) + 24) % 24;
      if (hours >= left) {
        hours = left;
        this.lapseTarget = -1;
        this.rate = 1;
      }
    }
    this.hour += hours;
    if (this.hour >= 24) {
      this.hour -= 24;
      this.day++;
    }
    this.weather.update(dt * Math.min(this.rate, 40), hours, this.state.night > 0.6);
    this.updateLightning(dt, camera);
    this.apply(dt);

    this.sky.position.copy(camera.position);
    const sx = Math.round(focusX * 2) / 2, sz = Math.round(focusZ * 2) / 2;
    this.sun.position.set(sx + this.lightDir.x * 120, this.lightDir.y * 120, sz + this.lightDir.z * 120);
    this.sun.target.position.set(sx, 0, sz);
    this.precipitation.shelter = this.interior;
    this.precipitation.update(dt, this.weather.now.rain, this.weather.now.dust, 1 - this.state.night * 0.7);
    return hours;
  }

  private updateLightning(dt: number, camera: THREE.Camera): void {
    this.flash = Math.max(0, this.flash - dt * 5);
    if (this.thunderDelay >= 0) {
      this.thunderDelay -= dt;
      if (this.thunderDelay < 0) this.onThunder?.(this.thunderDist);
    }
    if (!this.weather.now.lightning) return;
    this.lightningTimer -= dt;
    if (this.lightningTimer > 0) return;
    this.lightningTimer = 4 + Math.random() * 11;
    this.flash = 1;
    this.thunderDist = Math.random();
    this.thunderDelay = 0.25 + this.thunderDist * 2.4;
    this.precipitation.strike(camera.position, Math.random() * Math.PI * 2);
  }

  private apply(dt: number): void {
    const s = sampleSky(this.hour, this.state);
    const w = this.weather.now;
    const a = ((this.hour - 6) / 12) * Math.PI;
    this.sunDir.set(Math.cos(a), Math.sin(a), 0.28).normalize();
    const b = ((this.hour - 18) / 12) * Math.PI;
    this.moonDir.set(Math.cos(b), Math.sin(b) * 0.85, -0.3).normalize();
    const day = this.sunDir.y > 0.02;
    this.lightDir.copy(day ? this.sunDir : this.moonDir);
    if (this.lightDir.y < 0.06) this.lightDir.setY(0.06).normalize();

    // Weather bends the clear-sky palette.
    const over = Math.max(0, w.cloud - 0.35) * 1.3;
    const zl = _luma(s.zenith) * 0.85, hl = _luma(s.horizon) * 0.78;
    mix3(s.zenith, zl * 1.02, zl * 0.94, zl * 0.98, Math.min(0.9, over));
    mix3(s.horizon, hl * 1.04, hl * 0.95, hl * 0.95, Math.min(0.85, over));
    const dustLight = 0.12 + (1 - s.night) * 0.55;
    mix3(s.zenith, 0.62 * dustLight, 0.42 * dustLight, 0.33 * dustLight, w.dust * 0.8);
    mix3(s.horizon, 0.8 * dustLight, 0.52 * dustLight, 0.38 * dustLight, w.dust * 0.85);
    const blood = w.blood * s.night;
    mix3(s.zenith, 0.05, 0.004, 0.006, blood * 0.7);
    mix3(s.horizon, 0.3, 0.02, 0.02, blood * 0.7);
    mix3(s.light, 1, 0.3, 0.24, blood * 0.75);
    mix3(s.hemiSky, 0.42, 0.07, 0.07, blood * 0.6);

    const elevation = THREE.MathUtils.smoothstep(day ? this.sunDir.y : this.moonDir.y, 0.01, 0.2);
    const enclosed = this.interior;
    this.directLight = s.lightI * elevation * (day ? w.sun : 0.6 + 0.4 * w.sun);
    const night = Math.max(s.night, (1 - w.sun) * 0.55, enclosed * 0.6);

    this.sun.color.setRGB(s.light[0], s.light[1], s.light[2]);
    this.sun.intensity = this.directLight * (1 - enclosed * 0.85);
    this.hemi.color.setRGB(s.hemiSky[0], s.hemiSky[1], s.hemiSky[2]);
    this.hemi.groundColor.setRGB(s.hemiGround[0], s.hemiGround[1], s.hemiGround[2]);
    this.hemi.intensity = s.hemiI * (0.55 + 0.45 * w.sun) * (1 - enclosed * 0.5) + this.flash * 2.6;
    this.exposure = s.exposure;

    this.fog.color.setRGB(s.horizon[0], s.horizon[1], s.horizon[2]);
    this.fog.density = s.fog * w.fog;

    const u = this.uniforms;
    u.uSunDir.value.copy(this.sunDir);
    u.uMoonDir.value.copy(this.moonDir);
    u.uZenith.value.setRGB(s.zenith[0], s.zenith[1], s.zenith[2]);
    u.uHorizon.value.setRGB(s.horizon[0], s.horizon[1], s.horizon[2]);
    u.uGlow.value.setRGB(s.glow[0], s.glow[1], s.glow[2]).multiplyScalar(1 - Math.min(0.85, over));
    const disc = day ? Math.min(1.6, s.lightI) * (1 - Math.min(0.92, w.cloud * 0.95)) * (1 - w.dust * 0.7) : 0.9;
    u.uSunColor.value.setRGB(s.light[0], s.light[1], s.light[2]).multiplyScalar(disc);
    u.uStars.value = s.night * (1 - Math.min(1, w.cloud * 1.1)) * (1 - w.dust);
    u.uCloud.value = w.cloud;
    const lit = 0.5 + this.directLight * 0.16;
    u.uCloudLit.value.setRGB(s.horizon[0] * lit + s.light[0] * this.directLight * 0.1, s.horizon[1] * lit + s.light[1] * this.directLight * 0.1, s.horizon[2] * lit + s.light[2] * this.directLight * 0.1).multiplyScalar(1 - w.rain * 0.45);
    u.uCloudDark.value.setRGB(s.zenith[0] * 0.5 + s.horizon[0] * 0.22, s.zenith[1] * 0.5 + s.horizon[1] * 0.2, s.zenith[2] * 0.5 + s.horizon[2] * 0.2).multiplyScalar(1 - w.rain * 0.4);
    u.uBlood.value = blood;
    u.uFlash.value = this.flash * 0.5;

    nightUniform.value = night;
    wetUniform.value = this.weather.wetness;
    sunDirUniform.value.copy(this.lightDir);
    this.windAngle += dt * 0.02 * (0.5 + w.wind);
    const gust = 0.8 + 0.2 * Math.sin(timeUniform.value * 0.37) * Math.sin(timeUniform.value * 0.11 + 1.3);
    windUniform.value.set(Math.cos(this.windAngle), w.wind * gust, Math.sin(this.windAngle));

    if (this.envNight && this.envDay) {
      const useNight = s.night > 0.5;
      this.scene.environment = (useNight ? this.envNight : this.envDay).texture;
      this.scene.environmentIntensity = (0.3 + 0.7 * Math.abs(s.night - 0.5) * 2) * (1 - w.cloud * 0.25) * (1 - enclosed * 0.4);
    }
    (this.scene.background as THREE.Color).copy(_c.setRGB(s.horizon[0], s.horizon[1], s.horizon[2]));
  }

  dispose(): void {
    this.envNight?.dispose();
    this.envDay?.dispose();
    this.precipitation.dispose();
    for (const m of [this.sky, this.ocean]) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
  }
}
