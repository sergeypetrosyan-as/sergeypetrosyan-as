/** The sea: Gerstner displacement, reflection, refraction through real depth, foam and wakes. */
import * as THREE from 'three';
import { clamp } from '../sim/math.ts';
import { WAVES } from '../sim/waves.ts';
import type { WaveParams } from '../sim/waves.ts';
import { ISLANDS } from '../sim/world.ts';
import { CLOUD_GLSL, SKY_GLSL } from './sky.ts';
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
  uniform float uSunPower, uCloud, uCloudTime, uShadowOn, uShadowTexel;
  uniform sampler2D uShadowMap;
  uniform mat4 uShadowMatrix;
  varying vec3 vWorld;
  varying vec2 vSource;
  varying float vDamp;
  varying float vHeight;
  varying vec4 vRefl;
  ${waveChunk}
  ${SKY_GLSL}
  ${CLOUD_GLSL}
  #include <packing>

  /** Hulls, sails and cliffs shade the water beside them. */
  float sunShadow(vec3 w) {
    if (uShadowOn < 0.5) return 1.0;
    vec4 c = uShadowMatrix * vec4(w, 1.0);
    vec3 p = c.xyz / c.w;
    if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0 || p.z > 1.0) return 1.0;
    float s = 0.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
      s += step(p.z - 0.0012, unpackRGBAToDepth(texture2D(uShadowMap, p.xy + vec2(x, y) * uShadowTexel * 1.4)));
    vec2 e = min(p.xy, 1.0 - p.xy);
    return mix(1.0, s / 9.0, smoothstep(0.0, 0.08, min(e.x, e.y)));
  }

  /** Wind chop too short for the mesh or the swell table: crisp, directional, and only up close. */
  vec2 chopSlope(vec2 p, float t) {
    vec2 s = vec2(0.0);
    float len = 4.1;
    float a = 0.3;
    for (int i = 0; i < 6; i++) {
      float ang = a * (mod(float(i), 2.0) < 0.5 ? 1.0 : -1.0) + float(i) * 0.17;
      vec2 d = vec2(uWindDir.x * cos(ang) - uWindDir.y * sin(ang), uWindDir.x * sin(ang) + uWindDir.y * cos(ang));
      float k = 6.2831853 / len;
      s += d * cos(k * dot(d, p) - sqrt(9.81 * k) * t + float(i) * 1.9) * 0.05;
      len *= 0.71;
      a += 0.37;
    }
    return s;
  }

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
    float closeUp = 1.0 - smoothstep(8.0, 60.0, dist);
    if (closeUp > 0.0) detail += chopSlope(vSource, uTime) * closeUp * (0.35 + clamp(uWind / 13.0, 0.0, 1.6)) * vDamp;
    // The finest wrinkles, cat's-paws a hand's breadth across, only where the eye is close enough to read them.
    float micro = 1.0 - smoothstep(5.0, 38.0, dist);
    if (micro > 0.0) {
      vec2 n4 = texture2D(uRipple, (vSource + drift * 2.3) / 2.3).xy * 2.0 - 1.0;
      vec2 n5 = texture2D(uRipple, (vSource.yx - drift * 3.1) / 0.83).xy * 2.0 - 1.0;
      detail += (n4 * 0.5 + n5 * 0.28) * chop * micro;
    }
    if (uRain > 0.02 && dist < 110.0) detail += rainRipple(vSource) * uRain * 0.55 * (1.0 - dist / 110.0);
    // Wakes are water too: the foam map's own slope raises the bow wave and the furrows spreading astern.
    vec2 wuv = (vSource - uWakeCentre) / uWakeSize + 0.5;
    float wake = 0.0;
    if (wuv.x > 0.004 && wuv.x < 0.996 && wuv.y > 0.004 && wuv.y < 0.996) {
      float e = 1.6 / 1024.0;
      wake = clamp(texture2D(uWake, wuv).r, 0.0, 1.4);
      float wx0 = texture2D(uWake, wuv - vec2(e, 0.0)).r, wx1 = texture2D(uWake, wuv + vec2(e, 0.0)).r;
      float wy0 = texture2D(uWake, wuv - vec2(0.0, e)).r, wy1 = texture2D(uWake, wuv + vec2(0.0, e)).r;
      vec2 edge = vec2(wx1 - wx0, wy1 - wy0);
      detail += clamp(edge * 0.55, -0.5, 0.5) + n2 * min(wake, 1.0) * 0.3;
      // Transverse ripples riding inside the wake, spreading out and dying with it.
      detail += normalize(edge + 1e-4) * sin(wake * 26.0 - uTime * 5.0) * min(length(edge) * 3.0, 0.12) * (1.0 - smoothstep(30.0, 260.0, dist));
    }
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
    // Direct light reaches the water only between hulls, cliffs and clouds.
    float lit = sunShadow(vWorld + vec3(N.x, 0.0, N.z) * 0.8);
    if (uCloud > 0.02) lit *= cloudShadow(vWorld - cameraPosition, uSunDir, uCloud, uCloudTime);
    // Sunlight focused by the ripples plays across a shallow bed in a shifting net of bright lines.
    if (through > 0.15 && through < 26.0) {
      vec2 bed = vSource - V.xz / max(V.y, 0.2) * through * 0.75 + uSunDir.xz * through * 0.3;
      float c1 = texture2D(uRipple, bed / 7.3 + drift * 0.021).r;
      float c2 = texture2D(uRipple, bed.yx / 5.1 - drift * 0.027).g;
      float net = pow(clamp(1.0 - abs(c1 + c2 - 1.0) * 5.5, 0.0, 1.0), 3.0);
      seen *= 1.0 + net * 1.1 * lit * sunUp * exp(-through * 0.2) * smoothstep(0.15, 1.2, through);
    }

    vec3 light = uSunColor * uSunPower * 0.16 * sunUp * (0.38 + 0.62 * lit) + uAmbient * 0.62;
    // Heavy weather stirs the sea grey-green; a calm tropical sea stays clear and blue.
    float storm = clamp((uWind - 12.0) / 10.0, 0.0, 1.0);
    vec3 deep = mix(vec3(0.004, 0.034, 0.062), vec3(0.016, 0.042, 0.044), storm) * light * 1.7;
    vec3 absorb = exp(-through * vec3(0.42, 0.11, 0.085));
    vec3 shallow = mix(vec3(0.02, 0.21, 0.2), vec3(0.05, 0.13, 0.11), storm) * light;
    float murk = 1.0 - exp(-through * 0.11);
    // A bed moves under the eye as the surface does; a hull, a pile or a cliff stands still, however far the ray runs to reach it.
    // Measured up the screen only: across it, the round of a pile would pass for a bed.
    vec2 bedAt = vSource - V.xz * thick;
    float bedRun = length(dFdy(bedAt)) / (length(dFdy(vSource)) + 1e-4);
    float level = smoothstep(0.2, 0.6, bedRun);
    // Timber and weed under water stand in their own shade, where an open bed lies full in the light.
    seen *= mix(0.4, 1.0, max(level, 1.0 - smoothstep(0.3, 2.0, through)));
    vec3 body = seen * absorb * (1.0 - murk * 0.6) + mix(shallow, deep, clamp(through * 0.055, 0.0, 1.0)) * murk;
    // Over a pale bed the light comes back up through the water: the turquoise of the shallows.
    float sound = through * max(V.y, 0.12);
    // Only a pale bed does it: sand throws the light back, while weed, timber and dark rock swallow it.
    float pale = level * smoothstep(0.12, 0.42, dot(seen, vec3(0.3333)) / max(dot(light, vec3(0.3333)), 0.02));
    body += vec3(0.012, 0.21, 0.185) * light * exp(-sound * 0.16) * smoothstep(0.0, 1.2, sound) * (1.0 - storm * 0.6) * step(through, 400.0) * (0.12 + 0.88 * pale);
    // Light scattering through the thin crests when looking toward the sun.
    float sss = pow(max(dot(V, -normalize(vec3(uSunDir.x, -0.15, uSunDir.z))), 0.0), 3.0) * clamp(vHeight * 0.45 + 0.35, 0.0, 1.0);
    body += vec3(0.02, 0.21, 0.17) * uSunColor * sss * sunUp * uSunPower * 0.2 * lit;
    // Steep faces turned to the eye show the lit water inside the wave rather than the sky on it.
    float steepness = clamp(length(slope) * 1.6, 0.0, 1.0);
    body += vec3(0.012, 0.085, 0.082) * light * steepness * clamp(vHeight * 0.5 + 0.5, 0.0, 1.0);

    vec3 col;
    if (under) {
      float window = smoothstep(0.62, 0.78, abs(dot(V, N)));
      vec3 above = texture2D(uSky, skyUv(normalize(vec3(-V.x * 0.7, abs(V.y) + 0.3, -V.z * 0.7)))).rgb;
      col = mix(vec3(0.004, 0.05, 0.066) * light * 2.0, above * vec3(0.55, 0.85, 0.9), window);
      gl_FragColor = vec4(col, 0.0);
      return;
    }

    float rough = clamp(0.035 + uWind * 0.0032 + dist * 0.000085 + uRain * 0.08, 0.035, 0.42);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 refl = texture2D(uSky, skyUv(R)).rgb;
    if (uReflOn > 0.5) {
      // Ruffled water smears a mirror image down toward the eye: three taps, each pulled further.
      vec4 bendR = vec4(N.xz * 2.6 * vRefl.w / max(8.0, dist * 0.13), 0.0, 0.0);
      float pull = vRefl.w * (0.02 + rough * 0.3);
      vec4 r = texture2DProj(uRefl, vRefl + bendR) * 0.5
             + texture2DProj(uRefl, vRefl + bendR * 1.7 + vec4(0.0, pull, 0.0, 0.0)) * 0.3
             + texture2DProj(uRefl, vRefl + bendR * 2.5 + vec4(0.0, pull * 2.3, 0.0, 0.0)) * 0.2;
      refl = mix(refl, r.rgb / max(r.a, 0.001), clamp(r.a, 0.0, 1.0) * (1.0 - rough * 1.2));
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
    col += uSunColor * uSunPower * min(spec * 0.025, 14.0) * (0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0)) * smoothstep(-0.02, 0.06, uSunDir.y) * lit;

    // Foam: breaking crests, surf along the coast, wakes and splashes.
    vec4 lace = texture2D(uFoam, (vSource - drift * 0.8) / 27.0);
    float lace2 = texture2D(uFoam, (vSource.yx + drift * 0.35) / 8.5).r;
    float grain = lace.r * 0.75 + lace2 * 0.55;
    // Up close the lace resolves into bubbles: a third, finer layer that slides over the others.
    float froth = texture2D(uFoam, (vSource + drift * 0.5) / 2.3).r;
    grain = mix(grain, grain * (0.55 + froth * 0.9) + froth * 0.12, 1.0 - smoothstep(10.0, 70.0, dist));
    float breaking = smoothstep(0.34, 0.62, pinch + (n3.x + n3.y) * 0.1) * smoothstep(6.0, 16.0, uWind);
    float caps = breaking * smoothstep(0.18, 0.75, grain + breaking * 0.25);
    // In a gale the wind drags spent foam into long streaks down the backs of the seas.
    vec2 across = vec2(-uWindDir.y, uWindDir.x);
    float streak = texture2D(uFoam, vec2(dot(vSource, across) / 19.0, dot(vSource - drift * 1.6, uWindDir) / 120.0)).r;
    caps = max(caps, smoothstep(0.6, 1.08, streak * (0.7 + n3.x * 0.5 + lace.r * 0.5)) * storm * 0.26 * vDamp * (1.0 - smoothstep(180.0, 700.0, dist)));
    float column = thick * max(V.y, 0.08);
    float surfBand = 0.5 + 0.5 * sin(column * 4.2 - uTime * 1.9 + n3.x * 3.0);
    float surf = (1.0 - smoothstep(0.0, 2.6, column)) * smoothstep(0.55, 1.0, surfBand * 0.6 + grain * 0.8);
    // Swash runs far up a shelving beach, but against a pile, a hull or a cliff it is only a ring at the waterline.
    float shelf = max(level, 1.0 - smoothstep(0.08, 0.3, thick));
    surf *= shelf;
    surf = max(surf, (1.0 - smoothstep(0.0, 0.5, column)) * clamp(grain * 1.1 - 0.12, 0.0, 0.75) * shelf);
    float wakeFoam = smoothstep(0.3, 1.3, wake * (0.1 + grain * 1.3));
    float foam = clamp(caps + surf + wakeFoam, 0.0, 1.0);
    vec3 foamColor = (uSunColor * uSunPower * 0.2 * sunUp * (0.2 + 0.8 * lit) + uAmbient * 0.85) * (0.72 + 0.28 * grain);
    // Aerated water under and around the foam is paler than the sea it floats on.
    col += vec3(0.03, 0.14, 0.13) * light * smoothstep(0.0, 0.7, caps + wakeFoam + surf * 0.6) * (1.0 - foam);
    // Thick foam is white; where it thins the green water shows through its holes.
    foamColor = mix(foamColor * vec3(0.62, 0.82, 0.8), foamColor, smoothstep(0.25, 0.85, foam));
    col = mix(col, foamColor, foam * 0.92);
    col += vec3(0.02, 0.09, 0.085) * light * clamp(wake, 0.0, 1.0) * (1.0 - foam);
    col += uFlash * vec3(0.16, 0.2, 0.27) * (F + 0.1);
    gl_FragColor = vec4(col, 0.0);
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
      uCloud: { value: 0 }, uCloudTime: { value: 0 }, uShadowOn: { value: 0 }, uShadowTexel: { value: 1 / 2048 },
      uShadowMap: { value: null as THREE.Texture | null }, uShadowMatrix: { value: new THREE.Matrix4() },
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
