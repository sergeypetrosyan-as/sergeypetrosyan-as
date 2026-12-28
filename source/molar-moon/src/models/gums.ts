import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Mesh, Vector3 } from 'three';
import { clamp, lerp, smoothstep } from '../core/math';
import { smax, smin, type Sdf } from '../core/sdf';
import { meshField } from '../core/surface-nets';
import { archPoint, SLOTS, type ArchName, type ToothSlot } from './anatomy';
import { createTissueMaterial, type TissueUniforms } from './tissue-material';

interface Sample { x: number; z: number; arc: number; ridge: number; half: number; bulge: number }

const REACH = 7.4;

/** Samples the ridge along the arch: papillae rise between teeth and flatten where one is missing. */
function sampleArch(arch: ArchName, missing: ReadonlySet<number>): Sample[] {
  const slots = SLOTS.filter((q) => q.arch === arch).sort((a, b) => a.arc - b.arc);
  const out: Sample[] = [];
  for (let arc = -REACH; arc <= REACH; arc += 0.09) {
    const p = archPoint(arch, arc);
    let near = slots[0];
    for (const q of slots) if (Math.abs(q.arc - arc) < Math.abs(near.arc - arc)) near = q;
    const u = clamp(Math.abs(near.arc - arc) / (near.spec.w / 2), 0, 1.6);
    const gone = missing.has(near.fdi);
    const front = near.place <= 3;
    const papilla = gone ? 0.02 : (front ? 0.33 : 0.24) * smoothstep(0.35, 1, u);
    const end = smoothstep(6.55, 7.3, Math.abs(arc));
    const neck = -near.spec.h * 0.98 * (arch === 'upper' ? -1 : 1);
    const toward = arch === 'upper' ? -1 : 1;
    out.push({
      x: p.x, z: p.z, arc,
      ridge: neck + toward * (papilla + (gone ? -0.1 : arch === 'lower' && !front ? 0.1 : 0.03) - end * 0.7),
      half: near.spec.d * (gone ? 0.34 : 0.43) * (1 - 0.2 * smoothstep(0.6, 1, u)) + 0.075,
      bulge: gone ? 0 : 0.045 * (1 - smoothstep(0, 0.9, u)),
    });
  }
  return out;
}

/** The gums of one arch, with the palate (upper) or the floor of the mouth (lower). */
export class Gums {
  readonly mesh: Mesh<BufferGeometry, ReturnType<typeof createTissueMaterial>>;
  readonly uniforms: TissueUniforms;
  /** Nearest tooth for every vertex (index into `slots`). */
  readonly owner: Uint8Array;
  readonly slots: ToothSlot[];
  readonly inflamed: Float32Array;
  readonly numb: Float32Array;
  readonly blood: Float32Array;
  readonly wound: Float32Array;
  /** 1 at the crest of the gum, 0 deep in the vestibule or on the palate. */
  readonly margin: Float32Array;
  readonly gel: Float32Array;

  private readonly base: Float32Array;
  private readonly state: BufferAttribute;
  private readonly startInflamed = new Map<number, number>();
  private dirty = true;

  constructor(readonly arch: ArchName, missing: ReadonlySet<number>) {
    this.slots = SLOTS.filter((q) => q.arch === arch);
    const samples = sampleArch(arch, missing);
    const up = arch === 'upper' ? 1 : -1;
    const nearest = (x: number, z: number): { s: Sample; d: number; side: number } => {
      let best = samples[0], bd = 1e9;
      for (const q of samples) { const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; best = q; } }
      const inside = Math.hypot(x, z + 4) < Math.hypot(best.x, best.z + 4);
      return { s: best, d: Math.sqrt(bd), side: inside ? -1 : 1 };
    };

    let lastX = NaN, lastZ = NaN, last = nearest(0, 0);
    const field: Sdf = (x, y, z) => {
      if (x !== lastX || z !== lastZ) { last = nearest(x, z); lastX = x; lastZ = z; }
      const { s, d, side } = last;
      // Depth into the gum, measured away from the biting surface.
      const depth = (y - s.ridge) * up;
      const swell = s.bulge * smoothstep(0.1, 0.5, depth) * (1 - smoothstep(0.9, 1.7, depth));
      const width = lerp(s.half, s.half + (side > 0 ? 0.24 : 0.42), smoothstep(0, 1.5, depth)) + (side > 0 ? swell : swell * 0.4);
      const ridge = smax(smax(d - width, -depth, 0.16), depth - (arch === 'upper' ? 2.1 : 1.8), 0.3);
      let roof: number;
      if (arch === 'upper') {
        const u = x / 2.5;
        const dome = 1.05 + 1.35 * Math.sqrt(Math.max(0.02, 1 - u * u * 0.92)) * smoothstep(0.6, -1.9, z) - 0.9 * smoothstep(-5.2, -7.6, z);
        const rugae = 0.035 * Math.sin(z * 7 + Math.abs(x) * 2.2) * smoothstep(-3.2, -1.4, z) * smoothstep(0.12, 0.5, Math.abs(x));
        const seam = 0.05 * Math.exp(-((x / 0.09) ** 2));
        roof = smax(smax((dome - rugae - seam - y) * 0.8, side > 0 ? d : -0.4, 0.2), y - 3.1, 0.2);
      } else {
        roof = smax(smax((y + 2.0) * 0.9, side > 0 ? d : -0.4, 0.2), -y - 3.0, 0.2);
      }
      return smin(ridge, roof, 0.35);
    };

    const y0 = arch === 'upper' ? -0.75 : -3.15, y1 = arch === 'upper' ? 3.25 : 0.75;
    const mesh = meshField(field, { min: [-3.95, y0, -7.4], max: [3.95, y1, 0.95] }, 0.098);
    const n = mesh.positions.length / 3;
    this.base = mesh.positions;
    this.owner = new Uint8Array(n);
    const f = () => new Float32Array(n);
    this.inflamed = f(); this.numb = f(); this.blood = f(); this.wound = f(); this.margin = f(); this.gel = f();
    const edge = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const x = mesh.positions[i * 3], y = mesh.positions[i * 3 + 1], z = mesh.positions[i * 3 + 2];
      let o = 0, bd = 1e9;
      this.slots.forEach((q, k) => { const d = (q.neck.x - x) ** 2 + (q.neck.z - z) ** 2; if (d < bd) { bd = d; o = k; } });
      this.owner[i] = o;
      const { s, d } = nearest(x, z);
      const depth = (y - s.ridge) * up;
      this.margin[i] = (1 - smoothstep(0.1, 0.85, depth)) * (1 - smoothstep(s.half + 0.25, s.half + 0.6, d));
      edge[i * 2] = 1 - smoothstep(0, 0.3, depth);
      edge[i * 2 + 1] = Math.max(smoothstep(0.9, 2, depth), smoothstep(-4.2, -6.6, z));
    }

    const g = new BufferGeometry();
    g.setIndex(new BufferAttribute(mesh.index, 1));
    g.setAttribute('position', new BufferAttribute(mesh.positions.slice(), 3).setUsage(DynamicDrawUsage));
    g.setAttribute('normal', new BufferAttribute(mesh.normals, 3));
    g.setAttribute('aState', (this.state = new BufferAttribute(new Float32Array(n * 4), 4).setUsage(DynamicDrawUsage)));
    g.setAttribute('aEdge', new BufferAttribute(edge, 2));
    const material = createTissueMaterial('gum');
    this.uniforms = material.u;
    this.mesh = new Mesh(g, material);
    this.mesh.receiveShadow = this.mesh.castShadow = true;
    this.mesh.userData.gums = this;
  }

  private forTooth(fdi: number, fn: (i: number) => void): void {
    const k = this.slots.findIndex((q) => q.fdi === fdi);
    for (let i = 0; i < this.owner.length; i++) if (this.owner[i] === k) fn(i);
    this.dirty = true;
  }

  /** The tooth whose gum contains a vertex. */
  toothAt(vertex: number): number { return this.slots[this.owner[vertex]].fdi; }

  inflame(fdi: number, amount: number): void {
    let sum = 0;
    const slot = this.slots.find((q) => q.fdi === fdi);
    if (!slot) return;
    this.forTooth(fdi, (i) => {
      // Only the cheek side swells: that is where the dentist can see and treat it.
      const across = (this.base[i * 3] - slot.neck.x) * slot.out.x + (this.base[i * 3 + 2] - slot.neck.z) * slot.out.z;
      this.inflamed[i] = amount * this.margin[i] * smoothstep(-0.12, 0.2, across); sum += this.inflamed[i]; });
    this.startInflamed.set(fdi, sum);
  }

  /** Remaining inflammation around a tooth, 1 = untreated. */
  inflammation(fdi: number): number {
    const start = this.startInflamed.get(fdi);
    if (!start) return 0;
    let sum = 0;
    this.forTooth(fdi, (i) => { sum += this.inflamed[i]; });
    return sum / start;
  }

  brush(p: Vector3, radius: number, fn: (i: number, k: number) => void): void {
    const r2 = radius * radius, pos = this.base;
    for (let i = 0; i < this.owner.length; i++) {
      const d2 = (pos[i * 3] - p.x) ** 2 + (pos[i * 3 + 1] - p.y) ** 2 + (pos[i * 3 + 2] - p.z) ** 2;
      if (d2 < r2) fn(i, 1 - d2 / r2);
    }
    this.dirty = true;
  }

  /** Hollow left by an extracted tooth: the ridge sinks into a dark, bleeding socket. */
  openSocket(fdi: number): void {
    const slot = this.slots.find((q) => q.fdi === fdi);
    if (!slot) return;
    const pos = this.mesh.geometry.attributes.position;
    const up = this.arch === 'upper' ? 1 : -1;
    for (let i = 0; i < this.owner.length; i++) {
      const dx = this.base[i * 3] - slot.neck.x, dz = this.base[i * 3 + 2] - slot.neck.z;
      const along = dx * slot.out.z - dz * slot.out.x, across = dx * slot.out.x + dz * slot.out.z;
      const e = Math.hypot(along / (slot.spec.w * 0.42), across / (slot.spec.d * 0.44));
      const depth = (this.base[i * 3 + 1] - slot.neck.y) * up;
      if (e < 1.5 && depth < 0.7) {
        const k = 1 - smoothstep(0.55, 1.05, e);
        pos.setY(i, this.base[i * 3 + 1] + up * k * 0.7);
        this.wound[i] = k;
        this.blood[i] = 1 - smoothstep(0.7, 1.5, e);
      }
    }
    pos.needsUpdate = true;
    this.mesh.geometry.computeVertexNormals();
    this.dirty = true;
  }

  /** Average blood around one tooth, relative to a fresh socket. */
  bleeding(fdi: number): number {
    let sum = 0, n = 0;
    this.forTooth(fdi, (i) => { if (this.margin[i] > 0.3) { sum += this.blood[i]; n++; } });
    return n ? clamp((sum / n) * 1.6) : 0;
  }

  setNumb(fdi: number, value: number): void {
    this.forTooth(fdi, (i) => { this.numb[i] = Math.max(this.numb[i], value * (0.35 + 0.65 * this.margin[i])); });
  }

  commit(): void {
    if (!this.dirty) return;
    this.dirty = false;
    const a = this.state.array as Float32Array;
    for (let i = 0; i < this.owner.length; i++) {
      a[i * 4] = this.inflamed[i]; a[i * 4 + 1] = this.numb[i]; a[i * 4 + 2] = this.blood[i]; a[i * 4 + 3] = this.wound[i];
    }
    this.state.needsUpdate = true;
  }

  dispose(): void { this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}

/** Tongue in jaw space, resting on the floor of the mouth. */
export function createTongue(): Mesh<BufferGeometry, ReturnType<typeof createTissueMaterial>> {
  const field: Sdf = (x, y, z) => {
    const t = clamp((z + 7.2) / 6.2);
    const half = lerp(1.95, 1.25, smoothstep(0.35, 1, t));
    const cy = -1.55 + 0.42 * Math.sin(t * 2.6) - 0.25 * smoothstep(0.8, 1, t);
    const thick = lerp(0.75, 0.36, smoothstep(0.4, 1, t));
    const qz = Math.max(0, z + 1.7);
    const e = Math.sqrt((x / half) ** 2 + ((y - cy) / thick) ** 2 + (qz / 0.8) ** 2);
    const groove = 0.07 * Math.exp(-((x / 0.14) ** 2)) * (y > cy ? 1 : 0) * smoothstep(1, 0.6, t);
    return smax((e - 1) * thick + groove, -z - 7.2, 0.2);
  };
  const mesh = meshField(field, { min: [-2.3, -2.7, -7.5], max: [2.3, 0.1, -0.5] }, 0.13);
  const n = mesh.positions.length / 3;
  const edge = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    edge[i * 2] = clamp(mesh.normals[i * 3 + 1]);
    edge[i * 2 + 1] = smoothstep(-4, -7, mesh.positions[i * 3 + 2]);
  }
  const g = new BufferGeometry();
  g.setIndex(new BufferAttribute(mesh.index, 1));
  g.setAttribute('position', new BufferAttribute(mesh.positions, 3));
  g.setAttribute('normal', new BufferAttribute(mesh.normals, 3));
  g.setAttribute('aState', new BufferAttribute(new Float32Array(n * 4), 4));
  g.setAttribute('aEdge', new BufferAttribute(edge, 2));
  const m = new Mesh(g, createTissueMaterial('tongue'));
  m.receiveShadow = true;
  return m;
}
