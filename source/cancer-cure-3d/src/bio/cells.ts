// Procedural cell library: every cell in the game is built here from code, no asset files.
// A cell is a translucent wet membrane around a visible nucleus and organelles; its whole
// life (stress, division, apoptosis, selection) is driven by the plain numbers in `state`.
import * as THREE from 'three';
import { organicMaterial, type OrganicMaterial } from './common.ts';
import { Rng, TAU, clamp01, damp, lerp, smooth, span } from '../core/util.ts';

export type CellKind = 'healthy' | 'cancer' | 'tcell' | 'nk' | 'macrophage' | 'dendritic' | 'rbc' | 'platelet' | 'fibroblast' | 'endothelial' | 'stem' | 'treg';

export interface CellOptions {
  kind: CellKind;
  /** Size unit in world units: the radius of a typical (epithelial) cell. Each kind applies its own
   *  biological size factor on top (a T cell is ~0.55 of it); `Cell.radius` reports the result. Default 1. */
  radius?: number;
  seed?: number;
  /** 0 low (instancing-friendly look, ~200 tris) .. 2 hero (inspectable close-up). Default 1. */
  detail?: 0 | 1 | 2;
}

export interface CellState {
  /** 1 healthy … 0 dead: desaturates, shrinks, blebs. */
  health: number;
  /** 0..1 mitosis progress: rounds up, elongates, pinches into two lobes (purely visual). */
  dividing: number;
  /** 0..1 apoptosis: membrane blebbing, nucleus condensing and fragmenting, fade. */
  apoptosis: number;
  /** 0..1 extra emissive highlight for hover/selection. */
  highlight: number;
  /** 0..1 "activated/alarmed" look (e.g. T cell engaged, cell under stress). */
  active: number;
  /** 0..1 fraction of surface markers shown (antigen/MHC studs, receptors) */
  markers: number;
}

export interface Cell {
  readonly kind: CellKind;
  readonly group: THREE.Group;
  readonly membrane: THREE.Mesh;
  readonly nucleus: THREE.Object3D | null;
  /** Actual membrane radius in world units (size unit × the kind's size factor). */
  readonly radius: number;
  state: CellState;
  /** Named attachment points in the cell's local space, on the surface (e.g. for docking a receptor or a T cell):
   *  returns a unit direction for index i, deterministic. Marker stud i sits at surfacePoint(i). */
  surfacePoint(i: number, out?: THREE.Vector3): THREE.Vector3;
  /** The same attachment point as a position on the current (shaped, dividing, shrinking) surface, in `group` space. */
  surfacePosition(i: number, out?: THREE.Vector3): THREE.Vector3;
  update(dt: number, time: number): void;
  dispose(): void;
}

/** Many cells in one or two draw calls, for tissue and crowds. */
export interface CellSwarm {
  readonly group: THREE.Group;
  readonly count: number;
  /** Instances stay hidden until they are first placed. `scale` 1 = the kind's natural size. */
  setTransform(i: number, pos: THREE.Vector3, scale: number, quat?: THREE.Quaternion): void;
  /** tint multiplies the base colour; a = 0 hides the instance (in a translucent swarm `a` is also the opacity). */
  setTint(i: number, color: THREE.ColorRepresentation, a?: number): void;
  getPosition(i: number, out: THREE.Vector3): THREE.Vector3;
  commit(): void;
  dispose(): void;
  /** The pickable instanced mesh (raycast gives instanceId). */
  readonly mesh: THREE.InstancedMesh;
  /** World-unit radius of an instance at scale 1. */
  readonly radius: number;
}

/** Canonical colours per kind so UI legends match the scene. */
export const CELL_COLORS: Record<CellKind, number> = {
  healthy: 0xf2b8a8, cancer: 0xb0285a, tcell: 0xbfe0ff, nk: 0x9fdccf, macrophage: 0xf3e6c4, dendritic: 0xc9b3f5,
  rbc: 0xb01020, platelet: 0xf0e2a0, fibroblast: 0xd9b98c, endothelial: 0xe8a0a8, stem: 0xffe0c8, treg: 0xf2c070,
};

// ───────────────────────────────────────────────────────────── kind table

interface KindCfg {
  /** Size relative to a typical epithelial cell. */
  scale: number;
  /** Ellipsoid stretch of the unit body. */
  shape: readonly [number, number, number];
  rim: number; inner: number; rimStr: number; innerStr: number;
  opacity: number; wobble: number; wScale: number; wSpeed: number; fine: number; rough: number; coat: number;
  /** Nucleus radius as a fraction of the body (0 = no nucleus). */
  nuc: number; nucColor: number; nucleoli: number; nucOffset: readonly [number, number, number];
  mito: number; er: boolean; granules: number; granuleColor: number;
  marker: number; stud: number; villi: boolean; polar: boolean; active: number;
}

const BASE: KindCfg = {
  scale: 1, shape: [1, 1, 1], rim: 0xffffff, inner: 0xffffff, rimStr: 0.55, innerStr: 0.14,
  opacity: 0.52, wobble: 0.035, wScale: 1.6, wSpeed: 0.2, fine: 0.25, rough: 0.36, coat: 0.5,
  nuc: 0.35, nucColor: 0x5a4a9c, nucleoli: 1, nucOffset: [0, 0, 0], mito: 6, er: false, granules: 0, granuleColor: 0x7a1420,
  marker: 0x8fd9b8, stud: 1, villi: false, polar: false, active: 0xffd0a8,
};

const KINDS: Record<CellKind, KindCfg> = {
  healthy: { ...BASE, rim: 0xffd9cc, inner: 0xff9a84, mito: 7, er: true },
  cancer: {
    ...BASE, rim: 0xff5f9a, inner: 0xff3a5a, rimStr: 0.75, innerStr: 0.32, opacity: 0.6, wobble: 0.09, wScale: 1.0, wSpeed: 0.3, fine: 0.45,
    rough: 0.46, coat: 0.3, nuc: 0.57, nucColor: 0x3a1c5c, nucleoli: 3, mito: 4, marker: 0xffa030, active: 0xff6a3a,
  },
  tcell: {
    ...BASE, scale: 0.55, rim: 0xe8f6ff, inner: 0x7fc8ff, rimStr: 0.6, innerStr: 0.16, opacity: 0.55, wobble: 0.05, wScale: 4.5, wSpeed: 0.5, fine: 0.8,
    nuc: 0.76, nucColor: 0x3c4f9e, mito: 0, marker: 0x40e0ff, villi: true, polar: true, active: 0xd8ffff,
  },
  treg: {
    ...BASE, scale: 0.55, rim: 0xffe2a8, inner: 0xffaa3a, rimStr: 0.6, innerStr: 0.16, opacity: 0.55, wobble: 0.05, wScale: 4.5, wSpeed: 0.5, fine: 0.8,
    nuc: 0.76, nucColor: 0x6a4a6e, mito: 0, marker: 0xffd24a, villi: true, polar: true, active: 0xfff0b0,
  },
  nk: {
    ...BASE, scale: 0.65, rim: 0xd8fff5, inner: 0x5fd0b8, rimStr: 0.6, innerStr: 0.16, opacity: 0.5, wobble: 0.05, wScale: 4.0, wSpeed: 0.5, fine: 0.7,
    nuc: 0.56, nucColor: 0x3c4f8e, nucOffset: [0.05, 0, -0.22], mito: 0, granules: 14, granuleColor: 0x7a1420, marker: 0x6ff0d0,
    villi: true, polar: true, active: 0xe0fff8,
  },
  macrophage: {
    ...BASE, scale: 1.4, rim: 0xfff6dc, inner: 0xffd890, opacity: 0.55, wobble: 0.13, wScale: 1.1, wSpeed: 0.35, fine: 0.4,
    nuc: 0.34, nucOffset: [0.14, 0.04, -0.1], mito: 6, er: true, granules: 12, granuleColor: 0xc9a25a, marker: 0xf5d58a, active: 0xffe9a0,
  },
  dendritic: {
    ...BASE, scale: 1.1, shape: [0.58, 0.58, 0.58], rim: 0xefe4ff, inner: 0xa98cf0, opacity: 0.62, wobble: 0.06, wScale: 2.2, wSpeed: 0.3,
    nuc: 0.5, nucColor: 0x45357f, mito: 4, marker: 0xd9b8ff, active: 0xf0e0ff,
  },
  rbc: {
    ...BASE, scale: 0.5, rim: 0xff5a4a, inner: 0xd8141e, rimStr: 0.45, innerStr: 0.2, opacity: 0.97, wobble: 0.025, wScale: 1.5, wSpeed: 0.3, fine: 0.1,
    rough: 0.22, coat: 0.9, nuc: 0, mito: 0, marker: 0xff8a7a, stud: 0.5, active: 0xff7060,
  },
  platelet: {
    ...BASE, scale: 0.2, shape: [1, 0.42, 0.85], rim: 0xfff8d0, inner: 0xe8c860, opacity: 0.9, wobble: 0.05, wScale: 2.0, wSpeed: 0.4,
    nuc: 0, mito: 0, marker: 0xffe9a0, stud: 0.6, active: 0xfff2b0,
  },
  fibroblast: {
    ...BASE, scale: 0.9, shape: [2.4, 0.5, 0.6], rim: 0xf5e2c4, inner: 0xe0a868, opacity: 0.6, wobble: 0.04, wScale: 1.8,
    nuc: 0.42, mito: 5, er: true, marker: 0xe8c89a, stud: 0.7, active: 0xffe0b0,
  },
  endothelial: {
    ...BASE, shape: [1.8, 0.2, 1.15], rim: 0xffd0d4, inner: 0xe87a88, opacity: 0.72, wobble: 0.02, wScale: 1.6,
    nuc: 0.45, nucColor: 0x6a4a8c, mito: 3, marker: 0xffb0c0, stud: 0.5, active: 0xffc0c0,
  },
  stem: {
    ...BASE, scale: 0.9, rim: 0xffffff, inner: 0xffc890, rimStr: 0.7, innerStr: 0.24, opacity: 0.5,
    nuc: 0.47, nucColor: 0x5b52b8, nucleoli: 2, mito: 5, er: true, marker: 0x9fe8ff, active: 0xfff2d8,
  },
};

const KIND_INDEX: Record<CellKind, number> = { healthy: 0, cancer: 1, tcell: 2, nk: 3, macrophage: 4, dendritic: 5, rbc: 6, platelet: 7, fibroblast: 8, endothelial: 9, stem: 10, treg: 11 };

// ───────────────────────────────────────────────────────────── surfaces

/** Maps a unit direction to a point of the (unit-sized) cell surface. */
type SurfaceFn = (d: THREE.Vector3, out: THREE.Vector3) => THREE.Vector3;

const SPHERE: SurfaceFn = (d, out) => out.copy(d);
/** Biconcave disc after the Evans–Fung red-cell profile, axis along Y. */
const DISC: SurfaceFn = (d, out) => { const r2 = d.x * d.x + d.z * d.z; return out.set(d.x, d.y * (0.1036 + 1.0013 * r2 - 0.5614 * r2 * r2), d.z); };
/** Tapered ends for the fibroblast spindle (long axis X). */
const SPINDLE: SurfaceFn = (d, out) => { const k = 0.42 + 0.58 * (1 - d.x * d.x); return out.set(d.x, d.y * k, d.z * k); };

function randomDir(rng: Rng, out: THREE.Vector3): THREE.Vector3 {
  const y = rng.range(-1, 1), a = rng.range(0, TAU), r = Math.sqrt(Math.max(0, 1 - y * y));
  return out.set(Math.cos(a) * r, y, Math.sin(a) * r);
}

/** A sphere with a handful of smooth static lobes (positive amp) and dents (negative amp). */
function lobed(seed: number, n: number, ampLo: number, ampHi: number, wLo: number, wHi: number, dentChance: number): SurfaceFn {
  const rng = new Rng(seed), b: number[] = [], v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    randomDir(rng, v);
    b.push(v.x, v.y, v.z, rng.range(ampLo, ampHi) * (rng.chance(dentChance) ? -0.45 : 1), 1 / rng.range(wLo, wHi));
  }
  return (d, out) => {
    const x = d.x, y = d.y, z = d.z;
    let f = 1;
    for (let i = 0; i < b.length; i += 5) f += b[i + 3]! * Math.exp((x * b[i]! + y * b[i + 1]! + z * b[i + 2]! - 1) * b[i + 4]!);
    return out.set(x * f, y * f, z * f);
  };
}

const surfaces = new Map<string, SurfaceFn>();
function surfaceFor(kind: CellKind, seed: number): { key: string; fn: SurfaceFn } {
  const s = Math.abs(Math.floor(seed));
  let key = 'sphere';
  if (kind === 'cancer') key = `cancer${s % 4}`;
  else if (kind === 'macrophage') key = `macro${s % 3}`;
  else if (kind === 'platelet') key = `plate${s % 2}`;
  else if (kind === 'rbc') key = 'disc';
  else if (kind === 'fibroblast') key = 'spindle';
  let fn = surfaces.get(key);
  if (!fn) {
    if (kind === 'cancer') fn = lobed(101 + (s % 4), 8, 0.1, 0.26, 0.1, 0.3, 0.3);
    else if (kind === 'macrophage') fn = lobed(211 + (s % 3), 7, 0.22, 0.5, 0.05, 0.14, 0.1);
    else if (kind === 'platelet') fn = lobed(307 + (s % 2), 6, 0.08, 0.2, 0.06, 0.15, 0.2);
    else if (kind === 'rbc') fn = DISC;
    else if (kind === 'fibroblast') fn = SPINDLE;
    else fn = SPHERE;
    surfaces.set(key, fn);
  }
  return { key, fn };
}

// ───────────────────────────────────────────────────────────── shared geometry

const geos = new Map<string, THREE.BufferGeometry>();
function cached(key: string, build: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let g = geos.get(key);
  if (!g) { g = build(); geos.set(key, g); }
  return g;
}

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _d = new THREE.Vector3();
const _p = new THREE.Vector3(), _q = new THREE.Vector3(), _n = new THREE.Vector3();
const _m = new THREE.Matrix4(), _quat = new THREE.Quaternion(), _s = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0), XAXIS = new THREE.Vector3(1, 0, 0);

/** Icosphere pushed through a surface map and an ellipsoid stretch, with smooth analytic normals. */
function surfaceGeometry(detail: number, fn: SurfaceFn, sx = 1, sy = 1, sz = 1): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('uv');
  const pos = g.attributes.position as THREE.BufferAttribute, nor = g.attributes.normal as THREE.BufferAttribute;
  const e = 0.02;
  for (let i = 0; i < pos.count; i++) {
    _d.fromBufferAttribute(pos, i).normalize();
    // Tangent frame with tA × tB = d, so the mapped cross product keeps pointing outward.
    if (Math.abs(_d.y) < 0.99) _a.crossVectors(UP, _d).normalize(); else _a.crossVectors(XAXIS, _d).normalize();
    _b.crossVectors(_d, _a);
    fn(_d, _p);
    fn(_c.copy(_d).addScaledVector(_a, e).normalize(), _q); _a.subVectors(_q, _p);
    fn(_c.copy(_d).addScaledVector(_b, e).normalize(), _q); _b.subVectors(_q, _p);
    _a.set(_a.x * sx, _a.y * sy, _a.z * sz); _b.set(_b.x * sx, _b.y * sy, _b.z * sz);
    _n.crossVectors(_a, _b).normalize();
    pos.setXYZ(i, _p.x * sx, _p.y * sy, _p.z * sz);
    nor.setXYZ(i, _n.x, _n.y, _n.z);
  }
  g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

/** Bakes several transformed parts into one non-indexed position+normal geometry. */
function merge(parts: { geo: THREE.BufferGeometry; matrix: THREE.Matrix4 }[]): THREE.BufferGeometry {
  const P: number[] = [], N: number[] = [];
  for (const part of parts) {
    const src = part.geo.index ? part.geo.toNonIndexed() : part.geo.clone();
    src.applyMatrix4(part.matrix);
    const p = src.attributes.position as THREE.BufferAttribute, n = src.attributes.normal as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); }
    src.dispose(); part.geo.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

const MEMBRANE_DETAIL = [2, 6, 12] as const;   // 180 / 980 / 3380 triangles
const NUCLEUS_DETAIL = [1, 3, 7] as const;     // 80 / 320 / 1280 triangles

/** three's capsule leaves near-zero normals at its poles; make every normal unit length. */
function unitNormals(g: THREE.BufferGeometry): THREE.BufferGeometry {
  g.deleteAttribute('uv');
  const n = g.attributes.normal as THREE.BufferAttribute, p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < n.count; i++) {
    _n.fromBufferAttribute(n, i);
    if (_n.lengthSq() < 0.25) _n.fromBufferAttribute(p, i);
    _n.normalize();
    n.setXYZ(i, _n.x, _n.y, _n.z);
  }
  return g;
}

const sphereGeo = (detail: number): THREE.BufferGeometry => cached(`s${detail}`, () => surfaceGeometry(detail, SPHERE));

/** Short stalk with a globular head, base at the origin, pointing +Y: an antigen / receptor stud. */
const studGeo = (): THREE.BufferGeometry => cached('stud', () => merge([
  { geo: new THREE.CylinderGeometry(0.014, 0.022, 0.1, 4, 1, true), matrix: new THREE.Matrix4().makeTranslation(0, 0.04, 0) },
  { geo: new THREE.IcosahedronGeometry(0.036, 0), matrix: new THREE.Matrix4().makeTranslation(0, 0.105, 0) },
]));
/** Microvillus: a soft spike, base slightly sunk under the surface. */
const villusGeo = (): THREE.BufferGeometry => cached('villus', () => {
  const g = new THREE.CylinderGeometry(0.008, 0.034, 0.17, 5, 1, true); g.translate(0, 0.065, 0); g.deleteAttribute('uv'); return g;
});
const mitoGeo = (): THREE.BufferGeometry => cached('mito', () => unitNormals(new THREE.CapsuleGeometry(0.042, 0.13, 2, 6)));
const rodGeo = (): THREE.BufferGeometry => cached('rod', () => unitNormals(new THREE.CapsuleGeometry(0.028, 0.1, 1, 4)).rotateZ(Math.PI / 2));

/** Rough endoplasmic reticulum hint: flattened bands wrapped around a unit nucleus. */
const erGeo = (): THREE.BufferGeometry => cached('er', () => {
  const rng = new Rng(77), parts: { geo: THREE.BufferGeometry; matrix: THREE.Matrix4 }[] = [];
  const radii = [1.17, 1.33, 1.49];
  for (let i = 0; i < radii.length; i++) {
    const tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(rng.range(-0.5, 0.5) + (i === 1 ? 1.2 : 0), rng.range(0, TAU), rng.range(-0.5, 0.5)));
    // Scale first (z = the ring's axis) so the tube becomes a ribbon, then tilt the whole ring.
    const matrix = new THREE.Matrix4().compose(new THREE.Vector3(), tilt, new THREE.Vector3(1, 1, 3.2));
    parts.push({ geo: new THREE.TorusGeometry(radii[i]!, 0.045, 6, 20, rng.range(2.2, 3.6)), matrix });
  }
  return merge(parts);
});

/** Branching dendrites as tapered, gently curved tubes radiating from the body (unit = cell radius). */
function armsGeo(variant: number, detail: number): THREE.BufferGeometry {
  return cached(`arms${variant}:${detail}`, () => {
    const rng = new Rng(900 + variant), P: number[] = [], I: number[] = [];
    const radial = [3, 5, 6][detail]!, rings = [3, 5, 7][detail]!, count = [5, 7, 8][detail]!;
    const start = new THREE.Vector3(), end = new THREE.Vector3(), bend = new THREE.Vector3(), ref = new THREE.Vector3();
    const dir = new THREE.Vector3(), t = new THREE.Vector3(), nn = new THREE.Vector3(), bb = new THREE.Vector3(), p = new THREE.Vector3();
    const point = (u: number, out: THREE.Vector3): THREE.Vector3 => out.lerpVectors(start, end, u).addScaledVector(bend, Math.sin(Math.PI * u));
    const tube = (r0: number, r1: number, flare: number): void => {
      const base = P.length / 3;
      ref.subVectors(end, start).normalize();
      if (Math.abs(ref.y) < 0.9) ref.cross(UP).normalize(); else ref.cross(XAXIS).normalize();
      for (let i = 0; i < rings; i++) {
        const u = i / (rings - 1);
        point(u, p);
        t.subVectors(end, start).addScaledVector(bend, Math.PI * Math.cos(Math.PI * u)).normalize();
        nn.copy(ref).addScaledVector(t, -ref.dot(t)).normalize();
        bb.crossVectors(t, nn);
        const r = lerp(r0, r1, Math.pow(u, 0.8)) * (1 + flare * Math.pow(1 - u, 4));
        for (let j = 0; j < radial; j++) {
          const a = (j / radial) * TAU, ca = Math.cos(a) * r, sa = Math.sin(a) * r;
          P.push(p.x + nn.x * ca + bb.x * sa, p.y + nn.y * ca + bb.y * sa, p.z + nn.z * ca + bb.z * sa);
        }
      }
      for (let i = 0; i < rings - 1; i++) for (let j = 0; j < radial; j++) {
        const a = base + i * radial + j, b = base + i * radial + ((j + 1) % radial), c = a + radial, d = b + radial;
        I.push(a, b, c, b, d, c);
      }
    };
    for (let k = 0; k < count; k++) {
      // Evenly spread roots (Fibonacci) with jitter so the arms never bunch up.
      const y = 1 - (2 * k + 1) / count, r = Math.sqrt(1 - y * y), a = k * 2.39996 + variant;
      dir.set(Math.cos(a) * r, y, Math.sin(a) * r).addScaledVector(randomDir(rng, t), 0.25).normalize();
      const len = rng.range(0.85, 1.35), r0 = rng.range(0.1, 0.14);
      start.copy(dir).multiplyScalar(0.4);
      end.copy(dir).multiplyScalar(0.5 + len).addScaledVector(randomDir(rng, t), 0.3);
      randomDir(rng, bend).addScaledVector(dir, -bend.dot(dir)).normalize().multiplyScalar(rng.range(0.08, 0.26));
      const s0 = start.clone(), e0 = end.clone(), b0 = bend.clone();
      tube(r0, 0.012, 0.9);
      if (detail > 0) {
        const branches = rng.int(1, 2);
        for (let q = 0; q < branches; q++) {
          start.copy(s0); end.copy(e0); bend.copy(b0);
          const u = rng.range(0.35, 0.7);
          point(u, p);
          const br = lerp(r0, 0.012, Math.pow(u, 0.8)) * 0.85;
          randomDir(rng, t); t.multiplyScalar(0.9).add(dir).normalize();
          start.copy(p); end.copy(p).addScaledVector(t, rng.range(0.35, 0.65));
          randomDir(rng, bend).addScaledVector(t, -bend.dot(t)).normalize().multiplyScalar(rng.range(0.04, 0.14));
          tube(br, 0.01, 0);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  });
}

// ───────────────────────────────────────────────────────────── materials

type Shader = Parameters<THREE.Material['onBeforeCompile']>[0];

/** Mitotic furrow, done in the vertex shader so the one membrane really pinches into two lobes.
 *  Keep in step with `CellImpl.place`, which mirrors it on the CPU for studs and docking points. */
function addCleavage(m: OrganicMaterial): { value: number } {
  const uDivide = { value: 0 };
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (shader: Shader, renderer: THREE.WebGLRenderer) => {
    base.call(m, shader, renderer);
    shader.uniforms.uDivide = uDivide;
    shader.vertexShader = 'uniform float uDivide;\n' + shader.vertexShader.replace('#include <project_vertex>', /* glsl */ `
      if (uDivide > 0.0) {
        float cleaveX = transformed.x;
        transformed.x *= 1.0 + 0.55 * uDivide;
        transformed.yz *= (1.0 - 0.85 * uDivide * exp(-cleaveX * cleaveX / 0.09)) * (1.0 - 0.18 * uDivide);
      }
      #include <project_vertex>`);
  };
  m.customProgramCacheKey = () => 'organic-cleave';
  return uDivide;
}

/** Per-instance opacity for translucent swarms. */
function addInstanceAlpha(m: OrganicMaterial): void {
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (shader: Shader, renderer: THREE.WebGLRenderer) => {
    base.call(m, shader, renderer);
    shader.vertexShader = 'attribute float instanceAlpha;\nvarying float vInstanceAlpha;\n' + shader.vertexShader.replace('#include <project_vertex>', /* glsl */ `
      vInstanceAlpha = instanceAlpha;
      #include <project_vertex>`);
    shader.fragmentShader = 'varying float vInstanceAlpha;\n' + shader.fragmentShader.replace('#include <color_fragment>', /* glsl */ `#include <color_fragment>
      diffuseColor.a *= vInstanceAlpha;`);
  };
  m.customProgramCacheKey = () => 'organic-swarm-alpha';
}

function skinMaterial(c: KindCfg, color: number, seed: number, opacity: number, wobbleMul = 1): OrganicMaterial {
  return organicMaterial({
    color, rim: c.rim, rimStrength: c.rimStr, rimPower: 2.4, inner: c.inner, innerStrength: c.innerStr,
    wobble: c.wobble * wobbleMul, wobbleScale: c.wScale, wobbleSpeed: c.wSpeed, detail: c.fine, roughness: c.rough, clearcoat: c.coat,
    opacity, transparent: true, depthWrite: opacity >= 0.9, seed,
  });
}

const DEAD = new THREE.Color(0x6b5f52), DEAD_INNER = new THREE.Color(0x3a332c), PYKNOTIC = new THREE.Color(0x120a1c);
const HIGHLIGHT = new THREE.Color(0.75, 0.95, 1.0), WHITE = new THREE.Color(1, 1, 1);
const FIB = 64, GOLDEN = Math.PI * (3 - Math.sqrt(5));

// ───────────────────────────────────────────────────────────── cell

/** Things that sit on the surface (studs, microvilli, blebs): instanced, re-laid out only when the shape changes. */
interface Carpet { mesh: THREE.InstancedMesh; dirs: Float32Array; rand: Float32Array; sig: number }

class CellImpl implements Cell {
  readonly kind: CellKind;
  readonly group = new THREE.Group();
  readonly membrane: THREE.Mesh;
  readonly nucleus: THREE.Object3D | null = null;
  readonly radius: number;
  state: CellState = { health: 1, dividing: 0, apoptosis: 0, highlight: 0, active: 0, markers: 0 };

  private readonly cfg: KindCfg;
  private readonly detail: 0 | 1 | 2;
  private readonly seed: number;
  private readonly phase: number;
  private readonly surf: SurfaceFn;
  private readonly root = new THREE.Group();
  private readonly body = new THREE.Group();
  private readonly skin: OrganicMaterial;
  private readonly uDivide: { value: number };
  /** Every membrane-like material: follows the skin's colour, opacity and glow. */
  private readonly skins: { mat: OrganicMaterial; opacity: number }[] = [];
  /** Interior materials with their living colour, greyed as the cell dies. */
  private readonly tints: { mat: THREE.MeshPhysicalMaterial; base: THREE.Color; nuclear: boolean }[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly instanced: THREE.InstancedMesh[] = [];
  private readonly baseColor: THREE.Color;
  private readonly activeColor: THREE.Color;
  private readonly rimColor: THREE.Color;
  private readonly innerColor: THREE.Color;
  private readonly color = new THREE.Color();
  private readonly shape = new THREE.Vector3(1, 1, 1);
  private readonly ball: number;
  private cleave = 0;
  private hi = -1;
  private nucMat: OrganicMaterial | null = null;
  private nucRadius = 0;
  private readonly nucBase = new THREE.Vector3();
  private organelles: THREE.Group | null = null;
  private arms: THREE.Mesh | null = null;
  private markers: Carpet | null = null;
  private villi: Carpet | null = null;
  private blebs: Carpet | null = null;
  private mitosis: { group: THREE.Group; rods: THREE.InstancedMesh; a: THREE.Mesh; b: THREE.Mesh; lay: Float32Array; sig: number } | null = null;
  private fragments: { mesh: THREE.InstancedMesh; dirs: Float32Array; sig: number } | null = null;

  constructor(o: CellOptions) {
    const c = KINDS[o.kind];
    this.kind = o.kind; this.cfg = c;
    this.detail = o.detail ?? 1;
    this.seed = o.seed ?? 1;
    const rng = new Rng((Math.imul(Math.floor(this.seed) + 1, 2654435761) + KIND_INDEX[o.kind] * 977) >>> 0);
    this.phase = rng.range(0, TAU);
    // Tumour cells vary in size (pleomorphism); everything else is uniform.
    this.radius = (o.radius ?? 1) * c.scale * (o.kind === 'cancer' ? rng.range(0.85, 1.3) : 1);
    this.ball = Math.cbrt(c.shape[0] * c.shape[1] * c.shape[2]);
    this.baseColor = new THREE.Color(CELL_COLORS[o.kind]);
    this.activeColor = new THREE.Color(c.active);
    this.rimColor = new THREE.Color(c.rim);
    this.innerColor = new THREE.Color(c.inner);

    const surface = surfaceFor(o.kind, this.seed);
    this.surf = surface.fn;
    const md = MEMBRANE_DETAIL[this.detail];
    this.skin = this.own(skinMaterial(c, CELL_COLORS[o.kind], (this.seed % 97) + rng.next(), c.opacity));
    this.uDivide = addCleavage(this.skin);
    this.skins.push({ mat: this.skin, opacity: c.opacity });
    this.membrane = new THREE.Mesh(cached(`m:${surface.key}:${md}`, () => surfaceGeometry(md, surface.fn)), this.skin);
    this.membrane.renderOrder = 2;

    this.group.name = `cell:${o.kind}`;
    this.group.add(this.root);
    this.root.add(this.body);
    this.buildInterior(rng);
    this.body.add(this.membrane);

    if (o.kind === 'dendritic') {
      const mat = this.own(skinMaterial(c, CELL_COLORS.dendritic, this.seed + 0.5, 0.96, 0.35));
      this.skins.push({ mat, opacity: 0.96 });
      this.arms = new THREE.Mesh(armsGeo(Math.abs(Math.floor(this.seed)) % 3, this.detail), mat);
      this.arms.renderOrder = 2;
      this.root.add(this.arms);
    }
    if (c.villi && this.detail > 0) {
      const n = this.detail === 2 ? 40 : 20;
      const mat = this.own(skinMaterial(c, CELL_COLORS[o.kind], this.seed + 0.25, 0.95, 0));
      this.skins.push({ mat, opacity: 0.95 });
      this.villi = this.carpet(villusGeo(), mat, n, rng, 2);
    }
    this.adopt(this.group);
    this.update(0, 0);
  }

  // ── construction helpers

  private own<T extends THREE.Material>(m: T): T { this.materials.push(m); return m; }

  private adopt(o: THREE.Object3D): void { o.traverse((x) => { x.userData.cell = this; }); }

  private instances(geo: THREE.BufferGeometry, mat: THREE.Material, n: number): THREE.InstancedMesh {
    const mesh = new THREE.InstancedMesh(geo, mat, n);
    this.instanced.push(mesh);
    return mesh;
  }

  private interiorMaterial(color: number, nuclear = false, emissive = 0x000000): OrganicMaterial {
    const mat = this.own(organicMaterial({ color, rim: color, rimStrength: 0.3, inner: color, innerStrength: 0.08, roughness: 0.55, clearcoat: 0.2, emissive, seed: this.seed }));
    this.tints.push({ mat, base: new THREE.Color(color), nuclear });
    return mat;
  }

  private carpet(geo: THREE.BufferGeometry, mat: THREE.Material, n: number, rng: Rng | null, renderOrder: number): Carpet {
    const mesh = this.instances(geo, mat, n);
    mesh.renderOrder = renderOrder;
    const dirs = new Float32Array(n * 3), rand = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      if (rng) randomDir(rng, _p); else this.surfacePoint(k, _p);
      dirs[k * 3] = _p.x; dirs[k * 3 + 1] = _p.y; dirs[k * 3 + 2] = _p.z;
      rand[k] = rng ? rng.next() : ((k * 0.6180339) % 1);
    }
    this.root.add(mesh);
    this.adopt(mesh);
    return { mesh, dirs, rand, sig: NaN };
  }

  private buildInterior(rng: Rng): void {
    const c = this.cfg, d = this.detail;
    if (c.nuc <= 0) return;
    const cancer = this.kind === 'cancer';
    const nucleus = new THREE.Group();
    (this as { nucleus: THREE.Object3D | null }).nucleus = nucleus;
    this.nucBase.set(c.nucOffset[0], c.nucOffset[1], c.nucOffset[2]);
    nucleus.position.copy(this.nucBase);

    // Nuclei: one, or two for some tumour cells (a hallmark of failed division).
    const twin = cancer && rng.chance(0.3);
    const spots: { pos: THREE.Vector3; r: number }[] = [];
    if (twin) {
      randomDir(rng, _p);
      spots.push({ pos: _p.clone().multiplyScalar(0.3), r: c.nuc * 0.74 }, { pos: _p.clone().multiplyScalar(-0.3), r: c.nuc * 0.68 });
    } else spots.push({ pos: new THREE.Vector3(), r: c.nuc });
    this.nucRadius = c.nuc;

    const nd = NUCLEUS_DETAIL[d];
    const variant = Math.abs(Math.floor(this.seed)) % 3;
    const nucGeo = cancer ? cached(`n:c${variant}:${nd}`, () => surfaceGeometry(nd, lobed(501 + variant, 6, 0.08, 0.2, 0.12, 0.3, 0.4)))
      : this.kind === 'macrophage' ? cached(`n:k:${nd}`, () => surfaceGeometry(nd, lobed(601, 1, -0.5, -0.4, 0.25, 0.3, 0)))
      : sphereGeo(nd);
    const rimTint = new THREE.Color(c.nucColor).lerp(WHITE, 0.45);
    this.nucMat = this.own(organicMaterial({
      color: c.nucColor, rim: rimTint, rimStrength: 0.4, inner: c.nucColor, innerStrength: cancer ? 0.22 : 0.12,
      wobble: cancer ? 0.05 : 0.02, wobbleScale: 3, wobbleSpeed: 0.12, detail: 0.7, roughness: 0.6, clearcoat: 0.15,
      ...(d > 0 ? { opacity: 0.86, transparent: true, depthWrite: false } : {}), seed: this.seed + 3,
    }));
    this.tints.push({ mat: this.nucMat, base: new THREE.Color(c.nucColor), nuclear: true });
    for (const spot of spots) {
      const mesh = new THREE.Mesh(nucGeo, this.nucMat);
      mesh.position.copy(spot.pos); mesh.scale.setScalar(spot.r);
      mesh.rotation.set(rng.range(0, TAU), rng.range(0, TAU), 0);
      mesh.renderOrder = 1;
      nucleus.add(mesh);
    }
    this.body.add(nucleus);
    if (d === 0) return;

    // Nucleoli, seen through the nuclear envelope.
    const perNucleus = twin ? 2 : c.nucleoli + (cancer ? rng.int(0, 1) : 0);
    const nucleoli = this.instances(sphereGeo(2), this.interiorMaterial(cancer ? 0x1c0a2e : 0x2a2158, true), perNucleus * spots.length);
    let k = 0;
    for (const spot of spots) for (let i = 0; i < perNucleus; i++) {
      randomDir(rng, _p).multiplyScalar(spot.r * rng.range(0.1, 0.5)).add(spot.pos);
      _m.compose(_p, _quat.identity(), _s.setScalar(spot.r * (cancer ? rng.range(0.2, 0.3) : rng.range(0.17, 0.24))));
      nucleoli.setMatrixAt(k++, _m);
    }
    nucleus.add(nucleoli);
    if (c.er && d === 2) {
      const er = new THREE.Mesh(erGeo(), this.interiorMaterial(0xc88ab8));
      er.scale.setScalar(c.nuc);
      nucleus.add(er);
    }

    // Cytoplasm: mitochondria and granules scattered in the shell between nucleus and membrane.
    const organelles = new THREE.Group();
    const minShape = Math.min(c.shape[0], c.shape[1], c.shape[2]) / Math.max(c.shape[0], c.shape[1], c.shape[2]);
    const scatter = (out: THREE.Vector3): boolean => {
      for (let tries = 0; tries < 24; tries++) {
        randomDir(rng, out).multiplyScalar(rng.range(0.3, 0.8));
        let clear = true;
        for (const spot of spots) if (_q.copy(spot.pos).add(this.nucBase).distanceTo(out) < spot.r + 0.07) clear = false;
        if (clear) return true;
      }
      return false;
    };
    const mitoCount = d === 2 ? c.mito : Math.ceil(c.mito / 2);
    if (mitoCount > 0) {
      const mito = this.instances(mitoGeo(), this.interiorMaterial(0xd9774a), mitoCount);
      const size = minShape < 0.5 ? 0.8 : 1;
      for (let i = 0; i < mitoCount; i++) {
        const ok = scatter(_p);
        _quat.setFromUnitVectors(UP, randomDir(rng, _q));
        _m.compose(_p, _quat, _s.setScalar(ok ? size * rng.range(0.8, 1.25) : 0));
        mito.setMatrixAt(i, _m);
      }
      organelles.add(mito);
    }
    const granCount = d === 2 ? c.granules : Math.ceil(c.granules / 2);
    if (granCount > 0) {
      const gran = this.instances(sphereGeo(1), this.interiorMaterial(c.granuleColor), granCount);
      for (let i = 0; i < granCount; i++) {
        const ok = scatter(_p);
        _m.compose(_p, _quat.identity(), _s.setScalar(ok ? rng.range(0.05, 0.085) : 0));
        gran.setMatrixAt(i, _m);
      }
      organelles.add(gran);
    }
    if (organelles.children.length > 0) { this.organelles = organelles; this.body.add(organelles); }
  }

  // ── surface

  surfacePoint(i: number, out: THREE.Vector3 = new THREE.Vector3()): THREE.Vector3 {
    // Fibonacci lattice, visited with a coprime stride so consecutive indices land far apart.
    const j = (((Math.floor(i) * 23) % FIB) + FIB) % FIB;
    const y = 1 - (2 * j + 1) / FIB, r = Math.sqrt(1 - y * y), a = j * GOLDEN + this.phase;
    return out.set(Math.cos(a) * r, y, Math.sin(a) * r);
  }

  surfacePosition(i: number, out: THREE.Vector3 = new THREE.Vector3()): THREE.Vector3 {
    return this.place(this.surfacePoint(i, out), out).multiplyScalar(this.root.scale.x);
  }

  /** Direction → point on the current surface, in root space (1 = cell radius). Mirrors the cleavage shader. */
  private place(d: THREE.Vector3, out: THREE.Vector3): THREE.Vector3 {
    this.surf(d, out);
    const c = this.cleave;
    if (c > 0) {
      const x = out.x, pinch = (1 - 0.85 * c * Math.exp(-x * x / 0.09)) * (1 - 0.18 * c);
      out.x *= 1 + 0.55 * c; out.y *= pinch; out.z *= pinch;
    }
    return out.multiply(this.shape);
  }

  /** Lays instances on the surface along their directions. `size(k)` ≤ 0 hides one; `lift` pushes it outward. */
  private lay(carpet: Carpet, sig: number, size: (k: number) => number, lift: (k: number) => number): void {
    if (Math.abs(sig - carpet.sig) < 1e-5) return;
    carpet.sig = sig;
    const { mesh, dirs } = carpet, sh = this.shape;
    for (let k = 0; k < mesh.count; k++) {
      _d.set(dirs[k * 3]!, dirs[k * 3 + 1]!, dirs[k * 3 + 2]!);
      this.place(_d, _p);
      // Ellipsoid normal: the direction divided by the stretch.
      _n.set(_d.x / sh.x, _d.y / sh.y, _d.z / sh.z).normalize();
      _p.addScaledVector(_n, lift(k));
      _m.compose(_p, _quat.setFromUnitVectors(UP, _n), _s.setScalar(Math.max(0, size(k))));
      mesh.setMatrixAt(k, _m);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }

  // ── lazily built stages

  private ensureMarkers(): Carpet {
    if (this.markers) return this.markers;
    const c = this.cfg, n = [12, 24, 48][this.detail]!;
    const mat = this.own(organicMaterial({ color: c.marker, rim: c.marker, rimStrength: 0.5, inner: c.marker, innerStrength: 0.25, emissive: c.marker, emissiveIntensity: 0.25, roughness: 0.4, seed: this.seed }));
    this.tints.push({ mat, base: new THREE.Color(c.marker), nuclear: false });
    return (this.markers = this.carpet(studGeo(), mat, n, null, 0));
  }

  private ensureBlebs(): Carpet {
    if (this.blebs) return this.blebs;
    const opacity = Math.min(0.9, this.cfg.opacity + 0.15);
    const mat = this.own(skinMaterial(this.cfg, CELL_COLORS[this.kind], this.seed + 0.75, opacity, 0.6));
    this.skins.push({ mat, opacity });
    return (this.blebs = this.carpet(sphereGeo(this.detail === 2 ? 2 : 1), mat, [8, 12, 14][this.detail]!, new Rng(Math.floor(this.seed) * 31 + 7), 2));
  }

  private ensureMitosis(): NonNullable<CellImpl['mitosis']> {
    if (this.mitosis) return this.mitosis;
    const n = [8, 14, 22][this.detail]!, rng = new Rng(Math.floor(this.seed) * 13 + 5);
    const group = new THREE.Group();
    const rods = this.instances(rodGeo(), this.interiorMaterial(0x4a3a9a, true, 0x1a1248), n * 2);
    // Per chromosome: angle and radius on the plate, plus a small tilt.
    const lay = new Float32Array(n * 4);
    for (let k = 0; k < n; k++) { lay[k * 4] = rng.range(0, TAU); lay[k * 4 + 1] = Math.sqrt(rng.next()); lay[k * 4 + 2] = rng.range(-0.5, 0.5); lay[k * 4 + 3] = rng.range(-0.5, 0.5); }
    const daughter = sphereGeo([1, 3, 5][this.detail]!);
    const a = new THREE.Mesh(daughter, this.nucMat!), b = new THREE.Mesh(daughter, this.nucMat!);
    a.renderOrder = b.renderOrder = 1; b.rotation.y = Math.PI;
    group.add(rods, a, b);
    this.body.add(group);
    this.adopt(group);
    return (this.mitosis = { group, rods, a, b, lay, sig: NaN });
  }

  private ensureFragments(): NonNullable<CellImpl['fragments']> {
    if (this.fragments) return this.fragments;
    const n = this.detail === 0 ? 4 : 6, rng = new Rng(Math.floor(this.seed) * 17 + 3);
    const mesh = this.instances(sphereGeo(1), this.interiorMaterial(0x1a0f2a, true), n);
    const dirs = new Float32Array(n * 4);
    for (let k = 0; k < n; k++) { randomDir(rng, _p); dirs[k * 4] = _p.x; dirs[k * 4 + 1] = _p.y; dirs[k * 4 + 2] = _p.z; dirs[k * 4 + 3] = rng.next(); }
    this.body.add(mesh);
    this.adopt(mesh);
    return (this.fragments = { mesh, dirs, sig: NaN });
  }

  // ── per frame

  update(dt: number, time: number): void {
    const s = this.state, c = this.cfg;
    const health = clamp01(s.health), dv = clamp01(s.dividing), ap = clamp01(s.apoptosis), ac = clamp01(s.active), mk = clamp01(s.markers);
    this.hi = this.hi < 0 ? clamp01(s.highlight) : damp(this.hi, clamp01(s.highlight), 14, dt);
    const hi = this.hi;
    const round = smooth(span(dv, 0, 0.4)), cleave = smooth(span(dv, 0.4, 1));
    const apS = smooth(ap), alive = 1 - smooth(span(ap, 0.8, 1));
    const dead = Math.max(1 - health, ap * 0.85);

    this.root.visible = alive > 0.002;
    if (!this.root.visible) return;
    this.root.scale.setScalar(this.radius * (1 - 0.3 * apS) * lerp(0.86, 1, health));

    // Shape: the kind's own stretch, rounding up for mitosis and (partly) for apoptosis.
    const ball = Math.max(round, apS * 0.7), sh = this.shape;
    sh.set(lerp(c.shape[0], this.ball, ball), lerp(c.shape[1], this.ball, ball), lerp(c.shape[2], this.ball, ball));
    if (c.polar) { const e = ac * (1 - ball); sh.z *= 1 + 0.24 * e; sh.x *= 1 - 0.08 * e; sh.y *= 1 - 0.08 * e; }
    this.body.scale.copy(sh);
    this.cleave = cleave;
    this.uDivide.value = cleave;
    const shapeSig = sh.x * 31.7 + sh.y * 17.3 + sh.z * 7.1 + cleave * 3.3;

    // Membrane look, shared by everything made of membrane.
    this.color.copy(this.baseColor).lerp(this.activeColor, ac * 0.55).lerp(DEAD, dead * 0.8);
    const rimStr = c.rimStr * (1 - 0.7 * dead) + hi * 0.9 + ac * 0.45, innerStr = c.innerStr * (1 - 0.85 * dead) + ac * 0.3 + hi * 0.2;
    for (const skin of this.skins) {
      const m = skin.mat, u = m.organic;
      m.color.copy(this.color);
      m.opacity = skin.opacity * alive;
      u.uRimStrength.value = rimStr; u.uInnerStrength.value = innerStr;
      u.uRim.value.copy(this.rimColor).lerp(WHITE, hi * 0.5);
      u.uInner.value.copy(this.innerColor).lerp(this.activeColor, ac * 0.7);
      m.emissive.setRGB(
        HIGHLIGHT.r * hi * 0.22 + this.activeColor.r * ac * 0.1,
        HIGHLIGHT.g * hi * 0.22 + this.activeColor.g * ac * 0.1,
        HIGHLIGHT.b * hi * 0.22 + this.activeColor.b * ac * 0.1,
      );
    }
    this.skin.organic.uWobble.value = c.wobble * (1 - 0.65 * round) * (1 + 0.6 * ac) + 0.05 * apS;

    // Interior colours: grey with death, and the chromatin darkens as it condenses (pyknosis).
    const pyknosis = smooth(span(ap, 0, 0.45));
    for (const t of this.tints) {
      t.mat.color.copy(t.base).lerp(DEAD_INNER, dead * 0.7);
      if (t.nuclear) t.mat.color.lerp(PYKNOTIC, pyknosis * 0.8);
    }

    const nucleus = this.nucleus;
    if (nucleus) {
      const k = (1 - smooth(span(dv, 0.1, 0.38))) * (1 - 0.45 * pyknosis) * (1 - smooth(span(ap, 0.4, 0.7)));
      nucleus.visible = k > 0.01;
      nucleus.scale.setScalar(Math.max(k, 0.001));
      const bob = 0.012, ph = this.phase;
      nucleus.position.set(
        this.nucBase.x + Math.sin(time * 0.31 + ph) * bob,
        this.nucBase.y + Math.cos(time * 0.27 + ph * 2) * bob,
        this.nucBase.z + Math.sin(time * 0.23 + ph * 3) * bob - (c.polar ? 0.1 * ac : 0),
      );
      nucleus.rotation.y = ph + time * 0.02;

      // Mitosis: chromosomes gather on the metaphase plate, part, and two daughter nuclei re-form.
      if (dv > 0.08) {
        const mi = this.ensureMitosis();
        mi.group.visible = true;
        if (Math.abs(mi.sig - dv) > 1e-5) {
          mi.sig = dv;
          const n = mi.rods.count / 2;
          const sep = smooth(span(dv, 0.45, 0.8)), x = sep * 0.5 * (1 + 0.55 * cleave);
          const plate = Math.min(0.5, this.nucRadius * 1.15) * (1 - 0.45 * sep);
          const rod = smooth(span(dv, 0.15, 0.4)) * (1 - smooth(span(dv, 0.75, 0.95)));
          for (let i = 0; i < n * 2; i++) {
            const q = (i % n) * 4, side = i < n ? 1 : -1, r = mi.lay[q + 1]! * plate;
            _p.set(side * (x + 0.012), Math.cos(mi.lay[q]!) * r, Math.sin(mi.lay[q]!) * r);
            _quat.setFromEuler(_euler.set(0, mi.lay[q + 2]!, mi.lay[q + 3]!));
            _m.compose(_p, _quat, _s.setScalar(rod));
            mi.rods.setMatrixAt(i, _m);
          }
          mi.rods.instanceMatrix.needsUpdate = true;
          mi.rods.computeBoundingSphere();
          const grown = this.nucRadius * 0.75 * smooth(span(dv, 0.72, 1));
          mi.a.visible = mi.b.visible = grown > 0.005;
          mi.a.position.set(x, 0, 0); mi.b.position.set(-x, 0, 0);
          mi.a.scale.setScalar(Math.max(grown, 0.001)); mi.b.scale.setScalar(Math.max(grown, 0.001));
        }
      } else if (this.mitosis) this.mitosis.group.visible = false;

      // Apoptosis: the condensed nucleus breaks into dark fragments (karyorrhexis).
      if (ap > 0.38) {
        const fr = this.ensureFragments();
        fr.mesh.visible = true;
        if (Math.abs(fr.sig - ap) > 1e-5) {
          fr.sig = ap;
          const spread = this.nucRadius * 0.3 + 0.28 * smooth(span(ap, 0.4, 0.85)), grow = smooth(span(ap, 0.38, 0.6)) * alive;
          for (let i = 0; i < fr.mesh.count; i++) {
            const q = i * 4;
            _p.set(fr.dirs[q]!, fr.dirs[q + 1]!, fr.dirs[q + 2]!).multiplyScalar(spread * (0.6 + 0.4 * fr.dirs[q + 3]!)).add(this.nucBase);
            _m.compose(_p, _quat.identity(), _s.setScalar(this.nucRadius * (0.2 + 0.14 * fr.dirs[q + 3]!) * grow));
            fr.mesh.setMatrixAt(i, _m);
          }
          fr.mesh.instanceMatrix.needsUpdate = true;
          fr.mesh.computeBoundingSphere();
        }
      } else if (this.fragments) this.fragments.mesh.visible = false;
    }

    const org = this.organelles;
    if (org) {
      const k = (1 - round) * alive * (1 - 0.5 * apS);
      org.visible = k > 0.01;
      org.scale.setScalar(Math.max(k, 0.001));
      org.rotation.set(Math.sin(time * 0.07 + this.phase) * 0.18, this.phase + time * 0.035, Math.cos(time * 0.05 + this.phase) * 0.12);
    }
    if (this.arms) {
      const k = (1 - round) * (1 - 0.85 * apS);
      this.arms.visible = k > 0.01;
      this.arms.scale.setScalar(Math.max(k, 0.001));
    }

    // Surface furniture.
    if (mk > 0 && c.stud > 0 || this.markers) {
      const carpet = this.ensureMarkers(), n = carpet.mesh.count, amount = mk * alive * c.stud;
      carpet.mesh.visible = mk > 0;
      if (mk > 0) this.lay(carpet, shapeSig + mk * 1.7 + alive * 0.9, (k) => amount * smooth(mk * n - k), () => -0.01);
    }
    if (this.villi) {
      const amount = (1 - round) * (1 - apS);
      this.villi.mesh.visible = amount > 0.01;
      const rand = this.villi.rand;
      if (amount > 0.01) this.lay(this.villi, shapeSig + amount * 1.3, (k) => amount * (0.7 + 0.6 * rand[k]!), () => -0.02);
    }
    const blebbing = Math.max(ap, (1 - health) * 0.45);
    if (blebbing > 0.01) {
      const carpet = this.ensureBlebs(), n = carpet.mesh.count, rand = carpet.rand, drift = smooth(span(ap, 0.7, 1)) * 0.35;
      carpet.mesh.visible = true;
      const grow = (k: number): number => smooth(span(blebbing, (k / n) * 0.5, (k / n) * 0.5 + 0.3));
      this.lay(carpet, shapeSig + blebbing * 2.3 + ap * 1.1, (k) => (0.13 + 0.15 * rand[k]!) * grow(k), (k) => 0.08 * grow(k) + drift * (0.5 + rand[k]!));
    } else if (this.blebs) this.blebs.mesh.visible = false;
  }

  dispose(): void {
    this.group.removeFromParent();
    for (const m of this.instanced) m.dispose();
    for (const m of this.materials) m.dispose();
    this.group.traverse((x) => { delete x.userData.cell; });
  }
}

const _euler = new THREE.Euler();

export function makeCell(o: CellOptions): Cell {
  return new CellImpl(o);
}

// ───────────────────────────────────────────────────────────── swarm

class SwarmImpl implements CellSwarm {
  readonly group = new THREE.Group();
  readonly count: number;
  readonly mesh: THREE.InstancedMesh;
  readonly radius: number;
  private readonly nuclei: THREE.InstancedMesh | null = null;
  private readonly pos: Float32Array;
  private readonly quat: Float32Array;
  private readonly scale: Float32Array;
  private readonly alpha: Float32Array;
  private readonly alphaAttr: THREE.InstancedBufferAttribute | null = null;
  private readonly owned: { dispose(): void }[] = [];
  private dirtyMatrix = true;
  private dirtyColor = true;

  constructor(kind: CellKind, count: number, o: { radius?: number; seed?: number; nuclei?: boolean; opacity?: number }) {
    const c = KINDS[kind], seed = o.seed ?? 1;
    this.count = count;
    this.radius = (o.radius ?? 1) * c.scale;
    this.pos = new Float32Array(count * 3);
    this.quat = new Float32Array(count * 4);
    this.scale = new Float32Array(count);   // 0 until placed
    this.alpha = new Float32Array(count).fill(1);
    for (let i = 0; i < count; i++) this.quat[i * 4 + 3] = 1;

    // Opaque by default (fast); translucent when nuclei should show through or an opacity is asked for.
    const wantNuclei = !!o.nuclei && c.nuc > 0;
    const opacity = o.opacity ?? (wantNuclei ? Math.min(c.opacity + 0.08, 1) : 1);
    const translucent = opacity < 1;
    const surface = surfaceFor(kind, seed);
    const geo = cached(`sw:${kind}:${surface.key}`, () => surfaceGeometry(3, surface.fn, c.shape[0], c.shape[1], c.shape[2])).clone();
    const mat = organicMaterial({
      color: CELL_COLORS[kind], rim: c.rim, rimStrength: c.rimStr, rimPower: 2.4, inner: c.inner, innerStrength: c.innerStr,
      wobble: c.wobble, wobbleScale: c.wScale, wobbleSpeed: c.wSpeed, detail: c.fine, roughness: c.rough, clearcoat: c.coat,
      ...(translucent ? { opacity, transparent: true, depthWrite: false } : {}), seed,
    });
    if (translucent) {
      this.alphaAttr = new THREE.InstancedBufferAttribute(this.alpha, 1);
      this.alphaAttr.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('instanceAlpha', this.alphaAttr);
      addInstanceAlpha(mat);
    }
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.renderOrder = translucent ? 2 : 0;
    this.mesh.userData.swarm = this;
    this.owned.push(geo, mat, this.mesh);
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < count; i++) { this.mesh.setMatrixAt(i, _m); this.mesh.setColorAt(i, WHITE); }
    this.mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage);

    if (wantNuclei) {
      const k = c.nuc;
      const ngeo = cached(`swn:${kind}`, () => {
        const g = surfaceGeometry(1, SPHERE, c.shape[0] * k, c.shape[1] * k, c.shape[2] * k);
        g.translate(c.nucOffset[0] * c.shape[0], c.nucOffset[1] * c.shape[1], c.nucOffset[2] * c.shape[2]);
        return g;
      }).clone();
      const nmat = organicMaterial({ color: c.nucColor, rim: c.nucColor, rimStrength: 0.35, inner: c.nucColor, innerStrength: 0.12, roughness: 0.6, clearcoat: 0.15, seed });
      this.nuclei = new THREE.InstancedMesh(ngeo, nmat, count);
      // One set of transforms and tints drives both meshes.
      this.nuclei.instanceMatrix = this.mesh.instanceMatrix;
      this.nuclei.instanceColor = this.mesh.instanceColor;
      this.nuclei.raycast = () => {};
      this.nuclei.userData.swarm = this;
      this.owned.push(ngeo, nmat, this.nuclei);
      this.group.add(this.nuclei);
    }
    this.group.name = `swarm:${kind}`;
    this.group.add(this.mesh);
    this.commit();
  }

  private write(i: number): void {
    const p = this.pos, q = this.quat, s = this.alpha[i]! > 0 ? this.scale[i]! * this.radius : 0;
    _m.compose(_p.set(p[i * 3]!, p[i * 3 + 1]!, p[i * 3 + 2]!), _quat.set(q[i * 4]!, q[i * 4 + 1]!, q[i * 4 + 2]!, q[i * 4 + 3]!), _s.setScalar(s));
    this.mesh.setMatrixAt(i, _m);
    this.dirtyMatrix = true;
  }

  setTransform(i: number, pos: THREE.Vector3, scale: number, quat?: THREE.Quaternion): void {
    if (i < 0 || i >= this.count) return;
    this.pos[i * 3] = pos.x; this.pos[i * 3 + 1] = pos.y; this.pos[i * 3 + 2] = pos.z;
    this.scale[i] = scale;
    if (quat) { this.quat[i * 4] = quat.x; this.quat[i * 4 + 1] = quat.y; this.quat[i * 4 + 2] = quat.z; this.quat[i * 4 + 3] = quat.w; }
    this.write(i);
  }

  setTint(i: number, color: THREE.ColorRepresentation, a = 1): void {
    if (i < 0 || i >= this.count) return;
    this.mesh.setColorAt(i, _color.set(color));
    this.dirtyColor = true;
    const was = this.alpha[i]!;
    if (was !== a) {
      this.alpha[i] = a;
      if (this.alphaAttr) this.alphaAttr.needsUpdate = true;
      if ((was > 0) !== (a > 0)) this.write(i);
    }
  }

  getPosition(i: number, out: THREE.Vector3): THREE.Vector3 {
    return out.set(this.pos[i * 3]!, this.pos[i * 3 + 1]!, this.pos[i * 3 + 2]!);
  }

  commit(): void {
    if (this.dirtyMatrix) {
      this.mesh.instanceMatrix.needsUpdate = true;
      this.mesh.computeBoundingSphere();
      if (this.nuclei) this.nuclei.boundingSphere = this.mesh.boundingSphere;
      this.dirtyMatrix = false;
    }
    if (this.dirtyColor) { this.mesh.instanceColor!.needsUpdate = true; this.dirtyColor = false; }
  }

  dispose(): void {
    this.group.removeFromParent();
    for (const o of this.owned) o.dispose();
  }
}

const _color = new THREE.Color();

export function makeSwarm(kind: CellKind, count: number, o: { radius?: number; seed?: number; nuclei?: boolean; opacity?: number } = {}): CellSwarm {
  return new SwarmImpl(kind, count, o);
}
