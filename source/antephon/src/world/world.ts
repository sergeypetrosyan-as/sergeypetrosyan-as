import * as THREE from 'three';
import { makeMaterial, U } from '../render/materials';
import type { GameMaterial } from '../render/materials';
import { airBounds, cull, field, floorBelow, floorGuess, } from './sdf';
import type { Field, V3 } from './sdf';
import { FIELD, LIGHTS } from './layout';
import type { Job } from './mesher.worker';

export interface Collider { x: number; z: number; r: number; hx: number; hz: number; cos: number; sin: number; on: boolean; y0: number; y1: number }

class Pool {
  private ws: Worker[] = []; private q: { job: Job; tr: Transferable[]; res: (d: Reply) => void }[] = []; private idle: Worker[] = []; private wait = new Map<number, (d: Reply) => void>(); private n = 0;
  constructor() {
    const c = Math.max(2, Math.min(6, (navigator.hardwareConcurrency || 4) - 2));
    for (let i = 0; i < c; i++) {
      const w = new Worker(new URL('./mesher.worker.ts', import.meta.url), { type: 'module' });
      w.onmessage = (e: MessageEvent<Reply>) => { const f = this.wait.get(e.data.id)!; this.wait.delete(e.data.id); this.idle.push(w); this.pump(); f(e.data); };
      w.onerror = (e) => { console.error('mesher', e.message); this.fail?.(new Error('mesher: ' + e.message)); };
      this.ws.push(w); this.idle.push(w);
    }
  }
  fail: ((e: Error) => void) | null = null;
  run(job: Job, tr: Transferable[] = []): Promise<Reply> { return new Promise((res) => { job.id = this.n++; this.q.push({ job, tr, res }); this.pump(); }); }
  private pump() { while (this.idle.length && this.q.length) { const t = this.q.shift()!, w = this.idle.pop()!; this.wait.set(t.job.id, t.res); w.postMessage(t.job, t.tr); } }
  close() { this.ws.forEach((w) => w.terminate()); }
}
interface Reply { id: number; pos?: Float32Array; nor?: Float32Array; idx?: Uint32Array; bake?: Uint8Array }

export const NAV = { x0: -26, z0: -124, c: 0.5, w: 208, h: 268 };

const RING: [number, number][] = Array.from({ length: 16 }, (_, i) => [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)]);
export class World {
  readonly group = new THREE.Group();
  readonly salt: GameMaterial = makeMaterial('salt');
  readonly prop: GameMaterial = makeMaterial('prop');
  colliders: Collider[] = [];
  private culled: { m: THREE.Mesh; b: THREE.Box3 }[] = [];
  private clear = new Float32Array(NAV.w * NAV.h); private floorY = new Float32Array(NAV.w * NAV.h); private block = new Uint8Array(NAV.w * NAV.h);
  private tiles = new Map<number, Field>();
  private pool = new Pool();

  /** Shapes near a point, cached per tile: collision runs on a handful instead of all. */
  near(x: number, z: number): Field {
    const k = Math.floor(x / 6) * 1000 + Math.floor(z / 6); let f = this.tiles.get(k);
    if (!f) { const x0 = Math.floor(x / 6) * 6, z0 = Math.floor(z / 6) * 6; f = cull(FIELD, { x0, z0, x1: x0 + 6, z1: z0 + 6, y0: -9, y1: 40 }, 2.5); if (!f.airs.length) f = FIELD; this.tiles.set(k, f); }
    return f;
  }

  async build(onProgress: (k: number) => void) {
    const S = 8, keys = new Set<string>();
    for (const a of FIELD.airs) { const b = airBounds(a); for (let x = Math.floor((b.x0 - 0.6) / S); x <= Math.floor((b.x1 + 0.6) / S); x++) for (let y = Math.floor((b.y0 - 0.6) / S); y <= Math.floor((b.y1 + 0.6) / S); y++) for (let z = Math.floor((b.z0 - 0.6) / S); z <= Math.floor((b.z1 + 0.6) / S); z++) keys.add(`${x},${y},${z}`); }
    let done = 0; const list = [...keys].map((k) => k.split(',').map(Number) as V3);
    const failed = new Promise<never>((_, rej) => { this.pool.fail = rej; });
    const all = Promise.all(list.map(async ([x, y, z]) => {
      const r = await this.pool.run({ kind: 'chunk', id: 0, x, y, z }); onProgress(++done / list.length);
      if (!r.pos || !r.idx!.length) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(r.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(r.nor!, 3)); g.setAttribute('bake', new THREE.BufferAttribute(r.bake!, 4, true)); g.setIndex(new THREE.BufferAttribute(r.idx!, 1));
      const m = new THREE.Mesh(g, this.salt); m.castShadow = m.receiveShadow = true; this.addStatic(m);
    }));
    this.buildNav(); await Promise.race([all, failed]);
  }
  addStatic(m: THREE.Mesh) { m.geometry.computeBoundingBox(); m.geometry.computeBoundingSphere(); m.matrixAutoUpdate = false; m.updateMatrix(); this.group.add(m); this.culled.push({ m, b: m.geometry.boundingBox!.clone().applyMatrix4(m.matrix) }); }
  /** Bake a prop geometry in place (world space) and add it. */
  async addProps(g: THREE.BufferGeometry, mat: THREE.Material = this.prop) {
    const p = (g.attributes.position!.array as Float32Array).slice(), n = (g.attributes.normal!.array as Float32Array).slice();
    const r = await this.pool.run({ kind: 'bake', id: 0, pos: p, nor: n }, [p.buffer, n.buffer]);
    const old = g.attributes.bake?.array as Uint8Array | undefined; if (old) for (let i = 3; i < old.length; i += 4) r.bake![i] = (r.bake![i]! * old[i]!) / 255;
    g.setAttribute('bake', new THREE.BufferAttribute(r.bake!, 4, true));
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; this.addStatic(m); return m;
  }
  finish() {
    this.pool.close();
    // Anything standing on the floor by now is furniture: walk round it.
    for (const c of this.colliders) for (let j = 0; j < NAV.h; j++) { const z = NAV.z0 + (j + 0.5) * NAV.c; if (Math.abs(z - c.z) > c.r + c.hx + c.hz + 0.3) continue; for (let i = 0; i < NAV.w; i++) { const x = NAV.x0 + (i + 0.5) * NAV.c, dx = x - c.x, dz = z - c.z; const d = c.r ? Math.hypot(dx, dz) - c.r : Math.hypot(Math.max(0, Math.abs(dx * c.cos - dz * c.sin) - c.hx), Math.max(0, Math.abs(dx * c.sin + dz * c.cos) - c.hz)); if (d < 0.27) this.block[j * NAV.w + i]!++; } }
  }
  cull(p: THREE.Vector3, far: number) { const f2 = far * far; for (const c of this.culled) c.m.visible = c.b.distanceToPoint(p) ** 2 < f2; }

  // ------------------------------------------------------------ bodies
  floor(x: number, y: number, z: number) { return floorBelow(this.near(x, z), x, y, z); }
  addCircle(x: number, z: number, r: number, y0 = -10, y1 = 20): Collider { const c = { x, z, r, hx: 0, hz: 0, cos: 1, sin: 0, on: true, y0, y1 }; this.colliders.push(c); return c; }
  addBox(x: number, z: number, hx: number, hz: number, ry = 0, y0 = -10, y1 = 20): Collider { const c = { x, z, r: 0, hx, hz, cos: Math.cos(ry), sin: Math.sin(ry), on: true, y0, y1 }; this.colliders.push(c); return c; }
  /** Push a standing body out of salt and furniture. */
  collide(p: THREE.Vector3, r: number) {
    for (let it = 0; it < 3; it++) {
      const f = this.near(p.x, p.z);
      for (const h of [0.55, 1.35]) {
        const y = p.y + h, R = r + 0.14, d = field(f, p.x, y, p.z);
        if (d > 0) { const e = 0.05; let gx = field(f, p.x + e, y, p.z) - field(f, p.x - e, y, p.z), gz = field(f, p.x, y, p.z + e) - field(f, p.x, y, p.z - e); const l = Math.hypot(gx, gz); if (l > 1e-5) { gx /= l; gz /= l; p.x -= gx * Math.min(d + 0.05, 0.3); p.z -= gz * Math.min(d + 0.05, 0.3); } }
        else if (-d < R) {
          // Where two rooms meet, the joined field understates the room there is. Ask the rim of the body instead: outside, it is exact.
          let bx = 0, bz = 0, bd = 0; for (const q of RING) { const v = field(f, p.x + q[0] * R, y, p.z + q[1] * R); if (v > bd) { bd = v; bx = q[0]; bz = q[1]; } } p.x -= bx * Math.min(bd, 0.2); p.z -= bz * Math.min(bd, 0.2);
        }
      }
      for (const c of this.colliders) {
        if (!c.on || p.y > c.y1 || p.y + 1.6 < c.y0) continue;
        const dx = p.x - c.x, dz = p.z - c.z;
        if (c.r) { const d = Math.hypot(dx, dz), m = c.r + r; if (d < m && d > 1e-5) { p.x = c.x + (dx / d) * m; p.z = c.z + (dz / d) * m; } continue; }
        if (Math.abs(dx) > c.hx + c.hz + r || Math.abs(dz) > c.hx + c.hz + r) continue;
        const lx = dx * c.cos - dz * c.sin, lz = dx * c.sin + dz * c.cos, qx = Math.max(-c.hx, Math.min(c.hx, lx)), qz = Math.max(-c.hz, Math.min(c.hz, lz));
        let ox = lx - qx, oz = lz - qz; const d = Math.hypot(ox, oz); if (d >= r) continue;
        if (d > 1e-5) { ox *= r / d; oz *= r / d; } else if (c.hx - Math.abs(lx) < c.hz - Math.abs(lz)) { ox = (Math.sign(lx) || 1) * (c.hx + r); oz = lz; } else { ox = lx; oz = (Math.sign(lz) || 1) * (c.hz + r); }
        const nx = d > 1e-5 ? qx + ox : ox, nz = d > 1e-5 ? qz + oz : oz; p.x = c.x + nx * c.cos + nz * c.sin; p.z = c.z - nx * c.sin + nz * c.cos;
      }
    }
  }
  /** Clear air between two points. Marches tile by tile, so it only ever measures the few shapes nearby. */
  los(a: V3, b: V3) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); let t = 0.05;
    for (let i = 0; i < 64 && t < L - 0.1; i++) { const k = t / L, x = a[0] + dx * k, z = a[2] + dz * k, d = -field(this.near(x, z), x, a[1] + dy * k, z); if (d < 0.01) return false; t += Math.max(Math.min(d, 2.4) * 0.9, 0.06); }
    return true;
  }
  occlusion = (a: V3, b: V3) => {
    if (this.los(a, b)) return this.doorBetween(a, b) ? 0.9 : 0;
    return this.los([a[0], a[1] + 0.6, a[2]], [b[0] + 0.9, b[1] + 0.4, b[2] + 0.9]) || this.los(a, [b[0] - 0.9, b[1] + 0.4, b[2] - 0.9]) ? 0.45 : 1;
  };
  /** Nearest point on salt along a ray, for the hammer. */
  cast(o: V3, d: V3, max: number): number { let t = 0; const f = this.near(o[0], o[2]); for (let i = 0; i < 40; i++) { const q = -field(f, o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t); if (q < 0.03) return t; t += q * 0.9; if (t > max) break; } return Infinity; }

  // ------------------------------------------------------------ navigation
  /** True free radius around a point, up to a metre and a bit. */
  private room(f: Field, x: number, y: number, z: number) { const d = -field(f, x, y, z); if (d <= 0 || d > 1.2) return d; let m = 1.2; for (const q of RING) { let t = d; for (let i = 0; i < 24 && t < m; i++) { const v = -field(f, x + q[0] * t, y, z + q[1] * t); if (v < 0.01) break; t += Math.max(v, 0.03); } m = Math.min(m, t); } return m; }
  private buildNav() {
    for (let j = 0; j < NAV.h; j++) for (let i = 0; i < NAV.w; i++) {
      const x = NAV.x0 + (i + 0.5) * NAV.c, z = NAV.z0 + (j + 0.5) * NAV.c, f = this.near(x, z), k = j * NAV.w + i;
      field(f, x, 1, z); let g = floorGuess(); if (g < -0.4 && g > -0.5) g = 0;
      const d = this.room(f, x, g + 1, z); this.clear[k] = d; this.floorY[k] = d > 0.2 ? floorBelow(f, x, g + 1, z) : g;
    }
  }
  doors: { x: number; z: number; r: number; closed: boolean }[] = [];
  private doorBetween(a: V3, b: V3) { return this.doors.some((d) => { if (!d.closed) return false; const vx = b[0] - a[0], vz = b[2] - a[2], L2 = vx * vx + vz * vz || 1, t = Math.max(0, Math.min(1, ((d.x - a[0]) * vx + (d.z - a[2]) * vz) / L2)); return t > 0.02 && t < 0.98 && Math.hypot(a[0] + vx * t - d.x, a[2] + vz * t - d.z) < d.r; }); }
  setBlocked(x: number, z: number, r: number, on: boolean) {
    for (let j = 0; j < NAV.h; j++) for (let i = 0; i < NAV.w; i++) { const cx = NAV.x0 + (i + 0.5) * NAV.c, cz = NAV.z0 + (j + 0.5) * NAV.c; if (Math.hypot(cx - x, cz - z) < r) { const k = j * NAV.w + i; this.block[k] = Math.max(0, this.block[k]! + (on ? 1 : -1)); } }
  }
  private cellOf(x: number, z: number) { const i = Math.floor((x - NAV.x0) / NAV.c), j = Math.floor((z - NAV.z0) / NAV.c); return i < 0 || j < 0 || i >= NAV.w || j >= NAV.h ? -1 : j * NAV.w + i; }
  private open(x: number, z: number, need: number): number {
    const c = this.cellOf(x, z); if (c >= 0 && this.clear[c]! > need && !this.block[c]) return c;
    const ci = Math.floor((x - NAV.x0) / NAV.c), cj = Math.floor((z - NAV.z0) / NAV.c); let best = -1, bd = 1e9;
    for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const a = ci + i, b = cj + j; if (a < 0 || b < 0 || a >= NAV.w || b >= NAV.h) continue; const k = b * NAV.w + a, d = i * i + j * j; if (this.clear[k]! > need && !this.block[k] && d < bd) { bd = d; best = k; } }
    return best;
  }
  private g = new Float32Array(NAV.w * NAV.h); private from = new Int32Array(NAV.w * NAV.h); private stamp = new Int32Array(NAV.w * NAV.h); private run = 0;
  /** A*; if the goal is cut off, leads to the reachable point nearest to it. */
  path(ax: number, az: number, bx: number, bz: number, need = 0.42): { pts: [number, number][]; len: number; reached: boolean } {
    const s = this.open(ax, az, need), e = this.open(bx, bz, need); if (s < 0 || e < 0) return { pts: [], len: 0, reached: false };
    const W = NAV.w, heap: [number, number][] = [], run = ++this.run, ex = e % W, ey = (e / W) | 0; const H = (k: number) => Math.hypot((k % W) - ex, ((k / W) | 0) - ey);
    const push = (f: number, k: number) => { heap.push([f, k]); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p]![0] <= heap[i]![0]) break; [heap[p], heap[i]] = [heap[i]!, heap[p]!]; i = p; } };
    const pop = () => { const t = heap[0]!, l = heap.pop()!; if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i; const a = 2 * i + 1, b = a + 1; if (a < heap.length && heap[a]![0] < heap[m]![0]) m = a; if (b < heap.length && heap[b]![0] < heap[m]![0]) m = b; if (m === i) break; [heap[m], heap[i]] = [heap[i]!, heap[m]!]; i = m; } } return t[1]; };
    this.g[s] = 0; this.from[s] = -1; this.stamp[s] = run; push(H(s), s); let best = s, bh = H(s), n = 0;
    while (heap.length && n++ < 16000) {
      const k = pop(); if (k === e) { best = e; break; } const h = H(k); if (h < bh) { bh = h; best = k; }
      const x = k % W, y = (k / W) | 0;
      for (let q = 0; q < 8; q++) {
        const dx = [1, -1, 0, 0, 1, 1, -1, -1][q]!, dy = [0, 0, 1, -1, 1, -1, 1, -1][q]!, a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= W || b >= NAV.h) continue;
        const m = b * W + a, c = this.clear[m]!; if (c <= need || this.block[m] || Math.abs(this.floorY[m]! - this.floorY[k]!) > 0.7) continue;
        if (q > 3 && (this.clear[y * W + a]! <= need * 0.6 || this.clear[b * W + x]! <= need * 0.6)) continue;
        const ng = this.g[k]! + (q > 3 ? 1.414 : 1) * (1 + Math.max(0, 1.1 - c) * 1.2); if (this.stamp[m] === run && this.g[m]! <= ng) continue;
        this.stamp[m] = run; this.g[m] = ng; this.from[m] = k; push(ng + H(m), m);
      }
    }
    const pts: [number, number][] = []; for (let k = best; k >= 0; k = this.from[k]!) pts.push([NAV.x0 + ((k % W) + 0.5) * NAV.c, NAV.z0 + (((k / W) | 0) + 0.5) * NAV.c]);
    pts.reverse(); return { pts, len: pts.length * NAV.c, reached: best === e };
  }
  /** Lamp light reaching a moving body, so creatures sit in the baked world. */
  lightAt(x: number, y: number, z: number, out: THREE.Color): THREE.Color {
    out.setRGB(0, 0, 0);
    for (const l of LIGHTS) { const d = Math.hypot(l.p[0] - x, l.p[1] - y, l.p[2] - z); if (d > l.r || !this.los([x, y, z], l.p)) continue; const k = ((1 - (d / l.r) ** 2) ** 2 / (d * d * 0.55 + 0.5)) * l.i * 0.6; out.r += k * l.c[0]; out.g += k * l.c[1]; out.b += k * l.c[2]; }
    return out.multiplyScalar(U.uBake.value);
  }
}
