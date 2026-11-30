import * as THREE from 'three';
import type { CollisionWorld } from '../CollisionWorld';
import { createGlowMaterial, createMysticalWesternSignTexture, createSetMaterial, SURFACE } from '../Materials';
import type { EmitterKind, MapBlock, SignAnim, WorldLayout } from '../WorldLayout';
import { ANCHORS, CAMPS, HANGOUTS, INTERIORS, RAIL, SEATS, SHARDS, VEHICLE_SPAWNS, nearButte, roadAt } from '../WorldMap';

export { SURFACE };

/** Daylight-safe set-dressing palette (brand family: bone, tan, saddle, mesa, wine). */
export const TONE = {
  woodDark: 0x4a2c26,
  wood: 0x6e4638,
  woodLight: 0x94705f,
  adobe: 0xa9796f,
  adobeLight: 0xc9a79c,
  plaster: 0xd8c4b8,
  metal: 0x6f5f5c,
  iron: 0x2e2423,
  rust: 0x6b2f27,
  canvas: 0xcdbcae,
  bone: 0xe6dfd8,
  stone: 0x7a5a54,
  stoneDark: 0x4b3532,
  dark: 0x1c0d0d,
  wine: 0x72151d,
  ember: 0xab0b1a,
  red: 0xe30016,
  tan: 0xd3b9b7,
  saddle: 0xaf7d7e,
  hay: 0xb9977f,
  hide: 0x5e3a33,
} as const;

const _m = new THREE.Matrix4();
const _n = new THREE.Matrix3();
const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _c = new THREE.Color();

/** Accumulates transformed primitives into one non-indexed geometry with colour + surface kind. */
export class MeshBatch {
  private readonly pos: number[] = [];
  private readonly nor: number[] = [];
  private readonly col: number[] = [];
  private readonly kind: number[] = [];

  get empty(): boolean {
    return this.pos.length === 0;
  }

  /** `geo` must be non-indexed. */
  add(geo: THREE.BufferGeometry, matrix: THREE.Matrix4, color: THREE.Color, kind = 0): void {
    const p = geo.attributes.position;
    const n = geo.attributes.normal;
    _n.getNormalMatrix(matrix);
    for (let i = 0; i < p.count; i++) {
      _v.fromBufferAttribute(p, i).applyMatrix4(matrix);
      this.pos.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(n, i).applyMatrix3(_n).normalize();
      this.nor.push(_v.x, _v.y, _v.z);
      this.col.push(color.r, color.g, color.b);
      this.kind.push(kind);
    }
  }

  toGeometry(flat = false): THREE.BufferGeometry {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    geo.setAttribute('aKind', new THREE.Float32BufferAttribute(this.kind, 1));
    if (flat) geo.computeVertexNormals();
    geo.computeBoundingSphere();
    geo.computeBoundingBox();
    return geo;
  }
}

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();

export function compose(x: number, y: number, z: number, sx: number, sy: number, sz: number, rotY = 0, rotX = 0, rotZ = 0): THREE.Matrix4 {
  _q.setFromEuler(_e.set(rotX, rotY, rotZ, 'YXZ'));
  return _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
}

export interface PartOptions {
  rotY?: number;
  rotX?: number;
  rotZ?: number;
  /** true = solid collider, 'camera' = blocks only camera and bullets. */
  collide?: boolean | 'camera';
}

export interface CylOptions extends PartOptions {
  seg?: number;
}

/** Deterministic keep-out test shared by all scatter passes. */
export class Clearance {
  private readonly rects: Array<[number, number, number, number]> = [];
  private readonly points: Array<[number, number, number]> = [];

  constructor() {
    for (const a of Object.values(ANCHORS)) this.addPoint(a.x, a.z, 2.5);
    for (const v of VEHICLE_SPAWNS) this.addPoint(v.x, v.z, 4);
    for (const s of SHARDS) this.addPoint(s.x, s.z, 2.5);
    for (const camp of Object.values(CAMPS)) for (const c of camp) this.addPoint(c.x, c.z, 2.5);
    for (const h of HANGOUTS) this.addPoint(h.x, h.z, 2.5);
    for (const s of SEATS) this.addPoint(s.x, s.z, 2.5);
    for (const i of INTERIORS) this.addRect(i.minX - 3, i.minZ - 3, i.maxX + 3, i.maxZ + 3);
  }

  addRect(minX: number, minZ: number, maxX: number, maxZ: number): void {
    this.rects.push([minX, minZ, maxX, maxZ]);
  }

  addPoint(x: number, z: number, r: number): void {
    this.points.push([x, z, r]);
  }

  blocked(x: number, z: number, pad = 0): boolean {
    if (x > -127) return true;
    if (Math.abs(x - RAIL.x) < 4.5 + pad) return true;
    if (roadAt(x, z, 1.5 + pad)) return true;
    if (nearButte(x, z, 1 + pad)) return true;
    for (const [a, b, c, d] of this.rects) if (x > a - pad && x < c + pad && z > b - pad && z < d + pad) return true;
    for (const [px, pz, r] of this.points) if (Math.hypot(x - px, z - pz) < r + pad) return true;
    return false;
  }
}

export interface BuildContext {
  world: CollisionWorld;
  layout: WorldLayout;
  rng: () => number;
  clear: Clearance;
}

/**
 * One location's worth of set dressing. Every box / cylinder lands in a single
 * merged mesh (plus one unlit glow mesh), so a whole settlement costs two draw
 * calls and culls as a unit. Colliders, lights, emitters and map blocks are
 * registered alongside the geometry they belong to.
 */
export class Site {
  readonly group = new THREE.Group();
  private readonly solid = new MeshBatch();
  private readonly glow = new MeshBatch();

  constructor(readonly ctx: BuildContext, name: string) {
    this.group.name = name;
  }

  /** Axis box whose base sits at `y`; `w` along x, `h` up, `d` along z (before rotation). */
  box(x: number, y: number, z: number, w: number, h: number, d: number, color: number, kind = 0, o: PartOptions = {}): void {
    this.solid.add(UNIT_BOX, compose(x, y + h / 2, z, w, h, d, o.rotY, o.rotX, o.rotZ), _c.set(color), kind);
    if (o.collide) this.collideRotated(x, z, w, d, h, y, o.rotY ?? 0, o.collide === true);
  }

  cyl(x: number, y: number, z: number, rTop: number, rBottom: number, h: number, color: number, kind = 0, o: CylOptions = {}): void {
    const geo = new THREE.CylinderGeometry(rTop, rBottom, h, o.seg ?? 8).toNonIndexed();
    this.solid.add(geo, compose(x, y + h / 2, z, 1, 1, 1, o.rotY, o.rotX, o.rotZ), _c.set(color), kind);
    geo.dispose();
    if (o.collide) {
      const r = Math.max(rTop, rBottom) * 1.7;
      this.collider(x, z, r, r, h, y, o.collide === true);
    }
  }

  /** Cylinder lying on its side, centred at (x, y, z), axis along the yaw direction. */
  log(x: number, y: number, z: number, r: number, length: number, yaw: number, color: number, kind = 0): void {
    const geo = new THREE.CylinderGeometry(r, r, length, 7).toNonIndexed();
    this.solid.add(geo, compose(x, y, z, 1, 1, 1, yaw, Math.PI / 2, 0), _c.set(color), kind);
    geo.dispose();
  }

  sphere(x: number, y: number, z: number, r: number, color: number, kind = 0, sy = 1): void {
    const geo = new THREE.IcosahedronGeometry(r, 1).toNonIndexed();
    this.solid.add(geo, compose(x, y, z, 1, sy, 1), _c.set(color), kind);
    geo.dispose();
  }

  /** Arbitrary non-indexed geometry (rings, shapes). */
  mesh(geo: THREE.BufferGeometry, matrix: THREE.Matrix4, color: number, kind = 0): void {
    const g = geo.index ? geo.toNonIndexed() : geo;
    this.solid.add(g, matrix, _c.set(color), kind);
    if (g !== geo) g.dispose();
  }

  /** Gabled roof over a rectangle: two tilted slabs meeting at a ridge along x (`alongX`) or z. */
  gable(minX: number, maxX: number, minZ: number, maxZ: number, y: number, rise: number, color: number, kind: number, alongX: boolean, overhang = 0.4): void {
    const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
    const span = (alongX ? maxZ - minZ : maxX - minX) / 2 + overhang;
    const length = (alongX ? maxX - minX : maxZ - minZ) + overhang * 2;
    const slope = Math.hypot(span, rise);
    const tilt = Math.atan2(rise, span);
    for (const side of [-1, 1]) {
      if (alongX) this.box(cx, y + rise / 2 - 0.06, cz + side * span / 2, length, 0.12, slope, color, kind, { rotX: side * tilt });
      else this.box(cx + side * span / 2, y + rise / 2 - 0.06, cz, slope, 0.12, length, color, kind, { rotZ: -side * tilt });
    }
  }

  /** Unlit box; `strength` scales the colour above 1 so it blooms at night. */
  glowBox(x: number, y: number, z: number, w: number, h: number, d: number, color: number, strength = 1.6, rotY = 0): void {
    this.glow.add(UNIT_BOX, compose(x, y + h / 2, z, w, h, d, rotY), _c.set(color).multiplyScalar(strength));
  }

  glowSphere(x: number, y: number, z: number, r: number, color: number, strength = 1.8): void {
    const geo = new THREE.IcosahedronGeometry(r, 0).toNonIndexed();
    this.glow.add(geo, compose(x, y, z, 1, 1, 1), _c.set(color).multiplyScalar(strength));
    geo.dispose();
  }

  /** Flat glowing disc facing the yaw direction (or up when `flat`). */
  glowDisc(x: number, y: number, z: number, r: number, color: number, strength: number, yaw: number, flat = false): void {
    const geo = new THREE.CylinderGeometry(r, r, 0.04, 20).toNonIndexed();
    this.glow.add(geo, compose(x, y, z, 1, 1, 1, yaw, flat ? 0 : Math.PI / 2, 0), _c.set(color).multiplyScalar(strength));
    geo.dispose();
  }

  collider(x: number, z: number, w: number, d: number, h: number, y0 = 0, solid = true): void {
    this.ctx.world.addCentered(x, z, w, d, h, y0, solid);
  }

  private collideRotated(x: number, z: number, w: number, d: number, h: number, y0: number, rotY: number, solid: boolean): void {
    const c = Math.abs(Math.cos(rotY)), s = Math.abs(Math.sin(rotY));
    this.collider(x, z, w * c + d * s, w * s + d * c, h, y0, solid);
  }

  light(x: number, y: number, z: number, color: number, intensity: number, distance: number, nightOnly = false, flicker = 0): void {
    this.ctx.layout.lightSpots.push({ x, y, z, color, intensity, distance, nightOnly, flicker });
  }

  emit(kind: EmitterKind, x: number, y: number, z: number, scale = 1): void {
    this.ctx.layout.emitters.push({ kind, x, y, z, scale });
  }

  block(minX: number, maxX: number, minZ: number, maxZ: number, kind: MapBlock['kind']): void {
    this.ctx.layout.mapBlocks.push({ x: (minX + maxX) / 2, z: (minZ + maxZ) / 2, w: maxX - minX, d: maxZ - minZ, kind });
  }

  /**
   * Painted signboard facing (sin rotY, cos rotY). Registers the sign for
   * runtime flicker / daylight dimming; `board` adds a dark plank backing.
   */
  sign(text: string, x: number, y: number, z: number, rotY: number, w: number, h: number, color: number, mode: SignAnim['mode'] = 'steady', sub?: string, board = true): void {
    const hex = '#' + _c.set(color).getHexString();
    const tex = createMysticalWesternSignTexture(text, hex, { width: 512, height: Math.max(64, Math.round(512 / (w / h))), sub });
    const base = new THREE.Color(0xffffff).multiplyScalar(1.3);
    const material = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false, color: base.clone() });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    const nx = Math.sin(rotY), nz = Math.cos(rotY);
    plane.position.set(x + nx * 0.03, y, z + nz * 0.03);
    plane.rotation.y = rotY;
    plane.renderOrder = 3;
    this.group.add(plane);
    if (board) this.box(x - nx * 0.05, y - h / 2 - 0.08, z - nz * 0.05, w + 0.3, h + 0.16, 0.1, TONE.dark, SURFACE.wood, { rotY });
    this.ctx.layout.signs.push({ material, base, mode, seed: this.ctx.rng() * 100 });
  }

  /** Adds a ready-made object (animated parts, custom shaders) to this location. */
  add(obj: THREE.Object3D): void {
    this.group.add(obj);
  }

  /** Emits the merged meshes. `dayGlow` is how much of the glow survives daylight. */
  finish(parent: THREE.Object3D, dayGlow = 0.12, shadows = true): void {
    if (!this.solid.empty) {
      const mesh = new THREE.Mesh(this.solid.toGeometry(), createSetMaterial());
      mesh.castShadow = shadows;
      mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    if (!this.glow.empty) {
      const material = createGlowMaterial();
      this.group.add(new THREE.Mesh(this.glow.toGeometry(), material));
      this.ctx.layout.nightGlows.push({ material, base: material.color.clone(), day: dayGlow });
    }
    parent.add(this.group);
  }
}

/** Small free-standing mesh built from boxes (animated parts that must not be merged into a site). */
export class PartBuilder {
  private readonly batch = new MeshBatch();

  box(x: number, y: number, z: number, w: number, h: number, d: number, color: number, kind = 0, rotY = 0, rotX = 0, rotZ = 0): this {
    this.batch.add(UNIT_BOX, compose(x, y, z, w, h, d, rotY, rotX, rotZ), _c.set(color), kind);
    return this;
  }

  cyl(x: number, y: number, z: number, r: number, h: number, color: number, kind = 0, rotX = 0, rotZ = 0): this {
    const geo = new THREE.CylinderGeometry(r, r, h, 10).toNonIndexed();
    this.batch.add(geo, compose(x, y, z, 1, 1, 1, 0, rotX, rotZ), _c.set(color), kind);
    geo.dispose();
    return this;
  }

  build(): THREE.Mesh {
    const mesh = new THREE.Mesh(this.batch.toGeometry(), createSetMaterial());
    mesh.castShadow = true;
    return mesh;
  }
}

type GlyphKind = 'hand' | 'moon';
const glyphCache = new Map<GlyphKind, THREE.Texture>();

/** Stamped emblems: the Red Hand's mark and the carved moon. */
export function glyphTexture(kind: GlyphKind): THREE.Texture {
  const cached = glyphCache.get(kind);
  if (cached) return cached;
  const s = 128;
  const cnv = document.createElement('canvas');
  cnv.width = cnv.height = s;
  const g = cnv.getContext('2d')!;
  if (kind === 'hand') {
    g.fillStyle = '#E30016';
    g.beginPath();
    g.roundRect(40, 62, 48, 46, 12);
    g.fill();
    const fingers: Array<[number, number, number]> = [[42, 30, 36], [54, 20, 46], [66, 22, 44], [78, 32, 34]];
    for (const [x, y, len] of fingers) {
      g.beginPath();
      g.roundRect(x, y, 10, len + 8, 5);
      g.fill();
    }
    g.save();
    g.translate(34, 78);
    g.rotate(-0.9);
    g.beginPath();
    g.roundRect(-6, -26, 11, 30, 5);
    g.fill();
    g.restore();
  } else {
    g.fillStyle = '#F1EDE7';
    g.beginPath();
    g.arc(64, 64, 46, 0, Math.PI * 2);
    g.fill();
    g.globalCompositeOperation = 'destination-out';
    g.beginPath();
    g.arc(84, 56, 40, 0, Math.PI * 2);
    g.fill();
    g.globalCompositeOperation = 'source-over';
    g.strokeStyle = '#AB0B1A';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(64, 64, 56, 0, Math.PI * 2);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(cnv);
  tex.colorSpace = THREE.SRGBColorSpace;
  glyphCache.set(kind, tex);
  return tex;
}

/** Unlit textured emblem plane facing (sin rotY, cos rotY). */
export function glyphPlane(kind: GlyphKind, x: number, y: number, z: number, rotY: number, size: number, layout: WorldLayout, day = 0.6): THREE.Mesh {
  const material = new THREE.MeshBasicMaterial({ map: glyphTexture(kind), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), material);
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  mesh.renderOrder = 3;
  layout.nightGlows.push({ material, base: material.color.clone(), day });
  return mesh;
}

/**
 * Instanced scatter split into spatial chunks so each chunk frustum-culls on
 * its own. Types are defined once; instances land in the chunk they stand in.
 */
export class Scatter {
  private readonly types = new Map<string, { geo: THREE.BufferGeometry; mat: THREE.Material; shadow: boolean; chunks: Array<{ m: THREE.Matrix4[]; c: THREE.Color[] }> }>();

  constructor(private readonly chunkOf: (x: number, z: number) => number, private readonly chunkCount: number) {}

  define(type: string, geo: THREE.BufferGeometry, mat: THREE.Material, shadow = false): void {
    this.types.set(type, { geo, mat, shadow, chunks: Array.from({ length: this.chunkCount }, () => ({ m: [], c: [] })) });
  }

  add(type: string, x: number, y: number, z: number, rotY: number, sx: number, sy: number, sz: number, tint = 1, rotX = 0, rotZ = 0): void {
    const t = this.types.get(type)!;
    const chunk = t.chunks[this.chunkOf(x, z)];
    chunk.m.push(compose(x, y, z, sx, sy, sz, rotY, rotX, rotZ).clone());
    chunk.c.push(new THREE.Color(tint, tint, tint));
  }

  build(parent: THREE.Object3D): void {
    for (const { geo, mat, shadow, chunks } of this.types.values()) {
      for (const chunk of chunks) {
        if (!chunk.m.length) continue;
        const mesh = new THREE.InstancedMesh(geo, mat, chunk.m.length);
        chunk.m.forEach((m, i) => {
          mesh.setMatrixAt(i, m);
          mesh.setColorAt(i, chunk.c[i]);
        });
        mesh.castShadow = shadow;
        mesh.receiveShadow = true;
        mesh.computeBoundingSphere();
        parent.add(mesh);
      }
    }
  }
}
