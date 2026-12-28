import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { U } from './materials';

export type Quality = 'low' | 'medium' | 'high';
const FOG_LIGHTS = 6;

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const quadMat = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>, defines: Record<string, unknown> = {}) =>
  new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, defines, depthTest: false, depthWrite: false });

const DEPTH = /* glsl */ `
uniform sampler2D tDepth; uniform mat4 uInvProj, uInvView; varying vec2 vUv;
vec3 viewPos(vec2 uv){ float d = texture2D(tDepth, uv).x; vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`;

export class Pipeline {
  readonly gl: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(70, 1, 0.05, 90);
  /** Second scene for hands and lamp: drawn after a depth clear so they never clip into walls. */
  readonly hands = new THREE.Scene();
  readonly handCam = new THREE.PerspectiveCamera(56, 1, 0.02, 6);
  quality: Quality = 'medium';
  scale = 1; autoScale = true; private w = 1; private h = 1; private slow = 0; private fast = 0;
  private rt!: THREE.WebGLRenderTarget; private half!: THREE.WebGLRenderTarget; private blooms: THREE.WebGLRenderTarget[] = [];
  private lum = new THREE.WebGLRenderTarget(1, 1, { type: THREE.UnsignedByteType });
  private lumPx = new Uint8Array(4); private frame = 0; exposure = 1; exposureBias = 1;
  private quad = new FullScreenQuad();

  readonly fog = {
    uL: { value: Array.from({ length: FOG_LIGHTS }, () => new THREE.Vector4()) },   // xyz, reach
    uC: { value: Array.from({ length: FOG_LIGHTS }, () => new THREE.Vector3()) },
    uDensity: { value: 0.03 }, uTint: { value: new THREE.Color(0.4, 0.35, 0.35) },
  };
  readonly look = {
    uGrain: { value: 0.06 }, uVig: { value: 1 }, uSat: { value: 1 }, uFade: { value: 0 }, uFadeC: { value: new THREE.Color(0, 0, 0) },
    uHush: { value: 0 }, uWarp: { value: 0 }, uDof: { value: new THREE.Vector2(4, 0) }, uGamma: { value: 1 }, uSalt: { value: 0 }, uBars: { value: 0 },
  };
  private mFog: THREE.ShaderMaterial; private mDown: THREE.ShaderMaterial; private mUp: THREE.ShaderMaterial; private mOut: THREE.ShaderMaterial; private mLum: THREE.ShaderMaterial;

  constructor(canvas: HTMLCanvasElement) {
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.gl.shadowMap.enabled = true; this.gl.shadowMap.type = THREE.PCFSoftShadowMap; this.gl.shadowMap.autoUpdate = true;
    this.gl.toneMapping = THREE.NoToneMapping; this.gl.outputColorSpace = THREE.LinearSRGBColorSpace; this.gl.autoClear = false;
    this.gl.info.autoReset = false;
    this.scene.matrixWorldAutoUpdate = true;
    const D = { tDepth: { value: null }, uInvProj: { value: new THREE.Matrix4() }, uInvView: { value: new THREE.Matrix4() } };
    this.mFog = quadMat(/* glsl */ `${DEPTH}
      uniform sampler2D uNoise; uniform float uTime, uDensity; uniform vec3 uTint; uniform vec4 uL[${FOG_LIGHTS}]; uniform vec3 uC[${FOG_LIGHTS}]; uniform vec2 uRes; uniform mat4 uProj; uniform vec4 uWaves[4]; uniform vec4 uWaveC[4];
      void main(){
        vec3 vp = viewPos(vUv); vec3 ro = uInvView[3].xyz, wp = (uInvView * vec4(vp, 1.0)).xyz;
        vec3 rd = wp - ro; float L = min(length(rd), 60.0); rd = normalize(rd);
        vec3 col = vec3(0.0);
        float drift = texture2D(uNoise, (ro.xz + rd.xz * min(L, 6.0)) * 0.045 + vec2(uTime * 0.006, uTime * 0.004) + rd.y * 0.1).r;
        float dust = 0.55 + 0.9 * drift;
        for (int i = 0; i < ${FOG_LIGHTS}; i++) {
          if (uL[i].w <= 0.0) continue;
          vec3 q = ro - uL[i].xyz; float b = dot(rd, q), c = sqrt(max(dot(q, q) - b * b, 0.0) + 0.05);
          float s = (atan((L + b) / c) - atan(b / c)) / c;           // closed form of the scattering integral
          col += uC[i] * s;
        }
        col *= uDensity * dust * 0.95;
        float fogA = 1.0 - exp(-L * uDensity * 0.9);
        col += uTint * fogA * uDensity * 0.22 * dust;
        float ao = 1.0;
        #if SAMPLES > 0
          vec2 px = 1.0 / uRes;
          vec3 dx = viewPos(vUv + vec2(px.x, 0.0)) - vp, dy = viewPos(vUv + vec2(0.0, px.y)) - vp; vec3 n = normalize(cross(dx, dy));
          float a = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) * 6.283, occ = 0.0;
          float rad = 0.55;
          for (int i = 0; i < SAMPLES; i++) {
            float fi = (float(i) + 0.5) / float(SAMPLES), an = a + float(i) * 2.4;
            vec2 o = vec2(cos(an), sin(an)) * sqrt(fi) * rad * 0.7 / max(-vp.z, 0.3) * vec2(uProj[0][0], uProj[1][1]) * 0.5;
            vec3 s = viewPos(vUv + o) - vp; float l = length(s);
            occ += max(0.0, dot(s, n) / (l + 0.02) - 0.12) * smoothstep(rad * 1.6, 0.0, l);
          }
          ao = clamp(1.0 - occ * 2.1 / float(SAMPLES), 0.0, 1.0);
        #endif
        gl_FragColor = vec4(col, ao);
      }`, { ...D, uNoise: U.uNoise, uTime: U.uTime, ...this.fog, uRes: { value: new THREE.Vector2() }, uProj: { value: new THREE.Matrix4() }, uWaves: U.uWaves, uWaveC: U.uWaveC }, { SAMPLES: 8 });
    this.mDown = quadMat(/* glsl */ `uniform sampler2D tA, tB; uniform vec2 uPx; uniform float uFirst; varying vec2 vUv;
      vec3 g(vec2 o){ vec3 c = texture2D(tA, vUv + o * uPx).rgb; if (uFirst > 0.5) { c += texture2D(tB, vUv).rgb; float l = max(c.r, max(c.g, c.b)); c *= smoothstep(0.55, 1.6, l); c = min(c, vec3(8.0)); } return c; }
      void main(){ gl_FragColor = vec4((g(vec2(0.0)) * 4.0 + g(vec2(1.0)) + g(vec2(-1.0)) + g(vec2(1.0, -1.0)) + g(vec2(-1.0, 1.0))) / 8.0, 1.0); }`,
      { tA: { value: null }, tB: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.mUp = quadMat(/* glsl */ `uniform sampler2D tA; uniform vec2 uPx; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.0); for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854; c += texture2D(tA, vUv + vec2(cos(a), sin(a)) * uPx * 1.6).rgb; } gl_FragColor = vec4(c / 8.0, 1.0); }`,
      { tA: { value: null }, uPx: { value: new THREE.Vector2() } });
    this.mUp.blending = THREE.AdditiveBlending; this.mUp.transparent = true;
    this.mLum = quadMat(/* glsl */ `uniform sampler2D tA; varying vec2 vUv; void main(){ float s = 0.0; for (int y = 0; y < 5; y++) for (int x = 0; x < 7; x++) { vec3 c = texture2D(tA, vec2(0.14 + float(x) * 0.12, 0.14 + float(y) * 0.18)).rgb; s += log(0.004 + dot(c, vec3(0.3, 0.55, 0.15))); } gl_FragColor = vec4(clamp(exp(s / 35.0) * 2.0, 0.0, 1.0)); }`, { tA: { value: null } });
    this.mOut = quadMat(/* glsl */ `${DEPTH}
      uniform sampler2D tScene, tHalf, tBloom, uNoise; uniform vec2 uRes, uDof; uniform float uTime, uExp, uGrain, uVig, uSat, uFade, uHush, uWarp, uGamma, uSalt, uBars, uFogD; uniform vec3 uFadeC;
      vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
      vec3 scn(vec2 uv){ return texture2D(tScene, uv).rgb; }
      vec3 fxaa(vec2 uv){
        vec2 px = 1.0 / uRes; vec3 L = vec3(0.3, 0.59, 0.11);
        vec3 m = scn(uv); float lm = sqrt(dot(m, L)), a = sqrt(dot(scn(uv + px * vec2(-1.0, -1.0)), L)), b = sqrt(dot(scn(uv + px * vec2(1.0, -1.0)), L)), c = sqrt(dot(scn(uv + px * vec2(-1.0, 1.0)), L)), d = sqrt(dot(scn(uv + px), L));
        float mn = min(lm, min(min(a, b), min(c, d))), mx = max(lm, max(max(a, b), max(c, d)));
        if (mx - mn < max(0.03, mx * 0.12)) return m;
        vec2 dir = vec2(-((a + b) - (c + d)), (a + c) - (b + d));
        dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + max((a + b + c + d) * 0.03, 0.008)), -6.0, 6.0) * px;
        vec3 r1 = 0.5 * (scn(uv + dir * -0.1667) + scn(uv + dir * 0.1667)), r2 = r1 * 0.5 + 0.25 * (scn(uv - dir * 0.5) + scn(uv + dir * 0.5));
        float l2 = sqrt(dot(r2, L)); return (l2 < mn || l2 > mx) ? r1 : r2;
      }
      void main(){
        vec2 uv = vUv, c = uv - 0.5; float r2 = dot(c, c);
        uv += uWarp * 0.022 * vec2(sin(uv.y * 13.0 + uTime * 2.1), cos(uv.x * 11.0 - uTime * 1.7)) * (0.35 + r2 * 3.0);
        uv = 0.5 + (uv - 0.5) * (1.0 - uWarp * 0.05 * sin(uTime * 1.3));
        vec3 vp = viewPos(uv); float L = length(vp);
        vec3 col;
        float coc = uDof.y > 0.001 ? clamp(abs(1.0 / uDof.x - 1.0 / max(-vp.z, 0.1)) * uDof.x * uDof.y, 0.0, 1.0) : 0.0;
        if (coc > 0.04) {
          col = vec3(0.0); float ws = 0.0;
          for (int i = 0; i < 18; i++) { float a = float(i) * 2.39996, q = sqrt((float(i) + 0.5) / 18.0) * coc * 11.0; vec3 s = scn(uv + vec2(cos(a), sin(a)) * q / uRes * (uRes.y / 720.0)); float w = 1.0 + dot(s, vec3(0.4)); col += s * w; ws += w; } col /= ws;
        } else col = fxaa(uv);
        float ca = 0.0016 + uWarp * 0.004; col.r = mix(col.r, scn(uv + c * ca * 2.0).r, 0.7); col.b = mix(col.b, scn(uv - c * ca * 2.0).b, 0.7);
        vec4 hf = texture2D(tHalf, uv);
        col = col * hf.a * exp(-L * uFogD * 0.55) + hf.rgb;
        col += texture2D(tBloom, uv).rgb * 0.13;
        col *= uExp;
        // Grade: lifted oxblood shadows, ivory highlights, nothing pure black but the unknown.
        float l = dot(col, vec3(0.28, 0.6, 0.12));
        col = mix(vec3(l), col, uSat * (1.0 - uHush * 0.75));
        col = max(vec3(0.0), col - 0.0035); col = aces(col * 1.05); col = mix(col, col * col * (3.0 - 2.0 * col), 0.35);
        col = mix(col, col * vec3(1.05, 0.98, 0.94), smoothstep(0.1, 0.8, l)); col += vec3(0.010, 0.004, 0.007) * (1.0 - l);
        float vig = 1.0 - smoothstep(0.12, 0.62, r2 * (1.1 + uHush * 2.4)) * (0.62 + 0.38 * uHush) * uVig; col *= vig;
        // Salt growing across the eye.
        if (uSalt > 0.001) { vec4 s = texture2D(uNoise, uv * vec2(1.7, 1.0) * 1.3); vec4 s2 = texture2D(uNoise, uv * vec2(1.7, 1.0) * 4.0); float e = smoothstep(0.0, 0.25, uSalt * 1.6 - (1.0 - r2 * 2.0) * 0.8 - s.r * 0.45); col = mix(col, vec3(0.62, 0.52, 0.47) * (0.35 + 0.8 * s2.a) * (0.5 + s.r * 0.6), e); }
        col = pow(col, vec3(1.0 / (2.2 * uGamma)));
        float gr = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 91.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; col += gr * uGrain * (1.0 - 0.6 * l);
        col = mix(col, uFadeC, uFade);
        if (abs(vUv.y - 0.5) > 0.5 - uBars * 0.11) col = vec3(0.0);
        gl_FragColor = vec4(col, 1.0);
      }`, { ...D, tScene: { value: null }, tHalf: { value: null }, tBloom: { value: null }, uNoise: U.uNoise, uRes: { value: new THREE.Vector2() }, uTime: U.uTime, uExp: { value: 1 }, uFogD: this.fog.uDensity, ...this.look });
    this.setQuality('medium');
  }

  setQuality(q: Quality) {
    this.quality = q;
    this.scale = q === 'high' ? 1 : q === 'medium' ? 0.85 : 0.65;
    this.mFog.defines.SAMPLES = q === 'high' ? 10 : q === 'medium' ? 6 : 0; this.mFog.needsUpdate = true;
    this.resize(this.w, this.h);
  }
  get shadowSize() { return this.quality === 'high' ? 1024 : this.quality === 'medium' ? 768 : 512; }

  resize(w: number, h: number) {
    this.w = w; this.h = h;
    const dpr = Math.min(window.devicePixelRatio || 1, this.quality === 'high' ? 1.5 : 1);
    this.gl.setPixelRatio(1); this.gl.setSize(Math.max(1, Math.round(w * dpr)), Math.max(1, Math.round(h * dpr)), false);
    const W = Math.max(2, Math.round(w * dpr * this.scale)), H = Math.max(2, Math.round(h * dpr * this.scale));
    this.camera.aspect = this.handCam.aspect = w / h; this.camera.updateProjectionMatrix(); this.handCam.updateProjectionMatrix();
    for (const t of [this.rt, this.half, ...this.blooms]) t?.dispose();
    this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) });
    const mk = (d: number) => new THREE.WebGLRenderTarget(Math.max(1, W >> d), Math.max(1, H >> d), { type: THREE.HalfFloatType, depthBuffer: false });
    this.half = mk(1); this.blooms = [mk(1), mk(2), mk(3), mk(4)];
  }

  /** Trade resolution for frame time, slowly, so it is never noticed. */
  govern(dt: number) {
    if (!this.autoScale) return;
    if (dt > 1 / 40 && dt < 0.2) { this.slow++; this.fast = 0; } else if (dt < 1 / 56) { this.fast++; this.slow = Math.max(0, this.slow - 1); }
    const top = this.quality === 'high' ? 1 : this.quality === 'medium' ? 0.85 : 0.65;
    if (this.slow > 45 && this.scale > 0.45) { this.scale = Math.max(0.45, this.scale - 0.1); this.slow = 0; this.resize(this.w, this.h); }
    else if (this.fast > 900 && this.scale < top) { this.scale = Math.min(top, this.scale + 0.05); this.fast = 0; this.resize(this.w, this.h); }
  }

  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.gl.setRenderTarget(t); this.quad.render(this.gl); }

  render(dt: number) {
    const g = this.gl, cam = this.camera; g.info.reset();
    cam.updateMatrixWorld();
    g.setRenderTarget(this.rt); g.setClearColor(0x000000, 1); g.clear(); g.render(this.scene, cam);
    if (this.hands.visible) {
      // Hands use the near tenth of the depth range: always in front, still in the depth texture.
      const gl = g.getContext(); gl.depthRange(0, 0.02); g.render(this.hands, this.handCam); gl.depthRange(0, 1);
    }
    for (const m of [this.mFog, this.mOut]) {
      m.uniforms.tDepth!.value = this.rt.depthTexture; (m.uniforms.uInvProj!.value as THREE.Matrix4).copy(cam.projectionMatrixInverse); (m.uniforms.uInvView!.value as THREE.Matrix4).copy(cam.matrixWorld);
      (m.uniforms.uRes!.value as THREE.Vector2).set(this.rt.width, this.rt.height);
    }
    (this.mFog.uniforms.uProj!.value as THREE.Matrix4).copy(cam.projectionMatrix);
    this.pass(this.mFog, this.half);
    let src: THREE.WebGLRenderTarget = this.rt;
    this.blooms.forEach((b, i) => {
      const u = this.mDown.uniforms; u.tA!.value = src.texture; u.tB!.value = this.half.texture; u.uFirst!.value = i === 0 ? 1 : 0;
      (u.uPx!.value as THREE.Vector2).set(1 / src.width, 1 / src.height); this.pass(this.mDown, b); src = b;
    });
    g.autoClear = false;
    for (let i = this.blooms.length - 1; i > 0; i--) {
      const b = this.blooms[i]!; this.mUp.uniforms.tA!.value = b.texture; (this.mUp.uniforms.uPx!.value as THREE.Vector2).set(1 / b.width, 1 / b.height); this.pass(this.mUp, this.blooms[i - 1]!);
    }
    if (this.frame++ % 12 === 0) {
      this.mLum.uniforms.tA!.value = this.blooms[1] ? this.rt.texture : null; this.pass(this.mLum, this.lum);
      g.readRenderTargetPixels(this.lum, 0, 0, 1, 1, this.lumPx);
    }
    const target = Math.max(0.6, Math.min(1.45, 0.062 / (this.lumPx[0]! / 510 + 0.034)));
    this.exposure += (target - this.exposure) * Math.min(1, dt * (target < this.exposure ? 2.2 : 0.7));
    const u = this.mOut.uniforms; u.tScene!.value = this.rt.texture; u.tHalf!.value = this.half.texture; u.tBloom!.value = this.blooms[0]!.texture; u.uExp!.value = this.exposure * this.exposureBias;
    this.pass(this.mOut, null);
  }
}
