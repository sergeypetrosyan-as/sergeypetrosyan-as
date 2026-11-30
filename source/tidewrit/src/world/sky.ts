import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../core/util.ts';
import type { Weather } from '../sim/types.ts';
import { NOISE_GLSL } from './terrain.ts';
import { skyUniforms } from './water.ts';

interface Key {
  s: number;
  zenith: [number, number, number];
  horizon: [number, number, number];
  sun: [number, number, number];
  power: number;
}

/** Sky keyframes by sine of sun elevation. */
const KEYS: Key[] = [
  { s: -0.35, zenith: [0.006, 0.012, 0.035], horizon: [0.02, 0.035, 0.07], sun: [0.4, 0.5, 0.75], power: 0 },
  { s: -0.08, zenith: [0.03, 0.05, 0.14], horizon: [0.28, 0.2, 0.24], sun: [1.0, 0.45, 0.25], power: 0 },
  { s: 0.02, zenith: [0.09, 0.15, 0.34], horizon: [0.95, 0.5, 0.26], sun: [1.0, 0.5, 0.24], power: 0.7 },
  { s: 0.2, zenith: [0.15, 0.3, 0.58], horizon: [0.9, 0.72, 0.52], sun: [1.0, 0.78, 0.55], power: 1.8 },
  { s: 0.5, zenith: [0.13, 0.33, 0.68], horizon: [0.6, 0.74, 0.84], sun: [1.0, 0.95, 0.86], power: 2.3 },
  { s: 1.0, zenith: [0.11, 0.3, 0.68], horizon: [0.56, 0.72, 0.86], sun: [1.0, 0.97, 0.9], power: 2.5 },
];

const RAIN_COUNT = 2600;

/**
 * Sun, moon, sky dome, clouds, fog, rain and lightning. Owns the scene's lights and writes the
 * shared sky uniforms the sea reflects.
 */
export class Sky {
  readonly group = new THREE.Group();
  readonly sun = new THREE.DirectionalLight(0xffffff, 3);
  readonly hemi = new THREE.HemisphereLight(0xffffff, 0x554433, 0.6);
  readonly sunDir = new THREE.Vector3(0, 1, 0);
  /** 0 by day, 1 in deep night. */
  night = 0;
  /** Set for one frame when lightning strikes. */
  thunder = false;
  private dome: THREE.Mesh;
  private domeMat: THREE.ShaderMaterial;
  private rain: THREE.LineSegments;
  private rainPos: Float32Array;
  private flash = 0;
  private flashTimer = 8;
  private fog: THREE.FogExp2;
  private zen = new THREE.Color();
  private hor = new THREE.Color();
  private sunCol = new THREE.Color();
  private grey = new THREE.Color();

  constructor(scene: THREE.Scene) {
    this.fog = new THREE.FogExp2(0x9fb4c0, 0.0012);
    scene.fog = this.fog;
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const cam = this.sun.shadow.camera;
    cam.left = cam.bottom = -90;
    cam.right = cam.top = 90;
    cam.near = 10;
    cam.far = 520;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    this.group.add(this.sun, this.sun.target, this.hemi);

    this.domeMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { ...skyUniforms, uMoonDir: { value: new THREE.Vector3(0, -1, 0) }, uMoonFull: { value: 1 }, uCloud: { value: 0.35 }, uTime: { value: 0 }, uFlash: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uMoonDir;
        uniform float uNight; uniform float uMoonFull; uniform float uCloud; uniform float uTime; uniform float uFlash;
        varying vec3 vDir;
        ${NOISE_GLSL}
        void main() {
          vec3 d = normalize(vDir);
          float up = max(d.y, 0.0);
          vec3 col = mix(uHorizon, uZenith, pow(up, 0.5));
          col = mix(col, uHorizon * 0.55, smoothstep(0.0, -0.25, d.y));
          float sd = max(dot(d, uSunDir), 0.0);
          col += uSunColor * (pow(sd, 6.0) * 0.16 + pow(sd, 64.0) * 0.35) * (1.0 - uNight);
          col += uSunColor * smoothstep(0.9994, 0.9997, sd) * 22.0 * step(0.0, uSunDir.y + 0.05);
          // Stars and the long moon.
          vec2 sp = d.xz / (abs(d.y) + 0.35) * 240.0;
          float star = step(0.9965, hash21(floor(sp))) * hash21(floor(sp) + 3.1);
          col += vec3(0.8, 0.86, 1.0) * star * uNight * step(0.02, d.y) * 1.4;
          float md = dot(d, uMoonDir);
          float disc = smoothstep(0.9990, 0.9993, md);
          float shade = smoothstep(-0.2, 0.5, dot(normalize(d - uMoonDir * md + vec3(0.0001)), normalize(vec3(1.0, 0.3, 0.0))) + uMoonFull * 2.0 - 1.0);
          col += vec3(0.95, 0.96, 0.9) * disc * mix(0.15, 1.0, shade) * (0.4 + uNight * 2.2);
          col += vec3(0.3, 0.38, 0.5) * pow(max(md, 0.0), 40.0) * 0.25 * uNight * uMoonFull;
          // Cloud deck, lit from the sun's side.
          vec2 cuv = d.xz / (up + 0.14) * 1.6 + vec2(uTime * 0.006, uTime * 0.003);
          float c = fbm(cuv) * 0.65 + fbm(cuv * 2.7 + 4.0) * 0.35;
          float cover = smoothstep(1.0 - uCloud * 0.95, 1.06 - uCloud * 0.55, c + 0.28) * smoothstep(0.0, 0.12, d.y);
          vec3 cloudLit = mix(uHorizon, vec3(1.0), 0.35) * (0.35 + 0.65 * (1.0 - uNight)) + uSunColor * pow(sd, 4.0) * 0.5 * (1.0 - uNight);
          vec3 cloudDark = mix(uZenith, vec3(0.16, 0.17, 0.19), 0.7) * (0.25 + 0.75 * (1.0 - uNight));
          vec3 cloud = mix(cloudLit, cloudDark, smoothstep(0.35, 0.95, c) * (0.4 + uCloud * 0.6));
          col = mix(col, cloud + uFlash * 1.6, cover * 0.95);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), this.domeMat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -10;
    this.group.add(this.dome);

    this.rainPos = new Float32Array(RAIN_COUNT * 6);
    for (let i = 0; i < RAIN_COUNT; i++) this.resetDrop(i, true);
    const rg = new THREE.BufferGeometry();
    rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    this.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xbfd2dc, transparent: true, opacity: 0.3, depthWrite: false }));
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.group.add(this.rain);
    scene.add(this.group);
  }

  private resetDrop(i: number, anywhere: boolean): void {
    const x = (Math.random() - 0.5) * 60;
    const z = (Math.random() - 0.5) * 60;
    const y = anywhere ? Math.random() * 30 : 30;
    this.rainPos.set([x, y, z, x + 0.25, y - 0.9, z + 0.1], i * 6);
  }

  /**
   * @param hod hour of day, 0–24
   * @param moon 1 at spring tide (full moon), 0 at neap
   * @param focus point the shadow box and the rain follow (the player)
   */
  update(dt: number, time: number, hod: number, moon: number, weather: Weather, focus: THREE.Vector3, renderer: THREE.WebGLRenderer): void {
    const ang = ((hod - 6) / 12) * Math.PI;
    this.sunDir.set(Math.cos(ang) * 0.9, Math.sin(ang) * 0.92, Math.sin(ang) * 0.42 + 0.18).normalize();
    const s = this.sunDir.y;
    let k = 0;
    while (k < KEYS.length - 2 && s > KEYS[k + 1].s) k++;
    const a = KEYS[k];
    const b = KEYS[k + 1];
    const t = clamp((s - a.s) / (b.s - a.s), 0, 1);
    const mix3 = (out: THREE.Color, x: [number, number, number], y: [number, number, number]): THREE.Color => out.setRGB(lerp(x[0], y[0], t), lerp(x[1], y[1], t), lerp(x[2], y[2], t));
    mix3(this.zen, a.zenith, b.zenith);
    mix3(this.hor, a.horizon, b.horizon);
    mix3(this.sunCol, a.sun, b.sun);
    let power = lerp(a.power, b.power, t);
    this.night = 1 - smoothstep(-0.22, 0.08, s);

    // Weather greys everything and thickens the air.
    const cover = clamp(0.28 + weather.storm * 0.75 + weather.rain * 0.3 + weather.fog * 0.2, 0, 1);
    const lum = (this.hor.r + this.hor.g + this.hor.b) / 3;
    this.grey.setRGB(lum * 0.8, lum * 0.84, lum * 0.88);
    const dull = clamp(weather.storm * 0.85 + weather.fog * 0.45, 0, 0.9);
    this.hor.lerp(this.grey, dull);
    this.zen.lerp(this.grey.multiplyScalar(0.7), dull * 0.85);
    power *= 1 - dull * 0.7;

    // Lightning.
    this.thunder = false;
    this.flash = Math.max(0, this.flash - dt * 5);
    if (weather.storm > 0.55) {
      this.flashTimer -= dt;
      if (this.flashTimer < 0) {
        this.flashTimer = 5 + Math.random() * 16;
        this.flash = 1;
        this.thunder = true;
      }
    }

    const moonAng = ang + Math.PI + (1 - moon) * 1.1;
    const moonDir = (this.domeMat.uniforms.uMoonDir.value as THREE.Vector3).set(Math.cos(moonAng) * 0.9, Math.sin(moonAng) * 0.86, Math.sin(moonAng) * 0.3 + 0.36).normalize();
    const moonUp = smoothstep(-0.05, 0.2, moonDir.y);
    const moonPower = (0.1 + 0.34 * moon) * moonUp * this.night * (1 - dull * 0.6);

    // One directional light plays both sun and moon.
    const useMoon = this.night > 0.6;
    const dir = useMoon ? moonDir : this.sunDir;
    this.sun.position.copy(focus).addScaledVector(dir, 260);
    this.sun.target.position.copy(focus);
    this.sun.color.copy(useMoon ? this.grey.setRGB(0.55, 0.66, 0.9) : this.sunCol);
    this.sun.intensity = useMoon ? moonPower * 2.2 : power * (1 - this.night) + this.flash * 4;
    this.hemi.color.copy(this.zen).lerp(this.hor, 0.5);
    this.hemi.groundColor.setRGB(0.2, 0.17, 0.13).multiplyScalar(0.3 + 0.7 * (1 - this.night));
    this.hemi.intensity = lerp(0.78, 0.5, this.night) + 0.25 * this.night * moon + this.flash * 2;
    if (this.night > 0.5) this.hemi.color.lerp(this.grey.setRGB(0.1, 0.14, 0.24), 0.75);

    skyUniforms.uSunDir.value.copy(useMoon ? moonDir : this.sunDir);
    skyUniforms.uSunColor.value.copy(useMoon ? this.grey.setRGB(0.5, 0.6, 0.8).multiplyScalar(moonPower * 2.4) : this.sunCol).multiplyScalar(useMoon ? 1 : Math.min(1, power / 2.2 + 0.05));
    skyUniforms.uHorizon.value.copy(this.hor);
    skyUniforms.uZenith.value.copy(this.zen);
    skyUniforms.uNight.value = this.night;
    const density = 0.0011 + weather.fog * 0.006 + weather.rain * 0.0022 + weather.storm * 0.0012;
    this.fog.density = lerp(this.fog.density, density, 1 - Math.exp(-dt * 0.6));
    this.fog.color.copy(this.hor).lerp(this.zen, 0.25);
    skyUniforms.uFogColor.value.copy(this.fog.color);
    skyUniforms.uFogDensity.value = this.fog.density;
    // The dome keeps drawing the true sun even when the moon lights the scene.
    const u = this.domeMat.uniforms;
    u.uMoonFull.value = moon;
    u.uCloud.value = lerp(u.uCloud.value as number, cover, 1 - Math.exp(-dt * 0.4));
    u.uTime.value = time * (1 + weather.wind * 3);
    u.uFlash.value = this.flash;
    this.dome.position.copy(focus);
    renderer.toneMappingExposure = lerp(1.0, 0.82, this.night);

    // Rain falls in a box that travels with the camera focus.
    this.rain.visible = weather.rain > 0.08;
    if (this.rain.visible) {
      (this.rain.material as THREE.LineBasicMaterial).opacity = 0.12 + weather.rain * 0.3;
      const fall = (26 + weather.wind * 14) * dt;
      const drift = weather.wind * 9 * dt;
      const p = this.rainPos;
      const active = Math.floor(RAIN_COUNT * clamp(weather.rain * 1.3, 0.1, 1));
      for (let i = 0; i < RAIN_COUNT; i++) {
        const o = i * 6;
        if (i >= active) {
          p[o + 1] = p[o + 4] = -999;
          continue;
        }
        p[o] += drift;
        p[o + 3] += drift;
        p[o + 1] -= fall;
        p[o + 4] -= fall;
        if (p[o + 4] < -4 || p[o] > 30) this.resetDrop(i, false);
      }
      this.rain.position.set(focus.x, focus.y - 4, focus.z);
      (this.rain.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
  }
}
