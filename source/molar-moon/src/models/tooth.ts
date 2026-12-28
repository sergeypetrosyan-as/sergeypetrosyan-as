import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, Mesh, Sphere, Vector3 } from 'three';
import { clamp, noise3, smoothstep, type Rng } from '../core/math';
import type { ToothSlot } from './anatomy';
import { toothGeometry } from './tooth-geometry';
import { createToothMaterial, type ToothUniforms } from './tooth-material';

export type CavitySite = 'occlusal' | 'buccal' | 'neck';

export interface ToothStats {
  /** 1 = untouched, 0 = spotless. */
  plaque: number;
  tartar: number;
  stain: number;
  /** Share of the decayed material removed. */
  excavated: number;
  /** Share of the carved cavity refilled to the surface. */
  filled: number;
  /** Share of the filling already hardened. */
  cured: number;
  /** Mean excess filling above the original surface, 0..1. */
  overfill: number;
  /** Polish on the filling, 0..1. */
  fillGloss: number;
  gel: number;
  debris: number;
}

const OVERFILL = 0.055;

/**
 * A tooth whose surface is a field of per-vertex material values. Instruments only ever edit the
 * field (scrape plaque, carve depth, add composite); treatments only ever measure it.
 */
export class Tooth {
  readonly group = new Group();
  readonly mesh: Mesh<BufferGeometry, ReturnType<typeof createToothMaterial>>;
  readonly uniforms: ToothUniforms;
  readonly count: number;
  readonly crownVerts: Uint32Array;

  readonly plaque: Float32Array;
  readonly tartar: Float32Array;
  readonly stain: Float32Array;
  /** How deep the decay reaches at each vertex, in cm. */
  readonly decay: Float32Array;
  readonly depth: Float32Array;
  readonly fill: Float32Array;
  readonly gloss: Float32Array;
  readonly gel: Float32Array;
  readonly debris: Float32Array;
  readonly uncured: Float32Array;

  /** Local-space centre of the cavity, when there is one. */
  cavity: { center: Vector3; axis: Vector3; radius: number; depth: number } | null = null;
  present = true;
  /** Being extracted: its roots must be drawn. */
  loose = false;
  stats: ToothStats = { plaque: 0, tartar: 0, stain: 0, excavated: 0, filled: 0, cured: 0, overfill: 0, fillGloss: 0, gel: 0, debris: 0 };

  private readonly base: Float32Array;
  private readonly baseN: Float32Array;
  private readonly dir: Float32Array;
  private readonly groove: Float32Array;
  private readonly film: BufferAttribute;
  private readonly work: BufferAttribute;
  private readonly misc: BufferAttribute;
  private readonly crownCount: number;
  private readonly full: number;
  private start = { plaque: 0, tartar: 0, stain: 0, decay: 0 };
  private dirty = true;

  constructor(readonly slot: ToothSlot) {
    const src = toothGeometry(slot.arch, slot.place, slot.mesial < 0);
    const n = (this.count = src.positions.length / 3);
    this.base = src.positions;
    this.baseN = src.normals;
    this.dir = src.normals.slice();
    this.groove = src.groove;
    this.crownCount = src.crownCount;
    this.full = src.index.length;
    const f = () => new Float32Array(n);
    this.plaque = f(); this.tartar = f(); this.stain = f(); this.decay = f(); this.depth = f();
    this.fill = f(); this.gloss = f(); this.gel = f(); this.debris = f(); this.uncured = f();

    const g = new BufferGeometry();
    const dyn = (size: number, data = new Float32Array(n * size)) => new BufferAttribute(data, size).setUsage(DynamicDrawUsage);
    g.setIndex(new BufferAttribute(src.index, 1));
    g.setAttribute('position', dyn(3, src.positions.slice()));
    g.setAttribute('normal', dyn(3, src.normals.slice()));
    g.setAttribute('aFilm', (this.film = dyn(4)));
    g.setAttribute('aWork', (this.work = dyn(4)));
    g.setAttribute('aMisc', (this.misc = dyn(4)));
    g.boundingSphere = new Sphere(new Vector3(0, (slot.spec.h - slot.spec.r) / 2, 0), (slot.spec.h + slot.spec.r) / 2 + 0.25);
    g.setDrawRange(0, this.crownCount);

    const verts: number[] = [];
    for (let i = 0; i < n; i++) if (this.base[i * 3 + 1] > -0.02) verts.push(i);
    this.crownVerts = new Uint32Array(verts);

    const material = createToothMaterial(slot.spec.h, slot.place <= 3);
    this.uniforms = material.u;
    this.mesh = new Mesh(g, material);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.userData.tooth = this;
    this.group.matrixAutoUpdate = false;
    this.group.matrix.copy(slot.matrix);
    this.group.add(this.mesh);
  }

  get fdi(): number { return this.slot.fdi; }
  get height(): number { return this.slot.spec.h; }

  showRoots(on: boolean): void {
    this.mesh.geometry.setDrawRange(0, on ? this.full : this.crownCount);
  }

  setPresent(on: boolean): void { this.present = on; }

  // ---- seeding ------------------------------------------------------------

  /** Soft film: thickest near the gum and between teeth, never quite uniform. */
  seedPlaque(amount: number, r: Rng): void {
    const o = r() * 50, { h, w } = this.slot.spec;
    for (const i of this.crownVerts) {
      const x = this.base[i * 3], y = this.base[i * 3 + 1], z = this.base[i * 3 + 2];
      const low = 1 - smoothstep(0.15, 0.95, y / h);
      const between = smoothstep(0.25, 0.5, Math.abs(x) / w);
      // The tongue wipes the inner side, so film gathers where the dentist can see it.
      const facing = 0.12 + 0.88 * smoothstep(-0.45, 0.25, this.baseN[i * 3 + 2]);
      const v = facing * (0.35 + 0.75 * low + 0.35 * between + 0.4 * this.groove[i]) * amount * (0.45 + noise3(x * 5 + o, y * 5, z * 5) * 1.1);
      this.plaque[i] = clamp(Math.max(this.plaque[i], v));
    }
    this.freeze();
  }

  /** Hard crust clinging to the gum line. `lingual` puts it on the tongue side. */
  seedTartar(amount: number, r: Rng, lingual = false): void {
    const o = r() * 50, { h } = this.slot.spec;
    for (const i of this.crownVerts) {
      const x = this.base[i * 3], y = this.base[i * 3 + 1], z = this.base[i * 3 + 2];
      const facing = this.baseN[i * 3 + 2] * (lingual ? -1 : 1);
      const edge = (0.2 + 0.28 * amount) + 0.28 * (noise3(x * 6 + o, 3, z * 6) - 0.5);
      const v = smoothstep(edge + 0.1, edge - 0.08, y / h) * smoothstep(-0.05, 0.4, facing) * (0.6 + 0.6 * noise3(x * 13 + o, y * 13, z * 13));
      this.tartar[i] = clamp(Math.max(this.tartar[i], v * (0.6 + amount * 0.6)));
    }
    this.freeze();
  }

  seedStain(amount: number, r: Rng): void {
    const o = r() * 50;
    for (const i of this.crownVerts) {
      const x = this.base[i * 3], y = this.base[i * 3 + 1], z = this.base[i * 3 + 2];
      this.stain[i] = clamp(amount * (0.5 + 0.8 * noise3(x * 4 + o, y * 1.6, z * 4) + 0.3 * this.groove[i]));
    }
    this.freeze();
  }

  seedCavity(site: CavitySite, radius: number, depth: number, r: Rng): void {
    const { h } = this.slot.spec;
    const o = r() * 50;
    const want = site === 'occlusal' ? [0, h, 0] : site === 'buccal' ? [0.03, h * 0.52, 9] : [0, h * 0.2, 9];
    let best = -1, bestD = 1e9;
    for (const i of this.crownVerts) {
      const x = this.base[i * 3], y = this.base[i * 3 + 1], z = this.base[i * 3 + 2];
      const d = site === 'occlusal'
        ? Math.hypot(x, z) + (this.baseN[i * 3 + 1] < 0.3 ? 5 : 0)
        : Math.hypot(x - want[0], y - want[1]) + (this.baseN[i * 3 + 2] < 0.3 ? 5 : 0);
      if (d < bestD) { bestD = d; best = i; }
    }
    const center = new Vector3().fromArray(this.base, best * 3);
    const axis = site === 'occlusal' ? new Vector3(0, 1, 0) : new Vector3().fromArray(this.baseN, best * 3);
    this.cavity = { center, axis, radius, depth };
    for (const i of this.crownVerts) {
      const x = this.base[i * 3] - center.x, y = this.base[i * 3 + 1] - center.y, z = this.base[i * 3 + 2] - center.z;
      const d = Math.hypot(x, y, z) * (0.82 + 0.4 * noise3(x * 6 + o, y * 6, z * 6));
      const blend = smoothstep(radius * 1.9, radius * 0.9, d) * 0.9;
      if (blend > 0) {
        const nx = this.dir[i * 3] * (1 - blend) + axis.x * blend;
        const ny = this.dir[i * 3 + 1] * (1 - blend) + axis.y * blend;
        const nz = this.dir[i * 3 + 2] * (1 - blend) + axis.z * blend;
        const l = Math.hypot(nx, ny, nz) || 1;
        this.dir[i * 3] = nx / l; this.dir[i * 3 + 1] = ny / l; this.dir[i * 3 + 2] = nz / l;
      }
      const v = smoothstep(radius, radius * 0.35, d);
      if (v > 0.05) this.decay[i] = Math.max(this.decay[i], depth * v);
    }
    this.freeze();
  }

  /** Breaks a corner off the crown (a fractured tooth that cannot be saved). */
  seedFracture(r: Rng): void {
    const { h, w } = this.slot.spec;
    const o = r() * 40, sx = r() > 0.5 ? 1 : -1;
    for (const i of this.crownVerts) {
      const x = this.base[i * 3], y = this.base[i * 3 + 1], z = this.base[i * 3 + 2];
      const plane = h * 0.42 - (x * sx) * 0.5 / w * h * 0.8 + (noise3(x * 5 + o, y, z * 5) - 0.5) * 0.22;
      const over = y - plane;
      if (over > 0) {
        this.dir[i * 3] = 0; this.dir[i * 3 + 1] = 1; this.dir[i * 3 + 2] = 0;
        this.depth[i] = over;
        this.decay[i] = over;
        this.stain[i] = Math.max(this.stain[i], 0.5);
      }
    }
    this.freeze();
  }

  // ---- editing ------------------------------------------------------------

  /** Calls `fn` for every crown vertex within `radius` of a local-space point, with a soft falloff. */
  brush(p: Vector3, radius: number, fn: (i: number, k: number) => void): void {
    const pos = this.mesh.geometry.attributes.position.array;
    const r2 = radius * radius;
    for (const i of this.crownVerts) {
      const dx = pos[i * 3] - p.x, dy = pos[i * 3 + 1] - p.y, dz = pos[i * 3 + 2] - p.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < r2) { const q = 1 - d2 / r2; fn(i, q * (2 - q)); }
    }
    this.dirty = true;
  }

  /** Undisturbed position of a vertex in tooth space. */
  at(i: number): [number, number, number] { return [this.base[i * 3], this.base[i * 3 + 1], this.base[i * 3 + 2]]; }

  each(fn: (i: number) => void): void {
    for (const i of this.crownVerts) fn(i);
    this.dirty = true;
  }

  /** Replaces the crown with ceramic: no cavity, no film, full gloss. */
  makeCeramic(): void {
    this.each((i) => {
      this.plaque[i] = this.tartar[i] = this.stain[i] = this.decay[i] = this.depth[i] = this.fill[i] = this.gel[i] = this.debris[i] = this.uncured[i] = 0;
      this.gloss[i] = 1;
    });
    this.uniforms.uCeramic.value = 1;
    this.uniforms.uShade.value = 0.05;
  }

  /** Remembers the current field as "before", so stats can be expressed as shares of it. */
  private freeze(): void {
    let p = 0, t = 0, s = 0, d = 0;
    for (const i of this.crownVerts) { p += this.plaque[i]; t += this.tartar[i]; s += this.stain[i]; d += this.decay[i]; }
    this.start = { plaque: p, tartar: t, stain: s, decay: d };
    this.dirty = true;
  }

  /** Pushes edits to the GPU and refreshes the statistics. Cheap when nothing changed. */
  commit(): void {
    if (!this.dirty) return;
    this.dirty = false;
    const g = this.mesh.geometry;
    const pos = g.attributes.position.array as Float32Array;
    const film = this.film.array as Float32Array, work = this.work.array as Float32Array, misc = this.misc.array as Float32Array;
    let p = 0, t = 0, s = 0, ex = 0, gelSum = 0, deb = 0;
    let holes = 0, filled = 0, cured = 0, over = 0, gloss = 0;
    for (const i of this.crownVerts) {
      const a = i * 3, b = i * 4;
      const depth = this.depth[i], fill = this.fill[i], tar = this.tartar[i], dec = this.decay[i];
      const crust = tar > 0.02 ? tar * (0.035 + 0.05 * noise3(this.base[a] * 14, this.base[a + 1] * 14, this.base[a + 2] * 14)) : 0;
      const k = -depth + fill + crust + this.plaque[i] * 0.008 + this.gel[i] * 0.035 + this.debris[i] * 0.012;
      pos[a] = this.base[a] + this.dir[a] * k;
      pos[a + 1] = this.base[a + 1] + this.dir[a + 1] * k;
      pos[a + 2] = this.base[a + 2] + this.dir[a + 2] * k;
      const left = dec > 0.004 ? clamp((dec - depth) / dec) : 0;
      film[b] = this.plaque[i]; film[b + 1] = tar; film[b + 2] = this.stain[i];
      film[b + 3] = left > 0.03 ? clamp(0.3 + dec * 3.2) * smoothstep(0, 0.3, left) * smoothstep(0, 0.05, dec) : 0;
      const covered = depth > 0.012 ? clamp(fill / depth) : 0;
      work[b] = Math.max(0, depth - fill); work[b + 1] = covered; work[b + 2] = this.gloss[i]; work[b + 3] = this.gel[i];
      misc[b] = this.groove[i] * (1 - covered); misc[b + 1] = this.debris[i]; misc[b + 2] = this.uncured[i];
      p += this.plaque[i]; t += tar; s += this.stain[i]; gelSum += this.gel[i]; deb += this.debris[i];
      ex += Math.min(depth, dec);
      if (depth > 0.02) {
        holes++;
        if (fill > depth - 0.03) filled++;
        if (fill > 0.005 && this.uncured[i] < 0.25) cured++;
        over += clamp((fill - depth) / OVERFILL);
        gloss += this.gloss[i];
      }
    }
    this.film.needsUpdate = this.work.needsUpdate = this.misc.needsUpdate = true;
    g.attributes.position.needsUpdate = true;
    this.rebuildNormals();
    const n = this.crownVerts.length, q = this.start;
    this.stats = {
      plaque: q.plaque > 1 ? p / q.plaque : 0,
      tartar: q.tartar > 1 ? t / q.tartar : 0,
      stain: q.stain > 1 ? s / q.stain : 0,
      excavated: q.decay > 0.01 ? ex / q.decay : 1,
      filled: holes ? filled / holes : 0,
      cured: holes ? cured / holes : 0,
      overfill: holes ? over / holes : 0,
      fillGloss: holes ? gloss / holes : 0,
      gel: gelSum / n,
      debris: deb / n,
    };
  }

  private rebuildNormals(): void {
    const g = this.mesh.geometry;
    const pos = g.attributes.position.array, idx = (g.index as BufferAttribute).array;
    const nor = g.attributes.normal.array as Float32Array;
    nor.fill(0);
    for (let i = 0; i < this.full; i += 3) {
      const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
      const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
      const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (const q of [a, b, c]) { nor[q] += nx; nor[q + 1] += ny; nor[q + 2] += nz; }
    }
    for (let i = 0; i < nor.length; i += 3) {
      const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1;
      nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l;
    }
    g.attributes.normal.needsUpdate = true;
  }

  static readonly OVERFILL = OVERFILL;

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
