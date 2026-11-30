import * as THREE from 'three';
import { nightUniform, timeUniform, wetUniform, windUniform } from './Uniforms';
import { BUTTES, DESERT_ROADS, RAIL } from './WorldMap';

export { timeUniform } from './Uniforms';

const HASH_GLSL = /* glsl */ `
float nvHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float nvNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(nvHash(i), nvHash(i + vec2(1.0, 0.0)), u.x),
             mix(nvHash(i + vec2(0.0, 1.0)), nvHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`;

/**
 * Instanced facade material. Windows, storefront glow, roof trims and art-deco
 * corner strips are computed from world position, so a single unit cube
 * instanced hundreds of times reads as distinct buildings in one draw call.
 * Per-instance data: `instanceColor` (wall tint), `aSeed`, `aAccent`.
 * Window light follows `nightUniform`: by day the glass is dark with a faint
 * sky tint and only a few rooms stay lit.
 */
export function createBuildingMaterial(): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, metalness: 0.15, envMapIntensity: 0.35 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.uniforms.uNight = nightUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
attribute float aSeed;
attribute vec3 aAccent;
varying vec3 vNvPos;
varying vec3 vNvNormal;
varying vec3 vNvLocal;
varying vec3 vNvAccent;
varying float vNvSeed;
varying float vNvHeight;
varying float vNvBase;`,
      )
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
mat4 nvM = modelMatrix * instanceMatrix;
vNvPos = (nvM * vec4(transformed, 1.0)).xyz;
vNvNormal = normalize(mat3(nvM) * objectNormal);
vNvLocal = position;
vNvAccent = aAccent;
vNvSeed = aSeed;
vNvBase = (nvM * vec4(0.0, 0.0, 0.0, 1.0)).y;
vNvHeight = vNvBase + length(nvM[1].xyz);`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform float uTime;
uniform float uNight;
varying vec3 vNvPos;
varying vec3 vNvNormal;
varying vec3 vNvLocal;
varying vec3 vNvAccent;
varying float vNvSeed;
varying float vNvHeight;
varying float vNvBase;
${HASH_GLSL}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
{
  // Night-tuned walls are near black; under the sun they become baked brownstone / adobe.
  float nvLum = dot(diffuseColor.rgb, vec3(0.3333));
  vec3 nvBaked = mix(vec3(0.36, 0.2, 0.17), vec3(0.52, 0.37, 0.33), fract(vNvSeed * 5.3));
  nvBaked = mix(nvBaked, vec3(0.3, 0.13, 0.12), step(0.8, fract(vNvSeed * 9.7)));
  nvBaked *= 0.85 + 0.3 * nvNoise(vNvPos.xy * 0.35 + vNvPos.zy * 0.35);
  vec3 nvDay = mix(nvBaked, diffuseColor.rgb * 1.15, smoothstep(0.03, 0.12, nvLum));
  diffuseColor.rgb = mix(nvDay, diffuseColor.rgb, uNight);
}`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
{
  float side = 1.0 - step(0.55, abs(vNvNormal.y));
  bool xFace = abs(vNvNormal.x) > 0.5;
  vec2 wuv = vec2(xFace ? vNvPos.z : vNvPos.x, vNvPos.y);
  float face = xFace ? sign(vNvNormal.x) : 2.0 + sign(vNvNormal.z);
  vec2 g = wuv / vec2(2.1, 3.3);
  vec2 cell = floor(g);
  vec2 f = fract(g);
  vec2 fw = fwidth(g);
  float aaFade = clamp(1.0 - max(fw.x, fw.y) * 1.6, 0.0, 1.0);
  float wx = smoothstep(0.16, 0.16 + fw.x + 0.01, f.x) * (1.0 - smoothstep(0.84 - fw.x - 0.01, 0.84, f.x));
  float wy = smoothstep(0.22, 0.22 + fw.y + 0.01, f.y) * (1.0 - smoothstep(0.78 - fw.y - 0.01, 0.78, f.y));
  float win = wx * wy;
  float zone = side * step(vNvBase + 4.2, vNvPos.y) * step(vNvPos.y, vNvHeight - 1.3);
  float h = nvHash(cell + vec2(vNvSeed * 31.7, face * 7.3));
  float density = 0.22 + 0.4 * fract(vNvSeed * 13.1);
  // Daylight empties most rooms: only the brightest hashes stay lit.
  float litDay = step(1.0 - density * 0.12, h);
  float lit = mix(litDay, step(1.0 - density, h), uNight);
  float glow = mix(0.22, 1.0, uNight);
  float h2 = nvHash(cell.yx + vNvSeed * 3.1);
  vec3 wcol = h2 < 0.55 ? vec3(0.78, 0.55, 0.5) : (h2 < 0.82 ? vec3(0.88, 0.85, 0.8) : vec3(0.82, 0.16, 0.18));
  float flick = 0.82 + 0.18 * sin(uTime * (1.5 + h * 5.0) + h * 40.0);
  vec3 glass = vec3(0.012, 0.004, 0.005) + vec3(0.10, 0.075, 0.075) * (1.0 - uNight);
  diffuseColor.rgb = mix(diffuseColor.rgb, glass, zone * win * 0.9 * aaFade);
  totalEmissiveRadiance += zone * glow * mix(wcol * density * 0.28 * uNight, wcol * lit * win * flick * 1.5, aaFade);
  float trim = mix(0.2, 1.0, uNight);
  float shopY = vNvPos.y - vNvBase;
  float shop = side * step(vNvBase, 0.5) * smoothstep(0.5, 0.8, shopY) * (1.0 - smoothstep(2.9, 3.2, shopY));
  float shopPattern = step(0.35, fract(wuv.x * 0.18 + vNvSeed * 5.0));
  totalEmissiveRadiance += vNvAccent * shop * shopPattern * 0.45 * trim;
  float topBand = side * smoothstep(vNvHeight - 0.95, vNvHeight - 0.8, vNvPos.y) * (1.0 - smoothstep(vNvHeight - 0.5, vNvHeight - 0.35, vNvPos.y));
  float midBand = side * step(vNvBase, 0.5) * smoothstep(3.55, 3.65, shopY) * (1.0 - smoothstep(3.8, 3.9, shopY));
  float edge = xFace ? abs(vNvLocal.z) : abs(vNvLocal.x);
  float cornerOn = step(0.45, fract(vNvSeed * 7.77));
  float corner = side * cornerOn * smoothstep(0.475, 0.488, edge) * step(vNvBase + 4.0, vNvPos.y);
  float pulse = 0.82 + 0.18 * sin(uTime * 1.3 + vNvSeed * 20.0);
  totalEmissiveRadiance += vNvAccent * (topBand * 1.4 + midBand * 1.0 + corner * 0.9) * pulse * trim;
}`,
      );
  };
  mat.customProgramCacheKey = () => 'nv-building';
  return mat;
}

export interface RoadLayout {
  xs: number[];
  zs: number[];
  halfWidth: number;
  sidewalk: number;
}

const NSEG = DESERT_ROADS.length;
const NBUTTE = BUTTES.length;

/**
 * One ground material for the whole world. Inside the city: asphalt, lane
 * markings, crosswalks, sidewalks, promenade and beach from the street grid.
 * West of it: the Red Basin — sand and hardpan, wind ripples, cracked earth,
 * washes around the buttes, the desert roads, dirt tracks and the rail bed.
 * `wetUniform` darkens everything and fills the puddle mask.
 */
export function createGroundMaterial(layout: RoadLayout): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0.2, envMapIntensity: 1.25 });
  const xs = new Float32Array(5).fill(9999);
  const zs = new Float32Array(5).fill(9999);
  layout.xs.forEach((v, i) => (xs[i] = v));
  layout.zs.forEach((v, i) => (zs[i] = v));
  const segs = DESERT_ROADS.map((r) => new THREE.Vector4(r.x0, r.z0, r.x1, r.z1));
  const segProps = DESERT_ROADS.map((r) => new THREE.Vector2(r.half, r.surface === 'dirt' ? 1 : 0));
  const buttes = BUTTES.map((b) => new THREE.Vector3(b.x, b.z, b.r));
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRoadX = { value: xs };
    shader.uniforms.uRoadZ = { value: zs };
    shader.uniforms.uHalf = { value: layout.halfWidth };
    shader.uniforms.uWalk = { value: layout.sidewalk };
    shader.uniforms.uTime = timeUniform;
    shader.uniforms.uWet = wetUniform;
    shader.uniforms.uWind = windUniform;
    shader.uniforms.uSeg = { value: segs };
    shader.uniforms.uSegP = { value: segProps };
    shader.uniforms.uButte = { value: buttes };
    shader.uniforms.uRailX = { value: RAIL.x };
    shader.uniforms.uCross = { value: new THREE.Vector3(RAIL.crossings[0], RAIL.crossings[1], RAIL.crossings[2]) };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vGPos;`)
      .replace('#include <project_vertex>', `#include <project_vertex>\nvGPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform float uRoadX[5];
uniform float uRoadZ[5];
uniform float uHalf;
uniform float uWalk;
uniform float uTime;
uniform float uWet;
uniform vec3 uWind;
uniform vec4 uSeg[${NSEG}];
uniform vec2 uSegP[${NSEG}];
uniform vec3 uButte[${NBUTTE}];
uniform float uRailX;
uniform vec3 uCross;
varying vec3 vGPos;
${HASH_GLSL}
float gRoad; float gWalk; float gMark; float gWet; float gBeach; float gPromenade;
float gDesert; float gDRoad; float gDirt; float gRut; float gDMark; float gShoulder; float gRail; float gPlank; float gWash;
void nvGround(vec2 p) {
  float dx = 1e4; float cx = 0.0;
  float dz = 1e4; float cz = 0.0;
  for (int i = 0; i < 5; i++) {
    float a = abs(p.x - uRoadX[i]); if (a < dx) { dx = a; cx = p.x - uRoadX[i]; }
    float b = abs(p.y - uRoadZ[i]); if (b < dz) { dz = b; cz = p.y - uRoadZ[i]; }
  }
  bool inside = abs(p.y) < 107.0 && p.x > -107.0 && p.x < 107.0;
  float vr = (dx < uHalf && inside) ? 1.0 : 0.0;
  float hr = (dz < uHalf && inside) ? 1.0 : 0.0;
  gRoad = max(vr, hr);
  float walkBand = (dx < uHalf + uWalk || dz < uHalf + uWalk) ? 1.0 : 0.0;
  gWalk = (1.0 - gRoad) * walkBand * (inside ? 1.0 : 0.0);
  gPromenade = (p.x >= 107.0 && p.x < 113.0 && abs(p.y) < 112.0) ? 1.0 : 0.0;
  gBeach = p.x >= 113.0 ? 1.0 : 0.0;
  float m = 0.0;
  float inter = vr * hr;
  if (vr > 0.5 && inter < 0.5) {
    float o = abs(cx);
    m += step(o, 0.32) * step(0.12, o) * 1.0;
    m += step(abs(o - 3.5), 0.1) * step(fract(p.y / 6.0), 0.5) * 2.0;
    m += step(abs(o - 6.6), 0.1) * 2.0;
    float cw = step(uHalf + 0.2, dz) * step(dz, uHalf + 3.2);
    m = mix(m, 2.0 * step(fract(p.x / 1.3), 0.55) * step(o, uHalf - 0.6), cw);
  }
  if (hr > 0.5 && inter < 0.5) {
    float o = abs(cz);
    m += step(o, 0.32) * step(0.12, o) * 1.0;
    m += step(abs(o - 3.5), 0.1) * step(fract(p.x / 6.0), 0.5) * 2.0;
    m += step(abs(o - 6.6), 0.1) * 2.0;
    float cw = step(uHalf + 0.2, dx) * step(dx, uHalf + 3.2);
    m = mix(m, 2.0 * step(fract(p.y / 1.3), 0.55) * step(o, uHalf - 0.6), cw);
  }
  gMark = m;
  float n = nvNoise(p * 0.11) * 0.65 + nvNoise(p * 0.37) * 0.35;
  gWet = smoothstep(0.48, 0.62, n) * smoothstep(0.15, 0.6, uWet);

  gDesert = smoothstep(-106.0, -113.0, p.x);
  gDRoad = 0.0; gDirt = 0.0; gRut = 0.0; gDMark = 0.0; gShoulder = 0.0; gRail = 0.0; gPlank = 0.0; gWash = 0.0;
  if (p.x < -100.0) {
    float ragged = (nvNoise(p * 0.9) - 0.5) * 0.9;
    for (int i = 0; i < ${NSEG}; i++) {
      vec2 a = uSeg[i].xy;
      vec2 ba = uSeg[i].zw - a;
      vec2 pa = p - a;
      float l2 = dot(ba, ba);
      float h = clamp(dot(pa, ba) / l2, 0.0, 1.0);
      float d = length(pa - ba * h);
      float hw = uSegP[i].x;
      if (d < hw + 3.0) {
        float along = h * sqrt(l2);
        float body = 1.0 - smoothstep(hw - 0.5, hw + 0.4, d + ragged);
        if (uSegP[i].y < 0.5) {
          gDRoad = max(gDRoad, body);
          gShoulder = max(gShoulder, 1.0 - smoothstep(hw, hw + 3.0, d));
          float dash = step(d, 0.14) * step(fract(along / 7.0), 0.45);
          float edgeLine = step(abs(d - (hw - 0.55)), 0.06) * 0.55;
          gDMark = max(gDMark, (dash + edgeLine) * body);
        } else {
          gDirt = max(gDirt, body);
          gRut = max(gRut, body * (1.0 - smoothstep(0.22, 0.5, abs(d - 0.85))));
        }
      }
    }
    for (int i = 0; i < ${NBUTTE}; i++) {
      float d = distance(p, uButte[i].xy);
      gWash = max(gWash, 1.0 - smoothstep(uButte[i].z * 0.9, uButte[i].z * 1.7, d));
    }
    float rd = abs(p.x - uRailX);
    gRail = 1.0 - smoothstep(2.0, 2.6, rd + (nvNoise(p * 1.3) - 0.5) * 0.5);
    float cd = min(min(abs(p.y - uCross.x), abs(p.y - uCross.y)), abs(p.y - uCross.z));
    gPlank = step(rd, 1.9) * step(cd, 5.0);
  }
}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
nvGround(vGPos.xz);
{
  vec2 p = vGPos.xz;
  vec3 asphalt = vec3(0.036, 0.02, 0.019) * (0.85 + 0.3 * nvNoise(p * 2.7));
  vec2 tile = fract(p / 1.5);
  float grout = step(0.94, max(tile.x, tile.y));
  vec3 walk = vec3(0.11, 0.065, 0.058) * (1.0 - grout * 0.45);
  vec3 lot = vec3(0.055, 0.032, 0.028) * (0.9 + 0.2 * nvNoise(p * 1.3));
  vec2 pt = fract(p / 2.4);
  vec3 prom = mix(vec3(0.2, 0.09, 0.08), vec3(0.12, 0.05, 0.045), step(0.5, fract((floor(p.x/2.4) + floor(p.y/2.4)) * 0.5)));
  prom *= 1.0 - step(0.95, max(pt.x, pt.y)) * 0.4;
  vec3 sand = vec3(0.36, 0.22, 0.2) * (0.85 + 0.3 * nvNoise(p * 3.0));
  vec3 c = lot;
  c = mix(c, walk, gWalk);
  c = mix(c, asphalt, gRoad);
  c = mix(c, prom, gPromenade);
  c = mix(c, sand, gBeach);
  vec3 markCol = gMark > 1.5 ? vec3(0.7, 0.66, 0.61) : vec3(0.65, 0.49, 0.47);
  c = mix(c, markCol, step(0.5, gMark) * gRoad);
  if (gDesert > 0.0) {
    float n1 = nvNoise(p * 0.035);
    float n2 = nvNoise(p * 0.13);
    float n3 = nvNoise(p * 0.9);
    float n4 = nvNoise(p * 4.0);
    vec3 dune = mix(vec3(0.40, 0.25, 0.21), vec3(0.47, 0.32, 0.27), n2);
    vec3 hardpan = vec3(0.30, 0.17, 0.15) * (0.9 + 0.2 * n3);
    float pan = smoothstep(0.52, 0.68, n1);
    float crack = pan * (1.0 - smoothstep(0.0, 0.03, abs(nvNoise(p * 0.55) - 0.5))) * (0.5 + 0.5 * n3);
    vec2 wperp = vec2(-uWind.z, uWind.x);
    float ripple = (sin(dot(p, wperp) * 2.3 + n2 * 7.0 + n3 * 1.5) * 0.5 + 0.5) * (1.0 - pan);
    vec3 dz = mix(dune, hardpan, pan);
    dz *= 1.0 - crack * 0.45;
    dz *= 0.96 + 0.07 * ripple;
    dz *= 0.93 + 0.14 * n4;
    dz = mix(dz, dz * vec3(0.7, 0.6, 0.58), gWash * (0.6 + 0.4 * n3));
    dz = mix(dz, dz * 0.84, gShoulder * (0.4 + 0.6 * n3));
    vec3 dirt = vec3(0.27, 0.15, 0.13) * (0.88 + 0.24 * n3);
    dz = mix(dz, dirt, gDirt);
    dz *= 1.0 - gRut * 0.32;
    vec3 ballast = vec3(0.16, 0.10, 0.095) * (0.65 + 0.7 * n4);
    dz = mix(dz, ballast, gRail);
    vec3 dAsphalt = vec3(0.05, 0.032, 0.03) * (0.8 + 0.4 * n3);
    dAsphalt *= 1.0 - (1.0 - smoothstep(0.0, 0.02, abs(nvNoise(p * 0.8 + 7.0) - 0.5))) * 0.4;
    dAsphalt = mix(dAsphalt, dune * 0.8, smoothstep(0.58, 0.82, nvNoise(p * 0.22 + 3.0)) * 0.55);
    dz = mix(dz, dAsphalt, gDRoad);
    dz = mix(dz, vec3(0.5, 0.45, 0.4), gDMark * gDRoad * (0.25 + 0.6 * nvNoise(p * 0.6)));
    vec3 plank = vec3(0.2, 0.11, 0.09) * (0.75 + 0.35 * nvHash(vec2(floor(p.y / 0.36), 2.0))) * (1.0 - step(0.9, fract(p.y / 0.36)) * 0.5);
    dz = mix(dz, plank, gPlank);
    c = mix(c, dz, gDesert);
  }
  float pooled = gRoad + gWalk * 0.6 + gPromenade * 0.5 + gDesert * (gDRoad * 0.7 + 0.3);
  diffuseColor.rgb = c * (1.0 - gWet * 0.35 * min(1.0, pooled)) * (1.0 - uWet * 0.22);
}`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
roughnessFactor = mix(0.86, 0.78, gRoad);
roughnessFactor = mix(roughnessFactor, 0.95, max(gBeach, gDesert));
roughnessFactor = mix(roughnessFactor, 0.84, gDesert * gDRoad);
roughnessFactor *= 1.0 - uWet * 0.42;
roughnessFactor = mix(roughnessFactor, 0.06, gWet * min(1.0, gRoad + gWalk * 0.6 + gPromenade * 0.5 + gDesert * (gDRoad * 0.7 + 0.3)));`,
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.0, max(gBeach, gDesert * (1.0 - gDRoad)));`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
totalEmissiveRadiance += step(0.5, gMark) * gRoad * (gMark > 1.5 ? vec3(0.045, 0.04, 0.036) : vec3(0.06, 0.035, 0.03));`,
      );
  };
  mat.customProgramCacheKey = () => 'nv-ground';
  return mat;
}

/** Surface patterns selectable per vertex on `createSetMaterial` meshes (`aKind`). */
export const SURFACE = { plain: 0, wood: 1, adobe: 2, metal: 3, canvas: 4, stone: 5 } as const;

let setMaterial: THREE.MeshStandardMaterial | null = null;

/**
 * Shared set-dressing material: vertex colours plus a per-vertex `aKind`
 * selecting a procedural pattern (planks, adobe, corrugated metal, canvas,
 * stone) evaluated in object space, so a whole settlement is one draw call.
 */
export function createSetMaterial(): THREE.MeshStandardMaterial {
  if (setMaterial) return setMaterial;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.04, envMapIntensity: 0.4 });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nattribute float aKind;\nvarying float vKind;\nvarying vec3 vSPos;\nvarying vec3 vSNor;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvKind = aKind;\nvSPos = position;\nvSNor = normal;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying float vKind;\nvarying vec3 vSPos;\nvarying vec3 vSNor;\n${HASH_GLSL}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
{
  vec3 an = abs(vSNor);
  vec2 suv = an.y > 0.6 ? vSPos.xz : (an.x > 0.5 ? vSPos.zy : vSPos.xy);
  if (vKind > 0.5 && vKind < 1.5) {
    float pl = suv.x / 0.3;
    float f = fract(pl);
    float tint = 0.8 + 0.32 * nvHash(vec2(floor(pl), 3.7));
    float grain = 0.9 + 0.2 * nvNoise(vec2(suv.x * 14.0, suv.y * 1.3));
    float gap = smoothstep(0.0, 0.06, f) * smoothstep(1.0, 0.94, f);
    diffuseColor.rgb *= tint * grain * mix(0.45, 1.0, gap);
  } else if (vKind < 2.5 && vKind > 1.5) {
    diffuseColor.rgb *= (0.86 + 0.24 * nvNoise(suv * 0.7)) * (0.95 + 0.1 * nvNoise(suv * 6.0));
  } else if (vKind < 3.5 && vKind > 2.5) {
    diffuseColor.rgb *= 0.8 + 0.2 * sin(suv.x * 20.0);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.06, 0.04), smoothstep(0.55, 0.8, nvNoise(suv * 0.9)) * 0.6);
  } else if (vKind < 4.5 && vKind > 3.5) {
    diffuseColor.rgb *= (0.93 + 0.07 * sin(suv.x * 90.0) * sin(suv.y * 90.0)) * (0.88 + 0.18 * nvNoise(suv * 1.5));
  } else if (vKind > 4.5) {
    diffuseColor.rgb *= (0.78 + 0.36 * nvNoise(suv * 2.2)) * (0.92 + 0.16 * nvHash(floor(suv * 9.0)));
  }
}`,
      )
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nif (vKind > 2.5 && vKind < 3.5) roughnessFactor = 0.5;`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\nif (vKind > 2.5 && vKind < 3.5) metalnessFactor = 0.55;`);
  };
  mat.customProgramCacheKey = () => 'nv-set';
  setMaterial = mat;
  return mat;
}

/** Unlit vertex-coloured material for lamps, lit windows and glyphs. */
export function createGlowMaterial(): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
}

/** Flat-shaded vertex-coloured sandstone (buttes, boulders, bones). */
export function createRockMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, flatShading: true, envMapIntensity: 0.25 });
}

/**
 * Vertex-coloured vegetation that leans with the wind. Displacement grows with
 * the square of the local height, so roots stay planted; `flex` scales it
 * (shrubs 1, cacti and trunks far less).
 */
export function createFoliageMaterial(flex: number): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.3 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.uniforms.uWind = windUniform;
    shader.uniforms.uFlex = { value: flex };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uTime;\nuniform vec3 uWind;\nuniform float uFlex;`)
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
{
  #ifdef USE_INSTANCING
    vec3 nvRoot = instanceMatrix[3].xyz;
  #else
    vec3 nvRoot = vec3(0.0);
  #endif
  float nvSway = transformed.y * transformed.y * 0.02 * uFlex * (0.25 + uWind.y * 1.75);
  float nvPh = uTime * (1.1 + uWind.y * 2.2) + nvRoot.x * 0.35 + nvRoot.z * 0.27;
  transformed.x += (sin(nvPh) * 0.7 + sin(nvPh * 2.3) * 0.3 + uWind.y) * nvSway;
  transformed.z += cos(nvPh * 0.8) * nvSway * 0.6;
}`,
      );
  };
  mat.customProgramCacheKey = () => 'nv-foliage';
  return mat;
}

/**
 * Drive-in screen: a weathered blank sheet by day; after dark a flickering
 * projected reel (moonrise over mesas, scratches, gate weave).
 */
export function createFilmScreenMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: timeUniform, uNight: nightUniform },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uNight;
      varying vec2 vUv;
      ${HASH_GLSL}
      void main() {
        vec2 uv = vUv;
        vec3 sheet = vec3(0.34, 0.31, 0.29) * (0.8 + 0.25 * nvNoise(uv * vec2(9.0, 5.0)));
        sheet *= 1.0 - 0.35 * smoothstep(0.55, 0.9, nvNoise(uv * vec2(3.0, 14.0)));
        float t = uTime;
        float reel = floor(t / 9.0);
        float weave = (nvHash(vec2(floor(t * 12.0), 1.0)) - 0.5) * 0.006;
        vec2 f = uv + vec2(weave, weave * 0.6);
        float pan = fract(t / 9.0);
        float horizon = 0.3 + 0.05 * nvHash(vec2(reel, 4.0));
        float mesa = horizon + 0.16 * smoothstep(0.35, 0.65, nvNoise(vec2(f.x * 3.0 + pan * 0.6 + reel * 5.0, reel)));
        vec2 mc = vec2(0.25 + 0.5 * nvHash(vec2(reel, 9.0)) + pan * 0.05, 0.68);
        float moon = 1.0 - smoothstep(0.1, 0.11, distance(f * vec2(1.9, 1.0), mc * vec2(1.9, 1.0)));
        float sky = 0.16 + 0.3 * f.y + 0.1 * nvNoise(f * 4.0 + vec2(t * 0.05, 0.0));
        float img = mix(sky + moon * 0.75, 0.035, step(f.y, mesa));
        float rider = step(abs(f.x - fract(pan * 0.7 + 0.2)), 0.012) * step(abs(f.y - mesa - 0.03), 0.03);
        img = mix(img, 0.02, rider);
        float scratch = step(0.992, nvHash(vec2(floor(f.x * 240.0), floor(t * 14.0))));
        float flicker = 0.86 + 0.14 * nvHash(vec2(floor(t * 24.0), 7.0));
        float vig = smoothstep(0.75, 0.3, distance(uv, vec2(0.5)));
        vec3 film = vec3(0.92, 0.84, 0.76) * (img + scratch * 0.3) * flicker * (0.35 + 0.65 * vig) * 2.1;
        gl_FragColor = vec4(mix(sheet * (0.25 + 0.75 * (1.0 - uNight)), film + sheet * 0.05, smoothstep(0.55, 0.85, uNight)), 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

/** Radial gradient used for fake light pools, underglow and sign reflections. */
export function createGlowTexture(size = 128): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Vertically stretched streak — a cheap stand-in for a sign's reflection in wet asphalt. */
export function createStreakTexture(): THREE.Texture {
  const w = 64, h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  const img = g.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x / (w - 1)) * 2 - 1;
      const ny = y / (h - 1);
      const across = Math.exp(-nx * nx * 6);
      const along = Math.pow(1 - ny, 1.6) * (0.75 + 0.25 * Math.sin(ny * 60 + x * 0.3));
      const a = Math.max(0, across * along);
      const i = (y * w + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
      img.data[i + 3] = Math.round(a * 255);
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function additive(color: THREE.ColorRepresentation, map: THREE.Texture | null, opacity = 1): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    map,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    fog: true,
  });
}

/** Canvas text texture for signs: soft warm halo, tinted outline, bone lettering. */
export function createMysticalWesternSignTexture(text: string, color: string, opts: { font?: string; width?: number; height?: number; sub?: string } = {}): THREE.Texture {
  const w = opts.width ?? 512, h = opts.height ?? 128;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, w, h);
  let size = Math.floor(h * (opts.sub ? 0.5 : 0.62));
  g.font = opts.font ?? `700 ${size}px "Zilla Slab", Georgia, serif`;
  if (!opts.font) {
    const measured = g.measureText(text).width;
    if (measured > w * 0.94) {
      size = Math.floor((size * w * 0.94) / measured);
      g.font = `700 ${size}px "Zilla Slab", Georgia, serif`;
    }
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const y = opts.sub ? h * 0.4 : h / 2;
  g.shadowColor = color;
  g.lineJoin = 'round';
  g.shadowBlur = h * 0.16;
  g.strokeStyle = color;
  g.lineWidth = h * 0.045;
  g.strokeText(text, w / 2, y);
  g.shadowBlur = h * 0.03;
  g.fillStyle = '#F1EDE7';
  g.fillText(text, w / 2, y);
  if (opts.sub) {
    let subSize = Math.floor(h * 0.2);
    g.font = `600 ${subSize}px "Zilla Slab", Georgia, serif`;
    const measured = g.measureText(opts.sub).width;
    if (measured > w * 0.94) {
      subSize = Math.floor((subSize * w * 0.94) / measured);
      g.font = `600 ${subSize}px "Zilla Slab", Georgia, serif`;
    }
    g.shadowBlur = h * 0.06;
    g.fillStyle = color;
    g.fillText(opts.sub, w / 2, h * 0.8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Drifting grave lights: additive points that only exist after dark (GPU animated). */
export function createWispMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: timeUniform, uNight: nightUniform },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uNight;
      attribute float aSeed;
      varying float vA;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.31 + aSeed * 40.0) * 1.6;
        p.z += cos(uTime * 0.23 + aSeed * 17.0) * 1.6;
        p.y += sin(uTime * 0.7 + aSeed * 9.0) * 0.4;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.5 + aSeed * 0.4) * 520.0 / max(0.5, -mv.z);
        vA = smoothstep(0.6, 0.95, uNight) * (0.55 + 0.45 * sin(uTime * 1.7 + aSeed * 30.0));
      }`,
    fragmentShader: /* glsl */ `
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float core = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vec3(0.95, 0.8, 0.78) * (0.6 + core), core * core * vA * 0.8);
      }`,
  });
}
