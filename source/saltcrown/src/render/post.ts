/** HDR finishing: aerial perspective, bloom, lens rain, underwater, filmic tone curve and grade. */
import * as THREE from 'three';

const vertex = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const down = /* glsl */ `
  uniform sampler2D uTex; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
  void main(){
    vec3 c = (texture2D(uTex, vUv + uTexel * vec2(-1,-1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,-1)).rgb
            + texture2D(uTex, vUv + uTexel * vec2(-1,1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,1)).rgb) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    c *= max(l - uThreshold, 0.0) / max(l, 0.001);
    gl_FragColor = vec4(min(c, vec3(24.0)), 1.0);
  }
`;
const up = /* glsl */ `
  uniform sampler2D uTex; uniform vec2 uTexel; varying vec2 vUv;
  void main(){
    vec3 c = vec3(0.0);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
      c += texture2D(uTex, vUv + uTexel * vec2(x, y)).rgb * float((2 - abs(x)) * (2 - abs(y))) / 16.0;
    gl_FragColor = vec4(c, 1.0);
  }
`;

const composite = /* glsl */ `
  uniform sampler2D uTex, uDepth, uBloom;
  uniform mat4 uInvProj, uCamWorld;
  uniform vec3 uFogColor, uSunColor, uSunDir;
  uniform float uFogDensity, uTime, uRain, uUnder, uNight, uHurt, uExposure, uAspect;
  uniform vec2 uTexel;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

  void main() {
    vec2 uv = vUv;
    // Drops running down the glass in a downpour.
    if (uRain > 0.05) {
      for (int i = 0; i < 2; i++) {
        vec2 grid = vec2(uAspect, 1.0) * (7.0 + float(i) * 5.0);
        vec2 p = uv * grid + vec2(0.0, uTime * (0.22 + float(i) * 0.18));
        vec2 cell = floor(p);
        vec2 f = fract(p) - 0.5 - (vec2(hash(cell), hash(cell + 9.0)) - 0.5) * 0.6;
        float on = step(1.0 - uRain * 0.14, hash(cell + float(i) * 31.0));
        float d = length(f * vec2(1.0, 0.7));
        uv -= f * smoothstep(0.17, 0.05, d) * on * 0.06;
      }
    }
    if (uUnder > 0.5) uv += vec2(sin(uv.y * 26.0 + uTime * 2.1), cos(uv.x * 22.0 + uTime * 1.7)) * 0.004;

    // A small edge filter: smooth only where neighbours disagree.
    vec3 c = texture2D(uTex, uv).rgb;
    vec3 a = texture2D(uTex, uv + uTexel * vec2(-0.5, -0.5)).rgb, b = texture2D(uTex, uv + uTexel * vec2(0.5, -0.5)).rgb;
    vec3 d2 = texture2D(uTex, uv + uTexel * vec2(-0.5, 0.5)).rgb, e = texture2D(uTex, uv + uTexel * vec2(0.5, 0.5)).rgb;
    vec3 avg = (a + b + d2 + e) * 0.25;
    float edge = clamp(dot(abs(c - avg), vec3(0.6)) / (dot(avg, vec3(0.33)) + 0.1), 0.0, 1.0);
    c = mix(c, avg, edge * 0.7);

    float depth = texture2D(uDepth, uv).x;
    vec4 view = uInvProj * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    view /= view.w;
    vec3 world = (uCamWorld * view).xyz;
    vec3 eye = uCamWorld[3].xyz;
    vec3 ray = world - eye;
    float dist = length(ray);
    vec3 dir = ray / dist;
    if (uUnder > 0.5) {
      float murk = 1.0 - exp(-min(dist, 400.0) * 0.045);
      c = mix(c * vec3(0.45, 0.8, 0.85), vec3(0.006, 0.055, 0.072) * (1.0 - uNight * 0.8), murk);
    } else if (depth < 0.9999999) {
      // Haze thins with altitude and glows toward the sun.
      float height = exp(-max(mix(eye.y, world.y, 0.5), 0.0) * 0.006);
      float x = dist * uFogDensity;
      float fog = (1.0 - exp(-x * x)) * mix(0.35, 1.0, height);
      vec3 hazed = uFogColor + uSunColor * pow(max(dot(dir, uSunDir), 0.0), 8.0) * 0.35;
      c = mix(c, hazed, clamp(fog, 0.0, 1.0));
    }
    c += texture2D(uBloom, uv).rgb * 0.55;
    c = aces(c * uExposure);
    // Cool shadows, warm highlights, restrained colour.
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 0.93);
    c *= mix(vec3(0.93, 0.99, 1.07), vec3(1.05, 1.0, 0.94), smoothstep(0.05, 0.7, l));
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
    vec2 q = vUv - 0.5;
    float vig = dot(q, q);
    c *= 1.0 - vig * 0.55;
    c = mix(c, vec3(0.42, 0.02, 0.01), clamp(uHurt * vig * 2.6, 0.0, 0.8));
    c = pow(c, vec3(1.0 / 2.2));
    c += (hash(vUv * 917.0 + uTime) - 0.5) / 180.0;
    gl_FragColor = vec4(c, 1.0);
  }
`;

export class Post {
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private readonly downMat: THREE.ShaderMaterial;
  private readonly upMat: THREE.ShaderMaterial;
  readonly material: THREE.ShaderMaterial;
  private mips: THREE.WebGLRenderTarget[] = [];

  constructor() {
    const make = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>, blend = false): THREE.ShaderMaterial =>
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: blend ? THREE.AdditiveBlending : THREE.NoBlending, transparent: blend });
    this.downMat = make(down, { uTex: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 1 } });
    this.upMat = make(up, { uTex: { value: null }, uTexel: { value: new THREE.Vector2() } }, true);
    this.material = make(composite, {
      uTex: { value: null }, uDepth: { value: null }, uBloom: { value: null }, uInvProj: { value: new THREE.Matrix4() },
      uCamWorld: { value: new THREE.Matrix4() }, uFogColor: { value: new THREE.Color() }, uSunColor: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3() }, uFogDensity: { value: 0 }, uTime: { value: 0 }, uRain: { value: 0 }, uUnder: { value: 0 },
      uNight: { value: 0 }, uHurt: { value: 0 }, uExposure: { value: 1 }, uAspect: { value: 1.6 }, uTexel: { value: new THREE.Vector2() },
    });
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
  }

  setSize(w: number, h: number): void {
    for (const m of this.mips) m.dispose();
    this.mips = [];
    for (let i = 1; i <= 5; i++) {
      this.mips.push(new THREE.WebGLRenderTarget(Math.max(2, w >> i), Math.max(2, h >> i), { type: THREE.HalfFloatType, depthBuffer: false }));
    }
    this.material.uniforms.uTexel!.value.set(1 / w, 1 / h);
    this.material.uniforms.uAspect!.value = w / h;
  }

  private pass(renderer: THREE.WebGLRenderer, material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null): void {
    this.quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(this.scene, this.camera);
  }

  render(renderer: THREE.WebGLRenderer, input: THREE.WebGLRenderTarget, bloom: boolean): void {
    const u = this.material.uniforms;
    renderer.autoClear = false;
    let source: THREE.WebGLRenderTarget = input;
    const levels = bloom ? this.mips.length : 1;
    for (let i = 0; i < levels; i++) {
      this.downMat.uniforms.uTex!.value = source.texture;
      this.downMat.uniforms.uTexel!.value.set(0.5 / source.width, 0.5 / source.height);
      this.downMat.uniforms.uThreshold!.value = i === 0 ? (bloom ? 1.15 : 1000) : 0;
      this.pass(renderer, this.downMat, this.mips[i]!);
      source = this.mips[i]!;
    }
    for (let i = levels - 2; i >= 0; i--) {
      this.upMat.uniforms.uTex!.value = this.mips[i + 1]!.texture;
      this.upMat.uniforms.uTexel!.value.set(1 / this.mips[i + 1]!.width, 1 / this.mips[i + 1]!.height);
      this.pass(renderer, this.upMat, this.mips[i]!);
    }
    u.uTex!.value = input.texture;
    u.uDepth!.value = input.depthTexture;
    u.uBloom!.value = this.mips[0]!.texture;
    this.pass(renderer, this.material, null);
    renderer.autoClear = true;
  }

  dispose(): void {
    for (const m of this.mips) m.dispose();
    for (const m of [this.downMat, this.upMat, this.material]) m.dispose();
    this.quad.geometry.dispose();
  }
}
