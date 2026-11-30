import * as THREE from 'three';
import { mulberry32 } from '../CityGenerator';
import { createFoliageMaterial, createRockMaterial } from '../Materials';
import { BOUNDS, BUTTES, CITY } from '../WorldMap';
import { compose, MeshBatch, Scatter, TONE, type BuildContext } from './Kit';

type ButteShape = 'mesa' | 'spire' | 'twin';

const STRATA = [0x7a4a40, 0x8f5a4c, 0x6a3a34, 0x9a6a5a, 0x5e302c];
const SKIRT = 0x9c7264;
const CAP = 0xa27a6a;
const _c = new THREE.Color();

/**
 * Unit butte (footprint radius 1, height 1): a talus skirt, three stepped
 * cliff terraces with strata bands and a flat cap. Flat shaded.
 */
function butteGeometry(seed: number, shape: ButteShape): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const SEG = 14, ROWS = 12;
  const lobePhase = rng() * Math.PI * 2;
  const angular = Array.from({ length: SEG }, () => 0.84 + rng() * 0.16);
  const profile = (y: number) => (y < 0.14 ? 1 - (0.16 * y) / 0.14 : 0.84 - 0.06 * Math.floor((y - 0.14) / 0.29) - 0.04 * (y - 0.14));
  const rings: THREE.Vector3[][] = [];
  for (let r = 0; r <= ROWS; r++) {
    const y = r / ROWS;
    const ring: THREE.Vector3[] = [];
    for (let i = 0; i < SEG; i++) {
      const th = (i / SEG) * Math.PI * 2;
      let rad = profile(y) * angular[i] * (1 + (rng() - 0.5) * 0.04);
      if (shape === 'twin') rad *= (1 + 0.16 * Math.cos(2 * th + lobePhase)) / 1.16;
      if (shape === 'spire') rad *= 1 - 0.42 * y * y;
      ring.push(new THREE.Vector3(Math.cos(th) * rad, y, Math.sin(th) * rad));
    }
    rings.push(ring);
  }
  const pos: number[] = [];
  const col: number[] = [];
  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, color: THREE.Color) => {
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let k = 0; k < 3; k++) col.push(color.r, color.g, color.b);
  };
  for (let r = 0; r < ROWS; r++) {
    const band = r < 2 ? SKIRT : STRATA[(r + Math.floor(rng() * 2)) % STRATA.length];
    for (let i = 0; i < SEG; i++) {
      const j = (i + 1) % SEG;
      _c.set(band).multiplyScalar(0.9 + rng() * 0.2);
      const a = rings[r][i], b = rings[r][j], c = rings[r + 1][i], d = rings[r + 1][j];
      tri(a, c, b, _c);
      tri(b, c, d, _c);
    }
  }
  const top = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < SEG; i++) tri(top, rings[ROWS][(i + 1) % SEG], rings[ROWS][i], _c.set(CAP).multiplyScalar(0.92 + rng() * 0.16));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

function batchGeometry(build: (b: MeshBatch) => void, flat = false): THREE.BufferGeometry {
  const batch = new MeshBatch();
  build(batch);
  return batch.toGeometry(flat);
}

function addCyl(b: MeshBatch, x: number, y: number, z: number, rTop: number, rBottom: number, h: number, color: number, rotX = 0, rotZ = 0, seg = 6): void {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, h, seg).toNonIndexed();
  b.add(geo, compose(x, y, z, 1, 1, 1, 0, rotX, rotZ), _c.set(color));
  geo.dispose();
}

function addBall(b: MeshBatch, x: number, y: number, z: number, r: number, color: number, sy = 1, detail = 0): void {
  const geo = new THREE.IcosahedronGeometry(r, detail).toNonIndexed();
  b.add(geo, compose(x, y, z, 1, sy, 1), _c.set(color));
  geo.dispose();
}

const CACTUS = 0x6b5650;
const CACTUS_DARK = 0x574440;

/** Column cactus with up-turned arms: [side (-1/1), attach height, arm rise]. */
function saguaroGeometry(height: number, arms: Array<[number, number, number]>): THREE.BufferGeometry {
  return batchGeometry((b) => {
    addCyl(b, 0, height / 2, 0, 0.27, 0.33, height, CACTUS, 0, 0, 7);
    addBall(b, 0, height, 0, 0.27, CACTUS, 1);
    for (const [side, at, rise] of arms) {
      addCyl(b, side * 0.55, at, 0, 0.17, 0.17, 0.75, CACTUS_DARK, 0, Math.PI / 2);
      addCyl(b, side * 0.9, at + rise / 2, 0, 0.16, 0.18, rise, CACTUS);
      addBall(b, side * 0.9, at + rise, 0, 0.16, CACTUS);
    }
  });
}

function barrelCactusGeometry(): THREE.BufferGeometry {
  return batchGeometry((b) => {
    addBall(b, 0, 0.42, 0, 0.42, 0x70504a, 1.15, 1);
    addBall(b, 0, 0.9, 0, 0.09, TONE.ember);
  });
}

function shrubGeometry(): THREE.BufferGeometry {
  return batchGeometry((b) => {
    addBall(b, 0, 0.38, 0, 0.62, 0x7b5a50, 0.62);
    addBall(b, 0.42, 0.28, 0.2, 0.4, 0x6a4a42, 0.65);
    addBall(b, -0.3, 0.3, -0.34, 0.36, 0x8a6a5c, 0.7);
  }, true);
}

function tuftGeometry(): THREE.BufferGeometry {
  const blade = new THREE.BoxGeometry(0.05, 0.62, 0.02).toNonIndexed();
  const geo = batchGeometry((b) => {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      b.add(blade, compose(Math.cos(a) * 0.1, 0.28, Math.sin(a) * 0.1, 1, 0.7 + (i % 3) * 0.2, 1, a, 0.35, 0), _c.set(i % 2 ? TONE.hay : 0x9a7a66));
    }
  });
  blade.dispose();
  return geo;
}

function deadTreeGeometry(): THREE.BufferGeometry {
  const bark = 0x4b3632;
  return batchGeometry((b) => {
    addCyl(b, 0, 1.5, 0, 0.11, 0.22, 3, bark);
    addCyl(b, 0.55, 2.6, 0, 0.05, 0.1, 1.7, bark, 0, -0.75);
    addCyl(b, -0.5, 2.2, 0.1, 0.04, 0.09, 1.5, bark, 0.2, 0.85);
    addCyl(b, 0.05, 3.5, -0.3, 0.03, 0.08, 1.4, bark, -0.5, 0.1);
    addCyl(b, -0.85, 3.0, 0.15, 0.02, 0.04, 0.9, bark, 0, 0.3);
  });
}

function rockGeometry(seed: number): THREE.BufferGeometry {
  const rng = mulberry32(seed);
  const geo = new THREE.IcosahedronGeometry(1, 0).toNonIndexed();
  const p = geo.attributes.position;
  const jitter = new Map<string, number>();
  const col: number[] = [];
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    let k = jitter.get(key);
    if (k === undefined) {
      k = 0.72 + rng() * 0.5;
      jitter.set(key, k);
    }
    p.setXYZ(i, p.getX(i) * k, Math.max(-0.25, p.getY(i) * k * 0.7), p.getZ(i) * k);
  }
  for (let f = 0; f < p.count / 3; f++) {
    _c.set(STRATA[f % STRATA.length]).multiplyScalar(0.85 + rng() * 0.3);
    for (let k = 0; k < 3; k++) col.push(_c.r, _c.g, _c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

function bonesGeometry(): THREE.BufferGeometry {
  const rib = new THREE.BoxGeometry(0.05, 0.5, 0.05).toNonIndexed();
  const geo = batchGeometry((b) => {
    _c.set(TONE.bone);
    for (let i = 0; i < 5; i++) {
      b.add(rib, compose(-0.18, 0.2, i * 0.2 - 0.4, 1, 1, 1, 0, 0, 0.5), _c);
      b.add(rib, compose(0.18, 0.2, i * 0.2 - 0.4, 1, 1, 1, 0, 0, -0.5), _c);
    }
    b.add(rib, compose(0, 0.05, 0, 1, 2.2, 1, 0, Math.PI / 2, 0), _c);
    addBall(b, 0, 0.14, 0.78, 0.16, TONE.bone, 0.8);
  }, true);
  rib.dispose();
  return geo;
}

/** Smooth value noise in [0, 1] for scatter density. */
function valueNoise(x: number, z: number): number {
  const hash = (ix: number, iz: number) => {
    const s = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz), b = hash(ix + 1, iz), c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function butteBonus(x: number, z: number): number {
  let best = 0;
  for (const b of BUTTES) {
    const d = Math.hypot(x - b.x, z - b.z) - b.r;
    if (d < 22) best = Math.max(best, 1 - Math.max(0, d) / 22);
  }
  return best;
}

function pickShape(r: number, h: number, i: number): ButteShape {
  if (h / r > 1.5) return 'spire';
  return i % 3 === 1 ? 'twin' : 'mesa';
}

function buildButtes(ctx: BuildContext, rocks: Scatter): void {
  BUTTES.forEach((b, i) => {
    rocks.add(pickShape(b.r, b.h, i), b.x, 0, b.z, ctx.rng() * Math.PI * 2, b.r, b.h, b.r, 0.92 + ctx.rng() * 0.16);
    const R = b.r * 0.94;
    ctx.world.addCentered(b.x, b.z, 2 * R * 0.92, 2 * R * 0.42, b.h);
    ctx.world.addCentered(b.x, b.z, 2 * R * 0.42, 2 * R * 0.92, b.h);
    ctx.world.addCentered(b.x, b.z, 2 * R * 0.7, 2 * R * 0.7, b.h);
    ctx.layout.mapBlocks.push({ x: b.x, z: b.z, w: b.r * 1.7, d: b.r * 1.7, kind: 'rock' });
  });
}

/** Continuous mesa walls just outside the playable bounds, plus the wedge beside the city. */
function buildCliffs(ctx: BuildContext, rocks: Scatter): void {
  const shapes: ButteShape[] = ['mesa', 'twin', 'mesa', 'spire'];
  let n = 0;
  const wall = (x: number, z: number, rx: number, rz: number, h: number) => {
    rocks.add(shapes[n++ % shapes.length], x, 0, z, ctx.rng() * Math.PI * 2, rx, h, rz, 0.85 + ctx.rng() * 0.2);
  };
  for (let z = -260; z <= 260; z += 40) wall(BOUNDS.minX - 32, z + (ctx.rng() - 0.5) * 6, 32, 32, 38 + ctx.rng() * 18);
  for (let x = -590; x <= -130; x += 40) {
    wall(x + (ctx.rng() - 0.5) * 6, BOUNDS.minZ - 32, 32, 32, 38 + ctx.rng() * 18);
    wall(x + (ctx.rng() - 0.5) * 6, BOUNDS.maxZ + 32, 32, 32, 38 + ctx.rng() * 18);
  }
  for (let k = 0; k <= 10; k++) {
    for (const side of [-1, 1]) wall(-116, side * (120 + k * 12), 8.5, 9.5, 18 + ctx.rng() * 7);
  }
  const w = ctx.world;
  w.addBox(BOUNDS.minX - 60, 0, BOUNDS.minZ - 60, BOUNDS.minX - 1, 40, BOUNDS.maxZ + 60);
  w.addBox(BOUNDS.minX - 60, 0, BOUNDS.minZ - 60, -108, 40, BOUNDS.minZ - 1);
  w.addBox(BOUNDS.minX - 60, 0, BOUNDS.maxZ + 1, -108, 40, BOUNDS.maxZ + 60);
  w.addBox(-123.5, 0, CITY.half + 1, -108, 20, BOUNDS.maxZ + 6);
  w.addBox(-123.5, 0, BOUNDS.minZ - 6, -108, 20, -CITY.half - 1);
}

function scatterFlora(ctx: BuildContext, flora: Scatter, rocks: Scatter): void {
  const { rng, clear, world } = ctx;
  const place = (count: number, pad: number, density: (x: number, z: number) => number, put: (x: number, z: number) => void) => {
    let placed = 0;
    for (let attempt = 0; attempt < count * 12 && placed < count; attempt++) {
      const x = -558 + rng() * 430;
      const z = -238 + rng() * 476;
      if (rng() > density(x, z) || clear.blocked(x, z, pad)) continue;
      put(x, z);
      placed++;
    }
  };
  const patch = (x: number, z: number) => valueNoise(x * 0.02, z * 0.02);
  const wash = (x: number, z: number) => Math.min(1, 0.25 + butteBonus(x, z) * 0.8 + patch(x, z) * 0.5);

  place(220, 1.2, (x, z) => 0.2 + patch(x + 90, z) * 0.8, (x, z) => {
    const s = 0.75 + rng() * 0.6;
    flora.add(rng() < 0.5 ? 'saguaroA' : 'saguaroB', x, 0, z, rng() * Math.PI * 2, s, s, s, 0.85 + rng() * 0.3);
    world.addCentered(x, z, 0.6 * s, 0.6 * s, 4 * s);
  });
  place(150, 0.6, wash, (x, z) => {
    const s = 0.7 + rng() * 0.7;
    flora.add('barrel', x, 0, z, rng() * 6.28, s, s, s, 0.85 + rng() * 0.3);
  });
  place(600, 0.4, wash, (x, z) => {
    const s = 0.6 + rng() * 0.9;
    flora.add('shrub', x, 0, z, rng() * 6.28, s, s * (0.8 + rng() * 0.4), s, 0.8 + rng() * 0.4);
  });
  place(700, 0.2, (x, z) => 0.3 + patch(x, z + 140) * 0.7, (x, z) => {
    const s = 0.8 + rng() * 0.9;
    flora.add('tuft', x, 0, z, rng() * 6.28, s, s, s, 0.8 + rng() * 0.4);
  });
  place(80, 1, (x, z) => 0.15 + butteBonus(x, z) * 0.5 + patch(x + 300, z) * 0.4, (x, z) => {
    const s = 0.8 + rng() * 0.7;
    flora.add('deadTree', x, 0, z, rng() * 6.28, s, s, s, 0.8 + rng() * 0.3);
    world.addCentered(x, z, 0.45 * s, 0.45 * s, 3 * s);
  });
  place(380, 0.8, (x, z) => 0.12 + butteBonus(x, z) * 0.9, (x, z) => {
    const big = rng() < 0.16;
    const s = big ? 1.2 + rng() * 1.3 : 0.25 + rng() * 0.55;
    rocks.add(rng() < 0.5 ? 'rockA' : 'rockB', x, s * 0.12, z, rng() * 6.28, s, s * (0.7 + rng() * 0.5), s, 0.85 + rng() * 0.3);
    if (big) world.addCentered(x, z, s * 1.5, s * 1.5, s * 0.8);
  });
  place(40, 1, (x, z) => 0.2 + patch(x - 200, z) * 0.5, (x, z) => {
    rocks.add('bones', x, 0, z, rng() * 6.28, 1, 1, 1, 1);
  });
}

/** Buttes, boundary cliffs and all instanced desert scatter. */
export function buildTerrain(ctx: BuildContext, parent: THREE.Object3D): void {
  const rockMat = createRockMaterial();
  const stiff = createFoliageMaterial(0.12);
  const supple = createFoliageMaterial(1);

  const landforms = new Scatter(() => 0, 1);
  landforms.define('mesa', butteGeometry(11, 'mesa'), rockMat, true);
  landforms.define('twin', butteGeometry(23, 'twin'), rockMat, true);
  landforms.define('spire', butteGeometry(37, 'spire'), rockMat, true);
  buildButtes(ctx, landforms);
  buildCliffs(ctx, landforms);
  landforms.build(parent);

  const chunkOf = (x: number, z: number) => (x < -340 ? 0 : 1) + (z < 0 ? 0 : 2);
  const flora = new Scatter(chunkOf, 4);
  flora.define('saguaroA', saguaroGeometry(4.6, [[1, 2.1, 1.5], [-1, 2.7, 1.1]]), stiff, true);
  flora.define('saguaroB', saguaroGeometry(3.6, [[-1, 1.7, 1.3]]), stiff, true);
  flora.define('barrel', barrelCactusGeometry(), stiff);
  flora.define('shrub', shrubGeometry(), supple);
  flora.define('tuft', tuftGeometry(), supple);
  flora.define('deadTree', deadTreeGeometry(), stiff, true);
  const rocks = new Scatter(chunkOf, 4);
  rocks.define('rockA', rockGeometry(5), rockMat);
  rocks.define('rockB', rockGeometry(9), rockMat);
  rocks.define('bones', bonesGeometry(), rockMat);
  scatterFlora(ctx, flora, rocks);
  flora.build(parent);
  rocks.build(parent);
}
