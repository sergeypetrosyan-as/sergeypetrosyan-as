import * as THREE from 'three';
import { CityGenerator } from './CityGenerator';
import { CollisionWorld } from './CollisionWorld';
import { DesertGenerator } from './DesertGenerator';
import { Environment } from './Environment';
import { LightPool } from './LightPool';
import { nightUniform, timeUniform, windUniform } from './Uniforms';
import { createLayout, type WorldLayout } from './WorldLayout';

const REDUCED_MOTION = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lets the loading screen paint between generation stages. */
/** `labelKey` is a translation key for the loading screen. */
export type BuildProgress = (fraction: number, labelKey: string) => Promise<void>;

/**
 * Owns the static world: city and desert geometry, collision, the sky and the
 * ambient animation that belongs to the place itself (signs, beacons, lamps,
 * drifting motes). Built once in stages; never rebuilt.
 */
export class World {
  readonly collision = new CollisionWorld();
  readonly environment: Environment;
  readonly layout: WorldLayout = createLayout();
  readonly root = new THREE.Group();
  private desert: DesertGenerator | null = null;
  private lights: LightPool | null = null;
  private readonly motes: THREE.Points;

  constructor(private readonly scene: THREE.Scene, rainDrops: number) {
    this.environment = new Environment(scene, rainDrops);
    this.motes = this.createMotes();
    this.root.add(this.motes);
    scene.add(this.root);
  }

  async build(progress: BuildProgress, poolLights: number): Promise<void> {
    await progress(0.08, 'loading.raisingCity');
    const city = new CityGenerator(this.collision, this.layout);
    city.generate();
    this.root.add(city.group);
    await progress(0.4, 'loading.layingBasin');
    this.desert = new DesertGenerator(this.collision, this.layout);
    this.desert.generate();
    this.root.add(this.desert.group);
    await progress(0.7, 'loading.chartingTrails');
    this.collision.buildNav();
    this.lights = new LightPool(this.layout.lightSpots, 7);
    this.lights.setActive(poolLights);
    this.root.add(this.lights.group);
    this.scene.updateMatrixWorld(true);
  }

  /** Drifting dust motes wrapped around the camera — animated entirely on the GPU. */
  private createMotes(): THREE.Points {
    const count = 700;
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = Math.random() * 110;
      pos[i * 3 + 1] = Math.random() * 16;
      pos[i * 3 + 2] = Math.random() * 110;
      seed[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: timeUniform, uWind: windUniform, uNight: nightUniform },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uWind;
        uniform float uNight;
        attribute float aSeed;
        varying float vA;
        varying vec3 vC;
        void main() {
          vec3 p = position;
          p.xz += uWind.xz * uTime * (0.4 + uWind.y * 2.0) * (0.5 + aSeed);
          p.x += sin(uTime * 0.2 + aSeed * 30.0) * 2.0;
          p.y = mod(p.y + uTime * (0.2 + aSeed * 0.3), 16.0);
          p.z += cos(uTime * 0.17 + aSeed * 20.0) * 2.0;
          p.xz = mod(p.xz - cameraPosition.xz + 55.0, 110.0) - 55.0 + cameraPosition.xz;
          vec4 mv = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (2.0 + aSeed * 3.0) * (60.0 / max(1.0, -mv.z));
          vA = (0.35 + 0.65 * (sin(uTime * 2.0 + aSeed * 50.0) * 0.5 + 0.5)) * smoothstep(55.0, 10.0, -mv.z) * (0.35 + 0.65 * uNight);
          vC = aSeed < 0.5 ? vec3(0.65, 0.49, 0.47) : vec3(0.88, 0.85, 0.8);
        }`,
      fragmentShader: /* glsl */ `
        varying float vA;
        varying vec3 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(vC * 0.8, smoothstep(0.5, 0.0, d) * vA * 0.28);
        }`,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    return pts;
  }

  setPoolLights(count: number): void {
    this.lights?.setActive(count);
  }

  update(time: number, dt: number, focusX: number, focusZ: number): void {
    const night = nightUniform.value;
    const signLevel = 0.3 + 0.7 * night;
    for (const sign of this.layout.signs) {
      let k = 1;
      // Decorative sign animation stops under prefers-reduced-motion.
      switch (REDUCED_MOTION ? 'steady' : sign.mode) {
        case 'flicker': {
          const burst = Math.sin(time * 0.7 + sign.seed) > 0.93;
          k = burst ? (Math.sin(time * 47 + sign.seed * 13) > 0 ? 1 : 0.15) : 0.95 + 0.05 * Math.sin(time * 9 + sign.seed);
          break;
        }
        case 'pulse':
          k = 0.7 + 0.3 * Math.sin(time * 2.2 + sign.seed);
          break;
        case 'chase':
          k = 0.75 + 0.25 * Math.sin(time * 5 + sign.seed) * Math.sin(time * 0.8);
          break;
      }
      sign.material.color.copy(sign.base).multiplyScalar(k * signLevel);
    }
    for (const g of this.layout.nightGlows) g.material.color.copy(g.base).multiplyScalar(g.day + (1 - g.day) * night);
    const blink = (Math.sin(time * 3) > 0.6 ? 3 : 0.3) * (0.25 + 0.75 * night);
    for (const b of this.layout.blinkers) b.color.setRGB(blink * 0.7, 0, blink * 0.016);
    this.lights?.update(dt, time, focusX, focusZ, night);
    this.desert?.update(time, dt);
  }

  dispose(): void {
    this.environment.dispose();
  }
}
