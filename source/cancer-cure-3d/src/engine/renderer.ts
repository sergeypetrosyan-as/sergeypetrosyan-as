import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { damp } from '../core/util.ts';

export type Quality = 'low' | 'medium' | 'high';

/** Final grade: tint, contrast, vignette, film grain, chromatic fringe, flash and letterbox. */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTint: { value: new THREE.Color(1, 1, 1) },
    uVignette: { value: 0.5 },
    uGrain: { value: 0.06 },
    uTime: { value: 0 },
    uAberration: { value: 0.0015 },
    uFlash: { value: new THREE.Vector4(1, 1, 1, 0) },
    uDesat: { value: 0 },
    uBars: { value: 0 },
  },
  vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform vec3 uTint; uniform float uVignette, uGrain, uTime, uAberration, uDesat, uBars; uniform vec4 uFlash;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5; float r2 = dot(c, c);
      vec2 off = c * r2 * uAberration * 8.0;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(l), uDesat);
      col = (col - 0.5) * 1.06 + 0.5;
      col *= uTint;
      col *= mix(1.0, smoothstep(0.85, 0.15, sqrt(r2) * 1.15), uVignette);
      col += (hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 91.7) - 0.5) * uGrain * (0.08 + dot(col, vec3(0.333)));
      col = mix(col, uFlash.rgb, uFlash.a);
      float bar = step(abs(c.y), 0.5 - uBars * 0.12);
      gl_FragColor = vec4(max(col, 0.0) * bar, 1.0);
    }`,
};

export interface Look { exposure: number; bloomStrength: number; bloomThreshold: number; bloomRadius: number; tint: THREE.Color; vignette: number }
export const DEFAULT_LOOK: Look = { exposure: 1.05, bloomStrength: 0.75, bloomThreshold: 0.72, bloomRadius: 0.7, tint: new THREE.Color(1, 1, 1), vignette: 0.55 };

/** WebGL renderer plus the cinematic post chain: depth of field, bloom, grade. */
export class Renderer {
  readonly gl: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.05, 600);
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private bokeh: BokehPass;
  private grade: ShaderPass;
  quality: Quality = 'high';
  private baseTint = new THREE.Color(1, 1, 1);
  /** Cinematic controls, eased every frame. */
  bars = 0; barsTarget = 0;
  desat = 0; desatTarget = 0;
  private flashA = 0;
  dof = false;
  focusDistance = 6;
  /** Larger = shallower depth of field. */
  aperture = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    this.gl.outputColorSpace = THREE.SRGBColorSpace;
    this.scene.add(this.camera);
    this.composer = new EffectComposer(this.gl);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bokeh = new BokehPass(this.scene, this.camera, { focus: 6, aperture: 0.0002, maxblur: 0.009 });
    this.bokeh.enabled = false;
    this.composer.addPass(this.bokeh);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.7, 0.6, 0.85);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
    this.applyLook(DEFAULT_LOOK);
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  setQuality(q: Quality): void { this.quality = q; this.bloom.enabled = q !== 'low'; this.resize(); }

  resize(): void {
    const w = window.innerWidth, h = window.innerHeight;
    const cap = this.quality === 'high' ? 2 : this.quality === 'medium' ? 1.25 : 1;
    const pr = Math.min(window.devicePixelRatio || 1, cap);
    this.gl.setPixelRatio(pr);
    this.gl.setSize(w, h, false);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  applyLook(look: Partial<Look>): void {
    const l = { ...DEFAULT_LOOK, ...look };
    this.gl.toneMappingExposure = l.exposure;
    this.bloom.strength = l.bloomStrength;
    this.bloom.threshold = l.bloomThreshold;
    this.bloom.radius = l.bloomRadius;
    this.baseTint.copy(l.tint);
    this.grade.uniforms.uVignette!.value = l.vignette;
  }

  flash(color: number, strength = 0.8): void {
    (this.grade.uniforms.uFlash!.value as THREE.Vector4).set(((color >> 16) & 255) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255, strength);
    this.flashA = strength;
  }

  render(dt: number, time: number): void {
    const u = this.grade.uniforms;
    this.bars = damp(this.bars, this.barsTarget, 5, dt);
    this.desat = damp(this.desat, this.desatTarget, 4, dt);
    this.flashA = Math.max(0, this.flashA - dt * 1.6);
    (u.uFlash!.value as THREE.Vector4).w = this.flashA;
    u.uBars!.value = this.bars;
    u.uDesat!.value = this.desat;
    u.uTime!.value = time;
    (u.uTint!.value as THREE.Color).copy(this.baseTint);
    this.bokeh.enabled = this.dof && this.quality === 'high';
    if (this.bokeh.enabled) {
      const bu = this.bokeh.uniforms as Record<string, THREE.IUniform>;
      bu.focus!.value = this.focusDistance; bu.aperture!.value = 0.0002 * this.aperture;
    }
    this.composer.render(dt);
  }
}
