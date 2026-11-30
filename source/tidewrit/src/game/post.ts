import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

/** Final grade in linear HDR, before tone mapping: vignette, gentle contrast, wet-lens tint under water, fades. */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uVignette: { value: 0.42 },
    uSaturation: { value: 1.06 },
    uUnder: { value: 0 },
    uFade: { value: 0 },
    uTime: { value: 0 },
    uWarm: { value: 0 },
  },
  vertexShader: /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform float uVignette; uniform float uSaturation; uniform float uUnder; uniform float uFade; uniform float uTime; uniform float uWarm;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      // Under water the image swims.
      uv += uUnder * 0.006 * vec2(sin(uv.y * 28.0 + uTime * 2.2), cos(uv.x * 24.0 + uTime * 1.8));
      vec3 col = texture2D(tDiffuse, uv).rgb;
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(lum), col, uSaturation);
      // Split tone: cool shadows, warm highlights, more so at the golden hours.
      col *= mix(vec3(0.96, 1.0, 1.05), vec3(1.05 + uWarm * 0.06, 1.0, 0.95 - uWarm * 0.05), smoothstep(0.05, 0.9, lum));
      col = mix(col, col * vec3(0.35, 0.75, 0.8) + vec3(0.0, 0.02, 0.03), uUnder);
      vec2 c = vUv - 0.5;
      col *= 1.0 - uVignette * smoothstep(0.18, 0.85, dot(c, c) * 1.9);
      col *= 1.0 - uFade;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

/** Bloom + grade + output. Bypassed entirely on the low quality tier. */
export class Post {
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private grade: ShaderPass;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.Camera;
  enabled = true;
  /** 0..1 black-out, used for sleeping, drowning and cuts. */
  fade = 0;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.composer = new EffectComposer(renderer);
    this.composer.addPass(new RenderPass(scene, camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.3, 0.7, 0.9);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
  }

  setSize(w: number, h: number, pixelRatio: number): void {
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(w, h);
  }

  render(dt: number, time: number, night: number, underwater: boolean, golden: number): void {
    if (!this.enabled) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    const u = this.grade.uniforms;
    u.uUnder.value += ((underwater ? 1 : 0) - u.uUnder.value) * Math.min(1, dt * 6);
    u.uFade.value = this.fade;
    u.uTime.value = time;
    u.uWarm.value = golden;
    this.bloom.strength = 0.22 + night * 0.5;
    this.bloom.threshold = 0.92 - night * 0.3;
    this.composer.render(dt);
  }
}
