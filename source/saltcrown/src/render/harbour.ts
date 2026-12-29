/** A working waterfront: the jetty and everything left lying on it, the warehouse, boats and nets. */
import * as THREE from 'three';
import type { Rng } from '../sim/math.ts';
import { islandHeight } from '../sim/world.ts';
import type { Island } from '../sim/world.ts';
import { barrel, bucket, coil, crate, figure, lantern, rowboat, sacks, turned } from './props.ts';
import type { Kit, Pose } from './props.ts';
import type { Builder } from './ship-model.ts';

export type HarbourKey = 'stone' | 'wood' | 'roof' | 'plaster' | 'glow' | 'iron' | 'dark' | 'rope' | 'cloth' | 'skin' | 'net';

export const HARBOUR_KIT: Kit<HarbourKey> = { wood: 'wood', dark: 'wood', iron: 'iron', rope: 'rope', glass: 'glow', brass: 'iron', cloth: 'cloth', skin: 'skin', black: 'dark' };
const K = HARBOUR_KIT;
const v3 = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
type B = Builder<HarbourKey>;

/** A net hung to dry between two poles, with its cork floats along the head-rope. */
export function netRack(b: B, width = 3.2, height = 2.1): void {
  for (const x of [-width / 2, width / 2]) {
    b.rod('wood', v3(x, -0.3, 0), v3(x * 1.03, height + 0.15, 0), 0.07, 0.05, 6, 0.6);
    b.rod('wood', v3(x, 0, 0), v3(x, height * 0.5, 0.9), 0.04, 0.04, 5, 0.6);
  }
  b.rope('rope', v3(-width / 2, height, 0), v3(width / 2, height, 0), 0.025, 0.14);
  const net = new THREE.PlaneGeometry(width, height * 0.82, 10, 5);
  const pos = net.getAttribute('position') as THREE.BufferAttribute;
  const uv = net.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const s = pos.getX(i) / width + 0.5;
    const t = 0.5 - pos.getY(i) / (height * 0.82);
    // Hung from the rope, bellying a little, gathered in at the foot.
    pos.setXYZ(i, pos.getX(i) * (1 - t * 0.12), height * (1 - t * 0.82) - 0.14 * 4 * s * (1 - s) * (1 - t * 0.6), Math.sin(s * Math.PI) * 0.22 * t + Math.sin(s * 19) * 0.03);
    uv.setXY(i, s * width * 1.4, t * height * 1.2);
  }
  net.computeVertexNormals();
  b.add('net', net);
  for (let i = 1; i < 9; i++) {
    const s = i / 9;
    const cork = new THREE.SphereGeometry(0.055, 6, 4);
    cork.scale(1, 0.7, 1);
    cork.translate((s - 0.5) * width, height - 0.14 * 4 * s * (1 - s) + 0.01, 0);
    b.add('wood', cork, 0.7);
  }
}

/** A wicker pot or creel. */
function creel(b: B, s = 1): void {
  b.add('rope', turned([[0.02, 0], [0.26 * s, 0.02], [0.32 * s, 0.26 * s], [0.24 * s, 0.46 * s], [0.12 * s, 0.5 * s], [0.1 * s, 0.4 * s]], 9), 0.75);
  for (const y of [0.14, 0.34]) {
    const band = new THREE.TorusGeometry((y < 0.2 ? 0.3 : 0.285) * s, 0.012, 4, 9);
    band.rotateX(Math.PI / 2);
    band.translate(0, y * s, 0);
    b.add('rope', band, 0.5);
  }
}

/** A mixed heap of cargo, never the same twice. */
function cargo(b: B, rng: Rng): void {
  const kind = rng.int(0, 5);
  if (kind === 0) {
    for (let i = 0; i < rng.int(2, 4); i++) {
      b.push((i % 2) * 0.78 - 0.3, 0, Math.floor(i / 2) * 0.76, rng.range(0, 3));
      barrel(b, K, rng.range(0.32, 0.4), rng.range(0.85, 1.05), rng.range(0.6, 0.9));
      b.pop();
    }
  } else if (kind === 1) {
    crate(b, K, 1.05, 0.8, 1.05, 0.95);
    b.push(1.15, 0, 0.1, 0.3);
    crate(b, K, 0.8, 0.6, 0.9, 0.8);
    b.pop();
    b.push(0.1, 0.81, 0, 0.5);
    crate(b, K, 0.7, 0.5, 0.7, 1.05);
    b.pop();
  } else if (kind === 2) {
    sacks(b, K, rng, 3);
    b.push(0.9, 0, 0.3, 1);
    sacks(b, K, rng, 2);
    b.pop();
  } else if (kind === 3) {
    for (let i = 0; i < 3; i++) {
      b.push(i * 0.62 - 0.5, i === 2 ? 0.5 : 0, i === 2 ? -0.02 : 0, i);
      creel(b, rng.range(0.9, 1.15));
      b.pop();
    }
  } else if (kind === 4) {
    coil(b, K, 0.45, 3);
    b.push(0.8, 0, 0.3);
    bucket(b, K);
    b.pop();
  } else {
    // A cask on its side and a case beside it.
    for (const o of [-0.25, 0.25]) b.box('wood', 0.7, 0.1, 0.1, 0, 0.05, o, 0, 0.6);
    b.push(0, 0.44, -0.47, 0, 1, Math.PI / 2);
    barrel(b, K, 0.36, 0.95, 0.75);
    b.pop();
    b.push(0.95, 0, 0, 0.2);
    crate(b, K, 0.7, 0.55, 0.7, 0.9);
    b.pop();
  }
}

function lampPost(b: B, height = 2.7): void {
  b.box('wood', 0.14, height, 0.14, 0, height / 2, 0, 0, 0.55);
  b.box('wood', 0.1, 0.1, 0.7, 0, height - 0.12, 0.3, 0, 0.55);
  b.rod('wood', v3(0, height - 0.6, 0), v3(0, height - 0.16, 0.5), 0.035, 0.035, 4, 0.55);
  b.rod('iron', v3(0, height - 0.14, 0.58), v3(0, height - 0.34, 0.58), 0.012, 0.012, 4);
  b.push(0, height - 1.08, 0.58, 0, 0.86);
  lantern(b, K);
  b.pop();
}

/**
 * The jetty out to the anchorage and the waterfront behind it. Built in its own frame: +z runs
 * out to sea from the root of the jetty, +x along the shore, y is height above the sea.
 */
export function buildHarbour(b: B, isle: Island, port: { x: number; z: number }, rng: Rng, smokes: { p: THREE.Vector3; fire: boolean }[]): void {
  const a = Math.atan2(port.z - isle.z, port.x - isle.x);
  let r = isle.r * 1.5;
  while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < 1.6) r -= 2;
  const start = r - 4;
  const len = Math.max(12, Math.hypot(port.x - isle.x, port.z - isle.z) - 22 - start);
  const yaw = Math.atan2(Math.cos(a), Math.sin(a));
  const ox = isle.x + Math.cos(a) * start;
  const oz = isle.z + Math.sin(a) * start;
  const world = (lx: number, lz: number): [number, number] => [ox + lx * Math.cos(yaw) + lz * Math.sin(yaw), oz - lx * Math.sin(yaw) + lz * Math.cos(yaw)];
  const ground = (lx: number, lz: number): number => islandHeight(isle, ...world(lx, lz));
  const top = 2.1;
  b.push(ox, 0, oz, yaw);

  // Structure: piles with weed at the waterline, bearers, stringers, braces, then the deck boards one by one.
  for (const x of [-2.2, 0, 2.2]) b.box('wood', 0.26, 0.3, len, x, top - 0.3, len / 2, 0, 0.5);
  for (let z = 1.5, bay = 0; z < len; z += 3, bay++) {
    b.box('wood', 6.1, 0.24, 0.26, 0, top - 0.57, z, 0, 0.5);
    for (const x of [-2.78, 2.78]) {
      const lean = rng.range(-0.03, 0.03);
      const head = top + rng.range(0.25, 0.6);
      b.rod('wood', v3(x + lean * 8, -8, z), v3(x, head, z), 0.25, 0.2, 9, rng.range(0.5, 0.7));
      b.rod('wood', v3(x + lean * 0.9, -0.9, z), v3(x + lean * 0.2, 0.5, z), 0.262, 0.248, 9, 0.22);
      const capStone = new THREE.ConeGeometry(0.21, 0.14, 9);
      capStone.translate(x, head + 0.07, z);
      b.add('wood', capStone, 0.4);
      if (bay % 3 === 1) {
        for (let i = 0; i < 4; i++) {
          const turn = new THREE.TorusGeometry(0.235, 0.028, 4, 10);
          turn.rotateX(Math.PI / 2);
          turn.translate(x, top + 0.12 + i * 0.052, z);
          b.add('rope', turn, 0.8 + (i % 2) * 0.15);
        }
      }
    }
    if (bay % 2 === 0 && z + 3 < len) {
      for (const x of [-2.78, 2.78]) {
        b.rod('wood', v3(x, top - 0.75, z), v3(x, -0.2, z + 3), 0.07, 0.07, 5, 0.45);
        b.rod('wood', v3(x, -0.2, z), v3(x, top - 0.75, z + 3), 0.07, 0.07, 5, 0.45);
      }
      b.rod('wood', v3(-2.78, top - 0.8, z), v3(2.78, 0.1, z), 0.07, 0.07, 5, 0.45);
    }
  }
  for (let z = 0.17; z < len; z += 0.34) {
    // Now and then a board is missing, or newer and paler than its neighbours.
    if (rng.chance(0.012)) continue;
    b.box('wood', 5.9 + rng.range(-0.15, 0.15), 0.085, 0.3, rng.range(-0.06, 0.06), top - 0.045 + rng.range(0, 0.018), z, rng.range(-0.014, 0.014), rng.chance(0.06) ? 1.35 : rng.range(0.68, 1.05));
  }
  for (const x of [-2.92, 2.92]) b.box('wood', 0.16, 0.13, len, x, top + 0.06, len / 2, 0, 0.55);

  // Fittings along it: bollards with lines made up on them, lamps, ladders, cargo, people.
  const hand = (x: number, y: number, z: number, ry: number, pose: Pose): void => {
    b.push(x, y, z, ry, rng.range(0.93, 1.06));
    figure(b, K, rng, pose);
    b.pop();
  };
  for (let z = 4, i = 0; z < len - 1; z += 8, i++) {
    const side = i % 2 ? -1 : 1;
    b.add('wood', turned([[0.2, top], [0.2, top + 0.5], [0.15, top + 0.56], [0.15, top + 0.66], [0.24, top + 0.72], [0.24, top + 0.8], [0, top + 0.84]], 9).translate(side * 2.45, 0, z), 0.45);
    if (i % 2 === 0) {
      b.push(side * 1.95, top, z + 0.6, i);
      coil(b, K, 0.34, 2);
      b.pop();
    }
    if (i % 2 === 1) {
      b.push(-side * 2.55, top, z + 1.5, -side * (Math.PI / 2));
      lampPost(b);
      b.pop();
    }
    // A boat lying alongside on her painter.
    if (i % 3 === 0 && z > 14 && ground(side * 4.2, z) < -1.2) {
      b.push(side * 4.25, 0.02, z + 1, rng.range(-0.12, 0.12), 1, rng.range(-0.03, 0.03), rng.range(-0.05, 0.05));
      rowboat(b, K, rng.range(4.2, 5.2), 1.6);
      b.pop();
      b.rope('rope', v3(side * 2.45, top + 0.6, z), v3(side * 4.1, 0.75, z + 3.2), 0.022, 0.35);
      for (let s = 0; s < 6; s++) b.box('wood', 0.5, 0.05, 0.07, side * 3.02, top - 0.3 - s * 0.36, z + 2.2, 0, 0.5);
      for (const o of [-0.25, 0.25]) b.box('wood', 0.06, 2.4, 0.07, side * 3.02, top - 1.1, z + 2.2 + o, 0, 0.5);
    }
    if (rng.chance(0.75)) {
      b.push(-side * rng.range(0.9, 1.9), top, z + rng.range(3, 5), rng.range(0, 6.3));
      cargo(b, rng);
      b.pop();
    }
  }
  for (let i = 0; i < 6; i++) {
    const z = rng.range(3, len - 3);
    const x = rng.range(-0.5, 0.5);
    hand(x, top, z, rng.range(0, 6.3), i % 3 === 0 ? 'haul' : i % 3 === 1 ? 'stand' : 'point');
  }
  // An angler on the end of the jetty, feet over the water.
  hand(0.9, top - 0.38, len - 0.1, 0, 'sit');
  b.rod('wood', v3(0.9, top + 0.3, len + 0.35), v3(1.3, top + 1.9, len + 2.6), 0.018, 0.008, 4, 0.5);
  b.rope('rope', v3(1.3, top + 1.9, len + 2.6), v3(1.34, 0.05, len + 2.7), 0.006);

  // The crane on the end, a case swung out over the water.
  const cz = len - 3;
  b.box('wood', 0.34, 4.4, 0.34, -1.7, top + 2.2, cz, 0, 0.5);
  b.box('wood', 1.5, 0.2, 1.5, -1.7, top + 0.1, cz, 0, 0.5);
  for (const s of [-1, 1]) b.rod('wood', v3(-1.7 + s * 0.7, top + 0.15, cz), v3(-1.7, top + 2.1, cz), 0.07, 0.07, 5, 0.5);
  const tip = v3(-5.1, top + 5.3, cz);
  b.rod('wood', v3(-1.7, top + 3.3, cz), tip, 0.13, 0.08, 7, 0.55);
  b.rope('rope', v3(-1.7, top + 4.35, cz), tip, 0.025);
  b.rope('rope', tip, v3(-5.1, top + 1.9, cz), 0.022);
  b.box('wood', 0.16, 0.26, 0.12, -5.1, top + 5.18, cz, 0, 0.4);
  for (const [dx, dz] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]] as const) b.rope('rope', v3(-5.1, top + 1.9, cz), v3(-5.1 + dx, top + 1.25, cz + dz), 0.014);
  b.push(-5.1, top + 0.5, cz, 0.4);
  crate(b, K, 0.85, 0.75, 0.85, 0.9);
  b.pop();
  const drum = new THREE.CylinderGeometry(0.2, 0.2, 0.6, 10);
  drum.rotateX(Math.PI / 2);
  drum.translate(-1.35, top + 1.1, cz);
  b.add('wood', drum, 0.45);
  b.rod('iron', v3(-1.35, top + 1.1, cz + 0.3), v3(-1.35, top + 0.85, cz + 0.62), 0.02, 0.02, 4);

  // Ashore: nets drying, boats hauled out, pots stacked, a fire for the tar.
  for (const side of [-1, 1]) {
    const nx = side * rng.range(8, 12);
    const nz = rng.range(-1, 3);
    const ny = ground(nx, nz);
    if (ny > 1 && ny < 8) {
      b.push(nx, ny, nz, rng.range(-0.5, 0.5));
      netRack(b);
      b.pop();
      b.push(nx + side * 2.6, ny, nz + 0.6, rng.range(0, 3));
      cargo(b, rng);
      b.pop();
    }
    for (let i = 0; i < 2; i++) {
      const bx = side * (7 + i * 5 + rng.range(0, 2));
      const bz = rng.range(5, 9);
      const by = ground(bx, bz);
      if (by < 0.5 || by > 3.5) continue;
      b.push(bx, by + 0.05, bz, rng.range(-0.4, 0.4) + (i ? Math.PI : 0), 1, 0, rng.range(0.18, 0.3) * (rng.chance(0.5) ? 1 : -1));
      rowboat(b, K, rng.range(4, 5), 1.55, i === 0);
      b.pop();
    }
  }

  // The warehouse at the head of the jetty: boarded walls on a stone footing, a loft door and hoist.
  for (const side of [1, -1]) {
    let found = false;
    for (let lz = -9; lz > -44 && !found; lz -= 3) {
      const lx = side * 11;
      const y = ground(lx, lz);
      if (y < 2 || y > 16 || Math.abs(ground(lx + 4, lz) - y) > 1.6 || Math.abs(ground(lx, lz - 5) - y) > 2) continue;
      found = true;
      const w = 9;
      const d = 13;
      const h = 5.2;
      b.push(lx, y, lz, side * 0.12);
      b.box('stone', w + 0.5, 3, d + 0.5, 0, -0.9, 0);
      b.box('wood', w, h, d, 0, 0.6 + h / 2, 0, 0, 0.62);
      for (let x = -w / 2; x <= w / 2 + 0.01; x += w / 6) for (const s of [-1, 1]) b.box('wood', 0.16, h, 0.1, x, 0.6 + h / 2, s * (d / 2 + 0.04), 0, 0.42);
      for (let z = -d / 2; z <= d / 2 + 0.01; z += d / 8) for (const s of [-1, 1]) b.box('wood', 0.1, h, 0.16, s * (w / 2 + 0.04), 0.6 + h / 2, z, 0, 0.42);
      const rise = w * 0.36;
      const slope = Math.atan2(rise, w / 2);
      const span = Math.hypot(rise, w / 2) + 0.6;
      for (const s of [-1, 1]) b.box('roof', span, 0.22, d + 1.2, (s * w) / 4, 0.6 + h + rise / 2, 0, 0, 1, 0, -s * slope);
      b.box('wood', 0.3, 0.3, d + 1.3, 0, 0.6 + h + rise + 0.1, 0, 0, 0.45);
      const tri = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, rise)]);
      for (const s of [-1, 1]) {
        const gable = new THREE.ShapeGeometry(tri);
        if (s < 0) gable.rotateY(Math.PI);
        gable.translate(0, 0.6 + h, (s * d) / 2);
        b.add('wood', gable, 0.55);
      }
      // Cart doors on the seaward gable, the loft door above them, and the hoist beam over that.
      const front = d / 2 + 0.06;
      for (const s of [-1, 1]) {
        b.box('wood', 1.5, 3.2, 0.1, s * 0.78, 2.2, front, 0, 0.36);
        for (const t of [0.9, 2.2, 3.4]) b.box('iron', 1.4, 0.08, 0.03, s * 0.78, t, front + 0.06);
        b.box('wood', 0.07, 3.6, 0.03, s * 0.78, 2.2, front + 0.06, 0, 0.3, 0, s * 0.42);
      }
      b.box('wood', 3.4, 0.2, 0.2, 0, 3.92, front, 0, 0.4);
      b.box('dark', 1.2, 1.4, 0.08, 0, 0.6 + h + 0.2, front, 0, 3);
      b.box('wood', 0.22, 0.22, 2.4, 0, 0.6 + h + rise * 0.62, front + 1, 0, 0.45);
      b.rope('rope', v3(0, 0.6 + h + rise * 0.62 - 0.1, front + 1.9), v3(0, 2.6, front + 1.9), 0.022);
      b.rod('iron', v3(0, 2.6, front + 1.9), v3(0, 2.38, front + 1.9), 0.03, 0.01, 5);
      for (const x of [-3, 3]) b.box('glow', 0.8, 0.9, 0.08, x, 3.3, front);
      for (const x of [-3, 3]) for (const s of [-1, 1]) b.box('wood', 0.42, 1, 0.05, x + s * 0.62, 3.3, front + 0.02, 0, 0.35);
      for (let i = 0; i < 4; i++) {
        b.push(rng.range(-4, 4), 0.6, front + rng.range(1.4, 4), rng.range(0, 6.3));
        cargo(b, rng);
        b.pop();
      }
      b.push(-2.2, 0.6, front + 0.6, Math.PI - 0.4, 1);
      figure(b, K, rng, 'lean');
      b.pop();
      b.push(side * -3.8, 0.6, front + 1.2, 0, 1);
      lampPost(b, 3);
      b.pop();
      b.pop();
      const [sx, sz] = world(lx + side * 5.5, lz + 9);
      const sy = islandHeight(isle, sx, sz);
      if (sy > 1.5) smokes.push({ p: new THREE.Vector3(sx, sy + 0.4, sz), fire: true });
    }
    if (found) break;
  }
  b.pop();
}

/** A ring of stones, charred logs and a pot on its tripod. */
export function campfire(b: B): void {
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const stone = new THREE.IcosahedronGeometry(0.2 + (i % 3) * 0.04, 0);
    stone.scale(1, 0.7, 1.2);
    stone.rotateY(a + i);
    stone.translate(Math.cos(a) * 0.78, 0.08, Math.sin(a) * 0.78);
    b.add('stone', stone, 0.8);
  }
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26;
    b.rod('dark', v3(Math.cos(a) * 0.55, 0.08, Math.sin(a) * 0.55), v3(-Math.cos(a) * 0.12, 0.36, -Math.sin(a) * 0.12), 0.09, 0.07, 6, 3);
  }
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.3;
    b.rod('wood', v3(Math.cos(a) * 1.0, 0, Math.sin(a) * 1.0), v3(0, 1.9, 0), 0.04, 0.03, 5, 0.5);
  }
  b.rod('iron', v3(0, 1.85, 0), v3(0, 1.1, 0), 0.01, 0.01, 4);
  b.add('iron', turned([[0, 0.72], [0.2, 0.76], [0.26, 0.92], [0.22, 1.1], [0.24, 1.12]], 9));
  b.box('wood', 1.7, 0.36, 0.4, 0.3, 0.18, 1.7, 0.3, 0.45);
}
