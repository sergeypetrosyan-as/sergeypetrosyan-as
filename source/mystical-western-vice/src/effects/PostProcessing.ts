import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/**
 * Final grade, applied in linear HDR before tone mapping: light shafts from the
 * sun, speed blur, chromatic fringe, vignette and a time-of-day colour grade.
 */
const FinishShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uAberration: { value: 0.0012 },
    uDamage: { value: 0 },
    uSaturation: { value: 1 },
    uTint: { value: new THREE.Vector3(1, 1, 1) },
    uVignette: { value: 0.45 },
    uSunPos: { value: new THREE.Vector2(0.5, 0.5) },
    uRays: { value: 0 },
    uBlur: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uAberration;
    uniform float uDamage;
    uniform float uSaturation;
    uniform vec3 uTint;
    uniform float uVignette;
    uniform vec2 uSunPos;
    uniform float uRays;
    uniform float uBlur;
    varying vec2 vUv;
    void main() {
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);
      vec2 off = c * (uAberration + uDamage * 0.01) * (0.5 + r2 * 4.0);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;
      if (uBlur > 0.002) {
        // Radial smear that grows toward the frame edge: a sense of speed, sharp centre.
        vec2 dir = c * uBlur * 0.06;
        vec3 acc = col;
        acc += texture2D(tDiffuse, vUv - dir).rgb;
        acc += texture2D(tDiffuse, vUv - dir * 2.0).rgb;
        acc += texture2D(tDiffuse, vUv - dir * 3.0).rgb;
        col = mix(col, acc * 0.25, smoothstep(0.03, 0.3, r2));
      }
      if (uRays > 0.002) {
        // Screen-space light shafts: march toward the sun, gathering only very bright pixels.
        vec2 delta = (uSunPos - vUv) * 0.06;
        vec2 uv = vUv;
        float decay = 1.0;
        vec3 shafts = vec3(0.0);
        for (int i = 0; i < 10; i++) {
          uv += delta;
          vec3 s = texture2D(tDiffuse, uv).rgb;
          shafts += s * clamp(dot(s, vec3(0.3, 0.5, 0.2)) - 1.15, 0.0, 2.0) * decay;
          decay *= 0.88;
        }
        col += shafts * uRays * 0.07;
      }
      col *= 1.0 - smoothstep(0.25, 0.9, r2 * 1.6) * uVignette;
      float luma = dot(col, vec3(0.3, 0.5, 0.2));
      col = mix(vec3(luma), col, uSaturation) * uTint;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export interface FrameLook {
  damage: number;
  /** 0..1 night factor: bloom is tuned for lamps at night and backs off under the sun. */
  night: number;
  saturation: number;
  tint: THREE.Vector3;
  /** Sun position in UV space and shaft strength (0 when off-screen or occluded by weather). */
  sunU: number;
  sunV: number;
  rays: number;
  blur: number;
}

/**
 * Render → bloom (half resolution) → finish → output (tone map + sRGB).
 * Effects are toggled per quality preset without rebuilding the chain.
 */
export class PostProcessing {
  readonly composer: EffectComposer;
  private readonly bloom: UnrealBloomPass;
  private readonly finish: ShaderPass;
  private rays = false;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
    const size = renderer.getSize(new THREE.Vector2());
    this.composer = new EffectComposer(renderer);
    this.composer.addPass(new RenderPass(scene, camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.42, 0.45, 0.86);
    this.composer.addPass(this.bloom);
    this.finish = new ShaderPass(FinishShader);
    this.composer.addPass(this.finish);
    this.composer.addPass(new OutputPass());
  }

  setEffects(bloom: boolean, godRays: boolean): void {
    this.bloom.enabled = bloom;
    this.rays = godRays;
  }

  setSize(w: number, h: number, pixelRatio: number): void {
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(w, h);
    this.bloom.resolution.set((w * pixelRatio) / 2, (h * pixelRatio) / 2);
  }

  render(look: FrameLook): void {
    const u = this.finish.uniforms;
    u.uDamage.value = look.damage;
    u.uSaturation.value = look.saturation;
    (u.uTint.value as THREE.Vector3).copy(look.tint);
    (u.uSunPos.value as THREE.Vector2).set(look.sunU, look.sunV);
    u.uRays.value = this.rays ? look.rays : 0;
    u.uBlur.value = look.blur;
    this.bloom.threshold = 1.15 - 0.29 * look.night;
    this.bloom.strength = 0.26 + 0.16 * look.night;
    this.composer.render();
  }

  dispose(): void {
    this.composer.dispose();
  }
}
