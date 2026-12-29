/**
 * Atmosphere and clouds are ray-marched into a small HDR panorama, a strip per frame. The dome,
 * the ocean's reflections and the image-based lighting on every hull all read that one panorama,
 * so the sea, the ships and the sky always agree about the light.
 *
 * The clear sky is an analytic single-scattering model (Rayleigh and Mie, after Preetham), in
 * the same units as the sun lamp: a sunlit white surface is about 1.2, the noon zenith about 0.4.
 */
import * as THREE from 'three';
import { clamp, lerp, smooth } from '../sim/math.ts';
import type { Weather } from '../sim/types.ts';

export const SKY_GLSL = /* glsl */ `
  vec2 skyUv(vec3 d) {
    return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }
`;

/**
 * The cloud field, shared by the panorama and by everything that needs the shadow it casts.
 * Positions are relative to the camera, which is where the panorama is drawn from.
 */
export const CLOUD_GLSL = /* glsl */ `
  float cHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float cNoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(cHash(i), cHash(i + vec3(1,0,0)), f.x), mix(cHash(i + vec3(0,1,0)), cHash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(cHash(i + vec3(0,0,1)), cHash(i + vec3(1,0,1)), f.x), mix(cHash(i + vec3(0,1,1)), cHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float cloudField(vec3 p, float time, int oct) {
    vec3 q = p * 0.00125 + vec3(time * 0.008, 0.0, time * 0.003);
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      if (i >= oct) break;
      s += a * cNoise(q); q = q * 2.31 + 7.1; a *= 0.5;
    }
    return s;
  }
  /** 1 in full sun, falling toward 0.3 under thick cloud. \`rel\` is the point relative to the camera. */
  float cloudShadow(vec3 rel, vec3 sunDir, float cover, float time) {
    vec3 p = rel + sunDir * ((1050.0 - rel.y) / max(sunDir.y, 0.14));
    float s = cloudField(vec3(p.x, 1050.0, p.z), time, 3) * 1.1;
    return 1.0 - clamp((s - mix(0.72, 0.22, cover)) * 3.2, 0.0, 1.0) * 0.7;
  }
`;

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const TURBIDITY = 2.3;
const RAYLEIGH = 2.4;
const MIE = 0.0045;
const MIE_G = 0.78;
const SKY_GAIN = 0.42;

const panoramaFragment = (steps: number): string => /* glsl */ `
  uniform vec3 uLightDir, uSun, uLight, uHorizon, uGround, uMoonDir;
  uniform float uCloud, uTime, uFog, uFlash, uGrey, uDim, uNight;
  varying vec2 vUv;
  ${CLOUD_GLSL}

  const vec3 BETA_R = vec3(5.804542996261093e-6, 1.3562911419845635e-5, 3.0265902468824876e-5);
  const vec3 MIE_K = vec3(1.8399918514433978e14, 2.7798023919660528e14, 4.0790479543861094e14);

  vec3 atmosphere(vec3 d) {
    float sunY = uSun.y;
    float sunE = 1000.0 * max(0.0, 1.0 - exp(-((1.6110731556870734 - acos(clamp(sunY, -1.0, 1.0))) / 1.5)));
    float fade = clamp(exp(sunY), 0.0, 1.0);
    vec3 betaR = BETA_R * (${RAYLEIGH.toFixed(2)} - (1.0 - fade));
    vec3 betaM = 0.434 * (0.2 * ${TURBIDITY.toFixed(2)} * 1e-17) * MIE_K * ${MIE.toFixed(4)};
    float zenith = acos(max(0.0, d.y));
    float inv = 1.0 / (cos(zenith) + 0.15 * pow(93.885 - degrees(zenith), -1.253));
    vec3 fex = exp(-(betaR * 8400.0 * inv + betaM * 1250.0 * inv));
    float c = dot(d, uSun);
    float rPhase = 0.0596831 * (1.0 + pow(c * 0.5 + 0.5, 2.0));
    float g = ${MIE_G.toFixed(2)};
    float mPhase = 0.0795775 * (1.0 - g * g) / pow(1.0 - 2.0 * g * c + g * g, 1.5);
    vec3 scatter = (betaR * rPhase + betaM * mPhase) / (betaR + betaM);
    vec3 lin = pow(sunE * scatter * (1.0 - fex), vec3(1.5));
    lin *= mix(vec3(1.0), pow(sunE * scatter * fex, vec3(0.5)), clamp(pow(1.0 - sunY, 5.0), 0.0, 1.0));
    vec3 col = (lin + vec3(0.1) * fex) * 0.04 + vec3(0.0, 0.0003, 0.00075);
    return pow(col, vec3(1.0 / (1.2 + 1.2 * fade))) * ${SKY_GAIN.toFixed(2)};
  }

  float density(vec3 p, int oct) {
    float s = cloudField(p, uTime, oct);
    float h = clamp((p.y - 700.0) / 700.0, 0.0, 1.0);
    float shape = smoothstep(0.0, 0.18, h) * smoothstep(1.0, 0.35, h);
    return clamp((s - mix(0.7, 0.22, uCloud)) * 4.6, 0.0, 1.0) * shape;
  }

  void main() {
    float az = (vUv.x - 0.5) * 6.2831853;
    float el = (vUv.y - 0.5) * 3.14159265;
    vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az));
    float up = max(d.y, 0.0);
    vec3 sky = atmosphere(vec3(d.x, max(d.y, 0.0), d.z));
    // Moonlight gives the night sky a faint body and a halo.
    float md = max(dot(d, uMoonDir), 0.0);
    sky += uNight * (vec3(0.006, 0.010, 0.022) * (1.0 - up * 0.5) + vec3(0.03, 0.04, 0.06) * pow(md, 24.0));
    // Overcast drains the colour and levels the brightness.
    float lum = dot(sky, vec3(0.25, 0.6, 0.15));
    sky = mix(sky, vec3(0.86, 0.95, 1.05) * mix(lum, 0.32 * (1.0 - uNight * 0.96), 0.55) * uDim, uGrey * 0.92);

    float sd = max(dot(d, uLightDir), 0.0);
    float clear = 1.0;
    if (d.y > 0.012) {
      // High, thin ice cloud, catching the light long before the lower deck does.
      vec2 cp = d.xz * (5200.0 / d.y);
      float wisp = cloudField(vec3(cp.x * 0.35, 0.0, cp.y * 1.3) * 0.6, uTime * 0.4, 4);
      float cirrus = smoothstep(0.58, 0.82, wisp + uCloud * 0.1) * (0.34 - uGrey * 0.3) * smoothstep(0.03, 0.25, d.y);
      sky = mix(sky, sky * 0.7 + uLight * (0.16 + 0.9 * pow(sd, 6.0)), cirrus);

      float t0 = 700.0 / d.y, t1 = 1400.0 / d.y;
      float dt = min((t1 - t0) / ${steps.toFixed(1)}, 330.0 * 15.0 / ${steps.toFixed(1)});
      float t = t0 + dt * cHash(vec3(vUv * 911.0, 1.0));
      vec3 sum = vec3(0.0);
      // Forward scattering: the silver lining toward the sun, on top of an even glow.
      float phase = 0.55 + 1.9 * pow(sd, 7.0) + 0.3 * pow(sd, 2.0);
      vec3 amb = mix(sky, uHorizon, 0.5) * mix(1.15, 0.5, uCloud * uCloud) + vec3(0.012, 0.016, 0.026) * uNight;
      for (int i = 0; i < ${steps}; i++) {
        vec3 p = d * t;
        float den = density(p, 5);
        if (den > 0.01) {
          float shadow = density(p + uLightDir * 90.0, 3) + density(p + uLightDir * 240.0, 3) * 1.3;
          float h = clamp((p.y - 700.0) / 700.0, 0.0, 1.0);
          // Beer's law toward the sun, and a "powder" term that darkens the thin edges facing it.
          float beer = exp(-shadow * 2.6);
          float powder = 1.0 - exp(-den * 5.0) * 0.55;
          vec3 c = amb * (0.4 + 0.6 * h) + uLight * beer * powder * phase * (1.0 - uCloud * 0.55);
          c += vec3(0.75, 0.8, 1.0) * uFlash * cNoise(p * 0.004) * 3.0;
          float a = 1.0 - exp(-den * dt * 0.012);
          sum += c * a * clear;
          clear *= 1.0 - a;
          if (clear < 0.02) break;
        }
        t += dt;
      }
      float far = exp(-t0 * 0.00008);
      sky = mix(sky, sky * clear + sum, far);
      clear = mix(1.0, clear, far);
    }
    sky = mix(sky, uHorizon, clamp(uFog * (1.0 - up * 1.6), 0.0, 1.0));
    clear *= 1.0 - clamp(uFog * (1.0 - up), 0.0, 1.0);
    if (d.y < 0.0) sky = mix(sky, uGround, smoothstep(0.0, 0.3, -d.y));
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
    float sun = dot(d, uSunDir);
    c += uSunColor * (smoothstep(0.99988, 0.99996, sun) * 60.0 + pow(max(sun, 0.0), 1800.0) * 4.0) * clear * clear * above;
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

const BETA_R = [5.804542996261093e-6, 1.3562911419845635e-5, 3.0265902468824876e-5] as const;
const MIE_K = [1.8399918514433978e14, 2.7798023919660528e14, 4.0790479543861094e14] as const;

const RGB = [0, 0, 0];
const NIGHT_FLOOR = [0, 0.0003, 0.00075] as const;

/** The shader's clear sky, evaluated on the CPU for the fog, the fill light and the sea's ambient. */
function atmosphere(dy: number, cosSun: number, sunY: number, out: THREE.Color): THREE.Color {
  const sunE = 1000 * Math.max(0, 1 - Math.exp(-((1.6110731556870734 - Math.acos(clamp(sunY, -1, 1))) / 1.5)));
  const fade = clamp(Math.exp(sunY), 0, 1);
  const zenith = Math.acos(Math.max(0, dy));
  const inv = 1 / (Math.cos(zenith) + 0.15 * Math.pow(93.885 - (zenith * 180) / Math.PI, -1.253));
  const rPhase = 0.0596831 * (1 + Math.pow(cosSun * 0.5 + 0.5, 2));
  const mPhase = (0.0795775 * (1 - MIE_G * MIE_G)) / Math.pow(1 - 2 * MIE_G * cosSun + MIE_G * MIE_G, 1.5);
  const mix = clamp(Math.pow(1 - sunY, 5), 0, 1);
  const rgb = RGB;
  for (let i = 0; i < 3; i++) {
    const betaR = BETA_R[i]! * (RAYLEIGH - (1 - fade));
    const betaM = 0.434 * (0.2 * TURBIDITY * 1e-17) * MIE_K[i]! * MIE;
    const fex = Math.exp(-(betaR * 8400 * inv + betaM * 1250 * inv));
    const scatter = (betaR * rPhase + betaM * mPhase) / (betaR + betaM);
    let lin = Math.pow(sunE * scatter * (1 - fex), 1.5);
    lin *= lerp(1, Math.pow(sunE * scatter * fex, 0.5), mix);
    const col = (lin + 0.1 * fex) * 0.04 + NIGHT_FLOOR[i]!;
    rgb[i] = Math.pow(col, 1 / (1.2 + 1.2 * fade)) * SKY_GAIN;
  }
  return out.setRGB(rgb[0]!, rgb[1]!, rgb[2]!);
}

interface Key {
  e: number;
  sun: number;
  power: number;
}

// Colour and strength of direct sunlight, keyed by the sine of the sun's elevation.
const KEYS: readonly Key[] = [
  { e: -0.3, sun: 0x8fa8d8, power: 0.0 },
  { e: -0.06, sun: 0xff5a22, power: 0.1 },
  { e: 0.07, sun: 0xff8a3c, power: 2.2 },
  { e: 0.25, sun: 0xffc98a, power: 3.5 },
  { e: 0.7, sun: 0xfff0d8, power: 4.0 },
  { e: 1.0, sun: 0xfff4e4, power: 4.2 },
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
  /** 0 clear .. 1 fully overcast: how far the sky has gone grey. */
  grey = 0;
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
  private readonly tint = new THREE.Color(0.86, 0.95, 1.05);
  private readonly light = new THREE.Color();

  constructor(renderer: THREE.WebGLRenderer, width: number, steps: number) {
    this.renderer = renderer;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.target = new THREE.WebGLRenderTarget(width, width / 2, {
      type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping,
    });
    this.texture = this.target.texture;
    this.texture.mapping = THREE.EquirectangularReflectionMapping;
    this.uniforms = {
      uLightDir: { value: this.lightDir }, uSun: { value: this.sunDir }, uMoonDir: { value: this.moonDir },
      uLight: { value: this.light }, uHorizon: { value: this.horizon }, uGround: { value: new THREE.Color(0x0b151b) },
      uCloud: { value: 0.2 }, uTime: { value: 0 }, uFog: { value: 0 }, uFlash: { value: 0 },
      uGrey: { value: 0 }, uDim: { value: 1 }, uNight: { value: 0 },
    };
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: quadVertex, fragmentShader: panoramaFragment(steps), depthTest: false, depthWrite: false,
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
    this.sunColor.setHex(k0.sun).lerp(this.scratch.setHex(k1.sun), t);
    let power = lerp(k0.power, k1.power, t);

    // Fog and fill light take their colour from the sky itself: opposite the sun, low and overhead.
    const flat = Math.hypot(this.sunDir.x, this.sunDir.z) || 1;
    atmosphere(0.05, -flat * 0.35, e, this.horizon);
    atmosphere(0.92, e * 0.92, e, this.zenith);
    const moonlit = this.scratch.setRGB(0.006, 0.01, 0.022).multiplyScalar(this.night);
    this.horizon.add(moonlit);
    this.zenith.add(moonlit);

    // Overcast drains colour from the sky and strength from the sun.
    const grey = (this.grey = clamp((w.cloud - 0.55) * 2, 0, 1));
    const dim = 1 - clamp((w.sea - 1) * 0.3, 0, 0.55);
    this.uniforms.uGrey.value = grey;
    this.uniforms.uDim.value = dim;
    const flatLum = 0.32 * (1 - this.night * 0.96);
    for (let i = 0; i < 2; i++) {
      const c = i ? this.horizon : this.zenith;
      const lum = lerp(c.r * 0.25 + c.g * 0.6 + c.b * 0.15, flatLum, 0.55) * dim;
      c.lerp(this.scratch.copy(this.tint).multiplyScalar(lum), grey * 0.92);
    }
    power *= 1 - grey * 0.86;
    this.lightPower = power;
    this.lightDir.copy(this.sunDir);
    this.lightColor.copy(this.sunColor);
    if (this.sunDir.y < -0.03) {
      this.lightDir.copy(this.moonDir);
      this.lightColor.setHex(0x8ea6dd);
      this.lightPower = 0.5 * (1 - grey * 0.7);
      this.sunColor.setHex(0x26385e).multiplyScalar(1 - grey * 0.7);
    }
    // What a cloud receives: the lamp's radiance on a white surface.
    this.light.copy(this.lightColor).multiplyScalar(this.lightPower / Math.PI);
  }

  update(hour: number, w: Weather, time: number, dt: number, flash: number): void {
    this.palette(hour, w);
    this.uniforms.uCloud.value = w.cloud;
    this.uniforms.uTime.value = time;
    this.uniforms.uFog.value = clamp(w.fog, 0, 1) * 0.95;
    this.uniforms.uFlash.value = flash;
    this.uniforms.uNight.value = this.night;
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
    this.quad.geometry.dispose();
    (this.quad.material as THREE.Material).dispose();
    this.dome.geometry.dispose();
    (this.dome.material as THREE.Material).dispose();
  }
}
