/**
 * Atmosphere and clouds are ray-marched into a small panorama, a strip per frame. The dome, the
 * ocean's reflections and the image-based lighting on every hull all read that one panorama.
 */
import * as THREE from 'three';
import { clamp, lerp, smooth } from '../sim/math.ts';
import type { Weather } from '../sim/types.ts';

export const SKY_GLSL = /* glsl */ `
  vec2 skyUv(vec3 d) {
    return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }
`;

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const panoramaFragment = /* glsl */ `
  uniform vec3 uSunDir, uSunColor, uZenith, uHorizon, uGround;
  uniform float uCloud, uTime, uFog, uFlash;
  varying vec2 vUv;

  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float density(vec3 p, int oct) {
    vec3 q = p * 0.00125 + vec3(uTime * 0.008, 0.0, uTime * 0.003);
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      if (i >= oct) break;
      s += a * noise(q); q = q * 2.31 + 7.1; a *= 0.5;
    }
    float h = clamp((p.y - 700.0) / 700.0, 0.0, 1.0);
    float shape = smoothstep(0.0, 0.18, h) * smoothstep(1.0, 0.35, h);
    float cover = mix(0.72, 0.22, uCloud);
    return clamp((s - cover) * 3.2, 0.0, 1.0) * shape;
  }

  void main() {
    float az = (vUv.x - 0.5) * 6.2831853;
    float el = (vUv.y - 0.5) * 3.14159265;
    vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az));
    float up = max(d.y, 0.0);
    vec3 sky = mix(uHorizon, uZenith, pow(up, 0.52));
    float sd = max(dot(d, uSunDir), 0.0);
    // Forward scattering around the sun, strongest along the horizon.
    sky += uSunColor * (pow(sd, 6.0) * 0.16 + pow(sd, 90.0) * 0.55) * (1.0 - uCloud * 0.75) * smoothstep(-0.12, 0.05, uSunDir.y);
    float clear = 1.0;
    if (d.y > 0.012) {
      float t0 = 700.0 / d.y, t1 = 1400.0 / d.y;
      float steps = 15.0;
      float dt = min((t1 - t0) / steps, 330.0);
      float t = t0 + dt * hash(vec3(vUv * 911.0, 1.0));
      vec3 sum = vec3(0.0);
      vec3 lit = uSunColor * (0.55 + 2.2 * pow(sd, 5.0));
      vec3 amb = mix(uHorizon, uZenith, 0.35) * mix(1.0, 0.42, uCloud * uCloud);
      for (int i = 0; i < 15; i++) {
        vec3 p = d * t;
        float den = density(p, 5);
        if (den > 0.01) {
          float shadow = density(p + uSunDir * 110.0, 3) + density(p + uSunDir * 290.0, 3);
          vec3 c = amb * (0.55 + 0.45 * clamp((p.y - 700.0) / 700.0, 0.0, 1.0)) + lit * exp(-shadow * 2.4) * 0.6 * (1.0 - uCloud * 0.6);
          c += vec3(0.75, 0.8, 1.0) * uFlash * noise(p * 0.004) * 3.0;
          float a = 1.0 - exp(-den * dt * 0.012);
          sum += c * a * clear;
          clear *= 1.0 - a;
          if (clear < 0.02) break;
        }
        t += dt;
      }
      float far = exp(-t0 * 0.00009);
      sky = mix(sky, sky * clear + sum, far);
      clear = mix(1.0, clear, far);
    }
    sky = mix(sky, uHorizon, clamp(uFog * (1.0 - up * 1.6), 0.0, 1.0));
    clear *= 1.0 - clamp(uFog * (1.0 - up), 0.0, 1.0);
    if (d.y < 0.0) sky = mix(uHorizon, uGround, smoothstep(0.0, 0.3, -d.y));
    gl_FragColor = vec4(sky + uFlash * 0.25, clear);
  }
`;

const domeFragment = /* glsl */ `
  uniform sampler2D uPano;
  uniform vec3 uSunDir, uSunColor, uMoonDir;
  uniform float uNight;
  varying vec3 vDir;
  ${SKY_GLSL}
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  void main() {
    vec3 d = normalize(vDir);
    vec4 s = texture2D(uPano, skyUv(d));
    vec3 c = s.rgb;
    float clear = s.a;
    float above = smoothstep(-0.01, 0.01, d.y);
    c += uSunColor * smoothstep(0.99988, 0.99996, dot(d, uSunDir)) * 40.0 * clear * clear * above;
    float md = dot(d, uMoonDir);
    float disc = smoothstep(0.99975, 0.99982, md);
    float crater = 0.75 + 0.25 * hash(floor(d * 260.0));
    c += vec3(0.75, 0.8, 0.9) * (disc * crater * 3.0 + pow(max(md, 0.0), 600.0) * 0.22) * uNight * clear * above;
    vec3 cell = floor(d * 520.0);
    float star = step(0.9975, hash(cell)) * hash(cell + 3.0);
    c += vec3(0.8, 0.86, 1.0) * star * uNight * clear * clear * above * 1.4;
    gl_FragColor = vec4(c, 1.0);
  }
`;

interface Key {
  e: number;
  zenith: number;
  horizon: number;
  sun: number;
  power: number;
}

// Keyed by the sine of the sun's elevation.
const KEYS: readonly Key[] = [
  { e: -0.3, zenith: 0x02040c, horizon: 0x0a1122, sun: 0x8fa8d8, power: 0.0 },
  { e: -0.06, zenith: 0x0d1838, horizon: 0x3a2a44, sun: 0xff5a22, power: 0.1 },
  { e: 0.07, zenith: 0x1f3a6e, horizon: 0xd9804a, sun: 0xff8a3c, power: 2.0 },
  { e: 0.25, zenith: 0x1c4c8f, horizon: 0xc4b59c, sun: 0xffc98a, power: 3.2 },
  { e: 0.7, zenith: 0x1a5aa6, horizon: 0xa9c3d6, sun: 0xfff0d8, power: 3.8 },
  { e: 1.0, zenith: 0x1a5aa6, horizon: 0xa9c3d6, sun: 0xfff4e4, power: 4.0 },
];

export class Sky {
  readonly dome: THREE.Mesh;
  readonly texture: THREE.Texture;
  readonly sunDir = new THREE.Vector3();
  readonly moonDir = new THREE.Vector3();
  /** Direction and colour of whichever body lights the scene. */
  readonly lightDir = new THREE.Vector3();
  readonly lightColor = new THREE.Color();
  readonly horizon = new THREE.Color();
  readonly zenith = new THREE.Color();
  readonly sunColor = new THREE.Color();
  night = 0;
  lightPower = 3;
  private readonly target: THREE.WebGLRenderTarget;
  private readonly quad: THREE.Mesh;
  private readonly quadScene = new THREE.Scene();
  private readonly quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly uniforms;
  private readonly pmrem: THREE.PMREMGenerator;
  private env: THREE.WebGLRenderTarget | null = null;
  private strip = 0;
  private sinceEnv = 99;
  private readonly strips = 24;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scratch = new THREE.Color();

  constructor(renderer: THREE.WebGLRenderer, width: number) {
    this.renderer = renderer;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.target = new THREE.WebGLRenderTarget(width, width / 2, {
      type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping,
    });
    this.texture = this.target.texture;
    this.texture.mapping = THREE.EquirectangularReflectionMapping;
    this.uniforms = {
      uSunDir: { value: this.lightDir }, uSunColor: { value: this.sunColor }, uZenith: { value: this.zenith },
      uHorizon: { value: this.horizon }, uGround: { value: new THREE.Color(0x0b151b) },
      uCloud: { value: 0.2 }, uTime: { value: 0 }, uFog: { value: 0 }, uFlash: { value: 0 },
    };
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: quadVertex, fragmentShader: panoramaFragment, depthTest: false, depthWrite: false,
    }));
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({
      uniforms: {
        uPano: { value: this.texture }, uSunDir: { value: this.sunDir }, uSunColor: { value: this.sunColor },
        uMoonDir: { value: this.moonDir }, uNight: { value: 0 },
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
      fragmentShader: domeFragment, side: THREE.BackSide, depthWrite: false,
    }));
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -10;
  }

  get environment(): THREE.Texture | null {
    return this.env?.texture ?? null;
  }

  private palette(hour: number, w: Weather): void {
    const a = ((hour - 6) / 24) * Math.PI * 2;
    const elev = Math.sin(a) * 0.86;
    this.sunDir.set(Math.cos(a) * 0.92, elev, Math.cos(a) * 0.3 + 0.28).normalize();
    this.moonDir.set(-Math.cos(a) * 0.7, Math.max(0.25, -elev), -0.55).normalize();
    this.night = smooth(0.08, -0.14, this.sunDir.y);
    const e = this.sunDir.y;
    let i = 0;
    while (i < KEYS.length - 2 && e > KEYS[i + 1]!.e) i++;
    const k0 = KEYS[i]!;
    const k1 = KEYS[i + 1]!;
    const t = clamp((e - k0.e) / (k1.e - k0.e), 0, 1);
    this.zenith.setHex(k0.zenith).lerp(this.scratch.setHex(k1.zenith), t);
    this.horizon.setHex(k0.horizon).lerp(this.scratch.setHex(k1.horizon), t);
    this.sunColor.setHex(k0.sun).lerp(this.scratch.setHex(k1.sun), t);
    let power = lerp(k0.power, k1.power, t);
    // Overcast drains colour from the sky and strength from the sun.
    const grey = clamp((w.cloud - 0.55) * 2, 0, 1);
    const dim = 1 - clamp((w.sea - 1) * 0.3, 0, 0.55);
    const lum = (c: THREE.Color): number => c.r * 0.25 + c.g * 0.6 + c.b * 0.15;
    for (const c of [this.zenith, this.horizon]) c.lerp(this.scratch.setScalar(lum(c) * dim).multiply(new THREE.Color(0.86, 0.95, 1.05)), grey * 0.92);
    power *= 1 - grey * 0.82;
    this.lightPower = power;
    this.lightDir.copy(this.sunDir);
    this.lightColor.copy(this.sunColor);
    if (this.sunDir.y < -0.03) {
      this.lightDir.copy(this.moonDir);
      this.lightColor.setHex(0x8ea6dd);
      this.lightPower = 0.55 * (1 - grey * 0.7);
      this.sunColor.setHex(0x26385e).multiplyScalar(1 - grey * 0.7);
    }
  }

  update(hour: number, w: Weather, time: number, dt: number, flash: number): void {
    this.palette(hour, w);
    this.uniforms.uCloud.value = w.cloud;
    this.uniforms.uTime.value = time;
    this.uniforms.uFog.value = clamp(w.fog, 0, 1) * 0.95;
    this.uniforms.uFlash.value = flash;
    (this.dome.material as THREE.ShaderMaterial).uniforms.uNight!.value = this.night;
    const first = this.env === null;
    const h = this.target.height / this.strips;
    this.target.scissorTest = !first;
    this.target.scissor.set(0, this.strip * h, this.target.width, h);
    this.strip = (this.strip + 1) % this.strips;
    const previous = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.target);
    this.renderer.render(this.quadScene, this.quadCamera);
    this.renderer.setRenderTarget(previous);
    this.sinceEnv += dt;
    if (first || this.sinceEnv > 4) {
      this.sinceEnv = 0;
      this.target.scissorTest = false;
      this.env = this.pmrem.fromEquirectangular(this.texture, this.env);
    }
  }

  /** Forces a complete repaint, for jumps in time such as loading a voyage. */
  reset(): void {
    this.env?.dispose();
    this.env = null;
  }

  dispose(): void {
    this.reset();
    this.pmrem.dispose();
    this.target.dispose();
  }
}
