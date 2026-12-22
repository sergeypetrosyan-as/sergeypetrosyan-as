// Shared procedural kit for the arenas: seeded RNG, canvas textures, geometry merging,
// GPU particles, flames, pendulums and the Arena wrapper.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Arena, ArenaId, ArenaLook } from './types.ts';

export type V3 = [number, number, number];
export type RGB = [number, number, number];
export type RNG = () => number;
export type Ctx = CanvasRenderingContext2D;
type Pt = V3 | THREE.Vector3;

export const TAU = Math.PI * 2;
export const ARENA_RADIUS = 7;

export const smooth = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const css = (c: RGB, a = 1): string => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export const hdr = (hex: THREE.ColorRepresentation, k: number): THREE.Color => new THREE.Color(hex).multiplyScalar(k);

export function makeRng(seed: number): RNG {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- disposal

export class Tracker {
  private items = new Set<{ dispose(): void }>();

  add<T extends { dispose(): void }>(x: T): T {
    this.items.add(x);
    return x;
  }

  disposeAll(root: THREE.Object3D): void {
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) this.items.add(m.geometry);
      const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
      for (const mat of mats) {
        this.items.add(mat);
        for (const v of Object.values(mat)) if (v instanceof THREE.Texture) this.items.add(v);
        const u = (mat as THREE.ShaderMaterial).uniforms;
        if (u) for (const e of Object.values(u)) if (e.value instanceof THREE.Texture) this.items.add(e.value);
      }
      if (o instanceof THREE.Light) o.dispose();
    });
    for (const i of this.items) i.dispose();
    this.items.clear();
  }
}

// ---------------------------------------------------------------- canvas textures

export function canvasTex(tr: Tracker, w: number, h: number, draw: (ctx: Ctx, w: number, h: number) => void, srgb = true): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d') as Ctx;
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return tr.add(t);
}

const fieldCache = new Map<string, Float32Array>();
export function clearNoiseCache(): void {
  fieldCache.clear();
}

/** Tileable value-noise fBm, values roughly 0..1. */
export function fbm(size: number, seed: number, freq: number, oct: number): Float32Array {
  const key = `${size}:${seed}:${freq}:${oct}`;
  const hit = fieldCache.get(key);
  if (hit) return hit;
  const out = new Float32Array(size * size);
  const r = makeRng(seed * 7919 + 13);
  let amp = 1;
  let tot = 0;
  for (let o = 0; o < oct; o++) {
    const L = Math.min(size, freq << o);
    const grid = new Float32Array(L * L);
    for (let i = 0; i < grid.length; i++) grid[i] = r();
    const k = L / size;
    for (let y = 0; y < size; y++) {
      const fy = y * k;
      const y0 = fy | 0;
      const ty = fy - y0;
      const sy = ty * ty * (3 - 2 * ty);
      const ya = (y0 % L) * L;
      const yb = ((y0 + 1) % L) * L;
      for (let x = 0; x < size; x++) {
        const fx = x * k;
        const x0 = fx | 0;
        const tx = fx - x0;
        const sx = tx * tx * (3 - 2 * tx);
        const xa = x0 % L;
        const xb = (x0 + 1) % L;
        const top = grid[ya + xa] + (grid[ya + xb] - grid[ya + xa]) * sx;
        const bot = grid[yb + xa] + (grid[yb + xb] - grid[yb + xa]) * sx;
        out[y * size + x] += amp * (top + (bot - top) * sy);
      }
    }
    tot += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] = Math.min(1, Math.max(0, (out[i] / tot - 0.5) * 1.9 + 0.5));
  fieldCache.set(key, out);
  return out;
}

/** Tileable Voronoi edge distance (F2-F1), 0 on cell borders. */
export function voronoiEdges(size: number, cells: number, seed: number): Float32Array {
  const r = makeRng(seed);
  const px = new Float32Array(cells * cells);
  const py = new Float32Array(cells * cells);
  for (let i = 0; i < px.length; i++) {
    px[i] = 0.12 + r() * 0.76;
    py[i] = 0.12 + r() * 0.76;
  }
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const gy = (y / size) * cells;
    const cy = gy | 0;
    for (let x = 0; x < size; x++) {
      const gx = (x / size) * cells;
      const cx = gx | 0;
      let f1 = 9;
      let f2 = 9;
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const ix = (cx + i + cells) % cells;
          const iy = (cy + j + cells) % cells;
          const dx = cx + i + px[iy * cells + ix] - gx;
          const dy = cy + j + py[iy * cells + ix] - gy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < f1) {
            f2 = f1;
            f1 = d;
          } else if (d < f2) f2 = d;
        }
      }
      out[y * size + x] = f2 - f1;
    }
  }
  return out;
}

/** Fill a square canvas with a two-colour noise ramp; sx/sy stretch the grain, mul darkens per pixel. */
export function paintNoise(ctx: Ctx, size: number, seed: number, freq: number, oct: number, a: RGB, b: RGB, sx = 1, sy = 1, mul?: Float32Array): void {
  const f = fbm(size, seed, freq, oct);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    const row = ((y * sy) % size) * size;
    for (let x = 0; x < size; x++) {
      const n = f[row + ((x * sx) % size)];
      const m = mul ? mul[y * size + x] : 1;
      const i = (y * size + x) * 4;
      d[i] = (a[0] + (b[0] - a[0]) * n) * m;
      d[i + 1] = (a[1] + (b[1] - a[1]) * n) * m;
      d[i + 2] = (a[2] + (b[2] - a[2]) * n) * m;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export interface PlankOpts {
  seed: number;
  a: RGB;
  b: RGB;
  planks: number;
  size?: number;
}

/** Planks running along U, with seams, butt joints, nails and per-plank tint. Doubles as its own bump map. */
export function plankTex(tr: Tracker, o: PlankOpts): THREE.CanvasTexture {
  const size = o.size ?? 512;
  return canvasTex(tr, size, size, (ctx) => {
    paintNoise(ctx, size, o.seed, 4, 5, o.a, o.b, 1, 8);
    const r = makeRng(o.seed + 99);
    const ph = size / o.planks;
    const px = size / 256;
    for (let i = 0; i < o.planks; i++) {
      const y = i * ph;
      ctx.fillStyle = r() < 0.5 ? `rgba(0,0,0,${r() * 0.28})` : `rgba(255,235,200,${r() * 0.1})`;
      ctx.fillRect(0, y, size, ph);
      ctx.fillStyle = 'rgba(0,0,0,0.82)';
      ctx.fillRect(0, y, size, 1.6 * px);
      ctx.fillStyle = 'rgba(255,240,215,0.09)';
      ctx.fillRect(0, y + 1.6 * px, size, px);
      const joints = 1 + ((r() * 2) | 0);
      for (let j = 0; j < joints; j++) {
        const x = r() * size;
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.fillRect(x, y, 1.4 * px, ph);
        ctx.fillStyle = 'rgba(8,6,5,0.9)';
        for (const s of [-5, 5]) {
          for (const v of [0.25, 0.75]) {
            ctx.beginPath();
            ctx.arc(x + s * px, y + ph * v, 1.1 * px, 0, TAU);
            ctx.fill();
          }
        }
      }
      // a few long scratches
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = px * 0.7;
      for (let k = 0; k < 3; k++) {
        const sx0 = r() * size;
        const sy0 = y + r() * ph;
        ctx.beginPath();
        ctx.moveTo(sx0, sy0);
        ctx.lineTo(sx0 + (20 + r() * 60) * px, sy0 + (r() - 0.5) * 3 * px);
        ctx.stroke();
      }
    }
  });
}

export interface StoneOpts {
  seed: number;
  a: RGB;
  b: RGB;
  rows: number;
  cols: number;
  size?: number;
  mortar?: string;
}

/** Offset-course stone blocks / flagstones. Doubles as its own bump map. */
export function stoneTex(tr: Tracker, o: StoneOpts): THREE.CanvasTexture {
  const size = o.size ?? 512;
  return canvasTex(tr, size, size, (ctx) => {
    paintNoise(ctx, size, o.seed, 8, 5, o.a, o.b);
    const r = makeRng(o.seed + 5);
    const bw = size / o.cols;
    const bh = size / o.rows;
    const px = size / 256;
    for (let j = 0; j < o.rows; j++) {
      const off = j % 2 ? bw / 2 : 0;
      for (let i = -1; i < o.cols; i++) {
        const x = i * bw + off;
        const y = j * bh;
        ctx.fillStyle = r() < 0.5 ? `rgba(0,0,0,${r() * 0.3})` : `rgba(255,255,255,${r() * 0.08})`;
        ctx.fillRect(x, y, bw, bh);
        ctx.strokeStyle = o.mortar ?? 'rgba(0,0,0,0.85)';
        ctx.lineWidth = 2 * px;
        ctx.strokeRect(x, y, bw, bh);
        ctx.strokeStyle = 'rgba(255,255,255,0.06)';
        ctx.lineWidth = px;
        ctx.strokeRect(x + 2 * px, y + 2 * px, bw - 4 * px, bh - 4 * px);
        if (r() < 0.3) {
          ctx.strokeStyle = 'rgba(0,0,0,0.6)';
          ctx.lineWidth = px * 0.8;
          ctx.beginPath();
          let cx = x + r() * bw;
          let cy = y;
          ctx.moveTo(cx, cy);
          for (let k = 0; k < 5; k++) {
            cx += (r() - 0.5) * bw * 0.3;
            cy += bh / 5;
            ctx.lineTo(cx, cy);
          }
          ctx.stroke();
        }
      }
    }
  });
}

/** Soft radial falloff sprite (white centre to transparent). */
export function glowTex(tr: Tracker, inner = 0.0, size = 128): THREE.CanvasTexture {
  return canvasTex(tr, size, size, (ctx) => {
    const g = ctx.createRadialGradient(size / 2, size / 2, inner * size * 0.5, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.38)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  });
}

/** Light-shaft gradient: bright at v=1 (source), soft sides, fading out along the length. */
export function shaftTex(tr: Tracker): THREE.CanvasTexture {
  return canvasTex(tr, 64, 256, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / (w - 1);
        const v = y / (h - 1);
        const side = Math.sin(u * Math.PI) ** 1.5;
        const len = (1 - v) ** 1.6 * smooth(0, 0.06, v);
        const i = (y * w + x) * 4;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = 255 * side * len;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  });
}

export function fitText(ctx: Ctx, text: string, cx: number, y: number, maxW: number, px: number, font: string, weight = 'bold'): void {
  let s = px;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) {
    ctx.font = `${weight} ${s}px ${font}`;
    if (ctx.measureText(text).width <= maxW) break;
    s *= 0.9;
  }
  ctx.fillText(text, cx, y);
}

export const SLAB = '"Rye", "Zilla Slab", Georgia, "Times New Roman", serif';

// ---------------------------------------------------------------- geometry merging

export interface PartOpts {
  p?: V3;
  r?: number | V3;
  s?: number | V3;
  c?: THREE.ColorRepresentation;
  /** 'box' (default) projects world-space UVs; 'keep' leaves the primitive's own UVs. */
  uv?: 'box' | 'keep';
  flat?: boolean;
  m?: THREE.Matrix4;
}

const _mat = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _eul = new THREE.Euler();
const _pos = new THREE.Vector3();
const _scl = new THREE.Vector3();
const _col = new THREE.Color();
const _up = new THREE.Vector3(0, 1, 0);
const _v2 = new THREE.Vector2();

function compose(p: V3, r: number | V3, s: number | V3): THREE.Matrix4 {
  if (typeof r === 'number') _eul.set(0, r, 0);
  else _eul.set(r[0], r[1], r[2]);
  if (typeof s === 'number') _scl.set(s, s, s);
  else _scl.set(s[0], s[1], s[2]);
  return new THREE.Matrix4().compose(_pos.set(p[0], p[1], p[2]), _quat.setFromEuler(_eul), _scl);
}

const toVec = (p: Pt): THREE.Vector3 => (Array.isArray(p) ? new THREE.Vector3(p[0], p[1], p[2]) : p.clone());

/** Collects transformed, vertex-tinted parts and bakes them into a single mesh. */
export class Merger {
  private parts: THREE.BufferGeometry[] = [];
  private stack: THREE.Matrix4[] = [new THREE.Matrix4()];

  constructor(private uvScale = 0.5) {}

  /** Run `fn` with a local transform pushed (nestable). Mergers in `also` share the same transform. */
  at(p: V3, r: number | V3, fn: () => void, s: number | V3 = 1, ...also: Merger[]): this {
    const local = compose(p, r, s);
    const all = [this, ...also];
    for (const m of all) m.stack.push(m.stack[m.stack.length - 1].clone().multiply(local));
    fn();
    for (const m of all) m.stack.pop();
    return this;
  }

  add(geo: THREE.BufferGeometry, o: PartOpts = {}): this {
    let g = geo;
    if (geo.index) {
      g = geo.toNonIndexed();
      geo.dispose();
    }
    const local = o.m ?? compose(o.p ?? [0, 0, 0], o.r ?? 0, o.s ?? 1);
    g.applyMatrix4(_mat.multiplyMatrices(this.stack[this.stack.length - 1], local));
    if (o.flat || !g.attributes.normal) g.computeVertexNormals();
    const pos = g.attributes.position as THREE.BufferAttribute;
    const n = pos.count;
    if (o.uv !== 'keep' || !g.attributes.uv) {
      const uv = new Float32Array(n * 2);
      const a = pos.array as Float32Array;
      const sc = this.uvScale;
      for (let i = 0; i + 2 < n; i += 3) {
        const o3 = i * 3;
        const e1x = a[o3 + 3] - a[o3], e1y = a[o3 + 4] - a[o3 + 1], e1z = a[o3 + 5] - a[o3 + 2];
        const e2x = a[o3 + 6] - a[o3], e2y = a[o3 + 7] - a[o3 + 1], e2z = a[o3 + 8] - a[o3 + 2];
        const nx = Math.abs(e1y * e2z - e1z * e2y);
        const ny = Math.abs(e1z * e2x - e1x * e2z);
        const nz = Math.abs(e1x * e2y - e1y * e2x);
        for (let k = 0; k < 3; k++) {
          const q = o3 + k * 3;
          const x = a[q], y = a[q + 1], z = a[q + 2];
          let u: number, v: number;
          if (nx >= ny && nx >= nz) {
            u = z;
            v = y;
          } else if (ny >= nz) {
            u = x;
            v = z;
          } else {
            u = x;
            v = y;
          }
          uv[(i + k) * 2] = u * sc;
          uv[(i + k) * 2 + 1] = v * sc;
        }
      }
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    _col.set(o.c ?? 0xffffff);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      col[i * 3] = _col.r;
      col[i * 3 + 1] = _col.g;
      col[i * 3 + 2] = _col.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv' && name !== 'color') g.deleteAttribute(name);
    }
    g.morphAttributes = {};
    this.parts.push(g);
    return this;
  }

  /** Box sitting on `y` (its base). */
  box(w: number, h: number, d: number, x: number, y: number, z: number, c?: THREE.ColorRepresentation, ry = 0): this {
    return this.add(new THREE.BoxGeometry(w, h, d), { p: [x, y + h / 2, z], r: ry, c });
  }

  /** Upright cylinder sitting on `y` (its base). */
  cyl(rTop: number, rBot: number, h: number, x: number, y: number, z: number, c?: THREE.ColorRepresentation, seg = 10): this {
    return this.add(new THREE.CylinderGeometry(rTop, rBot, h, seg), { p: [x, y + h / 2, z], c });
  }

  /** Tapered cylinder between two points (radius r0 at a, r1 at b). */
  limb(a: Pt, b: Pt, r0: number, r1: number, c?: THREE.ColorRepresentation, seg = 6): this {
    const va = toVec(a);
    const d = toVec(b).sub(va);
    const len = d.length() || 1e-4;
    const mid = va.addScaledVector(d, 0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(_up, d.normalize());
    const m = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1));
    return this.add(new THREE.CylinderGeometry(r1, r0, len, seg), { m, c });
  }

  get count(): number {
    return this.parts.length;
  }

  build(material: THREE.Material, cast = false, receive = true): THREE.Mesh {
    const merged = mergeGeometries(this.parts, false);
    if (!merged) throw new Error('arena kit: merge failed');
    for (const p of this.parts) p.dispose();
    this.parts = [];
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    return mesh;
  }
}

/** Roughen a primitive into a faceted rock: position-hashed jitter + flat normals. */
export function rockify(geo: THREE.BufferGeometry, amt: number, seed = 1): THREE.BufferGeometry {
  let g = geo;
  if (geo.index) {
    g = geo.toNonIndexed();
    geo.dispose();
  }
  const p = g.attributes.position as THREE.BufferAttribute;
  const h = (x: number, y: number, z: number, k: number): number => {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + k * 19.19 + seed * 3.3) * 43758.5453;
    return s - Math.floor(s) - 0.5;
  };
  for (let i = 0; i < p.count; i++) {
    const x = Math.round(p.getX(i) * 500) / 500;
    const y = Math.round(p.getY(i) * 500) / 500;
    const z = Math.round(p.getZ(i) * 500) / 500;
    p.setXYZ(i, x + h(x, y, z, 1) * amt, y + h(x, y, z, 2) * amt, z + h(x, y, z, 3) * amt);
  }
  g.computeVertexNormals();
  return g;
}

/** Pointed (gothic) arch outline: base at y=0, springing at `h`, apex at `h + rise`. */
export function archShape(w: number, h: number, rise: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(w / 2, 0);
  s.lineTo(w / 2, h);
  s.quadraticCurveTo(w / 2, h + rise * 0.62, 0, h + rise);
  s.quadraticCurveTo(-w / 2, h + rise * 0.62, -w / 2, h);
  s.lineTo(-w / 2, 0);
  return s;
}

/** Two crossed quads from `from` to `to`, widening w0 → w1 (v=1 at the source). */
export function shaftGeo(from: THREE.Vector3, to: THREE.Vector3, w0: number, w1: number): THREE.BufferGeometry {
  const axis = to.clone().sub(from).normalize();
  const ref = Math.abs(axis.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : _up;
  const s1 = new THREE.Vector3().crossVectors(axis, ref).normalize();
  const s2 = new THREE.Vector3().crossVectors(axis, s1).normalize();
  const pos: number[] = [];
  const uv: number[] = [];
  const nor: number[] = [];
  for (const s of [s1, s2]) {
    const a = from.clone().addScaledVector(s, -w0 / 2);
    const b = from.clone().addScaledVector(s, w0 / 2);
    const c = to.clone().addScaledVector(s, w1 / 2);
    const d = to.clone().addScaledVector(s, -w1 / 2);
    for (const [v, u, w] of [[a, 0, 1], [b, 1, 1], [c, 1, 0], [a, 0, 1], [c, 1, 0], [d, 0, 0]] as [THREE.Vector3, number, number][]) {
      pos.push(v.x, v.y, v.z);
      uv.push(u, w);
      nor.push(0, 1, 0);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/** Flat, upward-facing glow quads (fake light pools). */
export function groundQuads(list: { x: number; z: number; r: number; y?: number }[]): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const nor: number[] = [];
  for (const q of list) {
    const y = q.y ?? 0.02;
    const c: [number, number, number, number][] = [[-1, -1, 0, 0], [-1, 1, 0, 1], [1, 1, 1, 1], [-1, -1, 0, 0], [1, 1, 1, 1], [1, -1, 1, 0]];
    for (const [dx, dz, u, v] of c) {
      pos.push(q.x + dx * q.r, y, q.z + dz * q.r);
      uv.push(u, v);
      nor.push(0, 1, 0);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

export function mergeRaw(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const g = mergeGeometries(list, false);
  if (!g) throw new Error('arena kit: merge failed');
  for (const l of list) l.dispose();
  return g;
}

/** Jagged far-horizon silhouette strip (plateaus when `mesa` is set). */
export function horizonRing(radius: number, base: number, amp: number, seed: number, mesa: boolean, segs = 120): THREE.BufferGeometry {
  const r = makeRng(seed);
  const hs: number[] = [];
  let cur = r();
  let hold = 0;
  for (let i = 0; i < segs; i++) {
    if (hold-- <= 0) {
      cur = r();
      hold = mesa ? 2 + ((r() * 6) | 0) : 0;
    }
    hs.push(base + amp * (mesa ? cur * cur : cur) + (mesa ? r() * amp * 0.04 : 0));
  }
  if (!mesa) for (let k = 0; k < 2; k++) for (let i = 0; i < segs; i++) hs[i] = (hs[i] + hs[(i + 1) % segs] + hs[(i + segs - 1) % segs]) / 3 + (k ? r() * amp * 0.08 : 0);
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * TAU;
    const x = Math.cos(a) * radius;
    const z = Math.sin(a) * radius;
    pos.push(x, -6, z, x, hs[i % segs], z);
    if (i < segs) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

/** Inward-facing sky sphere painted from a canvas (top row = zenith, middle row = horizon). */
export function skyDome(tr: Tracker, radius: number, draw: (ctx: Ctx, w: number, h: number) => void): THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial> {
  const tex = canvasTex(tr, 1024, 512, draw);
  tex.wrapT = THREE.ClampToEdgeWrapping;
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 40, 20), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  return mesh;
}

export function glowMat(map: THREE.Texture | null, color: THREE.Color, opacity = 1): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ map, color, opacity, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
}

// ---------------------------------------------------------------- particles

export interface ParticleOpts {
  count: number;
  seed: number;
  box: V3;
  vel: V3;
  /** World-space sprite size in metres. */
  size: number;
  color: THREE.ColorRepresentation;
  opacity: number;
  intensity?: number;
  additive?: boolean;
  sway?: number;
  /** >0 turns the sprite into a thin vertical streak (rain). */
  streak?: number;
  /** Fade in at the bottom of the box and out toward the top (plumes). */
  plume?: boolean;
  grow?: number;
  twinkle?: number;
  twinkleSpeed?: number;
  /** Box centre height; x/z follow the focus unless `anchor` is given. */
  centreY: number;
  anchor?: V3;
}

const PARTICLE_VERT = /* glsl */ `
uniform float uTime, uSize, uSway, uGrow, uViewH, uPlume, uTwinkle, uTwSpeed;
uniform vec3 uCentre, uBox, uVel;
attribute vec4 aSeed;
varying float vAlpha;
void main() {
  vec3 p = position * uBox + uVel * uTime * (0.6 + 0.8 * aSeed.x);
  p.x += sin(uTime * (0.3 + aSeed.y) + aSeed.z * 6.283) * uSway;
  p.z += cos(uTime * (0.25 + aSeed.x * 0.7) + aSeed.w * 6.283) * uSway;
  p.y += sin(uTime * (0.2 + aSeed.w * 0.5) + aSeed.y * 6.283) * uSway * 0.4;
  vec3 lo = uCentre - 0.5 * uBox;
  vec3 q = mod(p - lo, uBox);
  vec3 h = q / uBox;
  float a = smoothstep(0.0, 0.1, h.x) * (1.0 - smoothstep(0.9, 1.0, h.x)) * smoothstep(0.0, 0.1, h.z) * (1.0 - smoothstep(0.9, 1.0, h.z));
  a *= mix(smoothstep(0.0, 0.06, h.y) * (1.0 - smoothstep(0.94, 1.0, h.y)), smoothstep(0.0, 0.12, h.y) * (1.0 - smoothstep(0.45, 1.0, h.y)), uPlume);
  vec4 mv = viewMatrix * vec4(lo + q, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = uSize * (0.5 + aSeed.z) * (1.0 + uGrow * h.y);
  gl_PointSize = size * projectionMatrix[1][1] * uViewH * 0.5 / max(0.1, -mv.z);
  a *= smoothstep(0.4, 1.6, -mv.z);
  a *= 1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * uTwSpeed * (0.6 + aSeed.y) + aSeed.x * 40.0));
  vAlpha = a;
}`;

const PARTICLE_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity, uStreak;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a;
  if (uStreak > 0.0) {
    a = (1.0 - smoothstep(0.0, 1.0, abs(c.x) * 2.0 * uStreak)) * (1.0 - smoothstep(0.25, 0.5, abs(c.y)));
  } else {
    a = 1.0 - smoothstep(0.0, 1.0, length(c) * 2.0);
    a *= a;
  }
  gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Wrap-around ambient particles animated entirely in the vertex shader. */
export class Particles {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private centre = new THREE.Vector3();
  private anchored: boolean;

  constructor(private o: ParticleOpts) {
    const r = makeRng(o.seed);
    const pos = new Float32Array(o.count * 3);
    const seed = new Float32Array(o.count * 4);
    for (let i = 0; i < pos.length; i++) pos[i] = r();
    for (let i = 0; i < seed.length; i++) seed[i] = r();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    this.anchored = !!o.anchor;
    if (o.anchor) this.centre.set(o.anchor[0], o.anchor[1], o.anchor[2]);
    else this.centre.set(0, o.centreY, 0);
    const m = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: o.size },
        uSway: { value: o.sway ?? 0 },
        uGrow: { value: o.grow ?? 0 },
        uViewH: { value: 900 },
        uPlume: { value: o.plume ? 1 : 0 },
        uTwinkle: { value: o.twinkle ?? 0 },
        uTwSpeed: { value: o.twinkleSpeed ?? 3 },
        uCentre: { value: this.centre },
        uBox: { value: new THREE.Vector3(o.box[0], o.box[1], o.box[2]) },
        uVel: { value: new THREE.Vector3(o.vel[0], o.vel[1], o.vel[2]) },
        uColor: { value: hdr(o.color, o.intensity ?? 1) },
        uOpacity: { value: o.opacity },
        uStreak: { value: o.streak ?? 0 },
      },
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.points.onBeforeRender = (renderer) => {
      m.uniforms.uViewH.value = renderer.getDrawingBufferSize(_v2).y;
    };
  }

  set opacity(v: number) {
    this.points.material.uniforms.uOpacity.value = v;
  }

  update(time: number, focus: THREE.Vector3): void {
    this.points.material.uniforms.uTime.value = time;
    if (!this.anchored) this.centre.set(focus.x, this.o.centreY, focus.z);
  }
}

export interface BurstOpts {
  max: number;
  seed: number;
  color: THREE.ColorRepresentation;
  size: number;
  intensity?: number;
  additive?: boolean;
  gravity?: number;
  drag?: number;
  life?: number;
  grow?: number;
  opacity?: number;
}

const BURST_VERT = /* glsl */ `
uniform float uSize, uGrow, uViewH;
attribute float aLife;
varying float vAlpha;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = aLife > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = uSize * (1.0 + (1.0 - aLife) * uGrow) * projectionMatrix[1][1] * uViewH * 0.5 / max(0.1, -mv.z);
  vAlpha = smoothstep(0.0, 0.12, 1.0 - aLife) * aLife;
}`;

/** Small CPU pool for one-shot impact puffs (dust, sparks, spray). */
export class Burst {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private pos: Float32Array;
  private vel: Float32Array;
  private life: Float32Array;
  private head = 0;
  private active = false;
  private rng: RNG;

  constructor(private o: BurstOpts) {
    this.rng = makeRng(o.seed);
    this.pos = new Float32Array(o.max * 3);
    this.vel = new Float32Array(o.max * 3);
    this.life = new Float32Array(o.max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aLife', new THREE.BufferAttribute(this.life, 1).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.ShaderMaterial({
      uniforms: {
        uSize: { value: o.size },
        uGrow: { value: o.grow ?? 1.5 },
        uViewH: { value: 900 },
        uColor: { value: hdr(o.color, o.intensity ?? 1) },
        uOpacity: { value: o.opacity ?? 0.6 },
        uStreak: { value: 0 },
      },
      vertexShader: BURST_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
    this.points.onBeforeRender = (renderer) => {
      m.uniforms.uViewH.value = renderer.getDrawingBufferSize(_v2).y;
    };
  }

  emit(at: THREE.Vector3, count: number, speed: number, lift: number): void {
    const r = this.rng;
    for (let n = 0; n < count; n++) {
      const i = this.head;
      this.head = (this.head + 1) % this.o.max;
      const a = r() * TAU;
      const s = speed * (0.25 + 0.75 * r());
      this.vel[i * 3] = Math.cos(a) * s;
      this.vel[i * 3 + 1] = lift * (0.3 + r());
      this.vel[i * 3 + 2] = Math.sin(a) * s;
      this.pos[i * 3] = at.x + (r() - 0.5) * 0.3;
      this.pos[i * 3 + 1] = Math.max(0.05, at.y + (r() - 0.5) * 0.3);
      this.pos[i * 3 + 2] = at.z + (r() - 0.5) * 0.3;
      this.life[i] = 0.7 + 0.3 * r();
    }
    this.active = true;
  }

  update(dt: number): void {
    if (!this.active) return;
    const g = this.o.gravity ?? 2;
    const drag = Math.max(0, 1 - (this.o.drag ?? 1.5) * dt);
    const decay = dt / (this.o.life ?? 1.2);
    let any = false;
    for (let i = 0; i < this.o.max; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= decay;
      any = true;
      const k = i * 3;
      this.vel[k] *= drag;
      this.vel[k + 1] = this.vel[k + 1] * drag - g * dt;
      this.vel[k + 2] *= drag;
      this.pos[k] += this.vel[k] * dt;
      this.pos[k + 1] = Math.max(0.03, this.pos[k + 1] + this.vel[k + 1] * dt);
      this.pos[k + 2] += this.vel[k + 2] * dt;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.aLife.needsUpdate = true;
    this.active = any;
  }
}

// ---------------------------------------------------------------- flames

const FLAME_VERT = /* glsl */ `
uniform float uTime, uGust;
attribute float aPhase;
varying float vH;
varying float vFl;
void main() {
  vec3 p = position;
  float h = p.y;
  float fl = sin(uTime * 11.0 + aPhase * 40.0) * 0.5 + sin(uTime * 17.3 + aPhase * 71.0) * 0.5;
  p.y *= 1.0 + 0.2 * fl;
  p.x += h * h * (0.14 * sin(uTime * 6.0 + aPhase * 20.0) + uGust * sin(uTime * 23.0 + aPhase * 9.0));
  p.z += h * h * (0.12 * cos(uTime * 5.3 + aPhase * 31.0) + uGust * cos(uTime * 19.0 + aPhase * 5.0));
  vH = h;
  vFl = fl;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`;

const FLAME_FRAG = /* glsl */ `
uniform vec3 uCore, uOuter;
uniform float uIntensity;
varying float vH;
varying float vFl;
void main() {
  vec3 col = mix(uCore, uOuter, smoothstep(0.15, 0.95, vH)) * uIntensity * (0.86 + 0.14 * vFl);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Instanced teardrop flames flickering in the vertex shader (one draw call). */
export class FlameField {
  readonly mesh: THREE.InstancedMesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  gust = 0;

  constructor(flames: { x: number; y: number; z: number; s: number }[], core: THREE.ColorRepresentation, outer: THREE.ColorRepresentation, intensity: number, seed: number) {
    const prof = [[0, 0], [0.3, 0.12], [0.36, 0.32], [0.26, 0.6], [0.1, 0.88], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y));
    const g = new THREE.LatheGeometry(prof, 6);
    const r = makeRng(seed);
    const phase = new Float32Array(flames.length);
    for (let i = 0; i < phase.length; i++) phase[i] = r();
    g.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phase, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uGust: { value: 0 },
        uCore: { value: new THREE.Color(core) },
        uOuter: { value: new THREE.Color(outer) },
        uIntensity: { value: intensity },
      },
      vertexShader: FLAME_VERT,
      fragmentShader: FLAME_FRAG,
    });
    this.mesh = new THREE.InstancedMesh(g, m, flames.length);
    const mat = new THREE.Matrix4();
    flames.forEach((f, i) => {
      mat.makeScale(f.s, f.s * (1.1 + r() * 0.5), f.s).setPosition(f.x, f.y, f.z);
      this.mesh.setMatrixAt(i, mat);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.frustumCulled = false;
  }

  update(dt: number, time: number): void {
    this.gust *= Math.exp(-3 * dt);
    const u = this.mesh.material.uniforms;
    u.uTime.value = time;
    u.uGust.value = this.gust;
  }
}

// ---------------------------------------------------------------- pendulums

const _wp = new THREE.Vector3();

/** Damped two-axis swing for anything hanging from a pivot. */
export class Pendulum {
  private ax = 0;
  private az = 0;
  private vx = 0;
  private vz = 0;

  constructor(readonly pivot: THREE.Object3D, private freq = 1.6, private damp = 0.5, private idle = 0.015, private phase = 0, private gain = 1) {}

  update(dt: number, time: number): void {
    const w2 = this.freq * this.freq;
    this.vx += (-w2 * this.ax - this.damp * this.vx) * dt;
    this.vz += (-w2 * this.az - this.damp * this.vz) * dt;
    this.ax = Math.max(-0.6, Math.min(0.6, this.ax + this.vx * dt));
    this.az = Math.max(-0.6, Math.min(0.6, this.az + this.vz * dt));
    this.pivot.rotation.set(this.ax + this.idle * Math.sin(time * 0.7 + this.phase), 0, this.az + this.idle * Math.cos(time * 0.55 + this.phase * 1.7));
  }

  /** Shove the bob away from `from`; falls off with distance. */
  kick(from: THREE.Vector3, power: number): void {
    this.pivot.getWorldPosition(_wp);
    const dx = _wp.x - from.x;
    const dz = _wp.z - from.z;
    const d2 = dx * dx + dz * dz;
    const d = Math.sqrt(d2) || 1;
    const k = (power * this.gain * 1.4) / (1 + d2 / 70);
    this.vz += (dx / d) * k;
    this.vx -= (dz / d) * k;
  }
}

// ---------------------------------------------------------------- arena wrapper

export function makeKeyLight(group: THREE.Group, color: THREE.ColorRepresentation, intensity: number, offset: THREE.Vector3): THREE.DirectionalLight {
  const l = new THREE.DirectionalLight(color, intensity);
  l.castShadow = true;
  l.shadow.mapSize.set(2048, 2048);
  const c = l.shadow.camera;
  c.left = c.bottom = -9;
  c.right = c.top = 9;
  c.near = 0.5;
  c.far = offset.length() + 26;
  c.updateProjectionMatrix();
  l.shadow.bias = -0.0005;
  l.shadow.normalBias = 0.035;
  l.position.copy(offset);
  group.add(l, l.target);
  return l;
}

export interface ArenaDef {
  id: ArenaId;
  group: THREE.Group;
  tracker: Tracker;
  background: THREE.Color;
  fog: THREE.FogExp2;
  keyLight: THREE.DirectionalLight;
  keyOffset: THREE.Vector3;
  look: ArenaLook;
  update(dt: number, time: number, focus: THREE.Vector3): void;
  impact(pos: THREE.Vector3, power: number): void;
}

export function finishArena(d: ArenaDef): Arena {
  return {
    id: d.id,
    group: d.group,
    radius: ARENA_RADIUS,
    background: d.background,
    fog: d.fog,
    keyLight: d.keyLight,
    look: d.look,
    update(dt, time, focus) {
      d.keyLight.position.copy(focus).add(d.keyOffset);
      d.update(Math.min(Math.max(dt, 0), 0.05), time, focus);
    },
    impact(pos, power) {
      d.impact(pos, Math.min(1, Math.max(0, power)));
    },
    dispose() {
      d.tracker.disposeAll(d.group);
      d.group.clear();
    },
  };
}
