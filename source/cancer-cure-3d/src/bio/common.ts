// Shared look of living matter: one physically lit material with a breathing surface,
// a rim that catches the light like wet membrane, and a soft glow from inside.
import * as THREE from 'three';

/** Seconds of biological time. The engine advances it once per frame; every organic material reads it. */
export const bioTime = { value: 0 };

export interface OrganicOptions {
  color: THREE.ColorRepresentation;
  /** Edge light colour and strength (0 = none). */
  rim?: THREE.ColorRepresentation;
  rimStrength?: number;
  rimPower?: number;
  /** Colour seen "through" the body facing the camera: fakes subsurface scattering. */
  inner?: THREE.ColorRepresentation;
  innerStrength?: number;
  /** Surface motion: amplitude in object units, spatial frequency and speed. */
  wobble?: number;
  wobbleScale?: number;
  wobbleSpeed?: number;
  /** Fine static bumps on top of the slow wobble (0..1 of wobble amplitude). */
  detail?: number;
  roughness?: number;
  metalness?: number;
  clearcoat?: number;
  opacity?: number;
  transparent?: boolean;
  side?: THREE.Side;
  depthWrite?: boolean;
  emissive?: THREE.ColorRepresentation;
  emissiveIntensity?: number;
  /** Decorrelates otherwise identical objects. */
  seed?: number;
  vertexColors?: boolean;
}

export interface OrganicMaterial extends THREE.MeshPhysicalMaterial {
  /** Live uniforms: change `.value` to animate (e.g. fade the rim, swell the wobble). */
  organic: {
    uRim: { value: THREE.Color }; uRimStrength: { value: number }; uRimPower: { value: number };
    uInner: { value: THREE.Color }; uInnerStrength: { value: number };
    uWobble: { value: number }; uWobbleScale: { value: number }; uWobbleSpeed: { value: number };
    uDetail: { value: number }; uSeed: { value: number };
  };
}

const NOISE = /* glsl */ `
uniform float uBioTime; uniform float uWobble; uniform float uWobbleScale; uniform float uWobbleSpeed; uniform float uDetail; uniform float uSeed;
float bioHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bioNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(bioHash(i), bioHash(i + vec3(1,0,0)), f.x), mix(bioHash(i + vec3(0,1,0)), bioHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(bioHash(i + vec3(0,0,1)), bioHash(i + vec3(1,0,1)), f.x), mix(bioHash(i + vec3(0,1,1)), bioHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float bioField(vec3 p, vec3 off) {
  vec3 q = p * uWobbleScale + off;
  float t = uBioTime * uWobbleSpeed;
  float n = bioNoise(q + vec3(t, t * 0.7, -t * 0.4)) + 0.5 * bioNoise(q * 2.03 - vec3(t * 0.6, 0.0, t));
  n += uDetail * bioNoise(q * 6.1 + 3.7);
  return (n / (1.5 + uDetail) - 0.5) * 2.0;
}`;

/** Lit organic surface. Works on meshes and instanced meshes (instances get their own phase). */
export function organicMaterial(o: OrganicOptions): OrganicMaterial {
  const m = new THREE.MeshPhysicalMaterial({
    color: o.color, roughness: o.roughness ?? 0.42, metalness: o.metalness ?? 0, clearcoat: o.clearcoat ?? 0.35, clearcoatRoughness: 0.35,
    opacity: o.opacity ?? 1, transparent: o.transparent ?? (o.opacity !== undefined && o.opacity < 1), side: o.side ?? THREE.FrontSide,
    depthWrite: o.depthWrite ?? !(o.opacity !== undefined && o.opacity < 1), emissive: o.emissive ?? 0x000000, emissiveIntensity: o.emissiveIntensity ?? 1,
    vertexColors: o.vertexColors ?? false,
  }) as OrganicMaterial;
  const u = {
    uRim: { value: new THREE.Color(o.rim ?? o.color) }, uRimStrength: { value: o.rimStrength ?? 0.6 }, uRimPower: { value: o.rimPower ?? 2.6 },
    uInner: { value: new THREE.Color(o.inner ?? o.color) }, uInnerStrength: { value: o.innerStrength ?? 0.12 },
    uWobble: { value: o.wobble ?? 0 }, uWobbleScale: { value: o.wobbleScale ?? 1.4 }, uWobbleSpeed: { value: o.wobbleSpeed ?? 0.25 },
    uDetail: { value: o.detail ?? 0.25 }, uSeed: { value: o.seed ?? 0 },
  };
  m.organic = u;
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u, { uBioTime: bioTime });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${NOISE}`)
      .replace('#include <beginnormal_vertex>', /* glsl */ `
        vec3 bioOff = vec3(uSeed * 7.31, uSeed * 3.17, uSeed * 5.71);
        #ifdef USE_INSTANCING
          bioOff += instanceMatrix[3].xyz * 0.37;
        #endif
        vec3 objectNormal = normalize(normal);
        if (uWobble > 0.0) {
          // Re-derive the normal from the displaced surface with two tangent samples.
          vec3 tA = normalize(abs(objectNormal.y) < 0.99 ? cross(objectNormal, vec3(0.0, 1.0, 0.0)) : cross(objectNormal, vec3(1.0, 0.0, 0.0)));
          vec3 tB = cross(objectNormal, tA);
          float e = 0.06 / max(0.2, uWobbleScale);
          float h0 = bioField(position, bioOff), hA = bioField(position + tA * e, bioOff), hB = bioField(position + tB * e, bioOff);
          objectNormal = normalize(objectNormal - (tA * (hA - h0) + tB * (hB - h0)) * (uWobble / e));
        }
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif`)
      .replace('#include <begin_vertex>', /* glsl */ `
        vec3 transformed = vec3(position);
        if (uWobble > 0.0) transformed += normalize(normal) * bioField(position, bioOff) * uWobble;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', /* glsl */ `#include <common>
        uniform vec3 uRim; uniform float uRimStrength; uniform float uRimPower; uniform vec3 uInner; uniform float uInnerStrength;`)
      .replace('#include <emissivemap_fragment>', /* glsl */ `#include <emissivemap_fragment>
        {
          float bioFacing = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);
          totalEmissiveRadiance += uRim * pow(1.0 - bioFacing, uRimPower) * uRimStrength;
          totalEmissiveRadiance += uInner * pow(bioFacing, 1.6) * uInnerStrength;
        }`);
  };
  m.customProgramCacheKey = () => 'organic';
  return m;
}

/** Additive glow billboard texture (soft disc), shared. */
let glowTex: THREE.Texture | null = null;
export function glowTexture(): THREE.Texture {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d')!, grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.25, 'rgba(255,255,255,0.55)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
  glowTex = new THREE.CanvasTexture(c); glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

/** Disposes every geometry, material and texture under an object. */
export function disposeTree(root: THREE.Object3D): void {
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
    for (const mat of mats) {
      for (const v of Object.values(mat)) if (v instanceof THREE.Texture && v !== glowTex) v.dispose();
      mat.dispose();
    }
  });
  root.removeFromParent();
}
