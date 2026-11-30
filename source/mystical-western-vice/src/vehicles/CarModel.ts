import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { VehicleKind } from '../game/Types';
import { additive, createGlowTexture } from '../world/Materials';

export type CarStyle = VehicleKind;

export interface CarModel {
  group: THREE.Group;
  /** Rotated by the vehicle for pitch / roll. */
  body: THREE.Group;
  /** Spin about x: front-left, front-right, rear axle (both rear wheels). */
  wheels: THREE.Object3D[];
  frontPivots: THREE.Object3D[];
  tailMat: THREE.MeshBasicMaterial;
  headMat: THREE.MeshBasicMaterial;
  underglow: THREE.Mesh | null;
  length: number;
  width: number;
  wheelBase: number;
  wheelRadius: number;
  /** Collision circles along the body axis. */
  hull: { offsets: number[]; radius: number };
  /** Seated figure, hidden by default. */
  driver: THREE.Object3D;
  /** Headlight cones and ground pool, hidden by default. */
  beams: THREE.Object3D;
  siren: [THREE.MeshBasicMaterial, THREE.MeshBasicMaterial] | null;
  /** Local-space points: engine smoke, exhaust puffs, the driver's seat (exit side = sign of seat.x). */
  hood: THREE.Vector3;
  exhaust: THREE.Vector3;
  seat: THREE.Vector3;
  /** 0..1. Needs `unique` paint to darken; deformation applies either way. */
  setDamage(level: number): void;
  setPaint(color: number): void;
}

interface StyleSpec {
  length: number;
  width: number;
  frontZ: number;
  rearZ: number;
  wheelX: number;
  frontRadius: number;
  rearRadius: number;
  frontTread: number;
  rearTread: number;
  hood: [number, number, number];
  exhaust: [number, number, number];
  seat: [number, number, number];
  /** Headlamp centres (x mirrored). */
  lamp: [number, number, number];
  hoodPanel: [number, number, number, number];
}

const SPECS: Record<CarStyle, StyleSpec> = {
  sports: { length: 4.7, width: 1.96, frontZ: 1.45, rearZ: -1.45, wheelX: 0.88, frontRadius: 0.37, rearRadius: 0.37, frontTread: 0.3, rearTread: 0.32, hood: [0, 0.8, 1.5], exhaust: [-0.5, 0.32, -2.36], seat: [0.4, 0.42, -0.35], lamp: [0.62, 0.6, 2.33], hoodPanel: [1.5, 1.2, 0.76, 1.55] },
  muscle: { length: 4.95, width: 1.98, frontZ: 1.52, rearZ: -1.5, wheelX: 0.9, frontRadius: 0.39, rearRadius: 0.41, frontTread: 0.3, rearTread: 0.36, hood: [0, 0.98, 1.5], exhaust: [-0.6, 0.3, -2.48], seat: [0.42, 0.44, -0.45], lamp: [0.66, 0.68, 2.48], hoodPanel: [1.6, 1.5, 0.9, 1.6] },
  sedan: { length: 4.6, width: 1.9, frontZ: 1.4, rearZ: -1.4, wheelX: 0.86, frontRadius: 0.36, rearRadius: 0.36, frontTread: 0.27, rearTread: 0.27, hood: [0, 0.98, 1.55], exhaust: [-0.55, 0.3, -2.3], seat: [0.4, 0.54, -0.1], lamp: [0.62, 0.7, 2.29], hoodPanel: [1.6, 1.25, 0.93, 1.55] },
  taxi: { length: 4.6, width: 1.9, frontZ: 1.4, rearZ: -1.4, wheelX: 0.86, frontRadius: 0.36, rearRadius: 0.36, frontTread: 0.27, rearTread: 0.27, hood: [0, 0.98, 1.55], exhaust: [-0.55, 0.3, -2.3], seat: [0.4, 0.54, -0.1], lamp: [0.62, 0.7, 2.29], hoodPanel: [1.6, 1.25, 0.93, 1.55] },
  cruiser: { length: 4.7, width: 1.9, frontZ: 1.4, rearZ: -1.4, wheelX: 0.86, frontRadius: 0.37, rearRadius: 0.37, frontTread: 0.28, rearTread: 0.28, hood: [0, 0.98, 1.55], exhaust: [-0.55, 0.3, -2.3], seat: [0.4, 0.54, -0.1], lamp: [0.62, 0.7, 2.29], hoodPanel: [1.6, 1.25, 0.93, 1.55] },
  pickup: { length: 5.2, width: 2.0, frontZ: 1.62, rearZ: -1.6, wheelX: 0.92, frontRadius: 0.46, rearRadius: 0.46, frontTread: 0.34, rearTread: 0.34, hood: [0, 1.25, 1.65], exhaust: [-0.7, 0.45, -2.62], seat: [0.44, 0.9, 0.05], lamp: [0.7, 0.98, 2.46], hoodPanel: [1.7, 1.4, 1.21, 1.62] },
  buggy: { length: 3.7, width: 1.94, frontZ: 1.3, rearZ: -1.2, wheelX: 0.8, frontRadius: 0.36, rearRadius: 0.5, frontTread: 0.24, rearTread: 0.44, hood: [0, 0.95, -1.3], exhaust: [0, 1.0, -1.85], seat: [0.3, 0.58, -0.2], lamp: [0.34, 0.86, 1.72], hoodPanel: [0.8, 0.7, 0.88, 1.3] },
};

const COLOR = { glass: 0x080404, dark: 0x070404, chrome: 0xe9dfda, tyre: 0x090505, steel: 0x3a3232, leather: 0x2d0a0d, skin: 0xaf7d7e, taxi: 0xd3b9b7, soot: 0x120808 } as const;

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _col = new THREE.Color();

/** Geometry reduced to position + normal (+ optional vertex colour) with a baked transform. */
function prep(geo: THREE.BufferGeometry, color: number | null, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  _q.setFromEuler(_e.set(rx, ry, rz));
  g.applyMatrix4(_m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz)));
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'color') g.deleteAttribute(name);
  if (color !== null) {
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    _col.set(color);
    for (let i = 0; i < n; i++) _col.toArray(arr, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  }
  return g;
}

function mergeAll(parts: THREE.BufferGeometry[]): THREE.BufferGeometry | null {
  if (!parts.length) return null;
  const merged = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  return merged;
}

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

/** Side profile ([z, y] pairs) extruded across the car's width, facing +z. */
function profile(points: Array<[number, number]>, width: number, bevel = 0.05): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 1 });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2, 0, 0);
  geo.computeVertexNormals();
  return geo;
}

/** Collects the parts of one car, bucketed by the material they end up in. */
class Parts {
  readonly paint: THREE.BufferGeometry[] = [];
  readonly detail: THREE.BufferGeometry[] = [];
  readonly head: THREE.BufferGeometry[] = [];
  readonly tail: THREE.BufferGeometry[] = [];
  readonly sirenA: THREE.BufferGeometry[] = [];
  readonly sirenB: THREE.BufferGeometry[] = [];

  box(list: THREE.BufferGeometry[], color: number | null, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0): void {
    list.push(prep(UNIT_BOX, color, x, y, z, w, h, d, rx, ry, rz));
  }

  /** Mirrored pair across the car's centre line. */
  pair(list: THREE.BufferGeometry[], color: number | null, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0): void {
    this.box(list, color, x, y, z, w, h, d, rx);
    this.box(list, color, -x, y, z, w, h, d, rx);
  }

  shape(list: THREE.BufferGeometry[], color: number | null, points: Array<[number, number]>, width: number, bevel = 0.05): void {
    const geo = profile(points, width, bevel);
    list.push(prep(geo, color));
    geo.dispose();
  }

  tube(color: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, radius = 0.035): void {
    _a.set(ax, ay, az);
    _b.set(bx, by, bz);
    const len = _a.distanceTo(_b);
    const geo = new THREE.CylinderGeometry(radius, radius, len, 6);
    const g = geo.toNonIndexed();
    geo.dispose();
    _q.setFromUnitVectors(_up, _p.subVectors(_b, _a).normalize());
    g.applyMatrix4(_m.compose(_p.addVectors(_a, _b).multiplyScalar(0.5), _q, _s.set(1, 1, 1)));
    this.detail.push(prep(g, color));
    g.dispose();
  }

  /** Tube mirrored across the centre line. */
  tubes(color: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, radius = 0.035): void {
    this.tube(color, ax, ay, az, bx, by, bz, radius);
    this.tube(color, -ax, ay, az, -bx, by, bz, radius);
  }
}

function starShape(outer: number, inner: number): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r); else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  return shape;
}

function buildSports(p: Parts, accent: number): void {
  // Low wedge: long nose, short deck.
  p.shape(p.paint, null, [[-2.25, 0.28], [2.3, 0.28], [2.38, 0.48], [2.2, 0.66], [0.9, 0.86], [-1.5, 0.96], [-2.2, 0.98], [-2.32, 0.7]], 1.86);
  p.shape(p.detail, COLOR.glass, [[-1.45, 0.92], [0.85, 0.86], [0.05, 1.3], [-0.95, 1.32]], 1.5);
  p.box(p.paint, null, 0, 1.325, -0.45, 1.42, 0.03, 0.92);
  p.pair(p.detail, accent, 0.99, 0.6, 0.2, 0.02, 0.05, 2.6);
  p.pair(p.detail, COLOR.dark, 0.96, 0.52, -0.9, 0.04, 0.2, 0.5);
  p.box(p.detail, COLOR.dark, 0, 1.12, -2.05, 1.8, 0.06, 0.38);
  p.pair(p.detail, COLOR.dark, 0.7, 1.02, -2.05, 0.06, 0.16, 0.2);
  p.box(p.detail, COLOR.dark, 0, 0.34, 2.36, 1.5, 0.1, 0.08);
  p.pair(p.head, null, 0.62, 0.6, 2.33, 0.42, 0.08, 0.06);
  p.box(p.tail, null, 0, 0.78, -2.33, 1.7, 0.09, 0.06);
}

function buildMuscle(p: Parts, accent: number): void {
  p.shape(p.paint, null, [[-2.42, 0.36], [2.45, 0.36], [2.5, 0.6], [2.42, 0.84], [0.75, 0.92], [-2.3, 0.94], [-2.47, 0.72]], 1.88);
  p.shape(p.detail, COLOR.glass, [[-1.95, 0.92], [0.6, 0.9], [0.05, 1.33], [-0.85, 1.35]], 1.56);
  p.box(p.paint, null, 0, 1.355, -0.42, 1.5, 0.035, 0.94);
  // Hood scoop and twin stripes.
  p.box(p.detail, COLOR.dark, 0, 0.98, 1.35, 0.52, 0.13, 0.75);
  p.box(p.detail, COLOR.chrome, 0, 1.0, 1.73, 0.44, 0.07, 0.03);
  p.pair(p.detail, accent, 0.2, 0.895, 1.62, 0.17, 0.012, 1.7, 0.048);
  p.pair(p.detail, accent, 0.2, 1.376, -0.42, 0.17, 0.012, 0.94);
  p.pair(p.detail, accent, 0.2, 0.948, -1.9, 0.17, 0.012, 0.9);
  p.box(p.detail, COLOR.dark, 0, 0.98, -2.36, 1.84, 0.05, 0.2);
  p.box(p.detail, COLOR.chrome, 0, 0.42, 2.5, 1.9, 0.1, 0.08);
  p.box(p.detail, COLOR.chrome, 0, 0.42, -2.47, 1.9, 0.1, 0.08);
  p.box(p.detail, COLOR.dark, 0, 0.7, 2.49, 1.1, 0.16, 0.04);
  p.pair(p.detail, COLOR.chrome, 0.5, 0.3, -2.4, 0.09, 0.09, 0.3);
  p.pair(p.head, null, 0.72, 0.7, 2.49, 0.3, 0.16, 0.05);
  p.pair(p.tail, null, 0.6, 0.76, -2.47, 0.56, 0.1, 0.05);
}

function buildSaloon(p: Parts, style: 'sedan' | 'taxi' | 'cruiser', accent: number): void {
  p.shape(p.paint, null, [[-2.25, 0.32], [2.25, 0.32], [2.3, 0.6], [2.2, 0.88], [0.9, 0.94], [-1.6, 0.96], [-2.25, 0.92], [-2.3, 0.6]], 1.8);
  p.shape(p.detail, COLOR.glass, [[-1.5, 0.94], [0.85, 0.92], [0.35, 1.42], [-1.0, 1.44]], 1.58);
  p.box(p.paint, null, 0, 1.455, -0.33, 1.52, 0.04, 1.34);
  p.pair(p.paint, null, 0.77, 1.18, -0.3, 0.05, 0.5, 0.09);
  p.box(p.detail, COLOR.chrome, 0, 0.4, 2.3, 1.84, 0.1, 0.07);
  p.box(p.detail, COLOR.chrome, 0, 0.4, -2.3, 1.84, 0.1, 0.07);
  p.box(p.detail, COLOR.dark, 0, 0.7, 2.29, 0.8, 0.14, 0.04);
  p.pair(p.detail, COLOR.dark, 0.93, 0.6, 0, 0.03, 0.03, 3.6);
  p.pair(p.head, null, 0.62, 0.72, 2.29, 0.38, 0.14, 0.05);
  p.pair(p.tail, null, 0.68, 0.76, -2.29, 0.36, 0.12, 0.05);
  if (style === 'taxi') {
    p.box(p.head, null, 0, 1.6, -0.25, 0.7, 0.2, 0.28);
    // Checker band along the doors.
    for (let i = 0; i < 9; i++) p.pair(p.detail, i % 2 ? COLOR.dark : COLOR.chrome, 0.935, 0.78, -1.5 + i * 0.36, 0.02, 0.1, 0.36);
  }
  if (style === 'cruiser') {
    // Push bar, lamp bar, pale door panels with a star.
    p.pair(p.detail, COLOR.dark, 0.45, 0.62, 2.42, 0.07, 0.56, 0.07);
    p.box(p.detail, COLOR.dark, 0, 0.82, 2.42, 1.3, 0.07, 0.07);
    p.box(p.detail, COLOR.dark, 0, 0.5, 2.42, 1.3, 0.07, 0.07);
    p.box(p.detail, COLOR.dark, 0, 1.5, -0.3, 1.16, 0.06, 0.26);
    p.box(p.sirenA, null, 0.32, 1.58, -0.3, 0.46, 0.11, 0.2);
    p.box(p.sirenB, null, -0.32, 1.58, -0.3, 0.46, 0.11, 0.2);
    p.pair(p.detail, accent, 0.915, 0.66, -0.25, 0.02, 0.44, 1.5);
    const star = new THREE.ExtrudeGeometry(starShape(0.17, 0.07), { depth: 0.012, bevelEnabled: false });
    p.detail.push(prep(star, COLOR.dark, 0.926, 0.66, 0.1, 1, 1, 1, 0, Math.PI / 2));
    p.detail.push(prep(star, COLOR.dark, -0.926, 0.66, 0.1, 1, 1, 1, 0, -Math.PI / 2));
    star.dispose();
  }
}

function buildPickup(p: Parts, accent: number): void {
  // Tall chassis, separate cab, open bed.
  p.box(p.paint, null, 0, 0.74, -0.08, 1.9, 0.46, 5.0);
  p.shape(p.paint, null, [[0.8, 0.95], [2.44, 0.95], [2.4, 1.12], [0.95, 1.21], [0.8, 1.21]], 1.82);
  p.box(p.paint, null, 0, 1.1, 0.1, 1.9, 0.32, 1.42);
  p.shape(p.detail, COLOR.glass, [[-0.56, 1.25], [0.8, 1.2], [0.5, 1.78], [-0.5, 1.8]], 1.68);
  p.box(p.paint, null, 0, 1.815, 0, 1.72, 0.05, 1.06);
  p.pair(p.paint, null, 0.91, 1.16, -1.6, 0.08, 0.42, 1.94);
  p.box(p.paint, null, 0, 1.16, -2.56, 1.9, 0.42, 0.08);
  p.box(p.paint, null, 0, 1.16, -0.63, 1.9, 0.42, 0.08);
  p.box(p.detail, COLOR.dark, 0, 0.965, -1.6, 1.74, 0.03, 1.86);
  // Fender flares, bull bar, bumpers, side steps.
  for (const z of [1.62, -1.6]) p.pair(p.detail, COLOR.dark, 0.98, 0.9, z, 0.1, 0.12, 1.15);
  p.pair(p.detail, COLOR.steel, 0.5, 0.86, 2.56, 0.07, 0.62, 0.07);
  p.box(p.detail, COLOR.steel, 0, 1.12, 2.56, 1.3, 0.07, 0.07);
  p.box(p.detail, COLOR.steel, 0, 0.7, 2.56, 1.3, 0.07, 0.07);
  p.box(p.detail, COLOR.chrome, 0, 0.6, 2.46, 1.94, 0.14, 0.1);
  p.box(p.detail, COLOR.chrome, 0, 0.6, -2.62, 1.94, 0.14, 0.1);
  p.box(p.detail, COLOR.dark, 0, 0.98, 2.45, 1.0, 0.2, 0.04);
  p.pair(p.detail, COLOR.dark, 1.0, 0.5, 0.1, 0.16, 0.05, 1.5);
  p.pair(p.detail, accent, 0.955, 0.82, 0.1, 0.02, 0.06, 4.4);
  p.pair(p.head, null, 0.7, 0.98, 2.45, 0.3, 0.2, 0.05);
  p.pair(p.tail, null, 0.84, 1.1, -2.61, 0.14, 0.3, 0.05);
}

function buildBuggy(p: Parts, accent: number): void {
  const frame = COLOR.dark;
  // Floor pan, nose wedge and side pods carry the paint; everything else is tube.
  p.box(p.paint, null, 0, 0.4, 0, 1.16, 0.07, 2.7);
  p.shape(p.paint, null, [[0.55, 0.42], [1.85, 0.42], [1.9, 0.56], [0.7, 0.88]], 0.9, 0.03);
  p.pair(p.paint, null, 0.62, 0.56, -0.2, 0.1, 0.26, 1.5);
  p.box(p.detail, accent, 0, 0.7, 1.28, 0.3, 0.02, 1.1, 0.262);
  // Roll cage.
  p.tubes(frame, 0.6, 0.44, 0.62, 0.52, 1.5, 0.2, 0.04);
  p.tubes(frame, 0.6, 0.44, -0.72, 0.52, 1.5, -0.55, 0.04);
  p.tubes(frame, 0.52, 1.5, 0.2, 0.52, 1.5, -0.55, 0.04);
  p.tube(frame, -0.52, 1.5, 0.2, 0.52, 1.5, 0.2, 0.04);
  p.tube(frame, -0.52, 1.5, -0.55, 0.52, 1.5, -0.55, 0.04);
  p.tube(frame, -0.52, 1.5, 0.2, 0.52, 1.5, -0.55, 0.03);
  p.tubes(frame, 0.52, 1.5, -0.55, 0.45, 0.72, -1.7, 0.035);
  p.tubes(frame, 0.6, 0.44, -0.72, 0.45, 0.72, -1.7, 0.035);
  p.tube(frame, -0.45, 0.72, -1.7, 0.45, 0.72, -1.7, 0.035);
  // Front suspension arms and rear axle.
  p.tubes(frame, 0.3, 0.46, 1.3, 0.72, 0.36, 1.3, 0.03);
  p.tubes(frame, 0.3, 0.62, 1.2, 0.72, 0.4, 1.3, 0.025);
  p.tube(COLOR.steel, -0.62, 0.5, -1.2, 0.62, 0.5, -1.2, 0.05);
  // Exposed engine, twin stacks, seats, wheel.
  p.box(p.detail, COLOR.steel, 0, 0.72, -1.28, 0.68, 0.42, 0.62);
  p.box(p.detail, COLOR.chrome, 0, 0.97, -1.28, 0.5, 0.08, 0.4);
  p.tubes(COLOR.chrome, 0.2, 0.9, -1.5, 0.24, 1.18, -1.86, 0.045);
  p.pair(p.detail, COLOR.leather, 0.3, 0.74, -0.42, 0.42, 0.62, 0.1, -0.12);
  p.pair(p.detail, COLOR.leather, 0.3, 0.5, -0.16, 0.42, 0.1, 0.46);
  p.tube(frame, 0.3, 0.7, 0.55, 0.3, 0.92, 0.36, 0.02);
  p.detail.push(prep(new THREE.TorusGeometry(0.15, 0.02, 4, 10), frame, 0.3, 0.93, 0.35, 1, 1, 1, -0.9));
  p.pair(p.head, null, 0.34, 0.86, 1.72, 0.2, 0.2, 0.08);
  p.box(p.detail, frame, 0, 0.86, 1.68, 0.92, 0.04, 0.04);
  p.pair(p.detail, frame, 0.34, 0.66, 1.68, 0.04, 0.4, 0.04);
  p.pair(p.tail, null, 0.36, 0.76, -1.72, 0.1, 0.1, 0.05);
}

function wheelGeometry(radius: number, tread: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const turn = Math.PI / 2;
  parts.push(prep(new THREE.CylinderGeometry(radius, radius, tread, 14), COLOR.tyre, 0, 0, 0, 1, 1, 1, 0, 0, turn));
  parts.push(prep(new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, tread + 0.02, 10), COLOR.steel, 0, 0, 0, 1, 1, 1, 0, 0, turn));
  parts.push(prep(new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, tread + 0.05, 6), COLOR.chrome, 0, 0, 0, 1, 1, 1, 0, 0, turn));
  for (let i = 0; i < 5; i++) {
    parts.push(prep(UNIT_BOX, COLOR.chrome, 0, 0, 0, tread + 0.035, radius * 1.16, radius * 0.16, (i / 5) * Math.PI));
  }
  return mergeAll(parts)!;
}

function driverGeometry(): THREE.BufferGeometry {
  const parts = [
    prep(UNIT_BOX, COLOR.leather, 0, 0.26, 0, 0.44, 0.52, 0.26),
    prep(new THREE.SphereGeometry(0.14, 8, 6), COLOR.skin, 0, 0.66, 0.01),
    prep(new THREE.CylinderGeometry(0.27, 0.27, 0.02, 10), COLOR.dark, 0, 0.76, 0),
    prep(new THREE.CylinderGeometry(0.1, 0.14, 0.14, 8), COLOR.dark, 0, 0.84, 0),
    prep(UNIT_BOX, COLOR.leather, 0.2, 0.36, 0.22, 0.1, 0.1, 0.46, -0.25),
    prep(UNIT_BOX, COLOR.leather, -0.2, 0.36, 0.22, 0.1, 0.1, 0.46, -0.25),
  ];
  return mergeAll(parts)!;
}

interface StyleGeometry {
  paint: THREE.BufferGeometry | null;
  detail: THREE.BufferGeometry | null;
  head: THREE.BufferGeometry | null;
  tail: THREE.BufferGeometry | null;
  sirenA: THREE.BufferGeometry | null;
  sirenB: THREE.BufferGeometry | null;
  frontWheel: THREE.BufferGeometry;
  rearAxle: THREE.BufferGeometry;
}

const geometryCache = new Map<string, StyleGeometry>();
const paintCache = new Map<number, THREE.MeshStandardMaterial>();

interface Shared {
  detail: THREE.MeshStandardMaterial;
  wheel: THREE.MeshStandardMaterial;
  figure: THREE.MeshStandardMaterial;
  lampOut: THREE.MeshStandardMaterial;
  beam: THREE.MeshBasicMaterial;
  pool: THREE.MeshBasicMaterial;
  glow: THREE.Texture;
  driver: THREE.BufferGeometry;
  cone: THREE.BufferGeometry;
  poolGeo: THREE.BufferGeometry;
}

let shared: Shared | null = null;

function getShared(): Shared {
  if (shared) return shared;
  const glow = createGlowTexture();
  const beam = additive(0xf1ede7, null, 0.06);
  beam.side = THREE.DoubleSide;
  // Cone opening toward +z with its apex at the lamp, tipped slightly at the road.
  const cone = new THREE.CylinderGeometry(1.5, 0.1, 10, 10, 1, true);
  cone.rotateX(Math.PI / 2 + 0.05);
  cone.translate(0, -0.25, 5);
  const poolGeo = new THREE.PlaneGeometry(5.5, 11);
  poolGeo.rotateX(-Math.PI / 2);
  shared = {
    detail: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.55, envMapIntensity: 1.3 }),
    wheel: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.25 }),
    figure: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }),
    lampOut: new THREE.MeshStandardMaterial({ color: COLOR.soot, roughness: 0.6 }),
    beam,
    pool: additive(0xf1ede7, glow, 0.34),
    glow,
    driver: driverGeometry(),
    cone,
    poolGeo,
  };
  return shared;
}

function styleGeometry(style: CarStyle, accent: number): StyleGeometry {
  const key = `${style}:${accent}`;
  let geo = geometryCache.get(key);
  if (geo) return geo;
  const spec = SPECS[style];
  const parts = new Parts();
  if (style === 'sports') buildSports(parts, accent);
  else if (style === 'muscle') buildMuscle(parts, accent);
  else if (style === 'pickup') buildPickup(parts, accent);
  else if (style === 'buggy') buildBuggy(parts, accent);
  else buildSaloon(parts, style, accent);
  const rear = wheelGeometry(spec.rearRadius, spec.rearTread);
  const rearAxle = mergeAll([prep(rear, null, spec.wheelX, 0, 0), prep(rear, null, -spec.wheelX, 0, 0)])!;
  rear.dispose();
  geo = {
    paint: mergeAll(parts.paint),
    detail: mergeAll(parts.detail),
    head: mergeAll(parts.head),
    tail: mergeAll(parts.tail),
    sirenA: mergeAll(parts.sirenA),
    sirenB: mergeAll(parts.sirenB),
    frontWheel: wheelGeometry(spec.frontRadius, spec.frontTread),
    rearAxle,
  };
  geometryCache.set(key, geo);
  return geo;
}

function paintMaterial(color: number, unique: boolean): THREE.MeshStandardMaterial {
  const create = () => new THREE.MeshStandardMaterial({ color, roughness: 0.22, metalness: 0.55, envMapIntensity: 1.5 });
  if (unique) return create();
  let m = paintCache.get(color);
  if (!m) {
    m = create();
    paintCache.set(color, m);
  }
  return m;
}

/**
 * Builds a car facing +z with its origin on the ground at the centre of the
 * wheelbase. `unique` gives the car its own paint material so it can be
 * resprayed and sooted by damage; static props share paint by colour.
 */
export function buildCarModel(style: CarStyle, color: number, accent: number, withUnderglow: boolean, unique = false): CarModel {
  const s = getShared();
  const spec = SPECS[style];
  const geo = styleGeometry(style, accent);
  const group = new THREE.Group();
  const body = new THREE.Group();
  /** Damage deformation lives here so it never fights the vehicle's pitch / roll on `body`. */
  const shell = new THREE.Group();
  group.add(body);
  body.add(shell);

  const baseColor = new THREE.Color(style === 'taxi' ? COLOR.taxi : color);
  const paint = paintMaterial(baseColor.getHex(), unique);
  const headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf1ede7).multiplyScalar(2), toneMapped: false });
  const tailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xab0b1a).multiplyScalar(1.4), toneMapped: false });
  const addMesh = (g: THREE.BufferGeometry | null, mat: THREE.Material, parent: THREE.Object3D = shell): THREE.Mesh | null => {
    if (!g) return null;
    const mesh = new THREE.Mesh(g, mat);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  addMesh(geo.paint, paint);
  addMesh(geo.detail, s.detail);
  addMesh(geo.head, headMat);
  addMesh(geo.tail, tailMat);

  let siren: CarModel['siren'] = null;
  if (geo.sirenA && geo.sirenB) {
    siren = [
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0xe30016).multiplyScalar(0.5), toneMapped: false }),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf1ede7).multiplyScalar(0.5), toneMapped: false }),
    ];
    addMesh(geo.sirenA, siren[0]);
    addMesh(geo.sirenB, siren[1]);
  }

  // Damage-only parts: hidden (and free) until the car is wrecked enough.
  const [lx, ly, lz] = spec.lamp;
  const deadLamp = new THREE.Mesh(UNIT_BOX, s.lampOut);
  deadLamp.position.set(-lx, ly, lz + 0.03);
  deadLamp.scale.set(0.46, 0.24, 0.06);
  deadLamp.visible = false;
  const [hw, hd, hy, hz] = spec.hoodPanel;
  const hoodHinge = new THREE.Group();
  hoodHinge.position.set(0, hy, hz - hd / 2);
  const hoodPanel = new THREE.Mesh(UNIT_BOX, paint);
  hoodPanel.position.set(0, 0.02, hd / 2);
  hoodPanel.scale.set(hw, 0.04, hd);
  hoodHinge.add(hoodPanel);
  hoodHinge.visible = false;
  shell.add(deadLamp, hoodHinge);

  const driver = new THREE.Mesh(s.driver, s.figure);
  driver.position.set(spec.seat[0], spec.seat[1], spec.seat[2]);
  driver.visible = false;
  shell.add(driver);

  const wheels: THREE.Object3D[] = [];
  const frontPivots: THREE.Object3D[] = [];
  for (const side of [1, -1]) {
    const pivot = new THREE.Object3D();
    pivot.position.set(side * spec.wheelX, spec.frontRadius, spec.frontZ);
    const spin = new THREE.Mesh(geo.frontWheel, s.wheel);
    spin.castShadow = true;
    pivot.add(spin);
    group.add(pivot);
    wheels.push(spin);
    frontPivots.push(pivot);
  }
  const axle = new THREE.Mesh(geo.rearAxle, s.wheel);
  axle.castShadow = true;
  axle.position.set(0, spec.rearRadius, spec.rearZ);
  group.add(axle);
  wheels.push(axle);

  const beams = new THREE.Group();
  const beamL = new THREE.Mesh(s.cone, s.beam);
  const beamR = new THREE.Mesh(s.cone, s.beam);
  beamL.position.set(lx, ly, lz);
  beamR.position.set(-lx, ly, lz);
  const pool = new THREE.Mesh(s.poolGeo, s.pool);
  pool.position.set(0, 0.05, lz + 6.5);
  for (const m of [beamL, beamR, pool]) m.renderOrder = 2;
  beams.add(beamL, beamR, pool);
  beams.visible = false;
  group.add(beams);

  let underglow: THREE.Mesh | null = null;
  if (withUnderglow) {
    underglow = new THREE.Mesh(new THREE.PlaneGeometry(spec.width + 1.44, spec.length + 1.5), additive(accent, s.glow, 0.9));
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.04;
    underglow.renderOrder = 2;
    group.add(underglow);
  }

  const applyPaint = (damage: number) => {
    if (!unique) return;
    paint.color.copy(baseColor).lerp(_col.set(COLOR.soot), damage * 0.65);
    paint.roughness = 0.22 + damage * 0.55;
    paint.metalness = 0.55 - damage * 0.3;
  };
  let damage = 0;

  const radius = spec.width / 2 + 0.04;
  const reach = Math.max(0, spec.length / 2 - 0.9);
  return {
    group,
    body,
    wheels,
    frontPivots,
    tailMat,
    headMat,
    underglow,
    length: spec.length,
    width: spec.width,
    wheelBase: spec.frontZ - spec.rearZ,
    wheelRadius: spec.rearRadius,
    hull: { offsets: [-reach, 0, reach], radius },
    driver,
    beams,
    siren,
    hood: new THREE.Vector3(...spec.hood),
    exhaust: new THREE.Vector3(...spec.exhaust),
    seat: new THREE.Vector3(...spec.seat),
    setDamage(level: number): void {
      damage = THREE.MathUtils.clamp(level, 0, 1);
      applyPaint(damage);
      // Crumple toward the nose, sag on one corner.
      shell.scale.set(1 - damage * 0.02, 1 - damage * 0.05, 1 - damage * 0.07);
      shell.rotation.set(damage * 0.025, 0, damage * 0.04);
      shell.position.y = -damage * 0.04;
      const lampOut = damage >= 0.5;
      deadLamp.visible = lampOut;
      beamR.visible = !lampOut;
      hoodHinge.visible = damage >= 0.8;
      hoodHinge.rotation.x = -0.25 - (damage - 0.8) * 2.2;
    },
    setPaint(next: number): void {
      baseColor.set(style === 'taxi' ? COLOR.taxi : next);
      applyPaint(damage);
    },
  };
}
