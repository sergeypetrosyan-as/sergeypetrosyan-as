import {
  ACESFilmicToneMapping, BoxGeometry, Color, HalfFloatType, Mesh, MeshBasicMaterial, PCFSoftShadowMap, PerspectiveCamera, PMREMGenerator, Scene, SRGBColorSpace, Vector2,
  WebGLRenderer, WebGLRenderTarget, type Texture,
} from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { Settings } from '../state/save';

type Tier = 'low' | 'medium' | 'high';

const Grade = {
  uniforms: { tDiffuse: { value: null }, uVignette: { value: 0.32 }, uHurt: { value: 0 }, uTime: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uVignette, uHurt, uTime; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 q = vUv - .5; float d = dot(q, q);
      c.rgb *= 1. - smoothstep(.08, .62, d) * uVignette * 1.6;
      c.rgb = mix(c.rgb, c.rgb * vec3(1.05,.42,.38), smoothstep(.10,.5,d) * uHurt);
      float g = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61., vec2(12.9898,78.233))) * 43758.5453) - .5;
      c.rgb += g * .012;
      gl_FragColor = c;
    }`,
};

/** Warm studio environment for reflections: soft boxes in a dark room, no external HDR. */
function environment(renderer: WebGLRenderer): Texture {
  const s = new Scene();
  s.background = new Color('#2a2420');
  const panel = (color: string, k: number, w: number, h: number, x: number, y: number, z: number) => {
    const m = new Mesh(new BoxGeometry(w, h, 0.2), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(k) }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel('#ffe6c4', 9, 5, 3, 3, 6, 4); panel('#fff4e2', 5, 2.4, 5, -7, 2, 3); panel('#7fa8d8', 3, 5, 5, 0, 3, -8);
  panel('#ffb878', 2.4, 3, 2, 7, 1, -2); panel('#c9b69a', 0.8, 14, 14, 0, -6, 0); panel('#d8cdb8', 0.7, 12, 12, 0, 9, 0);
  const gen = new PMREMGenerator(renderer);
  const t = gen.fromScene(s, 0.03).texture;
  gen.dispose();
  return t;
}

/** Owns the WebGL context, the frame loop, post-processing and adaptive quality. */
export class Engine {
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(34, 1, 1, 1400);
  onFrame: (dt: number, time: number) => void = () => undefined;
  onContextLost: () => void = () => undefined;
  /** Ambient occlusion only suits the room: the mouth uses dissolves the depth pass cannot see. */
  wantAO = true;
  hurt = 0;

  private composer: EffectComposer | null = null;
  private ao: GTAOPass | null = null;
  private grade: ShaderPass | null = null;
  private tier: Tier = 'medium';
  private quality: Settings['quality'] = 'auto';
  private scale = 1;
  private frames = 0;
  private spent = 0;
  private last = 0;
  private time = 0;
  private running = false;

  constructor(readonly canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.92;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;
    this.scene.background = new Color('#0b1114');
    this.scene.environment = environment(this.renderer);
    this.scene.environmentIntensity = 0.55;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.running = false; this.onContextLost(); });
    addEventListener('resize', () => this.resize());
    this.setQuality('auto');
  }

  setQuality(q: Settings['quality']): void {
    this.quality = q;
    this.scale = 1;
    this.apply(q === 'auto' ? this.guess() : q);
  }

  private guess(): Tier {
    const gl = this.renderer.getContext();
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return 'low';
    return /nvidia|geforce|rtx|radeon rx|radeon pro|apple m\d/i.test(name) ? 'high' : 'medium';
  }

  private apply(tier: Tier): void {
    this.tier = tier;
    this.composer?.passes.forEach((p) => p.dispose());
    this.composer?.dispose();
    this.composer = null; this.ao = null; this.grade = null;
    // Antialiasing happens in the off-screen target; the visible canvas only receives the finished picture.
    const size = this.renderer.getDrawingBufferSize(new Vector2());
    const c = new EffectComposer(this.renderer, new WebGLRenderTarget(size.x, size.y, { type: HalfFloatType, samples: tier === 'high' ? 4 : 2 }));
    c.addPass(new RenderPass(this.scene, this.camera));
    if (tier === 'high') {
      this.ao = new GTAOPass(this.scene, this.camera, size.x, size.y);
      this.ao.updateGtaoMaterial({ radius: 14, distanceExponent: 1.4, thickness: 8, scale: 1.15, samples: 12 });
      c.addPass(this.ao);
    }
    if (tier !== 'low') c.addPass(new UnrealBloomPass(new Vector2(size.x / 2, size.y / 2), 0.16, 0.5, 1.05));
    c.addPass(new OutputPass());
    if (tier !== 'low') { this.grade = new ShaderPass(Grade); c.addPass(this.grade); }
    this.composer = c;
    this.resize();
  }

  resize(): void {
    const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight);
    const cap = this.tier === 'high' ? 2 : this.tier === 'medium' ? 1.15 : 1;
    const ratio = Math.min(devicePixelRatio || 1, cap) * this.scale;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.composer?.setPixelRatio(ratio);
    this.composer?.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** Lowers the internal resolution when frames run long; steps down a tier as a last resort. */
  private adapt(dt: number): void {
    if (this.quality !== 'auto' || dt > 0.25 || document.hidden) return;
    this.frames++; this.spent += dt;
    if (this.spent < 2) return;
    const fps = this.frames / this.spent;
    this.frames = 0; this.spent = 0;
    // A slow frame rate alone proves nothing: browsers throttle covered or idle windows. Only react if we are the cause.
    if (fps < 56 && this.cost() > 15) {
      if (this.scale > 0.72) { this.scale = Math.max(0.7, this.scale - 0.12); this.resize(); }
      else if (this.tier !== 'low') { this.scale = 1; this.apply(this.tier === 'high' ? 'medium' : 'low'); }
    }
  }

  private readonly probe = new Uint8Array(4);
  /** Milliseconds a frame really takes: reading a pixel back waits for the graphics card to finish. */
  cost(): number {
    const gl = this.renderer.getContext(), sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.probe);
    sync();
    const from = performance.now();
    this.render();
    sync();
    return performance.now() - from;
  }

  get info(): { tier: Tier; scale: number } { return { tier: this.tier, scale: this.scale }; }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    const tick = (now: number) => {
      if (!this.running) return;
      requestAnimationFrame(tick);
      const raw = (now - this.last) / 1000;
      this.last = now;
      this.adapt(raw);
      this.step(Math.min(raw, 0.05));
    };
    requestAnimationFrame(tick);
  }

  step(dt: number): void {
    this.time += dt;
    this.onFrame(dt, this.time);
    this.render();
  }

  render(): void {
    if (this.composer) {
      if (this.ao) this.ao.enabled = this.wantAO;
      if (this.grade) { this.grade.uniforms.uHurt.value = this.hurt; this.grade.uniforms.uTime.value = this.time; }
      this.composer.render();
    } else this.renderer.render(this.scene, this.camera);
  }
}
