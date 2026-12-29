/** Everything a hull carries that is not hull: deck furniture, guns, ground tackle, carving, crew. */
import * as THREE from 'three';
import { clamp, lerp } from '../sim/math.ts';
import type { Rng } from '../sim/math.ts';
import type { ShipSpec } from '../sim/ships.ts';
import { breadth, deckAt, sheer } from './hull-form.ts';
import { anchor, barrel, bucket, carriageGun, coil, crate, figure, hank, lantern, rowboat, sacks, shotPile, swivelGun, turned } from './props.ts';
import type { Kit, Pose } from './props.ts';
import type { Builder, MatKey } from './ship-model.ts';

export const SHIP_KIT: Kit<MatKey> = { wood: 'deck', dark: 'trim', iron: 'iron', rope: 'hemp', glass: 'window', brass: 'gilt', cloth: 'cloth', skin: 'skin', black: 'dark' };
const K = SHIP_KIT;
const v3 = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

/** A hatchway: raised coamings round a grating you can see the dark through. */
function hatch(d: Builder<MatKey>, w: number, len: number): void {
  for (const sx of [-1, 1]) d.box('trim', 0.13, 0.32, len + 0.13, (sx * w) / 2, 0.16, 0, 0, 1.25);
  for (const sz of [-1, 1]) d.box('trim', w + 0.13, 0.32, 0.13, 0, 0.16, (sz * len) / 2, 0, 1.25);
  d.box('dark', w, 0.04, len, 0, 0.1, 0);
  const nx = Math.round(w / 0.2);
  const nz = Math.round(len / 0.2);
  for (let i = 1; i < nx; i++) d.box('deck', 0.07, 0.05, len, -w / 2 + (i * w) / nx, 0.28, 0, 0, 0.6);
  for (let j = 1; j < nz; j++) d.box('deck', w, 0.05, 0.07, 0, 0.255, -len / 2 + (j * len) / nz, 0, 0.5);
}

function capstan(d: Builder<MatKey>): void {
  d.add('trim', turned([[0.66, 0], [0.66, 0.07], [0.5, 0.1], [0.3, 0.1]], 16), 1.2);
  d.add('deck', turned([[0.3, 0.1], [0.25, 0.3], [0.23, 0.55], [0.3, 0.86]], 12), 0.55);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    d.box('deck', 0.09, 0.72, 0.13, Math.sin(a) * 0.3, 0.48, Math.cos(a) * 0.3, a, 0.7);
  }
  d.add('deck', turned([[0.3, 0.86], [0.5, 0.9], [0.5, 1.08], [0.22, 1.13], [0, 1.13]], 16), 0.62);
  for (const y of [0.9, 1.08]) {
    const band = new THREE.TorusGeometry(0.505, 0.018, 4, 16);
    band.rotateX(Math.PI / 2);
    band.translate(0, y, 0);
    d.add('iron', band);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    d.box('dark', 0.1, 0.09, 0.06, Math.sin(a) * 0.5, 0.99, Math.cos(a) * 0.5, a);
  }
  // Two bars left shipped, and the pawls at the foot.
  for (const a of [0.5, 0.5 + Math.PI]) d.rod('deck', v3(Math.sin(a) * 0.45, 0.99, Math.cos(a) * 0.45), v3(Math.sin(a) * 1.75, 0.99, Math.cos(a) * 1.75), 0.05, 0.035, 6, 0.75);
  for (let i = 0; i < 4; i++) d.box('iron', 0.05, 0.05, 0.2, Math.sin(i * 1.57 + 0.4) * 0.58, 0.12, Math.cos(i * 1.57 + 0.4) * 0.58, i * 1.57 + 0.4);
}

/** The wheel on its twin pedestals, with the tiller ropes going down through the deck. */
function helm(d: Builder<MatKey>): void {
  for (const z of [-0.2, 0.2]) {
    d.box('trim', 0.2, 1.0, 0.1, 0, 0.5, z, 0, 1.2);
    d.box('trim', 0.46, 0.08, 0.16, 0, 0.04, z, 0, 1.1);
  }
  d.rod('deck', v3(0, 1.0, -0.2), v3(0, 1.0, 0.2), 0.13, 0.13, 10, 0.5);
  d.rod('iron', v3(0, 1.0, -0.42), v3(0, 1.0, 0.24), 0.035, 0.035, 6);
  for (let i = 0; i < 5; i++) {
    const turn = new THREE.TorusGeometry(0.14, 0.02, 4, 10);
    turn.translate(0, 1.0, -0.14 + i * 0.07);
    d.add('hemp', turn);
  }
  for (const x of [-0.13, 0.13]) d.rope('hemp', v3(x, 1.0, 0), v3(x * 2.2, 0, 0.1), 0.02);
  for (const z of [-0.36, -0.44]) {
    const rim = new THREE.TorusGeometry(0.62, 0.04, 6, 28);
    rim.translate(0, 1.0, z);
    d.add('deck', rim, 0.5);
  }
  const hub = new THREE.CylinderGeometry(0.11, 0.11, 0.16, 10);
  hub.rotateX(Math.PI / 2);
  hub.translate(0, 1.0, -0.4);
  d.add('deck', hub, 0.45);
  const cap = new THREE.SphereGeometry(0.06, 8, 5);
  cap.translate(0, 1.0, -0.5);
  d.add('gilt', cap);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    d.rod('deck', v3(c * 0.1, 1.0 + s * 0.1, -0.4), v3(c * 0.64, 1.0 + s * 0.64, -0.4), 0.034, 0.028, 6, 0.55);
    d.rod('deck', v3(c * 0.64, 1.0 + s * 0.64, -0.4), v3(c * 0.9, 1.0 + s * 0.9, -0.4), 0.034, 0.02, 6, 0.6);
  }
  // Binnacle: a compass cupboard with its own lamp.
  d.box('trim', 0.55, 0.85, 0.42, 0, 0.425, 1.15, 0, 1.3);
  d.box('trim', 0.63, 0.05, 0.5, 0, 0.87, 1.15, 0, 1.0);
  for (const x of [-0.14, 0.14]) d.box('window', 0.2, 0.2, 0.02, x, 0.62, 0.935);
  const dome = new THREE.SphereGeometry(0.15, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  dome.translate(0, 0.9, 1.15);
  d.add('gilt', dome);
}

function bell(d: Builder<MatKey>): void {
  for (const x of [-0.26, 0.26]) d.box('trim', 0.09, 0.72, 0.09, x, 0.36, 0, 0, 1.3);
  d.box('trim', 0.74, 0.08, 0.2, 0, 0.74, 0, 0, 1.3);
  for (const s of [-1, 1]) d.box('trim', 0.46, 0.04, 0.3, s * 0.19, 0.86, 0, 0, 1.1, 0, -s * 0.42);
  d.add('gilt', turned([[0.03, 0.66], [0.07, 0.64], [0.1, 0.56], [0.12, 0.42], [0.17, 0.32], [0.2, 0.3], [0.19, 0.29], [0.1, 0.4]], 10));
  d.rope('hemp', v3(0, 0.44, 0), v3(0, 0.12, 0), 0.014);
}

/** A carved figure under the bowsprit: bust, crowned head and folded arms. */
function figurehead(d: Builder<MatKey>): void {
  d.add('gilt', turned([[0.08, -0.5], [0.13, -0.2], [0.2, 0.18], [0.25, 0.5], [0.22, 0.62], [0.1, 0.7], [0.08, 0.78]], 9));
  const head = new THREE.SphereGeometry(0.15, 10, 8);
  head.scale(0.9, 1.1, 1);
  head.translate(0, 0.92, 0.02);
  d.add('gilt', head);
  const hair = new THREE.SphereGeometry(0.17, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.6);
  hair.rotateX(-0.6);
  hair.translate(0, 0.93, -0.03);
  d.add('gilt', hair, 0.7);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    d.rod('gilt', v3(Math.sin(a) * 0.11, 1.04, Math.cos(a) * 0.11), v3(Math.sin(a) * 0.13, 1.18, Math.cos(a) * 0.13), 0.02, 0.006, 4);
  }
  for (const s of [-1, 1]) {
    d.rod('gilt', v3(s * 0.23, 0.56, 0), v3(s * 0.24, 0.3, 0.14), 0.065, 0.055, 6);
    d.rod('gilt', v3(s * 0.24, 0.3, 0.14), v3(-s * 0.08, 0.36, 0.24), 0.055, 0.045, 6);
    // Drapery swept back along the stem.
    d.rod('gilt', v3(s * 0.16, 0.5, -0.1), v3(s * 0.3, -0.1, -0.6), 0.1, 0.03, 5, 0.8);
  }
}

/**
 * Fits out a bare hull. Everything here is small enough to drop at range, so it is built apart
 * from the hull shell and hidden once it would be a pixel or two across.
 */
export function fitOut(d: Builder<MatKey>, spec: ShipSpec, rng: Rng, crewed: boolean): void {
  const L = spec.length;
  const size = 0.55 + L / 90;
  const stern = -L / 2;
  const half = (z: number, lift = 0.6): number => breadth(spec, z / L, deckAt(spec, z / L) + lift);
  const brk = -0.24 * L;

  // Centre-line berths, handed out from the bow aft so nothing is built through a mast.
  const taken: [number, number][] = spec.masts.map((m) => [m.at * L - 1.5, m.at * L + 0.9]);
  taken.push([brk - 0.3, brk + 1.5]);
  const berth = (len: number, width: number): number | null => {
    for (let z = 0.37 * L - len / 2; z - len / 2 > brk; z -= 0.25) {
      const a = z - len / 2;
      const c = z + len / 2;
      if (taken.some(([p, q]) => a < q && c > p) || half(c) < width / 2 + 0.8) continue;
      taken.push([a - 0.3, c + 0.3]);
      return z;
    }
    return null;
  };
  const scale = clamp(L / 36, 0.75, 1.3);
  const cap = berth(1.5, 1.4);
  if (cap !== null) {
    d.push(0, deckAt(spec, cap / L), cap, 0, clamp(scale, 0.75, 1.1));
    capstan(d);
    d.pop();
  }
  let firstHatch: number | null = null;
  for (const [len, w] of [[2.6, 2.2], [2.2, 1.8]] as const) {
    const z = berth(len * scale, w * scale);
    if (z === null) continue;
    firstHatch ??= z;
    d.push(0, deckAt(spec, z / L), z);
    hatch(d, w * scale, len * scale);
    d.pop();
  }
  if (L > 28 && crewed) {
    const len = clamp(L * 0.14, 4, 6.2);
    const z = berth(len + 0.4, 1.7);
    if (z !== null) {
      const y = deckAt(spec, z / L);
      for (const o of [-len * 0.28, len * 0.28]) {
        d.box('trim', 1.5, 0.34, 0.2, 0, y + 0.17, z + o, 0, 1.2);
        const lash = new THREE.TorusGeometry(0.72, 0.022, 4, 12, Math.PI);
        lash.translate(0, y + 0.42, z + o * 0.8);
        d.add('hemp', lash);
      }
      d.push(0, y + 0.3, z);
      rowboat(d, K, len, 1.5);
      d.pop();
    }
  }

  // Upper-deck guns in their ports through the bulwark, each with shot, sponge and bucket to hand.
  const guns = clamp(Math.round(spec.guns / 3), 1, 6);
  const gunZ: number[] = [];
  for (let i = 0; i < guns; i++) {
    const u = lerp(-0.17, 0.3, (i + 0.5) / guns);
    if (spec.masts.some((m) => Math.abs((m.at - 0.05 - u) * L) < 1.5)) continue;
    const z = u * L;
    gunZ.push(z);
    const y = deckAt(spec, u);
    for (const side of [-1, 1]) {
      const out = breadth(spec, u, y + 0.74 * size);
      d.box('dark', 0.2, 0.46 * size, 0.6 * size, side * out, y + 0.74 * size, z);
      d.push(side * (out - 1.02 * size), y, z, side > 0 ? 0 : Math.PI, size);
      carriageGun(d, K);
      d.pop();
      d.push(side * (out - 0.42), y, z + 0.95 * size, 0, 1);
      shotPile(d, K, 0.07 * size);
      d.pop();
      d.rod('deck', v3(side * (out - 0.2), y + 0.02, z - 0.75 * size), v3(side * (out - 0.1), y + 0.9, z - 0.9 * size), 0.025, 0.025, 5, 0.6);
      d.rod('cloth', v3(side * (out - 0.1), y + 0.9, z - 0.9 * size), v3(side * (out - 0.085), y + 1.08, z - 0.925 * size), 0.06, 0.06, 6, 0.4);
      if ((i + (side > 0 ? 1 : 0)) % 2 === 0) {
        d.push(side * (out - 0.5), y, z - 1.05 * size, i);
        bucket(d, K);
        d.pop();
      }
    }
  }
  const qd = deckAt(spec, -0.36);
  for (const u of L > 28 ? [-0.31, -0.43] : [-0.36]) {
    for (const side of [-1, 1]) {
      d.push(side * (breadth(spec, u, qd + 0.95) + 0.02), sheer(spec, u) + spec.castle + 1.08, u * L, side > 0 ? 0 : Math.PI);
      swivelGun(d, K);
      d.pop();
    }
  }

  // Loose gear along the waist: casks, cases, sacks, coils, buckets.
  const clear = (x: number, z: number): boolean => {
    if (Math.abs(x) < 1.5 && taken.some(([p, q]) => z > p - 0.5 && z < q + 0.5)) return false;
    return !gunZ.some((g) => Math.abs(z - g) < 1.5 * size && Math.abs(x) > half(z) - 2.4 * size);
  };
  for (let i = 0, tries = 0; i < Math.round(L / 2.6) && tries < 200; tries++) {
    const z = rng.range(-0.2, 0.36) * L;
    const reach = half(z) - 0.95;
    if (reach < 0.9) continue;
    const x = (rng.chance(0.5) ? -1 : 1) * rng.range(0.35, 1) * reach;
    if (!clear(x, z)) continue;
    const y = deckAt(spec, z / L);
    const yaw = rng.range(0, 6.3);
    const kind = rng.int(0, 7);
    i++;
    d.push(x, y, z, yaw);
    if (kind <= 1) {
      barrel(d, K, rng.range(0.3, 0.38), rng.range(0.82, 1), rng.range(0.6, 0.85));
      if (kind === 1 && Math.abs(x) < reach - 0.5) {
        d.push(0.74, 0, 0.1, 1);
        barrel(d, K, 0.3, 0.8, 0.7);
        d.pop();
      }
    } else if (kind === 2) {
      // A cask on its side, chocked.
      for (const o of [-0.25, 0.25]) d.box('trim', 0.7, 0.1, 0.1, 0, 0.05, o, 0, 1.2);
      d.push(0, 0.42, -0.45, 0, 1, Math.PI / 2);
      barrel(d, K, 0.34, 0.9, 0.7);
      d.pop();
    } else if (kind === 3) {
      crate(d, K, rng.range(0.7, 1), rng.range(0.55, 0.8), rng.range(0.7, 1), rng.range(0.75, 1.05));
    } else if (kind === 4) {
      crate(d, K, 0.95, 0.7, 0.95, 0.9);
      d.push(0.05, 0.71, -0.04, 0.4);
      crate(d, K, 0.66, 0.5, 0.7, 1);
      d.pop();
    } else if (kind === 5) sacks(d, K, rng, rng.int(2, 3));
    else if (kind === 6) coil(d, K, rng.range(0.3, 0.42), rng.int(1, 3));
    else {
      bucket(d, K);
      d.push(0.5, 0, 0.2);
      coil(d, K, 0.3, 1);
      d.pop();
    }
    d.pop();
  }

  // Helm, bell and lights.
  const wz = -0.36 * L;
  d.push(0, qd, wz, 0, clamp(0.85 + L / 200, 0.9, 1.15));
  helm(d);
  d.pop();
  d.push(0, spec.free + spec.castle + 0.98, brk, 0, 0.9);
  bell(d);
  d.pop();
  const top = sheer(spec, -0.5) + spec.castle + 0.95;
  const sw = breadth(spec, -0.5, spec.free) * 2;
  const lamp = 1.1 + L / 70;
  for (const x of L > 44 ? [-sw * 0.38, 0, sw * 0.38] : [-sw * 0.38, sw * 0.38]) {
    const rise = x === 0 ? 1.5 : 0.9;
    d.rod('iron', v3(x, top - 0.3, stern), v3(x, top + rise * 0.6, stern - 0.42), 0.05, 0.04, 5);
    d.rod('iron', v3(x, top + rise * 0.6, stern - 0.42), v3(x, top + rise, stern - 0.45), 0.04, 0.04, 5);
    d.push(x, top + rise, stern - 0.45, 0, x === 0 ? lamp * 1.25 : lamp);
    lantern(d, K);
    d.pop();
  }
  if (spec.castle >= 1.6) {
    for (const x of [-0.95, 0.95]) {
      d.rod('iron', v3(x, spec.free + spec.castle * 0.8, brk + 0.1), v3(x, spec.free + spec.castle * 0.8, brk + 0.36), 0.02, 0.02, 4);
      d.push(x, spec.free + spec.castle * 0.8 - 0.42, brk + 0.36, 0, 0.5);
      lantern(d, K);
      d.pop();
    }
  }

  // The door under the quarterdeck, and rails to the ladders either side of it.
  const dh = Math.min(1.7, spec.castle);
  d.box('trim', 1.0, dh - 0.06, 0.05, 0, spec.free + dh / 2, brk + 0.15, 0, 0.75);
  for (const x of [-0.56, 0.56]) d.box('trim', 0.1, dh + 0.06, 0.1, x, spec.free + dh / 2, brk + 0.15, 0, 1.5);
  d.box('trim', 1.24, 0.1, 0.12, 0, spec.free + dh + 0.03, brk + 0.15, 0, 1.5);
  for (const x of [-0.24, 0.24]) for (const t of [0.28, 0.72]) d.box('trim', 0.36, dh * 0.34, 0.03, x, spec.free + dh * t, brk + 0.185, 0, 1.05);
  for (const t of [0.2, 0.8]) d.box('iron', 0.3, 0.05, 0.02, -0.36, spec.free + dh * t, brk + 0.2);
  const pull = new THREE.TorusGeometry(0.05, 0.012, 4, 8);
  pull.translate(0.38, spec.free + dh * 0.5, brk + 0.2);
  d.add('gilt', pull);
  const bulk = breadth(spec, -0.24, spec.free + 1) * 2 - 0.3;
  const run = Math.ceil(spec.castle / 0.35) * 0.33;
  for (const s of [-1, 1]) {
    const x = s * (bulk * 0.42 - 0.6);
    const foot = v3(x, spec.free + 0.9, brk + run + 0.1);
    const headOf = v3(x, spec.free + spec.castle + 0.95, brk + 0.15);
    d.rod('trim', foot, headOf, 0.045, 0.045, 6, 1.3);
    d.rod('trim', v3(x, spec.free, brk + run + 0.1), foot, 0.055, 0.045, 6, 1.3);
    d.rod('trim', v3(x, spec.free + spec.castle * 0.5, brk + run * 0.5 + 0.1), foot.clone().lerp(headOf, 0.5), 0.035, 0.035, 5, 1.3);
    for (const o of [-0.56, 0.56]) d.box('trim', 0.05, 0.22, Math.hypot(run, spec.castle), s * bulk * 0.42 + o, spec.free + spec.castle / 2, brk + run / 2 + 0.16, 0, 1.1, Math.atan2(spec.castle, run));
  }

  // Stern: carved arch and pilasters round the lights, a name board, ensign staff, quarter galleries.
  const rows = spec.castle > 2 ? 2 : 1;
  const wy = sheer(spec, -0.5) + spec.castle - 0.85;
  const count = Math.max(2, Math.floor(sw / 1.25));
  for (let i = 0; i <= count; i++) {
    const x = -sw * 0.4 - sw * 0.4 / (count - 1) + (sw * 0.8 * i) / (count - 1);
    if (Math.abs(x) > sw * 0.47) continue;
    d.rod('gilt', v3(x, wy - (rows - 1) * 1.7 - 0.6, stern - 0.12), v3(x, wy + 0.6, stern - 0.12), 0.05, 0.04, 6);
    const knob = new THREE.SphereGeometry(0.07, 6, 5);
    knob.translate(x, wy + 0.66, stern - 0.12);
    d.add('gilt', knob);
  }
  const arch = new THREE.TorusGeometry(sw * 0.42, 0.07, 5, 18, Math.PI);
  arch.scale(1, 0.32, 1);
  arch.translate(0, wy + 0.62, stern - 0.1);
  d.add('gilt', arch);
  d.box('band', sw * 0.5, 0.3, 0.06, 0, wy - (rows - 1) * 1.7 - 1.12, stern - 0.1);
  for (const y of [-0.17, 0.17]) d.box('gilt', sw * 0.52, 0.04, 0.08, 0, wy - (rows - 1) * 1.7 - 1.12 + y, stern - 0.1);
  d.rod('spar', v3(0, top - 0.4, stern + 0.1), v3(0, top + 1.6 + L * 0.06, stern - 0.7), 0.06, 0.035, 6);
  if (spec.castle >= 2.5) {
    for (const side of [-1, 1]) {
      const u = -0.445;
      const y = sheer(spec, u) + spec.castle - 0.75;
      const x = side * (breadth(spec, u, y) + 0.2);
      const len = L * 0.085;
      d.box('trim', 0.62, 1.5, len, x, y, u * L, 0, 1.2);
      for (let i = 0; i < 3; i++) d.box('window', 0.06, 0.8, len * 0.22, x + side * 0.31, y + 0.1, u * L + (i - 1) * len * 0.3);
      for (const o of [-0.78, 0.6, 0.78]) d.box('gilt', 0.74, 0.07, len + 0.12, x, y + o, u * L);
      const roof = new THREE.SphereGeometry(0.5, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2);
      roof.scale(0.7, 0.9, len / 0.95);
      roof.translate(x, y + 0.8, u * L);
      d.add('trim', roof, 0.9);
      const drop = new THREE.ConeGeometry(0.34, 1.1, 6);
      drop.scale(1, -1, len / 0.8);
      drop.translate(x, y - 1.3, u * L);
      d.add('trim', drop, 1.1);
    }
  }
  // Rudder irons.
  for (const t of [0.15, 0.5, 0.85]) d.box('iron', 0.36, 0.09, 1.5, 0, lerp(-spec.draft * 0.8, spec.free * 0.45, t), stern - 0.55);

  // Ground tackle: catheads, anchors hanging from them, cables led in through the hawse.
  const as = 0.5 + L / 60;
  for (const side of [-1, 1]) {
    const u = 0.375;
    const y = deckAt(spec, u);
    const out = breadth(spec, u, y + 0.8);
    d.rod('trim', v3(side * (out - 0.5), y + 0.7, u * L - 0.25), v3(side * (out + 1.0), y + 0.95, u * L + 0.15), 0.15, 0.13, 4, 1.3);
    d.box('iron', 0.08, 0.3, 0.3, side * (out + 1.02), y + 0.95, u * L + 0.15);
    d.rope('hemp', v3(side * (out + 0.95), y + 0.85, u * L + 0.15), v3(side * (out + 0.95), y + 0.32, u * L + 0.15), 0.035);
    d.push(side * (out + 0.95), y + 0.14, u * L + 0.15, Math.PI / 2, as, 0, side * 0.12);
    anchor(d, K);
    d.pop();
    const hx = side * (breadth(spec, 0.445, y - 0.35) + 0.02);
    const hawse = new THREE.TorusGeometry(0.15, 0.04, 5, 10);
    hawse.rotateY(Math.PI / 2 - side * 0.7);
    hawse.translate(hx, y - 0.35, 0.445 * L);
    d.add('iron', hawse);
    d.rope('hemp', v3(side * (out + 0.95), y + 0.3, u * L + 0.15), v3(hx, y - 0.35, 0.445 * L), 0.06, 0.5, 0.8);
  }

  // The head: figure, rails sweeping up to it, gammoning and stays on the bowsprit, bitts abaft it.
  const bA = v3(0, sheer(spec, 0.42) + 0.4, L * 0.4);
  const bB = v3(0, sheer(spec, 0.5) + L * 0.17, L * 0.74);
  const sprit = (t: number): THREE.Vector3 => bA.clone().lerp(bB, t);
  const rake = Math.atan2(bB.y - bA.y, bB.z - bA.z);
  const sr = L * 0.0085;
  d.push(0, sheer(spec, 0.5) + 0.1, L * 0.535, 0, 0.75 + L / 80, 0.75);
  figurehead(d);
  d.pop();
  for (let i = 0; i < 7; i++) {
    const p = sprit(0.3 + i * 0.011);
    const turn = new THREE.TorusGeometry(sr * 0.86 + 0.03, 0.03, 4, 10);
    turn.rotateX(-rake);
    turn.translate(p.x, p.y, p.z);
    d.add('hemp', turn, 0.8 + (i % 2) * 0.15);
    if (i % 3 === 0) for (const s of [-1, 1]) d.rope('hemp', v3(s * sr, p.y, p.z), v3(s * 0.12, sheer(spec, 0.5) - 0.5, L * 0.505), 0.03, 0, 0.8);
  }
  for (const t of [0.55, 0.97]) {
    const p = sprit(t);
    const band = new THREE.TorusGeometry(sr * (1 - t * 0.45) + 0.02, 0.025, 4, 10);
    band.rotateX(-rake);
    band.translate(p.x, p.y, p.z);
    d.add('iron', band);
  }
  d.rope('tar', v3(0, 0.5, L * 0.497), sprit(0.72), 0.045);
  d.rope('tar', v3(0, spec.free * 0.5, L * 0.505), sprit(0.45), 0.04);
  for (const side of [-1, 1]) {
    d.rope('tar', v3(side * breadth(spec, 0.43, sheer(spec, 0.43)), sheer(spec, 0.43) + 0.2, L * 0.43), sprit(0.8), 0.035);
    for (const [y0, y1, sag] of [[0.75, 0.55, 0.3], [0.1, 0.05, 0.22]] as const) {
      d.rope('trim', v3(side * (breadth(spec, 0.43, sheer(spec, 0.43)) + 0.05), sheer(spec, 0.43) + y0, L * 0.43), v3(side * 0.2, sheer(spec, 0.5) + y1, L * 0.535), 0.055, sag, 1.4);
    }
  }
  if (half(0.405 * L) > 1.1) {
    for (const x of [-0.42, 0.42]) {
      d.box('trim', 0.2, 1.05, 0.2, x, deckAt(spec, 0.405) + 0.5, 0.405 * L, 0, 1.3);
      d.box('iron', 0.22, 0.04, 0.22, x, deckAt(spec, 0.405) + 1.04, 0.405 * L);
    }
    d.box('trim', 1.3, 0.16, 0.16, 0, deckAt(spec, 0.405) + 0.62, 0.405 * L - 0.18, 0, 1.2);
  }

  // Belaying: a pin rail inside each set of shrouds and a fife rail abaft each mast, coils hung on the pins.
  for (const m of spec.masts) {
    const u = m.at - 0.05;
    const y = deckAt(spec, m.at);
    const len = L * 0.085;
    for (const side of [-1, 1]) {
      const x = side * (breadth(spec, u, y + 0.8) - 0.14);
      d.box('trim', 0.16, 0.07, len, x, y + 0.82, u * L, 0, 1.3);
      for (let i = 0; i < 6; i++) {
        const z = u * L + ((i + 0.5) / 6 - 0.5) * len;
        d.rod('deck', v3(x, y + 0.68, z), v3(x, y + 0.99, z), 0.018, 0.026, 5, 0.6);
        if (i % 2 === 0) {
          d.push(x - side * 0.1, y + 0.8, z, side * 1.57);
          hank(d, K, rng.range(0.45, 0.7));
          d.pop();
        }
      }
      // Deadeyes and lanyards where each shroud meets its channel, with the chains below.
      const cy = y + 0.25;
      const cx = side * (breadth(spec, u, cy) + 0.3);
      for (let k = 0; k < 5; k++) {
        const z = m.at * L - k * L * 0.019 - 0.2;
        for (const dy of [0.28, 0.66]) {
          const eye = new THREE.CylinderGeometry(0.1, 0.1, 0.07, 8);
          eye.rotateZ(Math.PI / 2);
          eye.translate(cx, cy + dy, z);
          d.add('tar', eye, 1.3);
        }
        for (const o of [-0.045, 0, 0.045]) d.rope('hemp', v3(cx, cy + 0.3, z + o), v3(cx, cy + 0.64, z + o), 0.012);
        d.rod('iron', v3(cx, cy, z), v3(side * (breadth(spec, u, cy - 1) + 0.03), cy - 1, z + 0.12), 0.025, 0.025, 4);
      }
    }
    const fz = m.at * L - 0.95;
    for (const x of [-0.5, 0.5]) d.box('trim', 0.12, 0.86, 0.12, x, y + 0.43, fz, 0, 1.3);
    d.box('trim', 1.2, 0.08, 0.18, 0, y + 0.8, fz, 0, 1.3);
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.2;
      d.rod('deck', v3(x, y + 0.66, fz), v3(x, y + 0.98, fz), 0.018, 0.026, 5, 0.6);
      if (i % 2 === 1) {
        d.push(x, y + 0.78, fz - 0.1);
        hank(d, K, rng.range(0.45, 0.6));
        d.pop();
      }
    }
  }

  // Scuppers draining the waist, and battens up the side for boarding.
  for (const side of [-1, 1]) {
    for (let z = -0.2 * L; z < 0.38 * L; z += 2.7) {
      const y = sheer(spec, z / L) + 0.06;
      const x = side * (breadth(spec, z / L, y) + 0.012);
      d.box('dark', 0.05, 0.08, 0.28, x, y, z);
      d.box('dark', 0.03, 0.6, 0.12, side * (breadth(spec, z / L, y - 0.34) + 0.004), y - 0.34, z, 0, 2.5);
    }
    for (let i = 0; i < 6; i++) {
      const y = lerp(0.45, spec.free + 0.75, i / 5);
      d.box('trim', 0.12, 0.05, 0.55, side * (breadth(spec, -0.1, y) + 0.06), y, -0.1 * L, 0, 1.4);
    }
  }

  if (!crewed) return;
  const hand = (x: number, y: number, z: number, yaw: number, pose: Pose): void => {
    d.push(x, y, z, yaw, rng.range(0.93, 1.06));
    figure(d, K, rng, pose);
    d.pop();
  };
  // The helmsman, a lookout forward, and hands along the rails, at the guns and about the masts.
  hand(0, qd, wz - 1.05, 0, 'haul');
  hand(0.35, deckAt(spec, 0.4), 0.4 * L - 0.6, 0.3, 'point');
  const hands = clamp(Math.round(spec.crew / 11), 3, 20);
  for (let i = 0, tries = 0; i < hands && tries < 200; tries++) {
    const u = rng.range(-0.46, 0.36);
    const z = u * L;
    const side = rng.chance(0.5) ? -1 : 1;
    const y = deckAt(spec, u);
    const reach = breadth(spec, u, y + 0.95) - 0.42;
    const atRail = rng.chance(0.5);
    const x = side * (atRail ? reach : rng.range(0.25, 0.7) * reach);
    if (!atRail && !clear(x, z)) continue;
    if (atRail && gunZ.some((g) => Math.abs(z - g) < 1.3 * size) && u > -0.24) continue;
    if (Math.abs(z - wz) < 1.8 && Math.abs(x) < 1.2) continue;
    i++;
    if (atRail) hand(x, y, z, side * (Math.PI / 2) + rng.range(-0.25, 0.25), 'lean');
    else hand(x, y, z, rng.range(0, 6.3), rng.chance(0.3) ? 'haul' : rng.chance(0.2) ? 'point' : 'stand');
  }
  if (firstHatch !== null && L > 26) hand(0.3, deckAt(spec, firstHatch / L) - 0.08, firstHatch - 1.3 * scale - 0.1, Math.PI, 'sit');
}
