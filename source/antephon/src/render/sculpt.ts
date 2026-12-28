import * as THREE from 'three';
import { surfaceNets } from '../world/nets';
import { vnoise } from '../world/sdf';

// Figures and creatures are sculpted from blended capsules and meshed like the world.
type P = [number, number, number];
type F = (x: number, y: number, z: number) => number;

const cap = (x: number, y: number, z: number, a: P, b: P, ra: number, rb: number) => {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2];
  const t = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz + 1e-6)));
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t);
};
const ell = (x: number, y: number, z: number, c: P, r: P) => { const q = Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]); return (q - 1) * Math.min(r[0], r[1], r[2]); };
const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);
const chain = (x: number, y: number, z: number, pts: P[], rs: number[], k: number) => { let d = 1e3; for (let i = 0; i + 1 < pts.length; i++) d = smin(d, cap(x, y, z, pts[i]!, pts[i + 1]!, rs[i]!, rs[i + 1]!), k); return d; };

interface Skin { base: number; deep: number; high: number; type: number; rough: number }
const BONE: Skin = { base: 0x9c8b7d, deep: 0x2c1614, high: 0xcfc4b8, type: 5, rough: 0.6 };
const SALTSKIN: Skin = { base: 0x937f78, deep: 0x33201f, high: 0xc9beb9, type: 5, rough: 0.62 };
const COAT: Skin = { base: 0x2b3038, deep: 0x0c0d10, high: 0x4b515a, type: 3, rough: 0.97 };
const VELLUM: Skin = { base: 0x5d5342, deep: 0x140c09, high: 0x9d9078, type: 6, rough: 0.94 };
const GLOVE: Skin = { base: 0x6a5648, deep: 0x17100c, high: 0x8f7f6c, type: 6, rough: 0.6 };

function sculpt(f: F, b: [P, P], v: number, skin: Skin): THREE.BufferGeometry {
  const n = [0, 1, 2].map((i) => Math.ceil((b[1][i]! - b[0][i]!) / v));
  const m = surfaceNets(f, b[0][0], b[0][1], b[0][2], n[0]!, n[1]!, n[2]!, v, false)!;
  const c = m.pos.length / 3, col = new Float32Array(c * 3), bake = new Uint8Array(c * 4), pm = new Uint8Array(c * 4);
  const cb = new THREE.Color(skin.base), cd = new THREE.Color(skin.deep), ch = new THREE.Color(skin.high), t = new THREE.Color();
  for (let i = 0; i < c; i++) {
    const x = m.pos[i * 3]!, y = m.pos[i * 3 + 1]!, z = m.pos[i * 3 + 2]!, nx = m.nor[i * 3]!, ny = m.nor[i * 3 + 1]!, nz = m.nor[i * 3 + 2]!;
    let occ = 0, w = 1; for (let k = 1; k <= 4; k++) { const h = v * 1.6 * k; occ += Math.max(0, h - Math.max(0, f(x + nx * h, y + ny * h, z + nz * h))) * w; w *= 0.7; }
    const ao = Math.max(0, 1 - (occ / v) * 0.13), curve = f(x - nx * v * 2, y - ny * v * 2, z - nz * v * 2) + v * 2;
    t.copy(cd).lerp(cb, Math.min(1, ao * 1.15)).lerp(ch, Math.max(0, Math.min(1, (curve / v) * 0.5)) * ao);
    col.set([t.r, t.g, t.b], i * 3); bake[i * 4 + 3] = ao * 255; pm.set([skin.rough * 255, 0, 0, (skin.type / 10) * 255], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('bake', new THREE.BufferAttribute(bake, 4, true)); g.setAttribute('pm', new THREE.BufferAttribute(pm, 4, true)); g.setIndex(new THREE.BufferAttribute(m.idx, 1));
  g.computeBoundingSphere(); return g;
}

/** A face with the features worn off it and the mouth left open. Origin at the skull centre, facing −z. */
function head(x: number, y: number, z: number, gape = 1): number {
  let d = ell(x, y, z, [0, 0.03, 0.01], [0.082, 0.105, 0.1]);
  d = smin(d, ell(x, y, z, [0, -0.07 - gape * 0.015, -0.03], [0.05, 0.05 + gape * 0.012, 0.055]), 0.05);
  d = smin(d, cap(x, y, z, [0, 0.03, -0.09], [0, -0.012, -0.108], 0.012, 0.017), 0.03);
  d = smax(d, -ell(x, y, z, [0, -0.072 - gape * 0.02, -0.09], [0.024, 0.02 + gape * 0.026, 0.055]), 0.014);
  d = smax(d, -Math.min(ell(x, y, z, [0.034, 0.032, -0.098], [0.021, 0.013, 0.026]), ell(x, y, z, [-0.034, 0.032, -0.098], [0.021, 0.013, 0.026])), 0.018);
  return d;
}
const crust = (x: number, y: number, z: number, a: number) => (vnoise(x * 9, y * 9, z * 9) - 0.5) * a + (vnoise(x * 27, y * 27, z * 27) - 0.5) * a * 0.45;

export type Pose = 'kneel' | 'ears' | 'reach' | 'bow';
export function congregant(pose: Pose): THREE.BufferGeometry {
  const kneel = pose === 'kneel', by = kneel ? 1.16 : pose === 'bow' ? 1.42 : 1.6, bz = kneel ? -0.04 : pose === 'bow' ? -0.24 : pose === 'reach' ? -0.14 : 0;
  const sh: P = [0.19, by - 0.23, bz + 0.09];
  const el: P = kneel ? [0.25, 0.72, -0.12] : pose === 'ears' ? [0.36, by - 0.2, -0.08] : pose === 'reach' ? [0.22, by - 0.32, -0.4] : [0.24, 0.95, -0.02];
  const ha: P = kneel ? [0.03, 0.86, -0.3] : pose === 'ears' ? [0.115, by + 0.01, -0.02] : pose === 'reach' ? [0.13, by - 0.12, -0.78] : [0.1, 0.72, -0.26];
  const f: F = (x, y, z) => {
    const ax = Math.abs(x), fold = Math.sin(Math.atan2(x, z) * 9 + y * 2.2) * 0.022 * Math.max(0, 1 - y);
    let d = kneel
      ? smin(cap(x, y, z, [0, 0.17, 0.12], [0, 0.5, 0.12], 0.27, 0.2), cap(x, y, z, [0, 0.13, -0.12], [0, 0.12, 0.35], 0.2, 0.16), 0.14)
      : cap(x, y, z, [0, 0.12, 0.04], [0, 0.85, 0.05], 0.27, 0.165);
    d += fold;
    d = smin(d, cap(x, y, z, [0, kneel ? 0.5 : 0.85, 0.08], [0, by - 0.3, bz + 0.09], 0.17, 0.165), 0.1);
    d = smin(d, cap(ax, y, z, [0.02, by - 0.22, bz + 0.08], sh, 0.09, 0.07), 0.07);
    d = smin(d, chain(ax, y, z, [sh, el, ha], [0.07, 0.052, 0.034], 0.03), 0.04);
    d = smin(d, cap(ax, y, z, ha, [ha[0] * 0.8, ha[1] + (pose === 'reach' ? 0.03 : 0.09), ha[2] - (pose === 'reach' ? 0.12 : 0.01)], 0.032, 0.014), 0.03);
    d = smin(d, cap(x, y, z, [0, by - 0.2, bz + 0.07], [0, by - 0.05, bz + 0.03], 0.058, 0.052), 0.05);
    // Hood, thrown back by the angle of the face, and the face.
    const hood = smax(ell(x, y, z, [0, by + 0.03, bz + 0.03], [0.145, 0.185, 0.165]), -ell(x, y, z, [0, by - 0.01, bz - 0.1], [0.098, 0.15, 0.13]), 0.035);
    d = smin(d, hood, 0.03);
    d = Math.min(d, head(x, y - by, z - bz - 0.02, 1.7));
    // Salt has run down them and set.
    const drip = Math.pow(Math.max(0, vnoise(x * 14, y * 1.4, z * 14) - 0.55), 1) * 0.09;
    return d - drip + crust(x, y, z, 0.03);
  };
  return sculpt(f, [[-0.48, -0.06, pose === 'reach' ? -1.02 : -0.55], [0.48, by + 0.26, 0.62]], 0.029, SALTSKIN);
}

export function maud(): THREE.BufferGeometry {
  const f: F = (x, y, z) => {
    const ax = Math.abs(x);
    let d = cap(ax, y, z, [0.09, 0.06, 0], [0.09, 0.5, 0.01], 0.06, 0.07); d = smin(d, cap(ax, y, z, [0.09, 0.03, 0.02], [0.095, 0.03, -0.13], 0.045, 0.04), 0.03);
    d = smin(d, cap(x, y, z, [0, 0.52, 0.01], [0, 1.0, 0], 0.21, 0.15) + Math.sin(Math.atan2(x, z) * 7) * 0.012, 0.05);
    d = smin(d, cap(x, y, z, [0, 1.0, 0], [0, 1.3, 0.01], 0.15, 0.15), 0.08); d = smin(d, cap(ax, y, z, [0, 1.36, 0.02], [0.17, 1.33, 0.02], 0.08, 0.065), 0.05);
    d = smin(d, chain(x, y, z, [[-0.18, 1.33, 0.02], [-0.24, 1.06, 0], [-0.22, 0.98, -0.26]], [0.06, 0.05, 0.04], 0.03), 0.03);
    d = smin(d, chain(x, y, z, [[0.18, 1.33, 0.02], [0.25, 1.06, 0.04], [0.24, 0.8, -0.06]], [0.06, 0.05, 0.04], 0.03), 0.03);
    d = smin(d, cap(x, y, z, [0, 1.4, 0.02], [0, 1.52, 0.01], 0.05, 0.05), 0.04); d = Math.min(d, head(x, y - 1.6, z, 0));
    d = smin(d, ell(x, y, z, [0, 1.67, 0.015], [0.1, 0.07, 0.115]), 0.02);
    return d + crust(x, y, z, 0.008);
  };
  return sculpt(f, [[-0.4, -0.04, -0.38], [0.4, 1.82, 0.3]], 0.026, COAT);
}

// ---------------------------------------------------------------- The Toll
/** Ribcage grown shut into a bell. Origin at the mouth, crown up. */
export function tollBell(): THREE.BufferGeometry {
  const R = (t: number) => 0.3 + 0.13 * Math.sin(Math.min(1, t * 1.15) * 2.6) + 0.27 * Math.pow(1 - t, 2.6) - 0.24 * Math.pow(t, 7);
  const f: F = (x, y, z) => {
    const t = Math.max(0, Math.min(1, y / 1.22)), r = Math.hypot(x, z), a = Math.atan2(x, -z); // a = 0 at the sternum
    let shell = Math.abs(r - R(t)) - 0.03 - 0.03 * Math.pow(1 - t, 6);
    shell = Math.max(shell, -y, y - 1.24);
    // Slots between ribs, slanting down from the spine; the sternum and spine stay whole.
    const slant = y + Math.cos(a) * 0.09, band = Math.sin(slant * 27);
    const cut = Math.max(-(band * 0.05 + 0.02), Math.max(0.13 - y, y - 1.03), 0.17 - Math.abs(Math.sin(a)));
    let d = smax(shell, -cut, 0.02);
    for (let i = 0; i < 9; i++) d = smin(d, ell(x, y, z, [0, 0.22 + i * 0.125, R((0.22 + i * 0.125) / 1.22) + 0.03], [0.05, 0.042, 0.075]), 0.035); // vertebrae
    d = smin(d, ell(x, y, z, [0, 1.2, 0.02], [0.25, 0.14, 0.25]), 0.1);
    const ax = Math.abs(x), az = Math.abs(z);
    d = smin(d, cap(ax, y, az, [0.1, 1.16, 0.1], [0.36, 1.1, 0.3], 0.13, 0.1), 0.09); // four shoulders
    d = smin(d, chain(x, y, z, [[0, 1.26, 0], [0.05, 1.42, 0.05], [-0.02, 1.52, 0.16]], [0.07, 0.05, 0.02], 0.04), 0.08); // what was a neck
    return d + crust(x, y, z, 0.022);
  };
  return sculpt(f, [[-0.75, -0.08, -0.75], [0.75, 1.62, 0.75]], 0.03, BONE);
}
/** The clapper: someone upside down, bound. Origin where the feet are tied to the crown. */
export function tollClapper(): THREE.BufferGeometry {
  const f: F = (x, y, z) => {
    const ax = Math.abs(x);
    let d = cap(ax, y, z, [0.03, 0.02, 0.05], [0.055, -0.2, -0.16], 0.042, 0.06);            // shins, folded
    d = smin(d, cap(ax, y, z, [0.055, -0.2, -0.16], [0.075, -0.4, 0.05], 0.066, 0.092), 0.04); // thighs
    d = smin(d, cap(x, y, z, [0, -0.42, 0.06], [0, -0.92, 0.02], 0.135, 0.155) + Math.sin(Math.atan2(x, z) * 8 + y * 5) * 0.009, 0.07);
    d = smin(d, cap(ax, y, z, [0.05, -0.95, 0.02], [0.155, -0.93, 0.01], 0.07, 0.06), 0.05);
    d = smin(d, chain(ax, y, z, [[0.16, -0.95, 0], [0.2, -1.2, -0.05], [0.13, -1.45, -0.03]], [0.052, 0.038, 0.024], 0.03), 0.03); // arms hang past the head
    for (const q of [-0.02, 0, 0.02]) d = smin(d, cap(ax, y, z, [0.13 + q, -1.47, -0.03], [0.125 + q * 1.7, -1.58, -0.035], 0.017, 0.013), 0.014);
    d = smin(d, cap(x, y, z, [0, -0.98, 0.02], [0, -1.1, 0.01], 0.05, 0.045), 0.04);
    d = Math.min(d, head(x, -(y + 1.2), z, 2.4));
    for (const ry of [-0.1, -0.52, -0.62, -0.78]) { const r = Math.hypot(x, z - 0.03) - (ry < -0.3 ? 0.165 : 0.1); d = Math.min(d, Math.hypot(r, y - ry - x * 0.2) - 0.013); }
    return d + crust(x, y, z, 0.01);
  };
  return sculpt(f, [[-0.3, -1.64, -0.32], [0.3, 0.1, 0.3]], 0.02, { base: 0xa39a90, deep: 0x2a2220, high: 0xd8ccba, type: 5, rough: 0.8 });
}
/** Limbs run along −y from the origin. */
export function tollUpper(L: number): THREE.BufferGeometry {
  return sculpt((x, y, z) => {
    let d = chain(x, y, z, [[0, 0, 0], [0.02, -L * 0.35, 0.01], [0, -L, 0]], [0.1, 0.062, 0.05], 0.05);
    d = smin(d, ell(x, y, z, [0, -L, 0.012], [0.062, 0.075, 0.07]), 0.04);
    return d + Math.sin(Math.atan2(x, z) * 5 + y * 3) * 0.006 + crust(x, y, z, 0.02);
  }, [[-0.18, -L - 0.14, -0.18], [0.18, 0.14, 0.18]], 0.024, BONE);
}
export function tollFore(L: number): THREE.BufferGeometry {
  return sculpt((x, y, z) => {
    let d = smin(cap(x, y, z, [0.02, 0, 0], [0.016, -L, 0], 0.05, 0.026), cap(x, y, z, [-0.024, 0, 0.01], [-0.018, -L, 0.004], 0.045, 0.022), 0.012); // two bones, showing
    d = smin(d, cap(x, y, z, [0, -0.05, 0], [0, -L * 0.42, 0.012], 0.055, 0.03), 0.04);
    return d + crust(x, y, z, 0.016);
  }, [[-0.13, -L - 0.08, -0.13], [0.13, 0.1, 0.13]], 0.021, BONE);
}
export function tollHand(): THREE.BufferGeometry {
  return sculpt((x, y, z) => {
    let d = ell(x, y, z, [0, -0.02, -0.02], [0.06, 0.035, 0.07]);
    d = smin(d, cap(x, y, z, [0, 0.06, 0.01], [0, 0, 0], 0.03, 0.036), 0.03);
    const F5: [number, number][] = [[-1.5, 0.17], [-0.62, 0.27], [-0.18, 0.31], [0.25, 0.29], [0.7, 0.24]];
    for (const [a, l] of F5) {
      const sx = Math.sin(a), sz = -Math.cos(a);
      d = smin(d, chain(x, y, z, [[sx * 0.05, -0.02, sz * 0.05], [sx * l * 0.55, 0.035, sz * l * 0.55], [sx * l * 0.85, -0.02, sz * l * 0.85], [sx * l, -0.055, sz * l]], [0.022, 0.017, 0.014, 0.008], 0.008), 0.018);
    }
    return d + crust(x, y, z, 0.007);
  }, [[-0.34, -0.09, -0.36], [0.28, 0.12, 0.12]], 0.0155, BONE);
}

// ---------------------------------------------------------------- The Precentor
export function precentorRobe(): THREE.BufferGeometry {
  return sculpt((x, y, z) => {
    const a = Math.atan2(x, z), t = Math.max(0, Math.min(1, (y - 0.2) / 1.75));
    const r = 0.17 + 0.3 * Math.pow(1 - t, 1.5) + 0.05 * Math.sin(t * 3) + Math.sin(a * 11 + y * 1.5) * 0.028 * (1 - t * 0.6);
    let d = Math.abs(Math.hypot(x, z * 1.15) - r) - 0.03;
    d = Math.max(d, 0.2 + vnoise(Math.sin(a) * 4, 3, Math.cos(a) * 4) * 0.42 - y, y - 1.95);
    d = smax(d, -(Math.max(Math.abs(x) - 0.035 - (1 - t) * 0.13, z) ), 0.02); // open down the front: there is nobody in it
    d = smin(d, cap(Math.abs(x), y, z, [0.1, 1.84, 0], [0.33, 1.72, 0.02], 0.1, 0.075), 0.06);
    d = smin(d, chain(Math.abs(x), y, z, [[0.33, 1.72, 0.02], [0.42, 1.25, -0.05], [0.3, 0.98, -0.25]], [0.075, 0.085, 0.11], 0.04), 0.03);
    const ruff = Math.max(Math.abs(y - 1.95 - Math.sin(a * 14) * 0.03) - 0.018, Math.hypot(x, z) - 0.32, 0.1 - Math.hypot(x, z)); // pleated ruff
    return Math.min(d, ruff) + crust(x, y, z, 0.01);
  }, [[-0.62, 0.1, -0.6], [0.62, 2.12, 0.6]], 0.029, VELLUM);
}
/** One throat, open at the top. Origin at the root, along +y, length 1. */
export function throat(): THREE.BufferGeometry {
  return sculpt((x, y, z) => {
    let d = cap(x, y, z, [0, 0, 0], [0, 0.72, 0], 0.052, 0.043) + Math.sin(y * 62) * 0.004;
    d = smin(d, ell(x, y, z, [0, 0.86, -0.005], [0.072, 0.1, 0.075]), 0.05);
    d = smin(d, ell(x, y, z, [0, 0.9, -0.055], [0.05, 0.062, 0.04]), 0.02);
    d = smax(d, -ell(x, y, z, [0, 0.9, -0.085], [0.034, 0.05, 0.06]), 0.012);
    return d + crust(x, y, z, 0.007);
  }, [[-0.12, -0.07, -0.15], [0.12, 1.02, 0.12]], 0.0165, { ...BONE, base: 0xa98373, deep: 0x2a0b0c });
}

// ---------------------------------------------------------------- Maud's hands
/** A gloved fist round a bar along z… the grip axis is x. Origin at the grip. */
export function fist(): THREE.BufferGeometry {
  return sculpt((x, y, z) => {
    let d = ell(x, y, z, [0, -0.006, 0.034], [0.043, 0.024, 0.036]);
    for (let i = 0; i < 4; i++) { const px = -0.0315 + i * 0.021, l = [0.9, 1, 1.02, 0.94][i]!; d = smin(d, chain(x, y, z, [[px, 0.012, 0.048], [px * 1.02, 0.031 * l, 0.012], [px, 0.02, -0.022 * l], [px * 0.96, -0.014, -0.02]], [0.0105, 0.0108, 0.0096, 0.0088], 0.003), 0.0035); }
    d = smin(d, chain(x, y, z, [[0.04, -0.014, 0.046], [0.05, 0.0, 0.012], [0.03, 0.006, -0.026]], [0.013, 0.0112, 0.01], 0.004), 0.007);
    d = smin(d, cap(x, y, z, [0.002, -0.012, 0.062], [0.003, -0.034, 0.15], 0.0235, 0.026), 0.018);
    const cuff = cap(x, y, z, [0.003, -0.03, 0.128], [0.003, -0.052, 0.21], 0.032, 0.041); d = Math.min(d, cuff + Math.sin(z * 260) * 0.0007);
    d = Math.min(d, cap(x, y, z, [0.003, -0.047, 0.19], [0.003, -0.1, 0.4], 0.037, 0.05) + Math.sin(Math.atan2(x, y + 0.06) * 6 + z * 30) * 0.0016);
    return d + (vnoise(x * 80, y * 80, z * 80) - 0.5) * 0.0026;
  }, [[-0.075, -0.17, -0.045], [0.075, 0.055, 0.42]], 0.0042, GLOVE);
}
