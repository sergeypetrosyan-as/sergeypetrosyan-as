import * as THREE from 'three';

export const MAX_WAVES = 12;

/** Uniforms shared by every surface in the world. */
export const U = {
  uTime: { value: 0 },
  uNoise: { value: null as THREE.Texture | null },
  uWaves: { value: Array.from({ length: MAX_WAVES }, () => new THREE.Vector4(0, 0, 0, -1)) }, // xyz, radius
  uWaveC: { value: Array.from({ length: MAX_WAVES }, () => new THREE.Vector4()) },            // rgb, strength
  uBake: { value: 1 },
  uAmb: { value: new THREE.Color(0.05, 0.045, 0.05) },
  uLamp: { value: new THREE.Vector4(0, 0, 0, 1) },                                            // xyz, on
  uBleach: { value: 0 },                                                                      // ending: salt turns white
};

/** Tileable noise: R height, G/B slope, A fine sparkle. */
export function makeNoise(size = 256): THREE.DataTexture {
  const n = size, H = new Float32Array(n * n), A = new Float32Array(n * n);
  let seed = 7;
  const rnd = () => ((seed = Math.imul(seed ^ (seed >>> 15), 2246822519) ^ Math.imul(seed ^ (seed >>> 13), 3266489917)) >>> 0) / 4294967296;
  for (let o = 2, amp = 0.5; o <= 6; o++, amp *= 0.55) {
    const g = 1 << o, L = Float32Array.from({ length: g * g }, rnd);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = (x / n) * g, v = (y / n) * g, xi = u | 0, yi = v | 0;
      let fx = u - xi, fy = v - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      const a = L[yi * g + xi]!, b = L[yi * g + ((xi + 1) % g)]!, c = L[((yi + 1) % g) * g + xi]!, d = L[((yi + 1) % g) * g + ((xi + 1) % g)]!;
      const q = a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
      H[y * n + x]! += amp * (o > 3 ? Math.abs(q * 2 - 1) : q);
    }
  }
  // Crystal facets: nearest-point cells, each with its own brightness.
  const cells = 26, pts: [number, number, number][] = [];
  for (let y = 0; y < cells; y++) for (let x = 0; x < cells; x++) pts.push([(x + rnd()) / cells, (y + rnd()) / cells, rnd()]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n, cx = (u * cells) | 0, cy = (v * cells) | 0;
    let best = 9, val = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const p = pts[((cy + j + cells) % cells) * cells + ((cx + i + cells) % cells)]!;
      let dx = Math.abs(p[0] - u), dy = Math.abs(p[1] - v); dx = Math.min(dx, 1 - dx); dy = Math.min(dy, 1 - dy);
      const d = dx * dx + dy * dy; if (d < best) { best = d; val = p[2]; }
    }
    A[y * n + x] = val;
  }
  let lo = 9, hi = -9; for (const h of H) { lo = Math.min(lo, h); hi = Math.max(hi, h); }
  const px = new Uint8Array(n * n * 4), at = (x: number, y: number) => (H[((y + n) % n) * n + ((x + n) % n)]! - lo) / (hi - lo);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = (y * n + x) * 4;
    px[i] = at(x, y) * 255;
    px[i + 1] = Math.max(0, Math.min(255, 128 + (at(x + 1, y) - at(x - 1, y)) * 640));
    px[i + 2] = Math.max(0, Math.min(255, 128 + (at(x, y + 1) - at(x, y - 1)) * 640));
    px[i + 3] = A[y * n + x]! * 255;
  }
  const t = new THREE.DataTexture(px, n, n, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

const VERT_HEAD = /* glsl */ `
attribute vec4 bake; attribute vec4 pm;
varying vec4 vBake; varying vec4 vPm; varying vec3 vWp; varying vec3 vWn; varying vec3 vGp; varying vec3 vGn;
`;
const VERT_TAIL = /* glsl */ `
vBake = bake; vPm = pm;
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWn = normalize(mat3(modelMatrix) * objectNormal);
#ifdef DYN
vGp = position; vGn = normal;
#else
vGp = vWp; vGn = vWn;
#endif
`;
const FRAG_HEAD = /* glsl */ `
varying vec4 vBake; varying vec4 vPm; varying vec3 vWp; varying vec3 vWn; varying vec3 vGp; varying vec3 vGn;
#ifdef DYN
uniform mat3 normalMatrix;
#endif
uniform sampler2D uNoise; uniform float uTime, uBake, uBleach, uHollow, uGlow; uniform vec3 uAmb, uDyn; uniform vec4 uLamp;
uniform vec4 uWaves[${MAX_WAVES}]; uniform vec4 uWaveC[${MAX_WAVES}];
vec4 tri(vec3 p, vec3 w){ return texture2D(uNoise, p.zy) * w.x + texture2D(uNoise, p.xz) * w.y + texture2D(uNoise, p.xy) * w.z; }
vec3 triN(vec3 p, vec3 w){
  vec2 a = texture2D(uNoise, p.zy).gb - 0.502, b = texture2D(uNoise, p.xz).gb - 0.502, c = texture2D(uNoise, p.xy).gb - 0.502;
  return vec3(0.0, a.y, a.x) * w.x + vec3(b.x, 0.0, b.y) * w.y + vec3(c.x, c.y, 0.0) * w.z;
}
float gRough, gMetal, gEmis, gSpark; vec3 gW; vec3 gBump;
vec3 strata(vec3 p, out float dark){
  float w1 = texture2D(uNoise, p.xz * 0.013 + p.y * 0.01).r, w2 = texture2D(uNoise, p.zx * 0.041 + 0.37).r;
  float v = p.y * 0.62 + w1 * 6.5 + w2 * 1.3 + p.x * 0.05 - p.z * 0.03;
  float s1 = 0.5 + 0.5 * sin(v * 3.1), s2 = 0.5 + 0.5 * sin(v * 8.3 + w2 * 5.0), s3 = 0.5 + 0.5 * sin(v * 19.0);
  vec3 ivory = vec3(0.60, 0.555, 0.53), rose = vec3(0.40, 0.235, 0.235), rust = vec3(0.17, 0.066, 0.058), ink = vec3(0.055, 0.045, 0.06);
  vec3 c = mix(ivory, rose, smoothstep(0.25, 0.85, s1));
  c = mix(c, rust, smoothstep(0.5, 1.0, s2 + (texture2D(uNoise, vec2(p.x - p.z, p.y * 2.0) * 0.33).r - 0.5) * 0.5) * 0.85);
  float fr = texture2D(uNoise, vec2(p.x + p.z, p.y * 3.0) * 0.21).r; dark = smoothstep(0.62, 1.0, s3 * (0.45 + 0.35 * s1 + 0.35 * fr)) * (0.35 + 0.9 * fr);
  return mix(c, ink, dark * 0.85);
}
vec3 waves(vec3 p, vec3 n, float cell){
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${MAX_WAVES}; i++) {
    float k = uWaveC[i].w; if (k <= 0.001) continue;
    vec3 dv = p - uWaves[i].xyz; float d = length(dv), r = uWaves[i].w;
    float ring = exp(-pow((d - r) * 1.5, 2.0)), tail = step(d, r) * exp(-(r - d) * 0.34);
    float facing = 0.3 + 0.7 * max(0.0, dot(n, -dv / max(d, 0.05)));
    float lines = smoothstep(0.75, 1.0, sin(d * 9.0) * 0.5 + 0.5);
    float e = ring * (0.6 + 0.95 * cell) + tail * (0.07 + 0.2 * lines + 0.13 * smoothstep(0.6, 1.0, cell));
    sum += uWaveC[i].rgb * e * facing * k * min(1.0, 0.3 + d * 0.35) / (1.0 + d * 0.13);
  }
  return sum;
}
`;

export type Kind = 'salt' | 'prop' | 'body';
export interface GameMaterial extends THREE.MeshStandardMaterial { u: { uDyn: { value: THREE.Color }; uHollow: { value: number }; uGlow: { value: number } } }

export function makeMaterial(kind: Kind, o: { hollow?: boolean; dynamic?: boolean; side?: THREE.Side; map?: THREE.Texture } = {}): GameMaterial {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0, vertexColors: kind !== 'salt', side: o.side ?? THREE.FrontSide, map: o.map ?? null }) as GameMaterial;
  m.u = { uDyn: { value: new THREE.Color(0, 0, 0) }, uHollow: { value: o.hollow ? 1 : 0 }, uGlow: { value: 1 } };
  m.defines = { ...m.defines, ...(o.dynamic ? { DYN: '' } : {}) };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, m.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_HEAD).replace('#include <project_vertex>', '#include <project_vertex>\n' + VERT_TAIL);
    const salt = /* glsl */ `
      gW = pow(abs(vGn), vec3(4.0)); gW /= (gW.x + gW.y + gW.z);
      vec4 n1 = tri(vGp * 0.31, gW), n2 = tri(vGp * 1.35, gW), n3 = tri(vGp * 5.3, gW);
      gBump = triN(vGp * 0.31, gW) * 1.6 + triN(vGp * 1.35, gW) * 1.25 + triN(vGp * 5.3, gW) * 0.8;
      float dk; vec3 c = strata(vGp, dk);
      float up = smoothstep(0.75, 0.95, vWn.y);
      c = mix(c, vec3(0.30, 0.235, 0.215) * (0.7 + 0.6 * n1.r), up * 0.72);        // trodden floor
      c *= (0.5 + 0.62 * n2.r + 0.3 * (n1.a - 0.5)) * (0.62 + 0.6 * n3.r + 0.35 * (n3.a - 0.5));
      c = mix(c, vec3(0.9, 0.88, 0.86), uBleach * 0.85);
      gSpark = n2.a; gMetal = 0.0; gEmis = 0.0;
      gRough = mix(0.62, 0.86, n1.r) - up * 0.08; gRough = mix(gRough, 0.16, max(smoothstep(0.93, 0.97, n2.a), smoothstep(0.9, 0.96, n3.a)) * (1.0 - dk));
      diffuseColor.rgb = c;`;
    const prop = /* glsl */ `
      gW = pow(abs(vGn), vec3(4.0)); gW /= (gW.x + gW.y + gW.z);
      float ty = vPm.w * 10.0 + 0.5; vec3 c = vColor; gBump = vec3(0.0); gSpark = 0.4;
      #ifdef USE_MAP
      c *= texture2D(map, vMapUv).rgb;
      #endif
      gRough = vPm.x; gMetal = vPm.y; gEmis = vPm.z * 10.0;
      if (ty < 1.0) { vec4 n = tri(vGp * 0.9, gW); c *= 0.8 + 0.4 * n.r; }
      else if (ty < 2.0) { vec4 n = tri(vGp * vec3(2.2, 0.35, 2.2), gW); float g = 0.5 + 0.5 * sin(n.r * 26.0); c *= 0.55 + 0.6 * n.r - 0.18 * g; gRough += 0.15 * g; gBump = triN(vGp * vec3(2.2, 0.35, 2.2), gW) * 0.8; }
      else if (ty < 3.0) { vec4 n = tri(vGp * 1.1, gW), q = tri(vGp * 0.35, gW); float v = smoothstep(0.62, 0.86, n.r * 0.6 + q.r * 0.6 + (1.0 - vBake.a) * 0.3); c = mix(c, vec3(0.12, 0.19, 0.15), v * 0.6); gRough = mix(gRough, 0.85, v); gMetal *= 1.0 - v * 0.8; gBump = triN(vGp * 1.1, gW) * 0.5; }
      else if (ty < 4.0) { vec4 n = tri(vGp * 5.0, gW), q = tri(vGp * 0.4, gW); c *= 0.55 + 0.5 * n.r + 0.35 * q.r; gBump = triN(vGp * 5.0, gW) * 1.1; }
      else if (ty < 5.0) { vec4 n = tri(vGp * 1.3, gW); c = mix(c, vec3(0.115, 0.058, 0.036), smoothstep(0.35, 1.0, n.r)); gRough = mix(gRough, 0.95, n.r); gBump = triN(vGp * 1.3, gW) * 0.8; }
      else if (ty < 6.0) { vec4 n = tri(vGp * 1.7, gW), q = tri(vGp * 6.0, gW); c *= 0.6 + 0.5 * n.r + 0.2 * q.r; gSpark = q.a; gRough = mix(gRough, 0.2, smoothstep(0.93, 0.98, q.a)); gBump = triN(vGp * 1.7, gW) * 1.1 + triN(vGp * 6.0, gW) * 0.5; }
      else { vec4 n = tri(vGp * 0.8, gW), q = tri(vGp * 3.0, gW); c *= 0.7 + 0.45 * n.r; c = mix(c, vec3(0.23, 0.12, 0.07), smoothstep(0.55, 0.9, q.r * n.r * 1.7) * 0.4); }
      diffuseColor.rgb = c;`;
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\n' + FRAG_HEAD)
      .replace('#include <color_fragment>', kind === 'salt' ? salt : prop)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(gRough, 0.06, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gMetal;')
      .replace('#include <normal_fragment_maps>', /* glsl */ `
        { vec3 b = gBump - vGn * dot(gBump, vGn);
        #ifdef DYN
          normal = normalize(normal - normalMatrix * b * faceDirection);
        #else
          normal = normalize(normal - mat3(viewMatrix) * b);
        #endif
        }`)
      .replace('#include <emissivemap_fragment>', /* glsl */ `
        vec3 wn = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
        vec3 wv = waves(vWp, wn, gSpark);
        if (uHollow > 0.5) { float l = dot(wv, vec3(0.33)); wv = vec3(0.95, 0.12, 0.5) * l * 1.9; diffuseColor.rgb *= 0.82; }
        totalEmissiveRadiance += wv * (0.35 + 0.65 * diffuseColor.rgb + 0.2) + vColorE() * gEmis * uGlow;`)
      .replace('#include <lights_fragment_end>', /* glsl */ `#include <lights_fragment_end>
        { vec3 bk = vBake.rgb * vBake.rgb * 1.55 * uBake + uDyn * 0.55;
          vec3 dl = uLamp.xyz - vWp; float ld = dot(dl, dl);
          vec3 sss = ${kind === 'prop' ? 'vec3(0.0)' : 'vec3(1.0, 0.46, 0.33) * uLamp.w * 0.32 * exp(-ld * 0.7)'};
          float bumpAO = clamp(1.0 + dot(gBump, vec3(0.3, 1.0, 0.2)) * 0.8, 0.5, 1.4);
          reflectedLight.indirectDiffuse += (bk * bumpAO + uAmb * (0.5 + 0.5 * wn.y * 0.6 + 0.2) * vBake.a + sss) * diffuseColor.rgb * (1.0 - 0.6 * gMetal);
          // Baked light still glances off polished things.
          float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
          reflectedLight.indirectSpecular += bk * (fr * 0.5 * (1.0 - gRough) + gMetal * 0.35) * mix(vec3(0.5), diffuseColor.rgb, gMetal);
          reflectedLight.directDiffuse *= 0.35 + 0.65 * vBake.a; reflectedLight.directDiffuse /= 1.0 + 0.75 * max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g);
        }`)
      .replace('void main() {', `${kind === 'salt' ? 'vec3 vColorE(){ return vec3(0.0); }' : 'vec3 vColorE(){ return vColor; }'}\nvoid main() {`);
  };
  m.customProgramCacheKey = () => kind + (o.dynamic ? 'd' : '') + (o.map ? 'm' : '');
  return m;
}
