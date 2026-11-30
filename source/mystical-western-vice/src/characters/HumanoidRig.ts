import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * Shared character geometry. Every part's UVs point at one texel of a
 * per-character palette strip, so all characters share these buffers and a
 * re-skin is a handful of texel writes. Optional parts (hats, coats, beard…)
 * are always present in the mesh and switched with palette alpha + alphaTest.
 */
export const PALETTE_WIDTH = 32;

export const SLOT = {
  skin: 0, jacket: 1, shirt: 2, pants: 3, shoes: 4, hair: 5, metal: 6, trim: 7,
  visor: 8, shades: 9, knuckles: 10, hatCowboy: 11, hatBowler: 12, hatCap: 13, hatHood: 14,
  coatLower: 15, vest: 16, poncho: 17, bandana: 18, badge: 19, longHair: 20, beard: 21, skirt: 22,
  gunMetal: 23, gunWood: 24, gunGlow: 25,
} as const;

export type SlotName = keyof typeof SLOT;

export interface RigGeometry {
  pelvis: THREE.BufferGeometry;
  torso: THREE.BufferGeometry;
  head: THREE.BufferGeometry;
  upperArm: THREE.BufferGeometry;
  foreArm: THREE.BufferGeometry;
  thigh: THREE.BufferGeometry;
  shin: THREE.BufferGeometry;
  tail: THREE.BufferGeometry;
  pistol: THREE.BufferGeometry;
  rifle: THREE.BufferGeometry;
  shotgun: THREE.BufferGeometry;
}

/** Modelled hip height before the root scale (0.88 · look.height) is applied. */
export const HIP_HEIGHT = 0.98;
export const TAIL_LENGTH = 0.56;

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

/** Bakes a transform into `geo`, strips it to position/normal and points its UVs at a palette slot. */
function part(geo: THREE.BufferGeometry, slot: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  _q.setFromEuler(_e.set(rx, ry, rz));
  g.applyMatrix4(_m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz)));
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
  const n = g.attributes.position.count;
  const uv = new Float32Array(n * 2);
  const u = (slot + 0.5) / PALETTE_WIDTH;
  for (let i = 0; i < n; i++) { uv[i * 2] = u; uv[i * 2 + 1] = 0.5; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts)!;
  parts.forEach((g) => g.dispose());
  return merged;
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt: number, rb: number, h: number, seg = 8, open = false, t0 = 0, tl = Math.PI * 2) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open, t0, tl);
const ball = (r: number, w = 10, h = 8) => new THREE.SphereGeometry(r, w, h);
const cap = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 3, 8);

function buildPelvis(): THREE.BufferGeometry {
  const S = SLOT;
  return merge([
    part(cyl(0.2, 0.19, 0.22, 8), S.pants, 0, 0, 0, 1, 1, 0.66),
    part(box(0.42, 0.045, 0.27), S.metal, 0, 0.1, 0),
    part(box(0.07, 0.06, 0.02), S.shirt, 0, 0.1, 0.14),
    part(box(0.07, 0.17, 0.11), S.shoes, -0.215, -0.02, 0.01),
    // Duster waist: wraps the hips, open at the front.
    part(cyl(0.225, 0.26, 0.3, 10, true, 0.45, Math.PI * 2 - 0.9), S.coatLower, 0, -0.06, 0, 1, 1, 0.72),
    part(cyl(0.2, 0.36, 0.58, 10, true), S.skirt, 0, -0.3, 0, 1, 1, 0.8),
  ]);
}

function buildTorso(): THREE.BufferGeometry {
  const S = SLOT;
  const gap = 0.3;
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.045 : 0.02;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) star.moveTo(Math.cos(a) * r, Math.sin(a) * r); else star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  star.closePath();
  return merge([
    part(cyl(0.255, 0.19, 0.6, 10), S.shirt, 0, 0.31, 0, 1, 1, 0.56),
    // Open jacket shell + shoulder yoke.
    part(cyl(0.275, 0.21, 0.62, 12, true, gap, Math.PI * 2 - gap * 2), S.jacket, 0, 0.32, 0, 1, 1, 0.6),
    part(ball(0.3, 10, 6), S.jacket, 0, 0.6, -0.005, 1, 0.2, 0.56),
    part(ball(0.085, 8, 6), S.jacket, 0.3, 0.6, 0),
    part(ball(0.085, 8, 6), S.jacket, -0.3, 0.6, 0),
    part(box(0.02, 0.56, 0.02), S.trim, 0.07, 0.32, 0.148),
    part(box(0.02, 0.56, 0.02), S.trim, -0.07, 0.32, 0.148),
    part(cyl(0.06, 0.07, 0.12, 8), S.skin, 0, 0.69, 0),
    part(cyl(0.285, 0.225, 0.5, 12, true, 0.5, Math.PI * 2 - 1), S.vest, 0, 0.34, 0, 1, 1, 0.62),
    part(cyl(0.1, 0.5, 0.56, 4, true), S.poncho, 0, 0.42, 0, 1, 1, 0.66, 0, Math.PI / 4),
    part(cyl(0.085, 0.1, 0.07, 8), S.bandana, 0, 0.665, 0),
    part(new THREE.ConeGeometry(0.1, 0.15, 3), S.bandana, 0, 0.575, 0.135, 1, 1, 0.25, Math.PI, 0, 0),
    part(new THREE.ExtrudeGeometry(star, { depth: 0.012, bevelEnabled: false }), S.badge, 0.13, 0.47, 0.158),
  ]);
}

function buildHead(): THREE.BufferGeometry {
  const S = SLOT;
  const hoodGap = 1.5;
  return merge([
    part(ball(0.15, 12, 10), S.skin, 0, 0, 0, 0.94, 1.08, 1),
    part(box(0.035, 0.05, 0.04), S.skin, 0, -0.02, 0.15),
    part(box(0.2, 0.07, 0.12), S.skin, 0, -0.105, 0.035),
    part(new THREE.SphereGeometry(0.158, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), S.hair, 0, 0.02, -0.012),
    part(new THREE.SphereGeometry(0.165, 10, 6, Math.PI + 0.2, Math.PI - 0.4, Math.PI * 0.3, Math.PI * 0.5), S.longHair, 0, -0.03, -0.01, 1.02, 1.5, 1),
    part(ball(0.1, 8, 6), S.beard, 0, -0.11, 0.07, 1.05, 0.8, 0.75),
    part(box(0.26, 0.05, 0.06), S.visor, 0, 0.02, 0.135),
    part(box(0.27, 0.055, 0.06), S.shades, 0, 0.025, 0.14),
    // Cowboy hat: wide brim with rolled sides, pinched crown, band.
    part(cyl(0.3, 0.3, 0.018, 16), S.hatCowboy, 0, 0.1, 0, 1, 1, 1.18),
    part(box(0.05, 0.03, 0.5), S.hatCowboy, 0.285, 0.115, 0, 1, 1, 1, 0, 0, 0.5),
    part(box(0.05, 0.03, 0.5), S.hatCowboy, -0.285, 0.115, 0, 1, 1, 1, 0, 0, -0.5),
    part(cyl(0.105, 0.15, 0.17, 10), S.hatCowboy, 0, 0.19, 0, 0.9, 1, 1.15),
    part(box(0.05, 0.03, 0.24), S.hatCowboy, 0, 0.275, 0.01),
    part(cyl(0.153, 0.156, 0.035, 10), S.metal, 0, 0.125, 0, 0.9, 1, 1.15),
    part(new THREE.SphereGeometry(0.165, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), S.hatBowler, 0, 0.07, 0, 1, 1.05, 1.05),
    part(cyl(0.215, 0.22, 0.02, 14), S.hatBowler, 0, 0.075, 0),
    part(new THREE.SphereGeometry(0.163, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), S.hatCap, 0, 0.045, 0, 1, 0.85, 1.04),
    part(box(0.2, 0.015, 0.14), S.hatCap, 0, 0.06, 0.2, 1, 1, 1, 0.12),
    part(new THREE.SphereGeometry(0.19, 12, 8, Math.PI / 2 + hoodGap / 2, Math.PI * 2 - hoodGap, 0, Math.PI * 0.8), S.hatHood, 0, 0.0, -0.02, 1, 1.12, 1.05),
  ]);
}

function buildUpperArm(): THREE.BufferGeometry {
  return merge([part(cap(0.072, 0.24), SLOT.jacket, 0, -0.17, 0)]);
}

function buildForeArm(): THREE.BufferGeometry {
  const S = SLOT;
  return merge([
    part(cap(0.062, 0.22), S.jacket, 0, -0.15, 0),
    part(cyl(0.066, 0.066, 0.03, 8), S.shirt, 0, -0.285, 0),
    part(box(0.075, 0.11, 0.09), S.skin, 0, -0.35, 0.005),
    part(box(0.03, 0.05, 0.03), S.skin, 0, -0.335, 0.055),
    part(box(0.1, 0.05, 0.1), S.knuckles, 0, -0.39, 0.02),
  ]);
}

function buildThigh(): THREE.BufferGeometry {
  return merge([part(cap(0.095, 0.32), SLOT.pants, 0, -0.22, 0)]);
}

function buildShin(): THREE.BufferGeometry {
  const S = SLOT;
  return merge([
    part(cap(0.078, 0.3), S.pants, 0, -0.2, 0),
    part(cyl(0.092, 0.084, 0.24, 8), S.shoes, 0, -0.33, 0),
    part(box(0.115, 0.075, 0.2), S.shoes, 0, -0.445, 0.05),
    part(cyl(0.057, 0.05, 0.075, 8), S.shoes, 0, -0.445, 0.15, 1, 1, 1.2),
    part(box(0.09, 0.035, 0.08), S.shoes, 0, -0.485, -0.05),
  ]);
}

function buildTail(): THREE.BufferGeometry {
  return merge([part(box(0.2, TAIL_LENGTH, 0.022), SLOT.coatLower, 0, -TAIL_LENGTH / 2, 0)]);
}

function buildPistol(): THREE.BufferGeometry {
  const S = SLOT;
  return merge([
    part(box(0.05, 0.075, 0.13), S.gunMetal, 0, 0, 0.04),
    part(cyl(0.017, 0.017, 0.19, 6), S.gunMetal, 0, 0.018, 0.18, 1, 1, 1, Math.PI / 2),
    part(cyl(0.034, 0.034, 0.07, 8), S.gunMetal, 0, 0.005, 0.055, 1, 1, 1, Math.PI / 2),
    part(box(0.045, 0.13, 0.055), S.gunWood, 0, -0.085, -0.01, 1, 1, 1, 0.3),
    part(box(0.012, 0.016, 0.16), S.gunGlow, 0, 0.045, 0.17),
  ]);
}

function buildRifle(): THREE.BufferGeometry {
  const S = SLOT;
  return merge([
    part(box(0.06, 0.1, 0.36), S.gunMetal, 0, 0, 0.16),
    part(cyl(0.018, 0.018, 0.36, 6), S.gunMetal, 0, 0.02, 0.46, 1, 1, 1, Math.PI / 2),
    part(cyl(0.014, 0.014, 0.3, 6), S.gunMetal, 0, -0.015, 0.43, 1, 1, 1, Math.PI / 2),
    part(box(0.05, 0.16, 0.07), S.gunMetal, 0, -0.12, 0.16, 1, 1, 1, 0.15),
    part(box(0.05, 0.11, 0.26), S.gunWood, 0, -0.03, -0.14, 1, 1, 1, -0.12),
    part(box(0.055, 0.06, 0.2), S.gunWood, 0, -0.03, 0.4),
    part(box(0.015, 0.02, 0.44), S.gunGlow, 0, 0.062, 0.24),
  ]);
}

function buildShotgun(): THREE.BufferGeometry {
  const S = SLOT;
  return merge([
    part(box(0.07, 0.085, 0.2), S.gunMetal, 0, 0, 0.08),
    part(cyl(0.021, 0.021, 0.52, 6), S.gunMetal, 0.022, 0.012, 0.44, 1, 1, 1, Math.PI / 2),
    part(cyl(0.021, 0.021, 0.52, 6), S.gunMetal, -0.022, 0.012, 0.44, 1, 1, 1, Math.PI / 2),
    part(box(0.055, 0.1, 0.3), S.gunWood, 0, -0.035, -0.16, 1, 1, 1, -0.16),
    part(box(0.075, 0.05, 0.22), S.gunWood, 0, -0.03, 0.34),
    part(box(0.012, 0.014, 0.3), S.gunGlow, 0, 0.04, 0.4),
  ]);
}

let cache: RigGeometry | null = null;

export function rigGeometry(): RigGeometry {
  cache ??= {
    pelvis: buildPelvis(),
    torso: buildTorso(),
    head: buildHead(),
    upperArm: buildUpperArm(),
    foreArm: buildForeArm(),
    thigh: buildThigh(),
    shin: buildShin(),
    tail: buildTail(),
    pistol: buildPistol(),
    rifle: buildRifle(),
    shotgun: buildShotgun(),
  };
  return cache;
}
