import { clamp, lerp, smoothstep } from '../core/math';
import { cone, smax, smin, type Sdf } from '../core/sdf';
import { meshField, type Mesh } from '../core/surface-nets';
import { SPECS, type ArchName, type ToothSpec } from './anatomy';

type Cusp = readonly [x: number, z: number, h: number, sx: number, sz: number];

/** Cusps as fractions of crown width and depth; heights are relative to the crown top, in cm. */
const CUSPS: Record<string, Cusp[]> = {
  upperPremolar: [[0, 0.25, 0, 0.42, 0.24], [-0.04, -0.27, -0.07, 0.4, 0.24]],
  lowerPremolar: [[0, 0.2, 0, 0.42, 0.28], [-0.05, -0.32, -0.2, 0.36, 0.2]],
  upperMolar: [[0.24, 0.27, 0, 0.27, 0.25], [-0.24, 0.26, -0.03, 0.26, 0.24], [0.17, -0.25, 0.01, 0.32, 0.27], [-0.3, -0.28, -0.08, 0.22, 0.22]],
  lowerMolar: [[0.27, 0.26, -0.01, 0.24, 0.24], [-0.05, 0.29, -0.02, 0.22, 0.22], [-0.34, 0.16, -0.09, 0.18, 0.22], [0.24, -0.26, 0, 0.27, 0.24], [-0.24, -0.27, -0.02, 0.27, 0.24]],
};

/** Height of the biting surface plus how close a point is to a fissure (0..1). */
function occlusal(spec: ToothSpec, arch: ArchName, x: number, z: number): { top: number; groove: number } {
  if (spec.kind === 'incisor') return { top: spec.h - 0.3 * x * x * (1.4 / spec.w), groove: 0 };
  if (spec.kind === 'canine') return { top: spec.h - 0.62 * (Math.sqrt(x * x + 0.006) - 0.07), groove: 0 };
  const list = CUSPS[`${arch}${spec.kind === 'molar' ? 'Molar' : 'Premolar'}`] ?? [];
  const relief = spec.kind === 'molar' ? 0.3 : 0.28;
  const floor = spec.h - relief - 0.1;
  let best = -9, second = -9;
  for (const [cx, cz, h, sx, sz] of list) {
    const u = (x / spec.w - cx) / sx, v = (z / spec.d - cz) / sz;
    const value = (relief + 0.1 + h) * Math.exp(-(u * u + v * v) * 0.62);
    if (value > best) { second = best; best = value; } else if (value > second) second = value;
  }
  const near = best - second;
  const central = 1 - smoothstep(0.3, 0.5, Math.max(Math.abs(x) / spec.w, Math.abs(z) / spec.d));
  const groove = Math.exp(-((near / 0.035) ** 2)) * central;
  return { top: floor + smax(best, second, 0.05) - groove * 0.055, groove };
}

const curve = (keys: readonly (readonly [number, number])[], t: number): number => {
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (t <= b[0]) return lerp(a[1], b[1], smoothstep(a[0], b[0], t));
  }
  return keys[keys.length - 1][1];
};

export function toothSdf(spec: ToothSpec, arch: ArchName): Sdf {
  const { w, d, h, r } = spec;
  const front = spec.kind === 'incisor' || spec.kind === 'canine';
  const kx = front ? [[0, 0.36], [0.7, 0.5], [1, 0.47]] as const : spec.kind === 'premolar' ? [[0, 0.36], [0.6, 0.5], [1, 0.44]] as const : [[0, 0.41], [0.55, 0.5], [1, 0.45]] as const;
  const canine = spec.kind === 'canine';
  const kz = front ? [[0, 0.45], [0.22, 0.5], [1, canine ? 0.2 : 0.12]] as const : [[0, 0.42], [0.42, 0.5], [1, 0.4]] as const;
  const power = spec.kind === 'molar' ? 3.1 : front ? 2.4 : 2.5;

  const spread = arch === 'upper'
    ? [[0.2, 0.2, 0.3, 0.3, 0.24], [-0.2, 0.2, -0.28, 0.28, 0.23], [0, -0.24, 0, -0.42, 0.26]]
    : [[0.23, 0, 0.27, 0, 0.27], [-0.23, 0, -0.29, 0, 0.26]];

  return (x, y, z) => {
    const t = clamp(y / h);
    let hx = curve(kx, t) * w, hz = curve(kz, t) * d;
    const cz = front ? lerp(0, d * 0.2, t * t) : arch === 'lower' ? -0.05 * d * t : 0;
    let body: number;
    if (spec.kind === 'molar') {
      const e = ((Math.abs(x) / hx) ** power + (Math.abs(z - cz) / hz) ** power) ** (1 / power);
      body = (e - 1) * Math.min(hx, hz);
      body = smax(body, -0.28 - y, 0.2);
      let roots = 9;
      for (const [ax, az, bx, bz, ra] of spread) {
        roots = Math.min(roots, cone(x, y, (arch === 'lower' ? z * 0.62 : z), ax * w, -0.12, az * d, bx * w, -r + 0.08, bz * d, ra * w, 0.075));
      }
      body = smin(body, roots, 0.16);
    } else {
      if (y < 0) {
        const taper = Math.sqrt(Math.max(0.0001, 1 - clamp(-y / r) ** 1.6));
        hx *= taper; hz *= taper;
      }
      hx = Math.max(hx, 0.04); hz = Math.max(hz, 0.04);
      const e = ((Math.abs(x) / hx) ** power + (Math.abs(z - cz) / hz) ** power) ** (1 / power);
      body = (e - 1) * Math.min(hx, hz);
      body = smax(body, -r - y, 0.05);
    }
    const lid = y - occlusal(spec, arch, x, z - (front ? cz : 0)).top;
    return smax(body, lid * 0.85, front ? 0.07 : 0.13);
  };
}

export interface ToothGeometryData extends Mesh {
  groove: Float32Array;
  /** Index count covering only the crown and the neck; the rest is root, usually hidden. */
  crownCount: number;
}

const cache = new Map<string, ToothGeometryData>();

/** Anatomy is modelled with the midline towards local +X; `mirror` gives the opposite side. */
export function toothGeometry(arch: ArchName, place: number, mirror = false): ToothGeometryData {
  const key = `${arch}${place}${mirror ? 'm' : ''}`;
  const hit = cache.get(key);
  if (hit) return hit;
  if (mirror) {
    const src = toothGeometry(arch, place);
    const flipped: ToothGeometryData = { ...src, positions: src.positions.slice(), normals: src.normals.slice(), index: src.index.slice() };
    for (let i = 0; i < flipped.positions.length; i += 3) { flipped.positions[i] *= -1; flipped.normals[i] *= -1; }
    for (let i = 0; i < flipped.index.length; i += 3) { const a = flipped.index[i]; flipped.index[i] = flipped.index[i + 1]; flipped.index[i + 1] = a; }
    cache.set(key, flipped);
    return flipped;
  }
  const spec = SPECS[arch][place - 1];
  const cell = spec.kind === 'molar' ? 0.046 : spec.kind === 'premolar' ? 0.042 : 0.038;
  const mx = spec.w * 0.62 + 0.08, mz = spec.d * 0.62 + 0.08;
  const mesh = meshField(toothSdf(spec, arch), { min: [-mx, -spec.r - 0.12, -mz], max: [mx, spec.h + 0.12, mz] }, cell);

  // Crown triangles first, so a draw range can skip the buried roots.
  const crown: number[] = [], root: number[] = [];
  const { index, positions } = mesh;
  for (let i = 0; i < index.length; i += 3) {
    const y = Math.max(positions[index[i] * 3 + 1], positions[index[i + 1] * 3 + 1], positions[index[i + 2] * 3 + 1]);
    (y > -0.3 ? crown : root).push(index[i], index[i + 1], index[i + 2]);
  }
  const n = positions.length / 3;
  const groove = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    if (positions[i * 3 + 1] > spec.h * 0.45 && mesh.normals[i * 3 + 1] > 0.2) {
      groove[i] = occlusal(spec, arch, positions[i * 3], positions[i * 3 + 2]).groove;
    }
  }
  const data = { positions, normals: mesh.normals, index: new Uint32Array([...crown, ...root]), groove, crownCount: crown.length };
  cache.set(key, data);
  return data;
}
