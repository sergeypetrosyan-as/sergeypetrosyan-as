/**
 * The small things that fill a deck or a quay: casks, crates, coils, lanterns, boats, guns, hands.
 * Each is built around its own origin; the caller places it with `Builder.push`.
 */
import * as THREE from 'three';
import type { Rng } from '../sim/math.ts';
import type { Builder } from './ship-model.ts';

/** Which of the caller's materials each kind of surface is drawn with. */
export interface Kit<K extends string> {
  /** Pale planking. */
  wood: K;
  /** Tarred or painted timber. */
  dark: K;
  iron: K;
  rope: K;
  glass: K;
  brass: K;
  /** White cloth, tinted per vertex. */
  cloth: K;
  skin: K;
  black: K;
}

const v = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

/** Paints a part one flat colour before it is merged. */
export function tinted(g: THREE.BufferGeometry, r: number, gr: number, b: number): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  if (out !== g) g.dispose();
  const n = out.getAttribute('position').count;
  const c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.set([r, gr, b], i * 3);
  out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return out;
}

/** A surface of revolution about the y axis, from (radius, height) pairs. */
export function turned(profile: readonly (readonly [number, number])[], sides: number): THREE.LatheGeometry {
  return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), sides);
}

/** A stave-built cask standing on its head: bulged, hooped, with a recessed lid. */
export function barrel<K extends string>(b: Builder<K>, k: Kit<K>, r = 0.36, h = 0.95, shade = 0.8): void {
  const bulge = (t: number): number => r * (0.8 + 0.2 * Math.sin(t * Math.PI));
  const profile: [number, number][] = [];
  for (let i = 0; i <= 7; i++) profile.push([bulge(i / 7), (i / 7) * h]);
  const side = turned(profile, 14);
  // Run the plank texture up the cask, so each strake reads as a stave.
  const uv = side.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getY(i) * h) / 5 + r, (uv.getX(i) * 14) / 8);
  b.add(k.wood, side, shade);
  for (const y of [0.05, h - 0.05]) {
    const head = new THREE.CircleGeometry(r * 0.78, 14);
    head.rotateX(y > h / 2 ? -Math.PI / 2 : Math.PI / 2);
    head.translate(0, y, 0);
    b.add(k.wood, head, shade * 0.72);
  }
  for (const t of [0.07, 0.27, 0.73, 0.93]) {
    const hoop = new THREE.TorusGeometry(bulge(t) + 0.008, 0.017, 4, 14);
    hoop.rotateX(Math.PI / 2);
    hoop.translate(0, t * h, 0);
    b.add(k.iron, hoop);
  }
}

/** A packing case: boards, battens round every edge and a brace across two faces. */
export function crate<K extends string>(b: Builder<K>, k: Kit<K>, w = 0.85, h = 0.7, d = 0.9, shade = 1): void {
  b.box(k.wood, w, h, d, 0, h / 2, 0, 0, shade);
  const t = 0.07;
  const e = 0.015;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) b.box(k.wood, t, h + e * 2, t, (sx * (w - t)) / 2 + sx * e, h / 2, (sz * (d - t)) / 2 + sz * e, 0, shade * 0.72);
    for (const y of [t / 2, h - t / 2]) b.box(k.wood, t, t, d, (sx * (w - t)) / 2 + sx * e, y, 0, 0, shade * 0.78);
    b.box(k.wood, 0.02, 0.06, Math.hypot(h, d) - 0.2, sx * (w / 2 + e), h / 2, 0, 0, shade * 0.7, Math.atan2(h, d));
  }
  for (const sz of [-1, 1]) for (const y of [t / 2, h - t / 2]) b.box(k.wood, w, t, t, 0, y, (sz * (d - t)) / 2 + sz * e, 0, shade * 0.78);
  for (const z of [-d * 0.22, d * 0.22]) b.box(k.wood, w + e, 0.02, 0.05, 0, h + 0.008, z, 0, shade * 0.7);
}

/** Line flaked down in a flat coil. */
export function coil<K extends string>(b: Builder<K>, k: Kit<K>, r = 0.36, layers = 2): void {
  for (let l = 0; l < layers; l++) {
    for (let i = 0; i < 4 - l; i++) {
      const ring = new THREE.TorusGeometry(r - i * 0.075 - l * 0.03, 0.036, 5, 16);
      ring.rotateX(Math.PI / 2);
      ring.rotateY(i * 0.9 + l);
      ring.translate(0, 0.036 + l * 0.066, 0);
      b.add(k.rope, ring, 0.85 + ((i + l) % 3) * 0.1);
    }
  }
}

/** A coil hung from a pin: an elongated loop with the hitch round its neck. */
export function hank<K extends string>(b: Builder<K>, k: Kit<K>, drop = 0.6): void {
  for (let i = 0; i < 3; i++) {
    const loop = new THREE.TorusGeometry(0.13, 0.024, 4, 12);
    loop.scale(1 - i * 0.12, drop / 0.26, 1);
    loop.rotateY(i * 0.5 - 0.5);
    loop.translate(0, -drop / 2, 0);
    b.add(k.rope, loop, 0.82 + i * 0.1);
  }
  b.rod(k.rope, v(0, -0.02, 0), v(0, -0.14, 0), 0.05, 0.05, 6, 0.75);
}

/** A six-sided ship's lantern on its own base; the glass is the caller's emissive material. */
export function lantern<K extends string>(b: Builder<K>, k: Kit<K>, s = 1): void {
  b.add(k.brass, turned([[0, 0], [0.19 * s, 0], [0.2 * s, 0.04 * s], [0.15 * s, 0.08 * s]], 6));
  const glass = new THREE.CylinderGeometry(0.17 * s, 0.14 * s, 0.42 * s, 6, 1, true);
  glass.translate(0, 0.29 * s, 0);
  b.add(k.glass, glass);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    b.rod(k.brass, v(Math.sin(a) * 0.145 * s, 0.08 * s, Math.cos(a) * 0.145 * s), v(Math.sin(a) * 0.175 * s, 0.5 * s, Math.cos(a) * 0.175 * s), 0.014 * s, 0.014 * s, 4);
  }
  b.add(k.brass, turned([[0.21 * s, 0.5 * s], [0.2 * s, 0.53 * s], [0.07 * s, 0.68 * s], [0.05 * s, 0.76 * s], [0.07 * s, 0.78 * s], [0, 0.8 * s]], 6));
  const ring = new THREE.TorusGeometry(0.05 * s, 0.012 * s, 4, 8);
  ring.translate(0, 0.84 * s, 0);
  b.add(k.brass, ring);
}

/** A wooden pail with rope beckets. */
export function bucket<K extends string>(b: Builder<K>, k: Kit<K>): void {
  const side = new THREE.CylinderGeometry(0.17, 0.13, 0.3, 10, 1, true);
  side.translate(0, 0.15, 0);
  b.add(k.wood, side, 0.7);
  const inner = new THREE.CylinderGeometry(0.12, 0.16, 0.28, 10, 1, true);
  inner.scale(-1, 1, 1);
  inner.translate(0, 0.16, 0);
  b.add(k.wood, inner, 0.4);
  const bottom = new THREE.CircleGeometry(0.13, 10);
  bottom.rotateX(-Math.PI / 2);
  bottom.translate(0, 0.03, 0);
  b.add(k.wood, bottom, 0.35);
  for (const y of [0.06, 0.25]) {
    const hoop = new THREE.TorusGeometry(0.135 + y * 0.14, 0.01, 4, 10);
    hoop.rotateX(Math.PI / 2);
    hoop.translate(0, y, 0);
    b.add(k.iron, hoop);
  }
  const bail = new THREE.TorusGeometry(0.16, 0.012, 4, 10, Math.PI);
  bail.translate(0, 0.29, 0);
  b.add(k.rope, bail);
}

/** A heap of filled sacks. */
export function sacks<K extends string>(b: Builder<K>, k: Kit<K>, rng: Rng, count = 3): void {
  for (let i = 0; i < count; i++) {
    const sack = new THREE.SphereGeometry(0.34, 8, 6);
    sack.scale(1, 0.5, 0.68);
    sack.rotateY(rng.range(0, 3));
    sack.translate(i < 2 ? (i - 0.5) * 0.62 : rng.range(-0.15, 0.15), i < 2 ? 0.17 : 0.48, rng.range(-0.08, 0.08));
    const tone = rng.range(0.14, 0.22);
    b.add(k.cloth, tinted(sack, tone, tone * 0.78, tone * 0.5));
    // The tied neck.
    b.push(i < 2 ? (i - 0.5) * 0.62 + 0.3 : 0.28, i < 2 ? 0.2 : 0.5, 0);
    b.box(k.rope, 0.09, 0.07, 0.07, 0, 0, 0);
    b.pop();
  }
}

/** Round shot stacked in a pyramid on its tray. */
export function shotPile<K extends string>(b: Builder<K>, k: Kit<K>, r = 0.085): void {
  b.box(k.dark, r * 7, 0.04, r * 7, 0, 0.02, 0);
  for (let layer = 0; layer < 3; layer++) {
    const n = 3 - layer;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const ball = new THREE.SphereGeometry(r, 7, 5);
        ball.translate((i - (n - 1) / 2) * r * 2, 0.04 + r + layer * r * 1.42, (j - (n - 1) / 2) * r * 2);
        b.add(k.iron, ball);
      }
    }
  }
}

/** A long gun on its truck carriage, muzzle toward +x, with its breeching rove to the side. */
export function carriageGun<K extends string>(b: Builder<K>, k: Kit<K>): void {
  for (const z of [-0.25, 0.25]) {
    b.box(k.dark, 1.25, 0.24, 0.09, 0.05, 0.36, z);
    b.box(k.dark, 0.72, 0.2, 0.09, 0.3, 0.56, z);
    b.box(k.dark, 0.3, 0.14, 0.09, 0.5, 0.7, z);
    b.box(k.iron, 0.16, 0.025, 0.1, 0.42, 0.78, z);
  }
  b.box(k.dark, 1.1, 0.07, 0.5, 0.02, 0.27, 0);
  b.box(k.dark, 0.5, 0.1, 0.2, -0.42, 0.42, 0, 0, 0.8, 0, 0.2);
  for (const x of [-0.42, 0.46]) {
    const r = x > 0 ? 0.19 : 0.15;
    b.box(k.dark, 0.15, 0.13, 0.84, x, r, 0, 0, 0.85);
    for (const z of [-0.39, 0.39]) {
      const truck = new THREE.CylinderGeometry(r, r, 0.1, 12);
      truck.rotateX(Math.PI / 2);
      truck.translate(x, r, z);
      b.add(k.wood, truck, 0.55);
      const pin = new THREE.CylinderGeometry(0.035, 0.035, 0.14, 6);
      pin.rotateX(Math.PI / 2);
      pin.translate(x, r, z);
      b.add(k.iron, pin);
    }
  }
  const tube = turned([
    [0, -1.04], [0.05, -1.02], [0.065, -0.97], [0.04, -0.92], [0.13, -0.88], [0.165, -0.82], [0.16, -0.78], [0.155, -0.32], [0.172, -0.3],
    [0.172, -0.25], [0.146, -0.23], [0.126, 0.45], [0.142, 0.47], [0.142, 0.51], [0.12, 0.53], [0.106, 0.84], [0.138, 0.9], [0.145, 0.96],
    [0.122, 0.99], [0.066, 0.99], [0.066, 0.7],
  ], 12);
  tube.rotateZ(-Math.PI / 2);
  tube.translate(0.42, 0.74, 0);
  b.add(k.iron, tube);
  b.rod(k.iron, v(0.42, 0.74, -0.31), v(0.42, 0.74, 0.31), 0.055, 0.055, 8);
  // Breeching: from a ring-bolt each side, round the cascabel.
  for (const z of [-1, 1]) {
    b.rope(k.rope, v(-0.56, 0.74, z * 0.07), v(0.95, 0.5, z * 0.72), 0.03, 0.16);
    const eye = new THREE.TorusGeometry(0.05, 0.014, 4, 8);
    eye.translate(1.0, 0.5, z * 0.72);
    b.add(k.iron, eye);
  }
}

/** A swivel gun in its yoke, to stand on a rail. */
export function swivelGun<K extends string>(b: Builder<K>, k: Kit<K>): void {
  b.rod(k.iron, v(0, 0, 0), v(0, 0.22, 0), 0.03, 0.03, 6);
  for (const z of [-0.07, 0.07]) b.rod(k.iron, v(0, 0.2, 0), v(0, 0.34, z), 0.018, 0.018, 4);
  const tube = turned([[0, -0.4], [0.03, -0.38], [0.05, -0.3], [0.05, 0.0], [0.04, 0.02], [0.034, 0.36], [0.046, 0.4], [0.046, 0.44], [0.02, 0.44]], 8);
  tube.rotateZ(-Math.PI / 2 + 0.12);
  tube.translate(0.05, 0.34, 0);
  b.add(k.iron, tube);
  b.rod(k.wood, v(-0.34, 0.3, 0), v(-0.62, 0.2, 0), 0.022, 0.03, 6, 0.6);
}

/** An anchor hanging by its ring: wooden stock across the top, shank, arms and palms below. */
export function anchor<K extends string>(b: Builder<K>, k: Kit<K>, s = 1): void {
  b.rod(k.iron, v(0, 0, 0), v(0, -2 * s, 0), 0.055 * s, 0.075 * s, 6);
  const ring = new THREE.TorusGeometry(0.17 * s, 0.03 * s, 5, 12);
  ring.rotateY(Math.PI / 2);
  ring.translate(0, 0.16 * s, 0);
  b.add(k.iron, ring);
  b.box(k.wood, 0.17 * s, 0.17 * s, 1.7 * s, 0, -0.16 * s, 0, 0, 0.5);
  for (const z of [-0.5, 0.5]) b.box(k.iron, 0.19 * s, 0.05 * s, 0.05 * s, 0, -0.16 * s, z * s);
  const arms = new THREE.TorusGeometry(0.72 * s, 0.065 * s, 5, 14, Math.PI * 0.78);
  arms.rotateZ(Math.PI + Math.PI * 0.11);
  arms.translate(0, -1.3 * s, 0);
  b.add(k.iron, arms);
  for (const side of [-1, 1]) {
    const palm = new THREE.ConeGeometry(0.2 * s, 0.4 * s, 3);
    palm.scale(1, 1, 0.3);
    palm.rotateZ(side * -0.5);
    palm.translate(side * 0.68 * s, -1.52 * s, 0);
    b.add(k.iron, palm);
  }
}

/** A clinker-built boat on an even keel, bow toward +z, open to the sky. */
export function rowboat<K extends string>(b: Builder<K>, k: Kit<K>, len = 4.6, beam = 1.55, oars = true): void {
  const depth = beam * 0.36;
  const nu = 14;
  const nv = 8;
  const half = (u: number): number => (beam / 2) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), u > 0 ? 2.2 : 3.4)), 0.55) * (u < 0 ? 0.55 + 0.45 * Math.min(1, (u + 1) * 5) : 1);
  const shell = (inset: number, flip: boolean): THREE.BufferGeometry => {
    const pos: number[] = [];
    const uv: number[] = [];
    const index: number[] = [];
    for (let i = 0; i <= nu; i++) {
      const u = (i / nu) * 2 - 1;
      const w = Math.max(0.02, half(u) - inset);
      const rise = u * u * depth * 0.42;
      for (let j = 0; j <= nv; j++) {
        const a = (j / nv) * Math.PI;
        pos.push(Math.cos(a) * w, depth + rise - Math.pow(Math.sin(a), 0.7) * (depth - inset) * (1 - Math.pow(Math.abs(u), 5) * 0.5), (u * len) / 2);
        uv.push((u * len) / 5, j / 3.5);
      }
    }
    for (let i = 0; i < nu; i++) {
      for (let j = 0; j < nv; j++) {
        const a = i * (nv + 1) + j;
        const c = a + nv + 1;
        if (flip) index.push(a, a + 1, c, a + 1, c + 1, c);
        else index.push(a, c, a + 1, a + 1, c, c + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
  };
  b.add(k.dark, shell(0, false), 1.15);
  b.add(k.wood, shell(0.04, true), 0.6);
  // Gunwale, keel, thwarts, and the oars shipped along them.
  for (const side of [-1, 1]) {
    for (let i = 0; i < nu; i++) {
      const u0 = (i / nu) * 2 - 1;
      const u1 = ((i + 1) / nu) * 2 - 1;
      b.rod(k.wood, v(side * half(u0), depth + u0 * u0 * depth * 0.42, (u0 * len) / 2), v(side * half(u1), depth + u1 * u1 * depth * 0.42, (u1 * len) / 2), 0.035, 0.035, 5, 0.55);
    }
  }
  b.box(k.dark, 0.06, 0.1, len * 0.9, 0, 0.02, 0);
  for (const u of [-0.5, -0.1, 0.3, 0.62]) b.box(k.wood, half(u) * 2 - 0.06, 0.04, 0.22, 0, depth * 0.72, (u * len) / 2, 0, 0.8);
  if (oars) {
    for (const side of [-1, 1]) {
      b.rod(k.wood, v(side * 0.2, depth * 0.76 + 0.04, -len * 0.36), v(side * 0.26, depth * 0.76 + 0.06, len * 0.3), 0.024, 0.022, 5, 0.9);
      b.box(k.wood, 0.14, 0.02, 0.6, side * 0.27, depth * 0.76 + 0.07, len * 0.36, 0, 0.9);
    }
  }
}

export type Pose = 'stand' | 'haul' | 'lean' | 'point' | 'sit';

/** A hand about his work: enough of a figure to give the scene its scale, and no two alike. */
export function figure<K extends string>(b: Builder<K>, k: Kit<K>, rng: Rng, pose: Pose = 'stand'): void {
  const shirts = [[0.82, 0.78, 0.68], [0.5, 0.2, 0.17], [0.22, 0.3, 0.42], [0.62, 0.55, 0.4], [0.3, 0.28, 0.26], [0.74, 0.7, 0.5], [0.36, 0.42, 0.3]] as const;
  const breeches = [[0.2, 0.2, 0.24], [0.42, 0.34, 0.24], [0.66, 0.62, 0.52], [0.16, 0.14, 0.12]] as const;
  const skins = [[1, 1, 1], [0.8, 0.74, 0.7], [0.55, 0.45, 0.4], [1.12, 1.02, 0.96]] as const;
  const shirt = rng.pick(shirts);
  const leg = rng.pick(breeches);
  const skin = rng.pick(skins);
  const sit = pose === 'sit';
  const hip = sit ? 0.42 : 0.84;
  const tone = (g: THREE.BufferGeometry, c: readonly [number, number, number], m = 1): THREE.BufferGeometry => tinted(g, c[0] * m, c[1] * m, c[2] * m);
  const limb = (key: K, from: THREE.Vector3, to: THREE.Vector3, r1: number, r2: number, c: readonly [number, number, number], m = 1): void => {
    const d = new THREE.Vector3().subVectors(to, from);
    const g = new THREE.CylinderGeometry(r2, r1, d.length(), 6);
    g.applyMatrix4(new THREE.Matrix4().compose(from.clone().add(to).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(v(0, 1, 0), d.normalize()), v(1, 1, 1)));
    b.add(key, tone(g, c, m));
  };
  const stride = pose === 'haul' ? 0.22 : pose === 'lean' ? 0.1 : 0.03;
  for (const side of [-1, 1]) {
    const knee = sit ? v(side * 0.1, hip, 0.4) : v(side * 0.1, hip * 0.5, side * stride * 0.6);
    const foot = sit ? v(side * 0.1, 0.06, 0.44) : v(side * 0.11, 0.05, side * stride);
    limb(k.cloth, v(side * 0.09, hip, 0), knee, 0.095, 0.075, leg);
    limb(k.cloth, knee, foot, 0.075, 0.06, rng.chance(0.5) ? leg : [0.72, 0.7, 0.64]);
    const shoe = new THREE.BoxGeometry(0.1, 0.07, 0.24);
    shoe.translate(foot.x, 0.035, foot.z + 0.05);
    b.add(k.black, shoe, 2.4);
  }
  const bend = pose === 'haul' ? 0.32 : pose === 'lean' ? 0.2 : 0;
  const chest = v(0, hip + 0.5 * Math.cos(bend), 0.5 * Math.sin(bend));
  const torso = new THREE.CylinderGeometry(0.2, 0.155, 0.56, 8);
  torso.scale(1, 1, 0.66);
  torso.rotateX(bend);
  torso.translate(0, hip + 0.27 * Math.cos(bend), 0.27 * Math.sin(bend));
  b.add(k.cloth, tone(torso, shirt));
  const sash = new THREE.CylinderGeometry(0.165, 0.165, 0.09, 8);
  sash.scale(1, 1, 0.7);
  sash.translate(0, hip + 0.03, 0);
  b.add(k.cloth, tone(sash, rng.chance(0.4) ? [0.5, 0.12, 0.1] : [0.14, 0.11, 0.09]));
  // Arms: each pose is a pair of hands somewhere useful.
  const hands: [THREE.Vector3, THREE.Vector3] = pose === 'haul' ? [v(-0.12, chest.y + 0.1, chest.z + 0.48), v(0.12, chest.y - 0.12, chest.z + 0.42)]
    : pose === 'lean' ? [v(-0.3, chest.y - 0.32, chest.z + 0.3), v(0.3, chest.y - 0.32, chest.z + 0.3)]
    : pose === 'point' ? [v(-0.27, chest.y - 0.52, 0.03), v(0.42, chest.y + 0.16, 0.5)]
    : sit ? [v(-0.2, hip + 0.06, 0.3), v(0.2, hip + 0.06, 0.3)]
    : [v(-0.28, chest.y - 0.54, 0.04), v(0.28, chest.y - 0.54, rng.range(-0.05, 0.12))];
  for (const side of [-1, 1]) {
    const shoulder = v(side * 0.22, chest.y, chest.z);
    const hand = hands[side < 0 ? 0 : 1];
    const elbow = shoulder.clone().lerp(hand, 0.5).add(v(side * 0.06, -0.08, -0.07));
    limb(k.cloth, shoulder, elbow, 0.062, 0.05, shirt, 0.92);
    limb(k.skin, elbow, hand, 0.045, 0.036, skin);
    const fist = new THREE.SphereGeometry(0.045, 6, 4);
    fist.translate(hand.x, hand.y, hand.z);
    b.add(k.skin, tone(fist, skin));
  }
  const top = v(0, chest.y + 0.21, chest.z + bend * 0.06);
  limb(k.skin, chest, top, 0.05, 0.045, skin);
  const head = new THREE.SphereGeometry(0.115, 9, 7);
  head.scale(0.92, 1.08, 1);
  head.translate(top.x, top.y + 0.07, top.z);
  b.add(k.skin, tone(head, skin));
  const hat = rng.int(0, 3);
  if (hat === 0) {
    // A kerchief knotted behind.
    const wrap = new THREE.SphereGeometry(0.122, 9, 5, 0, Math.PI * 2, 0, Math.PI * 0.46);
    wrap.translate(top.x, top.y + 0.08, top.z - 0.005);
    b.add(k.cloth, tone(wrap, rng.chance(0.5) ? [0.55, 0.14, 0.12] : [0.2, 0.26, 0.36]));
    const knot = new THREE.SphereGeometry(0.035, 5, 4);
    knot.translate(top.x, top.y + 0.07, top.z - 0.125);
    b.add(k.cloth, tone(knot, [0.4, 0.12, 0.1]));
  } else if (hat === 1) {
    const brim = new THREE.CylinderGeometry(0.21, 0.23, 0.025, 3);
    brim.translate(top.x, top.y + 0.15, top.z);
    b.add(k.black, brim, 2.2);
    const crown = new THREE.CylinderGeometry(0.1, 0.12, 0.1, 8);
    crown.translate(top.x, top.y + 0.2, top.z);
    b.add(k.black, crown, 2.2);
  } else if (hat === 2) {
    const brim = new THREE.CylinderGeometry(0.2, 0.22, 0.015, 10);
    brim.translate(top.x, top.y + 0.15, top.z);
    b.add(k.cloth, tone(brim, [0.72, 0.62, 0.36]));
    const crown = new THREE.CylinderGeometry(0.095, 0.115, 0.09, 8);
    crown.translate(top.x, top.y + 0.19, top.z);
    b.add(k.cloth, tone(crown, [0.68, 0.58, 0.33]));
  } else {
    const hair = new THREE.SphereGeometry(0.119, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.52);
    hair.rotateX(-0.35);
    hair.translate(top.x, top.y + 0.078, top.z - 0.008);
    b.add(k.black, hair, rng.range(1.5, 6));
  }
}
