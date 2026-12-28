import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { MAX_WAVES, U } from './materials';

/** Salt dust: a still cloud the player walks through, plus bursts where something breaks. */
export class Dust {
  private motes: THREE.Points; private burst: THREE.Points; private bp: Float32Array; private bv: Float32Array; private bl: Float32Array; private n = 0; readonly N = 260;
  constructor(scene: THREE.Scene) {
    const c = 520, p = new Float32Array(c * 3); for (let i = 0; i < p.length; i++) p[i] = Math.random() * 14;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const frag = 'varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * vA * smoothstep(0.5, 0.05, d), 1.0); }';
    this.motes = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uTime: U.uTime, uLamp: U.uLamp }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fragmentShader: frag, vertexShader: /* glsl */ `
      uniform float uTime; uniform vec4 uLamp; varying float vA; varying vec3 vC;
      void main(){ vec3 d = vec3(sin(uTime * 0.11 + position.y), -0.04 * uTime * 1.0 + 0.2 * sin(uTime * 0.2 + position.x), cos(uTime * 0.09 + position.z * 1.3)) * 0.6;
        vec3 q = mod(position + d - cameraPosition, 14.0) - 7.0 + cameraPosition; vec4 v = viewMatrix * vec4(q, 1.0); float l = distance(q, uLamp.xyz);
        vA = uLamp.w * 0.9 / (0.35 + l * l) * smoothstep(0.25, 0.8, -v.z) + 0.006; vC = vec3(1.0, 0.72, 0.5); gl_Position = projectionMatrix * v; gl_PointSize = clamp(9.0 / max(-v.z, 0.2), 1.0, 5.0); }` }));
    this.motes.frustumCulled = false; scene.add(this.motes);
    this.bp = new Float32Array(this.N * 3).fill(-99); this.bv = new Float32Array(this.N * 3); this.bl = new Float32Array(this.N); const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(this.bp, 3)); b.setAttribute('life', new THREE.BufferAttribute(this.bl, 1));
    this.burst = new THREE.Points(b, new THREE.ShaderMaterial({ uniforms: { uLamp: U.uLamp }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fragmentShader: frag, vertexShader: 'attribute float life; uniform vec4 uLamp; varying float vA; varying vec3 vC; void main(){ vec4 v = viewMatrix * vec4(position, 1.0); float l = distance(position, uLamp.xyz); vA = life * (0.05 + uLamp.w * 0.5 / (0.5 + l * l)); vC = vec3(1.0, 0.8, 0.68); gl_Position = projectionMatrix * v; gl_PointSize = (3.0 + 26.0 * (1.0 - life)) / max(-v.z, 0.3); }' })); this.burst.frustumCulled = false; scene.add(this.burst);
  }
  puff(p: [number, number, number], n: number, spread = 0.4, up = 0.5) { for (let i = 0; i < n; i++) { const k = this.n++ % this.N; for (let a = 0; a < 3; a++) { this.bp[k * 3 + a] = p[a]! + (Math.random() - 0.5) * spread * 1.4; this.bv[k * 3 + a] = (Math.random() - 0.5) * 1.3 + (a === 1 ? up : 0); } this.bl[k] = 1; } }
  update(dt: number) { let any = false; for (let k = 0; k < this.N; k++) { if (this.bl[k]! <= 0) continue; any = true; this.bl[k] = Math.max(0, this.bl[k]! - dt * 0.45); for (let a = 0; a < 3; a++) { this.bv[k * 3 + a]! *= Math.exp(-dt * 2.4); this.bp[k * 3 + a]! += this.bv[k * 3 + a]! * dt; } this.bp[k * 3 + 1]! -= dt * 0.12; } this.burst.visible = any; if (any) { this.burst.geometry.attributes.position!.needsUpdate = true; this.burst.geometry.attributes.life!.needsUpdate = true; } }
}

/** The brine under the Nave: black, still, and an honest mirror. */
export function brine(size: number): { mesh: THREE.Object3D; setQuality(on: boolean): void } {
  const shader = { name: 'Brine', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uTime: { value: 0 }, uNoise: { value: null }, uMirror: { value: 1 }, uWaves: { value: [] }, uWaveC: { value: [] } }, vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv = textureMatrix * vec4(position, 1.0); vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `uniform sampler2D tDiffuse, uNoise; uniform vec3 color; uniform float uTime, uMirror; uniform vec4 uWaves[${MAX_WAVES}], uWaveC[${MAX_WAVES}]; varying vec4 vUv; varying vec3 vW;
      void main(){ vec2 n = texture2D(uNoise, vW.xz * 0.11 + uTime * 0.006).gb + texture2D(uNoise, vW.zx * 0.23 - uTime * 0.009).gb - 1.004; vec3 glow = vec3(0.0);
        for (int i = 0; i < ${MAX_WAVES}; i++) { if (uWaveC[i].w <= 0.001) continue; vec2 dv = vW.xz - uWaves[i].xz; float d = length(vec3(dv, vW.y - uWaves[i].y)); float r = exp(-pow((d - uWaves[i].w) * 1.6, 2.0)); n += normalize(dv + 0.001) * r * 0.5 * sin((d - uWaves[i].w) * 9.0) * uWaveC[i].w; glow += uWaveC[i].rgb * r * uWaveC[i].w * 0.35; }
        vec3 v = normalize(cameraPosition - vW); float f = 0.06 + 0.94 * pow(1.0 - clamp(v.y, 0.0, 1.0), 3.2); vec4 uv = vUv; uv.xy += n * 0.10 * uv.w;
        vec3 refl = uMirror > 0.5 ? texture2DProj(tDiffuse, uv).rgb : vec3(0.05, 0.028, 0.022) * (1.0 + n.x * 3.0); gl_FragColor = vec4(vec3(0.004, 0.003, 0.005) + color * 0.0 + refl * f * 0.9 + glow, 1.0); }` };
  const geo = new THREE.PlaneGeometry(12.9, 18.2), r = new Reflector(geo, { textureWidth: size, textureHeight: size, clipBias: 0.01, shader, multisample: 0 }); r.rotation.x = -Math.PI / 2; r.position.set(0, -0.13, -101);
  const m = r.material as THREE.ShaderMaterial; m.uniforms.uTime = U.uTime; m.uniforms.uNoise = U.uNoise; m.uniforms.uWaves = U.uWaves; m.uniforms.uWaveC = U.uWaveC; const orig = r.onBeforeRender; let on = true;
  r.onBeforeRender = (...a) => { if (on) (orig as (...q: unknown[]) => void).apply(r, a as unknown[]); };
  return { mesh: r, setQuality(q) { on = q; m.uniforms.uMirror!.value = q ? 1 : 0; } };
}
