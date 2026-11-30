import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PALETTE } from '../game/GameConfig';

/**
 * Geometry and materials for small dynamic props the runtime instances itself
 * (bottles, tumbleweeds, dynamite, moon shards, relics, crates). Everything is
 * built once and shared; multi-colour props carry vertex colours.
 */
const cache = new Map<string, THREE.BufferGeometry | THREE.Material>();

function once<T extends THREE.BufferGeometry | THREE.Material>(key: string, build: () => T): T {
  let item = cache.get(key) as T | undefined;
  if (!item) {
    item = build();
    cache.set(key, item);
  }
  return item;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _col = new THREE.Color();

function piece(geo: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  geo.dispose();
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

function join(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts)!;
  parts.forEach((g) => g.dispose());
  return merged;
}

/** 0.3 m glass bottle, origin at the base. */
export function bottleGeometry(): THREE.BufferGeometry {
  return once('bottle', () => {
    const profile = [[0, 0], [0.042, 0], [0.045, 0.02], [0.045, 0.16], [0.03, 0.2], [0.016, 0.23], [0.016, 0.29], [0.02, 0.3], [0, 0.3]];
    return new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 10);
  });
}

/** Wine-dark glass that catches the environment. */
export function glassMaterial(): THREE.MeshStandardMaterial {
  return once('glass', () => new THREE.MeshStandardMaterial({ color: PALETTE.wine, roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.82, envMapIntensity: 1.8 }));
}

/** ≈1 m ball of tangled hoops, origin at the centre. */
export function tumbleweedGeometry(): THREE.BufferGeometry {
  return once('tumbleweed', () => {
    // Fixed seed: every tumbleweed shares this one tangle.
    let seed = 77;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const parts: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 9; i++) {
      const radius = 0.3 + rng() * 0.2;
      const shade = i % 3 === 0 ? PALETTE.tan : i % 3 === 1 ? PALETTE.saddle : 0x8f6263;
      parts.push(piece(new THREE.TorusGeometry(radius, 0.014, 3, 9), shade, (rng() - 0.5) * 0.12, (rng() - 0.5) * 0.12, (rng() - 0.5) * 0.12, 1, 1, 1, rng() * Math.PI, rng() * Math.PI, rng() * Math.PI));
    }
    return join(parts);
  });
}

export function tumbleweedMaterial(): THREE.MeshStandardMaterial {
  return once('tumbleweedMat', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }));
}

/** Three bound sticks with a fuse, ~0.26 m, origin at the centre. */
export function dynamiteGeometry(): THREE.BufferGeometry {
  return once('dynamite', () => {
    const parts: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      parts.push(piece(new THREE.CylinderGeometry(0.034, 0.034, 0.24, 8), PALETTE.ember, Math.cos(a) * 0.036, 0, Math.sin(a) * 0.036));
    }
    parts.push(piece(new THREE.CylinderGeometry(0.076, 0.076, 0.03, 10), PALETTE.tan, 0, 0.07, 0));
    parts.push(piece(new THREE.CylinderGeometry(0.076, 0.076, 0.03, 10), PALETTE.tan, 0, -0.07, 0));
    parts.push(piece(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 4), PALETTE.bone, 0.02, 0.16, 0, 1, 1, 1, 0, 0, -0.4));
    return join(parts);
  });
}

/** Shared by dynamite, relics and crates (vertex-coloured, matte). */
export function propMaterial(): THREE.MeshStandardMaterial {
  return once('prop', () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05 }));
}

/** Faceted crescent-moon shard, ~0.5 m tall, origin at the centre. */
export function shardGeometry(): THREE.BufferGeometry {
  return once('shard', () => {
    const outer = 0.25, inner = 0.19, offset = 0.11;
    const shape = new THREE.Shape();
    const steps = 7;
    // Outer limb from the top horn round the back to the bottom horn, then the inner limb back up.
    for (let i = 0; i <= steps; i++) {
      const a = Math.PI / 2 + (i / steps) * Math.PI;
      const x = Math.cos(a) * outer, y = Math.sin(a) * outer;
      if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
    for (let i = steps - 1; i >= 1; i--) {
      const a = Math.PI / 2 + (i / steps) * Math.PI;
      shape.lineTo(offset + Math.cos(a) * inner, Math.sin(a) * inner * 1.18);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 1, curveSegments: 1 });
    geo.translate(0.03, 0, -0.025);
    return geo;
  });
}

/** Unlit moonlight glow; bloom picks it up. */
export function shardMaterial(): THREE.MeshBasicMaterial {
  return once('shardMat', () => new THREE.MeshBasicMaterial({ color: new THREE.Color(PALETTE.bone).multiplyScalar(1.7), toneMapped: false }));
}

/** Small carved idol on a plinth, ~0.4 m, origin at the base. */
export function relicGeometry(): THREE.BufferGeometry {
  return once('relic', () => {
    const body = [[0, 0], [0.1, 0], [0.1, 0.04], [0.06, 0.06], [0.075, 0.16], [0.05, 0.24], [0.03, 0.26], [0, 0.26]];
    return join([
      piece(new THREE.LatheGeometry(body.map(([x, y]) => new THREE.Vector2(x, y)), 6), PALETTE.saddle),
      piece(new THREE.OctahedronGeometry(0.07, 0), PALETTE.tan, 0, 0.32, 0, 1, 1.1, 0.8),
      piece(new THREE.BoxGeometry(0.18, 0.025, 0.03), PALETTE.ember, 0, 0.2, 0.05),
      piece(new THREE.TorusGeometry(0.1, 0.012, 3, 8, Math.PI), PALETTE.bone, 0, 0.36, 0),
    ]);
  });
}

/** 1 m slatted crate, origin at the base centre. Scale per instance. */
export function crateGeometry(): THREE.BufferGeometry {
  return once('crate', () => {
    const wood = 0x6b3a3b, edge = 0x4a2224;
    const parts = [piece(new THREE.BoxGeometry(0.94, 0.94, 0.94), wood, 0, 0.5, 0)];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.push(piece(new THREE.BoxGeometry(0.1, 1, 0.1), edge, sx * 0.45, 0.5, sz * 0.45));
    for (const y of [0.05, 0.95]) {
      for (const s of [-1, 1]) {
        parts.push(piece(new THREE.BoxGeometry(1, 0.1, 0.1), edge, 0, y, s * 0.45));
        parts.push(piece(new THREE.BoxGeometry(0.1, 0.1, 1), edge, s * 0.45, y, 0));
      }
    }
    for (const s of [-1, 1]) {
      parts.push(piece(new THREE.BoxGeometry(0.08, 1.2, 0.03), edge, 0, 0.5, s * 0.475, 1, 1, 1, 0, 0, 0.78));
      parts.push(piece(new THREE.BoxGeometry(0.03, 1.2, 0.08), edge, s * 0.475, 0.5, 0, 1, 1, 1, 0.78));
    }
    return join(parts);
  });
}
