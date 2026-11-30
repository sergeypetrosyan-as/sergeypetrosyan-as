import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export interface TrainModel {
  group: THREE.Group;
  /** Full length of locomotive + cars along z. */
  length: number;
  /** Spacing between unit centres. */
  carLength: number;
  headlight: THREE.MeshBasicMaterial;
}

const CAR_LENGTH = 13;
const BODY_LENGTH = 11.6;
const RAIL_HALF_GAUGE = 0.8;
const WHEEL_RADIUS = 0.46;
const DECK_Y = 1.22;

const C = {
  iron: 0x0d0505, steel: 0x2a2020, umber: 0x2d0a0d, wine: 0x72151d, mesa: 0x480e13,
  saddle: 0xaf7d7e, tan: 0xd3b9b7, bone: 0xf1ede7, ember: 0xab0b1a, glass: 0x1a0c0c,
} as const;
const BOXCAR_COLORS = [C.wine, C.mesa, C.saddle, C.umber];

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _col = new THREE.Color();
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

function tinted(geo: THREE.BufferGeometry, color: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  _q.setFromEuler(_e.set(rx, ry, rz));
  g.applyMatrix4(_m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz)));
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  _col.set(color);
  for (let i = 0; i < n; i++) _col.toArray(arr, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

class Builder {
  readonly parts: THREE.BufferGeometry[] = [];
  readonly wheels: THREE.Vector3[] = [];
  readonly logos: Array<{ x: number; z: number }> = [];

  box(color: number, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0): void {
    this.parts.push(tinted(UNIT_BOX, color, x, y, z, w, h, d, rx));
  }

  /** Cylinder with its axis along z. */
  barrel(color: number, x: number, y: number, z: number, radius: number, length: number, segments = 12): void {
    const geo = new THREE.CylinderGeometry(radius, radius, length, segments);
    this.parts.push(tinted(geo, color, x, y, z, 1, 1, 1, Math.PI / 2));
    geo.dispose();
  }

  /** Upright cylinder / cone frustum. */
  post(color: number, x: number, y: number, z: number, top: number, bottom: number, height: number): void {
    const geo = new THREE.CylinderGeometry(top, bottom, height, 10);
    this.parts.push(tinted(geo, color, x, y, z));
    geo.dispose();
  }

  /** Frame, couplers and two four-wheel bogies shared by every unit. */
  chassis(z: number): void {
    this.box(C.iron, 0, DECK_Y - 0.14, z, 2.7, 0.28, BODY_LENGTH);
    this.box(C.steel, 0, DECK_Y - 0.2, z + CAR_LENGTH / 2 - 0.35, 0.3, 0.22, 0.9);
    this.box(C.steel, 0, DECK_Y - 0.2, z - CAR_LENGTH / 2 + 0.35, 0.3, 0.22, 0.9);
    for (const bz of [3.9, -3.9]) {
      this.box(C.steel, 0, 0.62, z + bz, 2.2, 0.34, 2.6);
      for (const az of [0.85, -0.85]) for (const side of [1, -1]) this.wheels.push(new THREE.Vector3(side * RAIL_HALF_GAUGE, WHEEL_RADIUS, z + bz + az));
    }
  }

  locomotive(z: number): void {
    this.chassis(z);
    // Boiler, smokebox and stack up front; diesel-style cab and tank behind.
    this.barrel(C.umber, 0, 2.5, z + 1.6, 1.15, 6.4, 14);
    this.barrel(C.iron, 0, 2.5, z + 5.0, 1.2, 0.6, 14);
    for (const bz of [0, 2.2, 3.9]) this.barrel(C.saddle, 0, 2.5, z + bz, 1.18, 0.12, 14);
    this.post(C.iron, 0, 3.95, z + 4.3, 0.42, 0.3, 1.0);
    this.post(C.iron, 0, 4.48, z + 4.3, 0.5, 0.42, 0.1);
    this.post(C.saddle, 0, 3.8, z + 2.0, 0.3, 0.42, 0.5);
    this.post(C.iron, 0, 3.75, z + 0.3, 0.22, 0.3, 0.4);
    this.box(C.wine, 0, 2.75, z - 3.5, 2.9, 2.6, 3.2);
    this.box(C.iron, 0, 4.12, z - 3.5, 3.15, 0.14, 3.7);
    this.box(C.glass, 1.46, 3.2, z - 3.5, 0.02, 0.8, 1.6);
    this.box(C.glass, -1.46, 3.2, z - 3.5, 0.02, 0.8, 1.6);
    this.box(C.glass, 0, 3.3, z - 1.89, 2.2, 0.6, 0.02);
    this.box(C.ember, 1.47, 2.2, z - 3.5, 0.02, 0.16, 3.0);
    this.box(C.ember, -1.47, 2.2, z - 3.5, 0.02, 0.16, 3.0);
    this.box(C.iron, 1.3, 1.55, z + 1.2, 0.5, 0.1, 7.0);
    this.box(C.iron, -1.3, 1.55, z + 1.2, 0.5, 0.1, 7.0);
    this.barrel(C.steel, 1.05, 1.0, z - 0.2, 0.4, 3.2, 8);
    this.barrel(C.steel, -1.05, 1.0, z - 0.2, 0.4, 3.2, 8);
    this.box(C.iron, 0, 3.5, z + 5.0, 0.6, 0.6, 0.5);
    // Cowcatcher: slatted wedge.
    for (let i = -3; i <= 3; i++) this.box(C.steel, i * 0.36, 0.72, z + 6.05, 0.1, 0.1, 1.5, 0.62);
    this.box(C.steel, 0, 1.12, z + 5.55, 2.7, 0.14, 0.16);
    this.box(C.steel, 0, 0.3, z + 6.6, 2.7, 0.12, 0.16);
  }

  boxcar(z: number, color: number): void {
    this.chassis(z);
    this.box(color, 0, 2.7, z, 2.9, 2.7, BODY_LENGTH - 0.3);
    this.box(C.iron, 0, 4.1, z, 3.05, 0.12, BODY_LENGTH - 0.1);
    this.box(C.iron, 0, 4.2, z, 0.5, 0.08, BODY_LENGTH - 0.4);
    for (const side of [1, -1]) {
      this.box(C.umber, side * 1.47, 2.65, z, 0.04, 2.4, 2.6);
      for (const rz of [-4.6, -2.6, 2.6, 4.6]) this.box(C.iron, side * 1.47, 2.7, z + rz, 0.05, 2.7, 0.1);
      this.logos.push({ x: side * 1.5, z: z + (side > 0 ? 3.6 : -3.6) });
    }
  }

  flatcar(z: number): void {
    this.chassis(z);
    this.box(C.saddle, 0, DECK_Y + 0.08, z, 2.9, 0.16, BODY_LENGTH - 0.2);
    for (const side of [1, -1]) for (const sz of [-4.5, -1.5, 1.5, 4.5]) this.box(C.iron, side * 1.38, DECK_Y + 0.75, z + sz, 0.1, 1.2, 0.1);
    // Pipe stack lashed to the deck.
    for (const [px, py] of [[-0.75, 0.55], [0, 0.55], [0.75, 0.55], [-0.38, 1.2], [0.38, 1.2]] as const) this.barrel(C.tan, px, DECK_Y + 0.16 + py - 0.18, z, 0.36, 9.6, 10);
    this.box(C.ember, 0, DECK_Y + 1.3, z + 2.6, 2.3, 0.05, 0.14);
    this.box(C.ember, 0, DECK_Y + 1.3, z - 2.6, 2.3, 0.05, 0.14);
  }

  tanker(z: number): void {
    this.chassis(z);
    this.barrel(C.umber, 0, 2.72, z, 1.32, 10.2, 16);
    this.barrel(C.iron, 0, 2.72, z + 5.15, 1.1, 0.2, 16);
    this.barrel(C.iron, 0, 2.72, z - 5.15, 1.1, 0.2, 16);
    for (const bz of [-3.2, 0, 3.2]) this.barrel(C.bone, 0, 2.72, z + bz, 1.34, 0.14, 16);
    this.post(C.iron, 0, 4.15, z, 0.5, 0.56, 0.4);
    this.box(C.iron, 0, 4.06, z, 0.6, 0.06, 6);
    for (const sz of [-3.8, 3.8]) this.box(C.steel, 0, 1.5, z + sz, 2.5, 0.5, 0.5);
  }
}

function logoTexture(): THREE.Texture {
  const w = 256, h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d')!;
  g.clearRect(0, 0, w, h);
  // Carved crescent moon.
  g.fillStyle = '#F1EDE7';
  g.beginPath();
  g.arc(46, 64, 34, 0, Math.PI * 2);
  g.fill();
  g.globalCompositeOperation = 'destination-out';
  g.beginPath();
  g.arc(60, 56, 30, 0, Math.PI * 2);
  g.fill();
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#F1EDE7';
  g.textBaseline = 'middle';
  g.font = '700 34px "Zilla Slab", Georgia, serif';
  g.fillText('RED BASIN', 92, 46);
  g.font = '600 22px "Zilla Slab", Georgia, serif';
  g.fillStyle = '#D3B9B7';
  g.fillText('FREIGHT CO.', 94, 86);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Freight train facing +z, centred on the origin: a locomotive followed by
 * `carCount` cars. Four draw calls: bodywork, wheels, logos, headlamp.
 */
export function buildTrain(carCount: number): TrainModel {
  const units = carCount + 1;
  const length = units * CAR_LENGTH;
  const b = new Builder();
  const front = length / 2 - CAR_LENGTH / 2;
  b.locomotive(front);
  for (let i = 1; i < units; i++) {
    const z = front - i * CAR_LENGTH;
    const kind = i % 3;
    if (kind === 1) b.boxcar(z, BOXCAR_COLORS[Math.floor(i / 3) % BOXCAR_COLORS.length]);
    else if (kind === 2) b.tanker(z);
    else b.flatcar(z);
  }

  const group = new THREE.Group();
  const bodyGeo = mergeGeometries(b.parts)!;
  b.parts.forEach((g) => g.dispose());
  const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.35 }));
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const wheelGeo = new THREE.CylinderGeometry(WHEEL_RADIUS, WHEEL_RADIUS, 0.16, 12).rotateZ(Math.PI / 2);
  const wheels = new THREE.InstancedMesh(wheelGeo, new THREE.MeshStandardMaterial({ color: C.steel, roughness: 0.45, metalness: 0.7 }), b.wheels.length);
  b.wheels.forEach((w, i) => wheels.setMatrixAt(i, _m.makeTranslation(w.x, w.y, w.z)));
  wheels.computeBoundingSphere();
  group.add(wheels);

  if (b.logos.length) {
    const planes = b.logos.map(({ x, z }) => {
      const plane = new THREE.PlaneGeometry(3.6, 1.8).toNonIndexed();
      _q.setFromEuler(_e.set(0, x > 0 ? Math.PI / 2 : -Math.PI / 2, 0));
      plane.applyMatrix4(_m.compose(_p.set(x, 2.9, z), _q, _s.set(1, 1, 1)));
      return plane;
    });
    const logoGeo = mergeGeometries(planes)!;
    planes.forEach((g) => g.dispose());
    group.add(new THREE.Mesh(logoGeo, new THREE.MeshBasicMaterial({ map: logoTexture(), transparent: true, depthWrite: false, opacity: 0.85 })));
  }

  const headlight = new THREE.MeshBasicMaterial({ color: new THREE.Color(C.bone).multiplyScalar(2.2), toneMapped: false });
  const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.24, 12), headlight);
  lamp.position.set(0, 3.5, front + 5.26);
  group.add(lamp);

  return { group, length, carLength: CAR_LENGTH, headlight };
}
