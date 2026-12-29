/** The sea: Gerstner displacement, reflection, refraction through real depth, foam and wakes. */
import * as THREE from 'three';
import { clamp } from '../sim/math.ts';
import { WAVES } from '../sim/waves.ts';
import type { WaveParams } from '../sim/waves.ts';
import { ISLANDS } from '../sim/world.ts';
import { SKY_GLSL } from './sky.ts';
import { foamTexture, rippleNormals } from './textures.ts';

const N = WAVES.length;
const ISLES = ISLANDS.length;

const waveChunk = /* glsl */ `
  uniform vec4 uWaveA[${N}];
  uniform vec2 uWaveB[${N}];
  uniform vec3 uIsles[${ISLES}];
  uniform float uTime;
  float shelter(vec2 p) {
    float f = 1.0;
    for (int i = 0; i < ${ISLES}; i++) {
      float t = clamp((length(p - uIsles[i].xy) - uIsles[i].z * 0.95) / (uIsles[i].z * 1.1), 0.0, 1.0);
      f = min(f, 0.18 + 0.82 * t * t * (3.0 - 2.0 * t));
    }
    return f;
  }
`;

const vertexShader = /* glsl */ `
  uniform vec2 uCentre;
  uniform mat4 uReflMatrix;
  varying vec3 vWorld;
  varying vec2 vSource;
  varying float vDamp;
  varying float vHeight;
  varying vec4 vRefl;
  ${waveChunk}
  void main() {
    vec2 p = position.xz + uCentre;
    float dist = length(position.xz);
    float damp = shelter(p);
    vec3 pos = vec3(p.x, 0.0, p.y);
    for (int i = 0; i < ${N}; i++) {
      vec4 a = uWaveA[i];
      float len = 6.2831853 / a.z;
      // Waves shorter than the mesh can carry at this range are left to the normals.
      float keep = 1.0 - smoothstep(len * 9.0, len * 22.0, dist);
      float amp = uWaveB[i].x * damp * keep;
      float th = a.z * dot(a.xy, p) - a.w * uTime;
      pos.x += uWaveB[i].y * amp * a.x * cos(th);
      pos.z += uWaveB[i].y * amp * a.y * cos(th);
      pos.y += amp * sin(th);
    }
    vWorld = pos;
    vSource = p;
    vDamp = damp;
    vHeight = pos.y;
    vRefl = uReflMatrix * vec4(pos.x, 0.0, pos.z, 1.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uScene, uDepth, uSky, uRipple, uFoam, uWake, uRefl;
  uniform vec2 uResolution, uWakeCentre, uWindDir;
  uniform float uWakeSize, uNear, uFar, uWind, uRain, uReflOn, uFlash;
  uniform vec3 uSunDir, uSunColor, uAmbient;
  uniform float uSunPower;
  varying vec3 vWorld;
  varying vec2 vSource;
  varying float vDamp;
  varying float vHeight;
  varying vec4 vRefl;
  ${waveChunk}
  ${SKY_GLSL}

  float linearDepth(float d) { return uNear * uFar / (uFar - d * (uFar - uNear)); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  vec2 rainRipple(vec2 p) {
    vec2 sum = vec2(0.0);
    for (int i = 0; i < 2; i++) {
      vec2 q = p * (0.9 + float(i) * 0.53) + float(i) * 19.7;
      vec2 cell = floor(q);
      vec2 f = fract(q) - 0.5;
      float h = hash(cell);
      vec2 o = vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5;
      float age = fract(uTime * 1.3 + h);
      vec2 v = f - o * 0.5;
      float r = length(v);
      float ring = sin((r - age * 0.55) * 42.0) * smoothstep(0.09, 0.0, abs(r - age * 0.55)) * (1.0 - age);
      sum += v / max(r, 0.001) * ring;
    }
    return sum;
  }

  void main() {
    vec3 toEye = cameraPosition - vWorld;
    float dist = length(toEye);
    vec3 V = toEye / dist;

    // Analytic slope of the swell, per pixel, so distant water keeps its shape.
    vec2 slope = vec2(0.0);
    float pinch = 0.0;
    for (int i = 0; i < ${N}; i++) {
      vec4 a = uWaveA[i];
      float len = 6.2831853 / a.z;
      float amp = uWaveB[i].x * vDamp * (1.0 - smoothstep(len * 60.0, len * 180.0, dist));
      float th = a.z * dot(a.xy, vSource) - a.w * uTime;
      slope += a.xy * a.z * amp * cos(th);
      pinch += uWaveB[i].y * a.z * amp * sin(th);
    }
    float chop = 0.14 + clamp(uWind / 24.0, 0.0, 1.0) * 0.42;
    vec2 drift = uWindDir * uTime;
    vec2 n1 = texture2D(uRipple, (vSource - drift * 1.7) / 21.0).xy * 2.0 - 1.0;
    vec2 n2 = texture2D(uRipple, (vSource.yx + drift * 0.9) / 7.3).xy * 2.0 - 1.0;
    vec2 n3 = texture2D(uRipple, (vSource - drift * 4.1) / 91.0).xy * 2.0 - 1.0;
    float fine = 1.0 - smoothstep(40.0, 420.0, dist);
    vec2 detail = n1 * chop * (1.0 - smoothstep(300.0, 2200.0, dist)) + n2 * chop * 0.65 * fine + n3 * chop * 0.55;
    if (uRain > 0.02 && dist < 110.0) detail += rainRipple(vSource) * uRain * 0.55 * (1.0 - dist / 110.0);
    vec3 N = normalize(vec3(-slope.x - detail.x, 1.0, -slope.y - detail.y));
    bool under = !gl_FrontFacing;
    if (under) N = -N;

    vec2 screen = gl_FragCoord.xy / uResolution;
    float surfaceDist = linearDepth(gl_FragCoord.z);
    float bedDist = linearDepth(texture2D(uDepth, screen).x);
    float thick = max(bedDist - surfaceDist, 0.0);

    vec2 bend = N.xz * 0.045 * clamp(thick * 0.12, 0.0, 1.0);
    vec2 ruv = clamp(screen + bend, 0.001, 0.999);
    float rDist = linearDepth(texture2D(uDepth, ruv).x);
    if (rDist < surfaceDist) { ruv = screen; rDist = bedDist; }
    vec3 seen = texture2D(uScene, ruv).rgb;
    float through = max(rDist - surfaceDist, 0.0);

    float sunUp = clamp(uSunDir.y * 2.5 + 0.15, 0.05, 1.0);
    vec3 light = uSunColor * uSunPower * 0.16 * sunUp + uAmbient;
    vec3 deep = vec3(0.006, 0.042, 0.058) * light * 1.7;
    vec3 absorb = exp(-through * vec3(0.42, 0.11, 0.085));
    vec3 shallow = vec3(0.03, 0.2, 0.19) * light;
    float murk = 1.0 - exp(-through * 0.11);
    vec3 body = seen * absorb * (1.0 - murk * 0.6) + mix(shallow, deep, clamp(through * 0.055, 0.0, 1.0)) * murk;
    // Light scattering through the thin crests when looking toward the sun.
    float sss = pow(max(dot(V, -normalize(vec3(uSunDir.x, -0.15, uSunDir.z))), 0.0), 3.0) * clamp(vHeight * 0.45 + 0.35, 0.0, 1.0);
    body += vec3(0.02, 0.21, 0.17) * uSunColor * sss * sunUp * uSunPower * 0.2;

    vec3 col;
    if (under) {
      float window = smoothstep(0.62, 0.78, abs(dot(V, N)));
      vec3 above = texture2D(uSky, skyUv(normalize(vec3(-V.x * 0.7, abs(V.y) + 0.3, -V.z * 0.7)))).rgb;
      col = mix(vec3(0.004, 0.05, 0.066) * light * 2.0, above * vec3(0.55, 0.85, 0.9), window);
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    float rough = clamp(0.035 + uWind * 0.0032 + dist * 0.000085 + uRain * 0.08, 0.035, 0.42);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 refl = texture2D(uSky, skyUv(R)).rgb;
    if (uReflOn > 0.5) {
      vec4 r = texture2DProj(uRefl, vRefl + vec4(N.xz * 1.4 * vRefl.w / max(8.0, dist * 0.22), 0.0, 0.0));
      refl = mix(refl, r.rgb, clamp(r.a, 0.0, 1.0));
    }
    float NdotV = max(dot(N, V), 0.0);
    float F = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
    F *= 1.0 - rough * 0.9;
    col = mix(body, refl, F);

    // Sun and moon glitter.
    vec3 H = normalize(V + uSunDir);
    float a2 = rough * rough * rough * rough + 0.00006;
    float NdotH = max(dot(N, H), 0.0);
    float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
    float spec = a2 / (3.14159 * denom * denom);
    col += uSunColor * uSunPower * min(spec * 0.025, 14.0) * (0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0)) * smoothstep(-0.02, 0.06, uSunDir.y);

    // Foam: breaking crests, surf along the coast, wakes and splashes.
    vec4 lace = texture2D(uFoam, (vSource - drift * 0.8) / 27.0);
    float lace2 = texture2D(uFoam, (vSource.yx + drift * 0.35) / 8.5).r;
    float grain = lace.r * 0.75 + lace2 * 0.55;
    float breaking = smoothstep(0.34, 0.62, pinch + (n3.x + n3.y) * 0.1) * smoothstep(6.0, 16.0, uWind);
    float caps = breaking * smoothstep(0.18, 0.75, grain + breaking * 0.25);
    float column = thick * max(V.y, 0.08);
    float surfBand = 0.5 + 0.5 * sin(column * 4.2 - uTime * 1.9 + n3.x * 3.0);
    float surf = (1.0 - smoothstep(0.0, 2.6, column)) * smoothstep(0.55, 1.0, surfBand * 0.6 + grain * 0.8);
    surf = max(surf, (1.0 - smoothstep(0.0, 0.5, column)) * clamp(grain * 1.1 - 0.12, 0.0, 0.75));
    vec2 wuv = (vSource - uWakeCentre) / uWakeSize + 0.5;
    float wake = 0.0;
    if (wuv.x > 0.0 && wuv.x < 1.0 && wuv.y > 0.0 && wuv.y < 1.0) wake = clamp(texture2D(uWake, wuv).r, 0.0, 1.4);
    float wakeFoam = smoothstep(0.16, 1.25, wake * (0.22 + grain * 1.35));
    float foam = clamp(caps + surf + wakeFoam, 0.0, 1.0);
    vec3 foamColor = (uSunColor * uSunPower * 0.14 * sunUp + uAmbient * 1.3) * (0.7 + 0.3 * grain);
    col = mix(col, foamColor, foam * 0.92);
    col += vec3(0.02, 0.09, 0.085) * light * clamp(wake, 0.0, 1.0) * (1.0 - foam);
    col += uFlash * vec3(0.16, 0.2, 0.27) * (F + 0.1);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** A disc of rings that grows coarser toward the horizon and follows the camera. */
function seaGrid(radial: number, step: number): THREE.BufferGeometry {
  const radii = [0];
  let r = 0;
  while (r < 14000) {
    r += Math.max(step, r * step * 0.032);
    radii.push(r);
  }
  const pos: number[] = [0, 0, 0];
  const index: number[] = [];
  for (let i = 1; i < radii.length; i++) {
    for (let j = 0; j < radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      pos.push(Math.cos(a) * radii[i]!, 0, Math.sin(a) * radii[i]!);
    }
  }
  for (let j = 0; j < radial; j++) index.push(0, 1 + ((j + 1) % radial), 1 + j);
  for (let i = 1; i < radii.length - 1; i++) {
    const a = 1 + (i - 1) * radial;
    const b = a + radial;
    for (let j = 0; j < radial; j++) {
      const k = (j + 1) % radial;
      index.push(a + j, a + k, b + j, a + k, b + k, b + j);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  return g;
}

export class Ocean {
  readonly mesh: THREE.Mesh;
  readonly uniforms;

  constructor(quality: number) {
    const waveA = Array.from({ length: N }, () => new THREE.Vector4());
    const waveB = Array.from({ length: N }, () => new THREE.Vector2());
    this.uniforms = {
      uWaveA: { value: waveA }, uWaveB: { value: waveB },
      uIsles: { value: ISLANDS.map((i) => new THREE.Vector3(i.x, i.z, i.r)) },
      uTime: { value: 0 }, uCentre: { value: new THREE.Vector2() },
      uScene: { value: null as THREE.Texture | null }, uDepth: { value: null as THREE.Texture | null },
      uSky: { value: null as THREE.Texture | null }, uRipple: { value: rippleNormals() }, uFoam: { value: foamTexture() },
      uWake: { value: null as THREE.Texture | null }, uWakeCentre: { value: new THREE.Vector2() }, uWakeSize: { value: 800 },
      uRefl: { value: null as THREE.Texture | null }, uReflMatrix: { value: new THREE.Matrix4() }, uReflOn: { value: 0 },
      uResolution: { value: new THREE.Vector2() }, uNear: { value: 0.5 }, uFar: { value: 20000 },
      uWind: { value: 8 }, uWindDir: { value: new THREE.Vector2(0, 1) }, uRain: { value: 0 }, uFlash: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color() },
      uSunPower: { value: 3 }, uAmbient: { value: new THREE.Color() },
    };
    const detail = quality >= 2 ? { radial: 360, step: 0.75 } : quality === 1 ? { radial: 240, step: 1.1 } : { radial: 160, step: 1.7 };
    this.mesh = new THREE.Mesh(seaGrid(detail.radial, detail.step), new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader, fragmentShader, side: THREE.DoubleSide,
    }));
    this.mesh.frustumCulled = false;
  }

  setWaves(params: readonly WaveParams[], time: number): void {
    params.forEach((p, i) => {
      this.uniforms.uWaveA.value[i]!.set(p.dx, p.dz, p.k, p.w);
      this.uniforms.uWaveB.value[i]!.set(p.amp, clamp(p.q, 0, 2));
    });
    this.uniforms.uTime.value = time;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.uniforms.uRipple.value.dispose();
    this.uniforms.uFoam.value.dispose();
  }
}
