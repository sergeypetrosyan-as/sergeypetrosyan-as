// Shared toolkit for the molecule and environment props: resource tracking, blobby
// (smooth-union) surfaces, soft additive shaders and glow point sprites.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* ------------------------------------------------------------------ resources */

const geoCache = new Map<string, { geo: THREE.BufferGeometry; refs: number }>();
const statics = new Map<string, THREE.BufferGeometry>();

/** Geometry that lives for the whole session (unit primitives shared by everything). */
export function staticGeo(key: string, build: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let g = statics.get(key);
  if (!g) { g = build(); statics.set(key, g); }
  return g;
}

/** Tracks what one prop owns so `dispose()` frees exactly that. */
export class Kit {
  readonly group = new THREE.Group();
  private readonly bin: Array<() => void> = [];
  own<T extends { dispose(): void }>(x: T): T { this.bin.push(() => x.dispose()); return x; }
  /** Reference-counted geometry shared between props built with the same key. */
  shared(key: string, build: () => THREE.BufferGeometry): THREE.BufferGeometry {
    let e = geoCache.get(key);
    if (!e) { e = { geo: build(), refs: 0 }; geoCache.set(key, e); }
    e.refs++;
    const ent = e;
    this.bin.push(() => { if (--ent.refs <= 0) { ent.geo.dispose(); geoCache.delete(key); } });
    return e.geo;
  }
  dispose(): void {
    for (const f of this.bin) f();
    this.bin.length = 0;
    this.group.removeFromParent();
  }
}

/** Merges and frees the source geometries. */
export function merge(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const g = mergeGeometries(list, false) as THREE.BufferGeometry | null;
  for (const s of list) s.dispose();
  if (!g) throw new Error('geometry merge failed');
  return g;
}

/** Strips a primitive down to position + normal, non-indexed, so it merges with blob geometry. */
export function plain(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  if (out !== g) g.dispose();
  for (const name of Object.keys(out.attributes)) if (name !== 'position' && name !== 'normal') out.deleteAttribute(name);
  return out;
}

export const noRaycast = (): void => { /* decorative object: never picked */ };

/* ------------------------------------------------------------------ blobby surfaces */

export interface Lobe { x: number; y: number; z: number; r: number; /** Brightness multiplier written to vertex colour. */ shade?: number }

const icoCache = new Map<number, Float32Array>();
function icoDirs(detail: number): Float32Array {
  let a = icoCache.get(detail);
  if (!a) {
    const g = new THREE.IcosahedronGeometry(1, detail);
    a = (g.getAttribute('position').array as Float32Array).slice();
    g.dispose();
    icoCache.set(detail, a);
  }
  return a;
}

/**
 * Space-filling molecular surface: every lobe's sphere is projected onto the smooth union
 * of all lobes, so neighbours melt into each other with a fillet of size ~k. Normals come
 * from the field gradient, which hides the tessellation.
 */
export function blobGeometry(lobes: readonly Lobe[], k: number, detail = 3): THREE.BufferGeometry {
  const dirs = icoDirs(detail), nv = dirs.length / 3, n = lobes.length;
  const pos = new Float32Array(nv * 3 * n), nor = new Float32Array(nv * 3 * n);
  const shaded = lobes.some((l) => l.shade !== undefined);
  const col = shaded ? new Float32Array(nv * 3 * n) : null;
  const ds = new Float32Array(n);
  const reach = k * Math.log(n + 1) * 2.5 + 1e-4;
  const field = (x: number, y: number, z: number): number => {
    let m = Infinity;
    for (let i = 0; i < n; i++) {
      const l = lobes[i]!;
      const d = Math.hypot(x - l.x, y - l.y, z - l.z) - l.r;
      ds[i] = d;
      if (d < m) m = d;
    }
    let s = 0;
    for (let i = 0; i < n; i++) s += Math.exp(-(ds[i]! - m) / k);
    return m - k * Math.log(s);
  };
  let w = 0;
  for (let li = 0; li < n; li++) {
    const l = lobes[li]!;
    for (let v = 0; v < nv; v++) {
      const dx = dirs[v * 3]!, dy = dirs[v * 3 + 1]!, dz = dirs[v * 3 + 2]!;
      let lo = l.r, hi = l.r + reach;
      if (field(l.x + dx * hi, l.y + dy * hi, l.z + dz * hi) < 0) lo = hi; // buried in a neighbour: stays hidden
      else for (let it = 0; it < 10; it++) {
        const mid = (lo + hi) * 0.5;
        if (field(l.x + dx * mid, l.y + dy * mid, l.z + dz * mid) < 0) lo = mid; else hi = mid;
      }
      const px = l.x + dx * lo, py = l.y + dy * lo, pz = l.z + dz * lo;
      field(px, py, pz);
      let m = Infinity;
      for (let i = 0; i < n; i++) if (ds[i]! < m) m = ds[i]!;
      let gx = 0, gy = 0, gz = 0, sw = 0, sh = 0;
      for (let i = 0; i < n; i++) {
        const o = lobes[i]!;
        const wi = Math.exp(-(ds[i]! - m) / k);
        const ex = px - o.x, ey = py - o.y, ez = pz - o.z, el = Math.hypot(ex, ey, ez) || 1;
        gx += (wi * ex) / el; gy += (wi * ey) / el; gz += (wi * ez) / el;
        sw += wi; sh += wi * (o.shade ?? 1);
      }
      const gl = Math.hypot(gx, gy, gz) || 1;
      pos[w] = px; pos[w + 1] = py; pos[w + 2] = pz;
      nor[w] = gx / gl; nor[w + 1] = gy / gl; nor[w + 2] = gz / gl;
      if (col) { const c = sh / sw; col[w] = c; col[w + 1] = c; col[w + 2] = c; }
      w += 3;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  if (col) g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeBoundingSphere();
  return g;
}

/* ------------------------------------------------------------------ shaders */

export const GLSL_NOISE = /* glsl */ `
float kHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float kNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(kHash(i), kHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(kHash(i + vec3(0.0, 1.0, 0.0)), kHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(kHash(i + vec3(0.0, 0.0, 1.0)), kHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(kHash(i + vec3(0.0, 1.0, 1.0)), kHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
float kFbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * kNoise(p); p = p * 2.02 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
`;

/** Soft translucent things fade out (to nothing) in fog instead of tinting toward the fog colour. */
export const FOG_FADE = /* glsl */ `
#ifdef USE_FOG
  #ifdef FOG_EXP2
    gl_FragColor.a *= exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  #else
    gl_FragColor.a *= 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
  #endif
#endif
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;

/**
 * Translucent, depth-write-free shader with scene fog support. The vertex shader must declare
 * `vec4 mvPosition` and include `<fog_pars_vertex>` / `<fog_vertex>`; the fragment shader must include
 * `<fog_pars_fragment>` and end with FOG_FADE.
 */
export function softShader(o: {
  vertex: string; fragment: string; uniforms: Record<string, THREE.IUniform>; additive?: boolean; side?: THREE.Side;
}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...o.uniforms },
    vertexShader: o.vertex, fragmentShader: o.fragment, transparent: true, depthWrite: false,
    blending: o.additive === false ? THREE.NormalBlending : THREE.AdditiveBlending, side: o.side ?? THREE.FrontSide, fog: true,
  });
}

const _size = new THREE.Vector2();
/** Keeps a "half viewport height in pixels" uniform current so point sprites can be sized in world units. */
export function trackViewport(obj: THREE.Object3D, u: { value: number }): void {
  obj.onBeforeRender = (renderer) => {
    const rt = renderer.getRenderTarget();
    u.value = (rt ? rt.height : renderer.getDrawingBufferSize(_size).y) * 0.5;
  };
}

/**
 * Glow sprites as one Points draw call. Attributes: `position`, `aColor` (rgba, linear), `aSize`
 * (world-space diameter). Fog-aware.
 */
export function glowPointsMaterial(additive = true): THREE.ShaderMaterial {
  return softShader({
    additive,
    uniforms: { uViewH: { value: 400 }, uOpacity: { value: 1 } },
    vertex: /* glsl */ `
      attribute vec4 aColor; attribute float aSize; uniform float uViewH; varying vec4 vColor;
      #include <fog_pars_vertex>
      void main() {
        vColor = aColor;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = min(512.0, aSize * uViewH * projectionMatrix[1][1] / max(0.001, -mvPosition.z));
        #include <fog_vertex>
      }`,
    fragment: /* glsl */ `
      uniform float uOpacity; varying vec4 vColor;
      #include <fog_pars_fragment>
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = pow(max(0.0, 1.0 - d), 2.2);
        if (a * vColor.a < 0.002) discard;
        gl_FragColor = vec4(vColor.rgb, vColor.a * a * uOpacity);
        ${FOG_FADE}
      }`,
  });
}

/** A Points object with the glow material and CPU-side attribute arrays for `n` sprites. */
export interface GlowPoints {
  readonly points: THREE.Points; readonly pos: Float32Array; readonly col: Float32Array; readonly size: Float32Array;
  readonly material: THREE.ShaderMaterial; commit(): void;
}
export function makeGlowPoints(kit: Kit, n: number, additive = true): GlowPoints {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 4), size = new Float32Array(n);
  const geo = kit.own(new THREE.BufferGeometry());
  const aPos = new THREE.BufferAttribute(pos, 3), aCol = new THREE.BufferAttribute(col, 4), aSize = new THREE.BufferAttribute(size, 1);
  aPos.setUsage(THREE.DynamicDrawUsage); aCol.setUsage(THREE.DynamicDrawUsage); aSize.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', aPos); geo.setAttribute('aColor', aCol); geo.setAttribute('aSize', aSize);
  const material = kit.own(glowPointsMaterial(additive));
  const points = new THREE.Points(geo, material);
  points.frustumCulled = false;
  points.raycast = noRaycast;
  trackViewport(points, material.uniforms.uViewH as { value: number });
  return { points, pos, col, size, material, commit: () => { aPos.needsUpdate = true; aCol.needsUpdate = true; aSize.needsUpdate = true; } };
}

export const tint = (c: THREE.ColorRepresentation, to: THREE.ColorRepresentation, k: number): THREE.Color =>
  new THREE.Color(c).lerp(new THREE.Color(to), k);
