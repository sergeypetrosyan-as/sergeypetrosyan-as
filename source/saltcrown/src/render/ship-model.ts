/** Procedural sailing ships: lofted hulls, decks, guns, masts, rigging, canvas and colours. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Rng, clamp, lerp, smooth, wrapAngle } from '../sim/math.ts';
import { SHIPS, hullWidth } from '../sim/ships.ts';
import type { ShipClass, ShipSpec } from '../sim/ships.ts';
import type { Faction, Ship, SimEvent } from '../sim/types.ts';
import { cloth, flagTexture, planks } from './textures.ts';

type MatKey = 'hull' | 'deck' | 'trim' | 'band' | 'gilt' | 'iron' | 'spar' | 'window' | 'dark' | 'cloth' | 'skin';

export interface ShipMaterials {
  get(faction: Faction): Record<MatKey, THREE.MeshStandardMaterial>;
  sail(faction: Faction, damage: number): THREE.MeshStandardMaterial;
  flag(faction: Faction): THREE.MeshStandardMaterial;
  rope: THREE.LineBasicMaterial;
  /** Shot holes and the raw timber torn out around them. */
  scar: THREE.MeshStandardMaterial;
  raw: THREE.MeshStandardMaterial;
  setNight(n: number): void;
  dispose(): void;
}

function holeMap(level: number): THREE.Texture | null {
  if (level === 0) return null;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fff';
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#000';
  const rng = new Rng(91);
  for (let i = 0; i < level * 14; i++) {
    const x = rng.range(10, 246);
    const y = rng.range(20, 246);
    const r = rng.range(3, 6 + level * 5);
    g.beginPath();
    for (let a = 0; a < 7; a += 0.5) g.lineTo(x + Math.cos(a) * r * rng.range(0.4, 1.5), y + Math.sin(a) * r * rng.range(0.5, 1.8));
    g.fill();
  }
  if (level === 3) for (let i = 0; i < 9; i++) g.fillRect(rng.range(0, 250), rng.range(100, 220), rng.range(3, 14), 160);
  return new THREE.CanvasTexture(c);
}

/** Timber near the waterline is soaked: darker, and glossy enough to carry the sky. */
function soak(m: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vShipY;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvShipY = position.y;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vShipY;')
      .replace('#include <color_fragment>', '#include <color_fragment>\nfloat wetHull = 1.0 - smoothstep(0.1, 1.5, vShipY);\ndiffuseColor.rgb *= 1.0 - wetHull * 0.45;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= 1.0 - wetHull * 0.66;');
  };
  m.customProgramCacheKey = () => 'soak';
  return m;
}

/** Canvas is thin: with the sun behind a sail, the far side glows instead of going black. */
function translucent(m: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * max(dot(-normal, directionalLights[0].direction), 0.0) * 0.14;
      #endif`);
  };
  m.customProgramCacheKey = () => 'translucent';
  return m;
}

export function createShipMaterials(): ShipMaterials {
  const hullMaps = planks([104, 70, 44], 4);
  const deckMaps = planks([158, 124, 86], 9, 14);
  const disposables: { dispose(): void }[] = [...Object.values(hullMaps), ...Object.values(deckMaps)];
  const std = (o: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial => {
    const m = new THREE.MeshStandardMaterial(o);
    disposables.push(m);
    return m;
  };
  const sets = new Map<Faction, Record<MatKey, THREE.MeshStandardMaterial>>();
  const windows: THREE.MeshStandardMaterial[] = [];
  const paint: Record<Faction, { hull: number; band: number; trim: number; sail: [number, number, number] }> = {
    player: { hull: 0x9a8272, band: 0x6e1c18, trim: 0x4a3526, sail: [196, 180, 148] },
    crown: { hull: 0x55504c, band: 0xb98d3c, trim: 0x231f1e, sail: [216, 208, 188] },
    ledger: { hull: 0xd2b08a, band: 0x2f5a42, trim: 0x6b4a2c, sail: [206, 196, 170] },
    choir: { hull: 0x4a4240, band: 0x8d8778, trim: 0x17130f, sail: [78, 70, 66] },
  };
  const holes = [0, 1, 2, 3].map(holeMap);
  const sails = new Map<string, THREE.MeshStandardMaterial>();
  const cloths = new Map<Faction, THREE.Texture>();
  const flags = new Map<Faction, THREE.MeshStandardMaterial>();
  const rope = new THREE.LineBasicMaterial({ color: 0x14100c });
  const scar = std({ color: 0x050403, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const raw = std({ color: 0xb48c58, roughness: 0.85 });
  const detail = new THREE.Vector2(1.5, 1.5);

  return {
    rope,
    scar,
    raw,
    get(faction) {
      let set = sets.get(faction);
      if (!set) {
        const p = paint[faction];
        const wood = { ...hullMaps, roughness: 1, vertexColors: true };
        set = {
          hull: soak(std({ ...wood, color: p.hull, side: THREE.DoubleSide, normalScale: detail })),
          deck: std({ ...deckMaps, color: 0xffffff, roughness: 1, vertexColors: true, normalScale: detail }),
          trim: soak(std({ ...wood, color: p.trim, normalScale: detail })),
          band: soak(std({ color: p.band, roughness: 0.62, normalMap: hullMaps.normalMap, roughnessMap: hullMaps.roughnessMap, vertexColors: true, normalScale: detail })),
          cloth: std({ color: 0xffffff, roughness: 0.95, vertexColors: true }),
          skin: std({ color: 0xb07a56, roughness: 0.8, vertexColors: true }),
          gilt: std({ color: 0x8a6a30, roughness: 0.42, metalness: 0.9, vertexColors: true }),
          iron: std({ color: 0x1b1c1e, roughness: 0.48, metalness: 0.85, vertexColors: true }),
          spar: std({ color: 0x6a4c30, roughness: 0.74, normalMap: hullMaps.normalMap, vertexColors: true }),
          window: std({ color: 0x1a1408, roughness: 0.15, metalness: 0.4, emissive: 0xffa347, emissiveIntensity: 0, vertexColors: true }),
          dark: std({ color: 0x0a0806, roughness: 0.95, vertexColors: true }),
        };
        windows.push(set.window);
        sets.set(faction, set);
      }
      return set;
    },
    sail(faction, damage) {
      const key = `${faction}:${damage}`;
      let m = sails.get(key);
      if (!m) {
        let map = cloths.get(faction);
        if (!map) {
          map = cloth(paint[faction].sail, 13);
          cloths.set(faction, map);
          disposables.push(map);
        }
        // The faint self-light stands in for sun passing through the canvas.
        m = translucent(std({
          map, roughness: 0.93, side: THREE.DoubleSide, alphaMap: holes[damage] ?? null, alphaTest: damage ? 0.5 : 0,
          bumpMap: map, bumpScale: 1.4, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.03,
        }));
        sails.set(key, m);
      }
      return m;
    },
    flag(faction) {
      let m = flags.get(faction);
      if (!m) {
        const map = flagTexture(faction);
        disposables.push(map);
        m = std({ map, roughness: 0.9, side: THREE.DoubleSide });
        flags.set(faction, m);
      }
      return m;
    },
    setNight(n) {
      for (const w of windows) w.emissiveIntensity = n * 2.4;
      for (const m of sails.values()) m.emissiveIntensity = 0.03 * (1 - n * 0.8);
    },
    dispose() {
      for (const d of disposables) d.dispose();
      for (const h of holes) h?.dispose();
      rope.dispose();
    },
  };
}

/** Gathers primitives per material and merges them, so a whole ship costs a handful of draw calls. */
export class Builder<K extends string> {
  private readonly parts = new Map<K, THREE.BufferGeometry[]>();
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly up = new THREE.Vector3(0, 1, 0);

  add(key: K, geometry: THREE.BufferGeometry, shade = 1): void {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (g !== geometry) geometry.dispose();
    const n = g.getAttribute('position').count;
    if (!g.getAttribute('uv')) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.getAttribute('color')) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(shade), 3));
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(name)) g.deleteAttribute(name);
    let list = this.parts.get(key);
    if (!list) this.parts.set(key, (list = []));
    list.push(g);
  }

  box(key: K, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0, shade = 1, rx = 0, rz = 0): void {
    const g = new THREE.BoxGeometry(w, h, d);
    const uv = g.getAttribute('uv') as THREE.BufferAttribute;
    const size = [d, h, d, h, w, d, w, d, w, h, w, h];
    for (let i = 0; i < uv.count; i++) {
      const face = Math.floor(i / 4);
      uv.setXY(i, (uv.getX(i) * size[face * 2]!) / 3, (uv.getY(i) * size[face * 2 + 1]!) / 3);
    }
    g.applyMatrix4(this.m.compose(new THREE.Vector3(x, y, z), this.q.setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    this.add(key, g, shade);
  }

  /** A tapered spar or barrel between two points. */
  rod(key: K, a: THREE.Vector3, b: THREE.Vector3, r1: number, r2: number, sides = 8, shade = 1): void {
    const d = new THREE.Vector3().subVectors(b, a);
    const len = d.length();
    const g = new THREE.CylinderGeometry(r2, r1, len, sides, 1);
    g.applyMatrix4(this.m.compose(new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5), this.q.setFromUnitVectors(this.up, d.normalize()), new THREE.Vector3(1, 1, 1)));
    this.add(key, g, shade);
  }

  build(materials: Record<K, THREE.Material>, shadows = true): THREE.Group {
    const group = new THREE.Group();
    for (const [key, list] of this.parts) {
      const merged = mergeGeometries(list, false);
      for (const g of list) g.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, materials[key]);
      mesh.castShadow = shadows;
      mesh.receiveShadow = shadows;
      group.add(mesh);
    }
    this.parts.clear();
    return group;
  }
}

const v3 = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

/** Height of the main deck's edge at position u, before castles. */
const sheer = (spec: ShipSpec, u: number): number => spec.free + Math.max(0, u - 0.25) * spec.free * 0.9 + Math.max(0, -u - 0.25) * spec.free * 0.3;
const castleAt = (spec: ShipSpec, u: number): number => (u < -0.24 ? spec.castle : 0);
const keelY = (spec: ShipSpec, u: number): number => -spec.draft * (1 - smooth(0.3, 0.52, u) * 0.75 - smooth(-0.35, -0.52, u) * 0.35);

/** Outboard half-breadth at position u and height y. */
function breadth(spec: ShipSpec, u: number, y: number): number {
  const top = sheer(spec, u) + castleAt(spec, u) + 0.95;
  const keel = keelY(spec, u);
  let shape: number;
  if (y < 0) shape = 0.1 + 0.83 * Math.pow(clamp((y - keel) / -keel, 0, 1), 0.42);
  else if (y < spec.free * 0.55) shape = 0.93 + 0.07 * (y / (spec.free * 0.55));
  else shape = 1 - 0.13 * clamp((y - spec.free * 0.55) / Math.max(1, top - spec.free * 0.55), 0, 1);
  return (spec.beam / 2) * hullWidth(u) * shape;
}

/** A strip of hull between two height functions, on one side. */
function strake(spec: ShipSpec, side: number, u0: number, u1: number, low: (u: number) => number, high: (u: number) => number, out: number, rows: number, colour: (y: number, u: number) => number[]): THREE.BufferGeometry {
  const cols = Math.max(2, Math.round((u1 - u0) * 48));
  const pos: number[] = [];
  const uv: number[] = [];
  const col: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= cols; i++) {
    const u = lerp(u0, u1, i / cols);
    const a = low(u);
    const b = high(u);
    for (let j = 0; j <= rows; j++) {
      const y = lerp(a, b, j / rows);
      pos.push(side * (breadth(spec, u, y) + out), y, u * spec.length);
      uv.push((u * spec.length) / 6, y / 2.4);
      col.push(...colour(y, u));
    }
  }
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const a = i * (rows + 1) + j;
      const b = a + rows + 1;
      if (side > 0) index.push(a, a + 1, b, a + 1, b + 1, b);
      else index.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function deckPlane(spec: ShipSpec, u0: number, u1: number, y: (u: number) => number): THREE.BufferGeometry {
  const cols = Math.max(2, Math.round((u1 - u0) * 40));
  const pos: number[] = [];
  const uv: number[] = [];
  const col: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= cols; i++) {
    const u = lerp(u0, u1, i / cols);
    const w = breadth(spec, u, y(u)) - 0.12;
    for (let j = 0; j <= 4; j++) {
      const x = -w + (j / 4) * 2 * w;
      pos.push(x, y(u) + (1 - Math.pow(j / 2 - 1, 2)) * 0.12, u * spec.length);
      uv.push((u * spec.length) / 7, x / 3.5);
      // Shade the waterways under the bulwarks.
      const k = j === 0 || j === 4 ? 0.55 : 1;
      col.push(k, k, k);
    }
  }
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < 4; j++) {
      const a = i * 5 + j;
      index.push(a, a + 5, a + 1, a + 1, a + 5, a + 6);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** The hull shell and everything fixed to it. Also used, broken and canted, for wrecks. */
/** Paints a part one flat colour before it is merged. */
function tinted(g: THREE.BufferGeometry, r: number, gr: number, b: number): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  if (out !== g) g.dispose();
  const n = out.getAttribute('position').count;
  const c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.set([r, gr, b], i * 3);
  out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return out;
}

/** A hand on deck: enough of a figure to give the ship her scale. */
function sailor(b: Builder<MatKey>, rng: Rng, x: number, y: number, z: number, lean: number): void {
  const shirts = [[0.82, 0.78, 0.68], [0.5, 0.2, 0.17], [0.22, 0.3, 0.42], [0.62, 0.55, 0.4], [0.3, 0.28, 0.26]] as const;
  const shirt = rng.pick(shirts);
  const h = rng.range(0.92, 1.06);
  const part = (g: THREE.BufferGeometry, px: number, py: number, pz: number): THREE.BufferGeometry => {
    g.rotateX(lean);
    g.translate(x + px, y + py * h, z + pz);
    return g;
  };
  b.add('dark', part(new THREE.BoxGeometry(0.3, 0.86, 0.2), 0, 0.43, 0), 2.2);
  b.add('cloth', tinted(part(new THREE.CylinderGeometry(0.17, 0.2, 0.62, 6), 0, 1.16, 0), shirt[0], shirt[1], shirt[2]));
  for (const side of [-1, 1]) b.add('cloth', tinted(part(new THREE.BoxGeometry(0.1, 0.58, 0.12), side * 0.25, 1.14, 0.04), shirt[0] * 0.9, shirt[1] * 0.9, shirt[2] * 0.9));
  b.add('skin', part(new THREE.SphereGeometry(0.125, 7, 6), 0, 1.6, 0));
  if (rng.chance(0.6)) b.add('dark', part(new THREE.CylinderGeometry(0.2, 0.22, 0.07, 8), 0, 1.72, 0), rng.chance(0.5) ? 2 : 6);
}

export function buildHull(spec: ShipSpec, mats: Record<MatKey, THREE.MeshStandardMaterial>, crewed = true): THREE.Group {
  const b = new Builder<MatKey>();
  const L = spec.length;
  const rng = new Rng(L * 7);
  const hullColour = (y: number): number[] => {
    if (y < 0.15) return [0.42, 0.52, 0.42]; // weed and copper below the waterline
    const wet = y < 0.7 ? 0.62 : 1;
    const k = wet * (0.88 + rng.next() * 0.2);
    return [k, k, k];
  };
  const rail = (u: number): number => sheer(spec, u) + castleAt(spec, u) + 0.95;
  for (const side of [-1, 1]) {
    // Split at the step so the quarterdeck stands square.
    for (const [u0, u1] of [[-0.5, -0.2401], [-0.24, 0.5]] as const) {
      b.add('hull', strake(spec, side, u0, u1, (u) => keelY(spec, u), rail, 0, 14, hullColour));
      b.add('trim', strake(spec, side, u0, u1, (u) => rail(u) - 0.08, (u) => rail(u) + 0.14, 0.1, 1, () => [1, 1, 1]));
    }
    b.add('band', strake(spec, side, -0.5, 0.49, () => spec.free * 0.36, () => spec.free * 0.92, 0.045, 2, () => [1, 1, 1]));
    for (const h of [0.28, 0.98]) {
      b.add('trim', strake(spec, side, -0.5, 0.49, () => spec.free * h, () => spec.free * h + 0.2, 0.13, 1, () => [0.8, 0.8, 0.8]));
    }
  }
  b.add('deck', deckPlane(spec, -0.24, 0.47, (u) => sheer(spec, u)));
  b.add('deck', deckPlane(spec, -0.5, -0.24, (u) => sheer(spec, u) + spec.castle));

  // Transom and the bulkhead at the break of the quarterdeck.
  const stern = -L / 2;
  const top = sheer(spec, -0.5) + spec.castle + 0.95;
  const shape = new THREE.Shape();
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const y = lerp(keelY(spec, -0.5), top, i / steps);
    if (i === 0) shape.moveTo(breadth(spec, -0.5, y), y);
    else shape.lineTo(breadth(spec, -0.5, y), y);
  }
  for (let i = steps; i >= 0; i--) {
    const y = lerp(keelY(spec, -0.5), top, i / steps);
    shape.lineTo(-breadth(spec, -0.5, y), y);
  }
  const transom = new THREE.ShapeGeometry(shape);
  transom.translate(0, 0, stern);
  const tuv = transom.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < tuv.count; i++) tuv.setXY(i, tuv.getX(i) / 6, tuv.getY(i) / 2.4);
  b.add('hull', transom, 0.85);
  const sw = breadth(spec, -0.5, spec.free) * 2;
  const rows = spec.castle > 2 ? 2 : 1;
  for (let r = 0; r < rows; r++) {
    const y = sheer(spec, -0.5) + spec.castle - 0.85 - r * 1.7;
    const count = Math.max(2, Math.floor(sw / 1.25));
    for (let i = 0; i < count; i++) {
      const x = -sw * 0.4 + (sw * 0.8 * i) / (count - 1);
      b.box('window', 0.6, 0.85, 0.08, x, y, stern - 0.06);
      b.box('gilt', 0.74, 0.09, 0.12, x, y + 0.5, stern - 0.08);
      b.box('gilt', 0.74, 0.09, 0.12, x, y - 0.5, stern - 0.08);
      b.box('gilt', 0.04, 0.85, 0.1, x, y, stern - 0.1);
    }
    b.box('gilt', sw * 0.94, 0.16, 0.24, 0, y - 0.75, stern - 0.08);
  }
  const bulk = breadth(spec, -0.24, spec.free + 1) * 2 - 0.3;
  b.box('trim', bulk, spec.castle, 0.2, 0, spec.free + spec.castle / 2, -0.24 * L);
  b.box('dark', 1.1, Math.min(1.7, spec.castle), 0.06, 0, spec.free + Math.min(1.7, spec.castle) / 2, -0.24 * L + 0.11);
  for (const x of [-bulk * 0.3, bulk * 0.3]) b.box('window', 0.7, 0.55, 0.06, x, spec.free + spec.castle * 0.58, -0.24 * L + 0.11);
  // Companion stairs up to the quarterdeck.
  const nSteps = Math.ceil(spec.castle / 0.35);
  for (let i = 0; i < nSteps; i++) {
    for (const x of [-bulk * 0.42, bulk * 0.42]) b.box('deck', 1.1, 0.12, 0.34, x, spec.free + 0.16 + (i * spec.castle) / nSteps, -0.24 * L + (nSteps - i) * 0.33);
  }
  // Rails and stanchions across the break.
  for (let x = -bulk / 2; x <= bulk / 2; x += 0.9) b.rod('trim', v3(x, spec.free + spec.castle, -0.24 * L), v3(x, spec.free + spec.castle + 0.95, -0.24 * L), 0.06, 0.05, 6);
  b.box('trim', bulk, 0.1, 0.14, 0, spec.free + spec.castle + 0.95, -0.24 * L);

  // Deck fittings: hatches, gratings, capstan, barrels, coils, boat and lanterns.
  for (const [u, w, d] of [[0.1, 2.2, 2.6], [-0.08, 1.8, 2.2]] as const) {
    const y = sheer(spec, u) + 0.2;
    b.box('trim', w, 0.34, d, 0, y, u * L);
    for (let i = -3; i <= 3; i++) b.box('dark', 0.12, 0.06, d - 0.3, (i * (w - 0.3)) / 7, y + 0.18, u * L);
  }
  b.rod('spar', v3(0, spec.free, L * 0.3), v3(0, spec.free + 1.15, L * 0.3), 0.55, 0.42, 10);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    b.rod('spar', v3(0, spec.free + 0.9, L * 0.3), v3(Math.cos(a) * 1.5, spec.free + 0.9, L * 0.3 + Math.sin(a) * 1.5), 0.06, 0.05, 5);
  }
  const barrels = Math.round(L / 4);
  for (let i = 0; i < barrels; i++) {
    const u = rng.range(-0.18, 0.34);
    const x = rng.chance(0.5) ? -1 : 1;
    const bx = x * rng.range(0.25, 0.55) * (breadth(spec, u, spec.free) - 1);
    const y = sheer(spec, u);
    if (rng.chance(0.55)) {
      b.rod('spar', v3(bx, y, u * L), v3(bx, y + 0.95, u * L), 0.36, 0.36, 10, 0.9);
      for (const h of [0.18, 0.76]) b.rod('iron', v3(bx, y + h, u * L), v3(bx, y + h + 0.08, u * L), 0.385, 0.385, 10);
    } else b.box('trim', 0.8, 0.7, 0.9, bx, y + 0.35, u * L, rng.range(0, 1.5), 1.3);
  }
  // Ship's wheel and binnacle.
  const wz = -0.36 * L;
  const wy = sheer(spec, -0.36) + spec.castle;
  b.box('trim', 0.24, 1.0, 0.3, 0, wy + 0.5, wz);
  b.box('gilt', 0.4, 0.35, 0.4, 0, wy + 0.85, wz + 1.1);
  const wheel = new THREE.TorusGeometry(0.72, 0.06, 6, 24);
  wheel.translate(0, wy + 1.25, wz - 0.2);
  b.add('spar', wheel);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    b.rod('spar', v3(0, wy + 1.25, wz - 0.2), v3(Math.cos(a) * 0.95, wy + 1.25 + Math.sin(a) * 0.95, wz - 0.2), 0.04, 0.035, 5);
  }
  if (crewed) {
    // The helmsman, a lookout forward, and hands along the rails and at the guns.
    sailor(b, rng, 0, wy, wz - 1.05, 0.05);
    sailor(b, rng, 0.4, sheer(spec, 0.4), 0.4 * L, -0.1);
    const hands = clamp(Math.round(spec.crew / 11), 3, 20);
    for (let i = 0; i < hands; i++) {
      const u = rng.range(-0.46, 0.36);
      const aft = u < -0.24;
      const side = rng.chance(0.5) ? -1 : 1;
      const y = sheer(spec, u) + (aft ? spec.castle : 0);
      const reach = breadth(spec, u, y) - 0.75;
      sailor(b, rng, side * (rng.chance(0.65) ? reach : rng.range(0.2, 0.7) * reach), y + 0.1, u * L, rng.range(-0.12, 0.12));
    }
  }
  // A boat lashed down amidships on anything big enough to carry one.
  if (L > 28) {
    const boat = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    boat.scale(0.85, 0.6, 2.5);
    boat.translate(0, sheer(spec, 0.0) + 1.05, 0.0 * L);
    b.add('trim', boat, 1.25);
    for (const z of [-1.4, 1.4]) b.box('spar', 2, 0.14, 0.2, 0, sheer(spec, 0) + 0.45, z);
  }
  // Channels and deadeyes where the shrouds come down, and scrollwork at the head.
  for (const m of spec.masts) {
    for (const side of [-1, 1]) {
      const u = m.at - 0.04;
      const y = sheer(spec, m.at) + castleAt(spec, m.at) + 0.25;
      b.box('trim', 0.5, 0.1, L * 0.1, side * (breadth(spec, u, y) + 0.22), y, u * L);
      for (let k = 0; k < 5; k++) b.rod('iron', v3(side * (breadth(spec, u, y) + 0.3), y + 0.05, m.at * L - k * L * 0.019 - 0.2), v3(side * (breadth(spec, u, y) + 0.3), y + 0.5, m.at * L - k * L * 0.019 - 0.2), 0.07, 0.07, 5);
    }
  }
  for (const side of [-1, 1]) {
    const scroll = new THREE.TorusGeometry(0.42 + L / 140, 0.07, 5, 14, Math.PI * 1.5);
    scroll.rotateY(Math.PI / 2);
    scroll.translate(side * 0.22, sheer(spec, 0.5) + 0.15, L * 0.52);
    b.add('gilt', scroll);
  }
  for (const x of [-sw * 0.38, sw * 0.38]) {
    b.rod('iron', v3(x, top, stern), v3(x, top + 1.1, stern - 0.3), 0.06, 0.05, 5);
    b.box('window', 0.34, 0.5, 0.34, x, top + 1.3, stern - 0.3);
    b.box('gilt', 0.48, 0.1, 0.48, x, top + 1.6, stern - 0.3);
  }
  // Rudder, stem, beakhead, bowsprit, figurehead and anchors.
  b.box('trim', 0.28, spec.draft + spec.free * 0.5, 1.3, 0, (spec.free * 0.5 - spec.draft) / 2, stern - 0.6);
  b.rod('trim', v3(0, keelY(spec, 0.46), L * 0.46), v3(0, sheer(spec, 0.5) + 0.9, L * 0.5), 0.34, 0.26, 6);
  b.rod('spar', v3(0, sheer(spec, 0.42) + 0.4, L * 0.4), v3(0, sheer(spec, 0.5) + L * 0.17, L * 0.74), L * 0.0085, L * 0.004, 8);
  b.rod('gilt', v3(0, spec.free * 0.45, L * 0.49), v3(0, sheer(spec, 0.5) + 0.5, L * 0.545), 0.16, 0.34, 7);
  const head = new THREE.IcosahedronGeometry(0.34, 1);
  head.translate(0, sheer(spec, 0.5) + 0.85, L * 0.555);
  b.add('gilt', head);
  for (const side of [-1, 1]) {
    const u = 0.34;
    const x = side * (breadth(spec, u, spec.free * 0.6) + 0.3);
    const y = spec.free * 0.75;
    const z = u * L;
    const s = 0.5 + L / 60;
    b.rod('iron', v3(x, y + s, z), v3(x, y - s, z), 0.09, 0.09, 6);
    b.rod('spar', v3(x, y + s * 0.8, z - s * 0.6), v3(x, y + s * 0.8, z + s * 0.6), 0.09, 0.09, 6);
    const arc = new THREE.TorusGeometry(s * 0.7, 0.1, 5, 12, Math.PI);
    arc.rotateY(Math.PI / 2);
    arc.rotateX(Math.PI);
    arc.translate(x, y - s * 0.35, z);
    b.add('iron', arc);
  }
  return b.build(mats);
}

/** One broadside of guns with their ports and lids, built so it can run in and out on recoil. */
function buildBroadside(spec: ShipSpec, side: number, mats: Record<MatKey, THREE.MeshStandardMaterial>): { ports: THREE.Group; guns: THREE.Group } {
  const ports = new Builder<MatKey>();
  const guns = new Builder<MatKey>();
  const size = 0.55 + spec.length / 90;
  for (let i = 0; i < spec.guns; i++) {
    const u = -0.3 + (0.6 * (i + 0.5)) / spec.guns;
    const z = u * spec.length;
    const y = spec.free * 0.66;
    const x = side * breadth(spec, u, y);
    ports.box('dark', 0.16, 0.8 * size, 0.9 * size, x + side * 0.04, y, z);
    ports.box('band', 0.1, 0.62 * size, 0.92 * size, x + side * 0.42, y + 0.7 * size, z, 0, 1, 0, side * 0.95);
    guns.rod('iron', v3(x - side * 0.6, y, z), v3(x + side * size * 0.95, y, z), 0.2 * size, 0.13 * size, 8);
    guns.rod('iron', v3(x + side * size * 0.82, y, z), v3(x + side * size, y, z), 0.17 * size, 0.17 * size, 8);
  }
  return { ports: ports.build(mats), guns: guns.build(mats) };
}

interface Sail {
  mesh: THREE.Mesh;
  base: Float32Array;
  weight: Float32Array;
  belly: number;
  phase: number;
}

/** A four-cornered sheet; corners run head-left, head-right, foot-left, foot-right. */
function sheet(c: THREE.Vector3[], material: THREE.Material, belly: number, phase: number): Sail {
  const nx = 14;
  const ny = 12;
  const g = new THREE.PlaneGeometry(1, 1, nx, ny);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const weight = new Float32Array(pos.count);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const s = pos.getX(i) + 0.5;
    const t = 0.5 - pos.getY(i);
    a.lerpVectors(c[0]!, c[1]!, s);
    b.lerpVectors(c[2]!, c[3]!, s);
    a.lerp(b, t);
    pos.setXYZ(i, a.x, a.y, a.z);
    // Held along the head and at the two clews; the foot is free to belly out between them.
    weight[i] = Math.pow(Math.sin(s * Math.PI), 0.8) * Math.sin(Math.PI * Math.pow(t, 0.9) * 0.74);
  }
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return { mesh, base: Float32Array.from(pos.array as Float32Array), weight, belly, phase };
}

const MAX_SCARS = 36;

interface Mast {
  group: THREE.Group;
  yardGroup: THREE.Group;
  sails: Sail[];
  square: boolean;
  fall: number;
  top: number;
}

export class ShipView {
  readonly root = new THREE.Group();
  readonly cls: ShipClass;
  private readonly masts: Mast[] = [];
  private readonly guns: Record<'port' | 'starboard', THREE.Group>;
  private readonly flags: Sail[] = [];
  private damageLevel = 0;
  private shadows = true;
  private readonly holes: THREE.InstancedMesh;
  private readonly slivers: THREE.InstancedMesh;
  private scars = 0;
  private readonly dummy = new THREE.Object3D();
  private readonly local = new THREE.Vector3();
  private readonly rng = new Rng(77);
  private readonly mats: ShipMaterials;
  private readonly faction: Faction;
  private readonly spec: ShipSpec;

  constructor(cls: ShipClass, faction: Faction, mats: ShipMaterials) {
    this.cls = cls;
    this.mats = mats;
    this.faction = faction;
    const spec = (this.spec = SHIPS[cls]);
    const set = mats.get(faction);
    this.root.rotation.order = 'YXZ';
    this.root.add(buildHull(spec, set));
    const port = buildBroadside(spec, 1, set);
    const star = buildBroadside(spec, -1, set);
    this.guns = { port: port.guns, starboard: star.guns };
    this.root.add(port.ports, star.ports, port.guns, star.guns);
    spec.masts.forEach((m, i) => this.addMast(m, i, set));
    // A ragged hole, and splinters standing out around it, for every shot that comes aboard.
    const jag = new THREE.Shape();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const rad = i % 2 ? this.rng.range(0.45, 0.7) : this.rng.range(0.85, 1.25);
      if (i === 0) jag.moveTo(Math.cos(a) * rad, Math.sin(a) * rad * 0.7);
      else jag.lineTo(Math.cos(a) * rad, Math.sin(a) * rad * 0.7);
    }
    this.holes = new THREE.InstancedMesh(new THREE.ShapeGeometry(jag), mats.scar, MAX_SCARS);
    this.slivers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.05, 1), mats.raw, MAX_SCARS * 4);
    for (const m of [this.holes, this.slivers]) {
      m.count = 0;
      m.frustumCulled = false;
      this.root.add(m);
    }
    this.root.traverse((o) => o.layers.set(1));
  }

  private addMast(m: ShipSpec['masts'][number], index: number, set: Record<MatKey, THREE.MeshStandardMaterial>): void {
    const spec = this.spec;
    const L = spec.length;
    const group = new THREE.Group();
    const yardGroup = new THREE.Group();
    const z = m.at * L;
    const deck = sheer(spec, m.at) + castleAt(spec, m.at);
    group.position.set(0, deck, z);
    group.add(yardGroup);
    const h = m.height;
    const r = L * 0.0085 + 0.08;
    const b = new Builder<MatKey>();
    const yb = new Builder<MatKey>();
    const sails: Sail[] = [];
    const yrope: number[] = [];
    b.rod('spar', v3(0, -spec.free, 0), v3(0, h * 0.62, 0), r, r * 0.78, 10);
    b.rod('spar', v3(0, h * 0.57, 0.28), v3(0, h, 0.28), r * 0.6, r * 0.25, 8);
    const platform = h * 0.57;
    b.box('trim', r * 7, 0.16, r * 5, 0, platform, 0.1);
    for (const hoop of [0.12, 0.28, 0.44]) b.rod('iron', v3(0, h * hoop, 0), v3(0, h * hoop + 0.14, 0), r * 1.08, r * 1.08, 10);

    if (m.squares > 0) {
      const width = spec.beam * 1.55 * (0.82 + h / 260);
      let y = h * 0.2;
      const usable = h * 0.96 - y;
      for (let s = 0; s < m.squares; s++) {
        const height = (usable / m.squares) * (m.squares === 4 ? [1.3, 1.12, 0.92, 0.66][s]! : m.squares === 3 ? [1.22, 1.02, 0.76][s]! : [1.15, 0.85][s]!);
        const wLow = width * (1 - s * 0.17);
        const wTop = width * (1 - (s + 1) * 0.17) + 0.5;
        const top = y + height;
        yb.rod('spar', v3(-wTop / 2 - 0.6, top, 0.62), v3(wTop / 2 + 0.6, top, 0.62), r * 0.2, r * 0.2, 6);
        yb.rod('spar', v3(0, top, 0.62), v3(wTop / 2 + 0.6, top, 0.62), r * 0.3, r * 0.14, 6);
        yb.rod('spar', v3(0, top, 0.62), v3(-wTop / 2 - 0.6, top, 0.62), r * 0.3, r * 0.14, 6);
        // Lifts from the mast down to each yardarm, clew lines to the corners, and a brace led aft.
        for (const side of [-1, 1]) {
          yrope.push(side * (wTop / 2 + 0.5), top, 0.62, 0, top + height * 0.42, 0.3);
          yrope.push(side * wLow / 2, y + 0.5, 0.75, side * (wLow / 2 + 0.3), y - 0.1, 0.62);
          yrope.push(side * (wTop / 2 + 0.55), top, 0.62, side * spec.beam * 0.42, 1.2 - h * 0.02, -L * 0.2);
        }
        const sail = sheet([v3(-wTop / 2, top - 0.15, 0.75), v3(wTop / 2, top - 0.15, 0.75), v3(-wLow / 2, y + 0.5, 0.75), v3(wLow / 2, y + 0.5, 0.75)],
          this.mats.sail(this.faction, 0), height * 0.24, index * 1.7 + s);
        sails.push(sail);
        yardGroup.add(sail.mesh);
        y = top + 0.15;
      }
    } else {
      // Gaff and boom mainsail with a topsail-shaped peak.
      const boom = L * 0.34;
      const foot = 2.6;
      const throat = h * 0.66;
      const peak = h * 0.9;
      yb.rod('spar', v3(0, foot, -0.2), v3(0, foot + 0.3, -boom), r * 0.45, r * 0.3, 8);
      yb.rod('spar', v3(0, throat, -0.2), v3(0, peak, -boom * 0.7), r * 0.35, r * 0.2, 8);
      const main = sheet([v3(0, throat - 0.2, -0.5), v3(0, peak - 0.2, -boom * 0.68), v3(0, foot + 0.35, -0.5), v3(0, foot + 0.6, -boom * 0.96)],
        this.mats.sail(this.faction, 0), L * 0.075, index * 2.3);
      sails.push(main);
      yardGroup.add(main.mesh);
      if (index === 0) {
        const bow = L * 0.72 - z;
        const jib = sheet([v3(0, h * 0.93, 0.4), v3(0, h * 0.92, 0.55), v3(0, 3, 1.4), v3(0, sheer(spec, 0.5) - deck + L * 0.15, bow)],
          this.mats.sail(this.faction, 0), L * 0.055, 4);
        sails.push(jib);
        yardGroup.add(jib.mesh);
      }
    }

    // Standing rigging: shrouds with ratlines on each side, stays fore and aft.
    const rope: number[] = [];
    const line = (a: THREE.Vector3, c: THREE.Vector3): void => {
      rope.push(a.x, a.y, a.z, c.x, c.y, c.z);
    };
    const chain = breadth(spec, m.at, sheer(spec, m.at)) + 0.15;
    for (const side of [-1, 1]) {
      const feet: THREE.Vector3[] = [];
      for (let k = 0; k < 5; k++) {
        const foot = v3(side * chain, 0.9, -k * L * 0.019 - 0.2);
        feet.push(foot);
        line(foot, v3(side * r * 2.5, platform, 0));
      }
      const top = v3(side * r * 2.5, platform, 0);
      for (let t = 0.08; t < 0.93; t += 0.055) line(feet[0]!.clone().lerp(top, t), feet[4]!.clone().lerp(top, t));
      line(v3(side * chain, 0.9, -L * 0.1), v3(0, h * 0.97, 0.28));
      line(v3(side * r * 3, platform, 0), v3(0, h * 0.95, 0.28));
      // Backstays, led well aft to hold the topmast against the pull of the canvas.
      line(v3(side * chain, 0.9, -L * 0.17), v3(0, h * 0.8, 0.2));
      line(v3(side * chain, 0.9, -L * 0.21), v3(0, h * 0.99, 0.28));
    }
    const forward = index === 0 ? v3(0, sheer(spec, 0.5) - deck + L * 0.14, L * 0.72 - z) : v3(0, h * 0.2, (spec.masts[index - 1]!.at - m.at) * L);
    line(v3(0, h * 0.98, 0.28), forward);
    line(v3(0, platform, 0), forward.clone().multiplyScalar(0.75).setY(forward.y * 0.75 + 0.5));
    const lines = new THREE.LineSegments(new THREE.BufferGeometry(), this.mats.rope);
    lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(rope, 3));
    group.add(b.build(set), lines);
    yardGroup.add(yb.build(set));
    if (yrope.length) {
      const running = new THREE.LineSegments(new THREE.BufferGeometry(), this.mats.rope);
      running.geometry.setAttribute('position', new THREE.Float32BufferAttribute(yrope, 3));
      yardGroup.add(running);
    }

    const tall = index === (spec.masts.length > 1 ? 1 : 0);
    const flag = sheet([v3(0, h + 1.9, 0.2), v3(0, h + 1.9, -3.4), v3(0, h + 0.1, 0.2), v3(0, h + 0.1, -3.4)], this.mats.flag(this.faction), 0, 0);
    if (!tall) flag.mesh.scale.set(1, 0.999, 0.999);
    flag.mesh.visible = tall;
    flag.mesh.position.z = 0.28;
    this.flags.push(flag);
    group.add(flag.mesh);
    this.root.add(group);
    this.masts.push({ group, yardGroup, sails, square: m.squares > 0, fall: 0, top: h });
  }

  setShadows(on: boolean): void {
    if (on === this.shadows) return;
    this.shadows = on;
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = on;
    });
  }

  update(s: Ship, time: number, windHeading: number, windSpeed: number, dt: number): void {
    this.root.position.set(s.x, s.y, s.z);
    this.root.rotation.set(-s.pitch, s.heading, s.roll);
    for (const side of ['port', 'starboard'] as const) {
      const t = s.recoil[side];
      const kick = t < 0.12 ? t / 0.12 : Math.max(0, 1 - (t - 0.12) / 2.2);
      this.guns[side].position.x = (side === 'port' ? -1 : 1) * kick * 0.75;
    }
    const level = s.sails > 0.85 ? 0 : s.sails > 0.6 ? 1 : s.sails > 0.3 ? 2 : 3;
    if (level !== this.damageLevel) {
      this.damageLevel = level;
      for (const m of this.masts) for (const sail of m.sails) sail.mesh.material = this.mats.sail(this.faction, level);
    }
    const rel = wrapAngle(windHeading - s.heading);
    const set = clamp(s.sailSet / 3, 0, 1);
    // How full the canvas draws; luffing when the wind is ahead or the trim is poor.
    // Gusts come through as a slow surge with a quicker shiver on top of it.
    const gust = 1 + (Math.sin(time * 0.43 + s.id) * Math.sin(time * 0.91 + 1.3) * 0.16 + Math.sin(time * 2.3 + s.id * 2) * 0.04) * clamp(windSpeed / 10, 0.4, 1.6);
    const draw = clamp((windSpeed * gust) / 14, 0.25, 1.3) * s.trimEfficiency;
    const luff = smooth(2.1, 2.9, Math.abs(rel)) + (1 - s.trimEfficiency) * 0.8;
    this.masts.forEach((m, i) => {
      const fallen = (s.masts[i] ?? 0) <= 0;
      m.fall = clamp(m.fall + (fallen ? dt * (0.15 + m.fall * 1.4) : -dt * 3), 0, 1);
      m.group.rotation.z = m.fall * 1.38 * (i % 2 ? -1 : 1);
      m.group.rotation.x = m.fall * -0.22;
      m.yardGroup.rotation.y = m.square ? s.yard * 0.85 : clamp(rel * 0.42, -1.1, 1.1) * (1 - Math.abs(rel) / 3.6);
      for (const sail of m.sails) {
        const open = m.square ? clamp(set * 1.25 - 0.02, 0.07, 1) : set > 0.05 ? clamp(0.35 + set * 0.65, 0.35, 1) : 0.045;
        const pos = sail.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = pos.array as Float32Array;
        const flip = m.square ? (Math.cos(rel - s.yard * 0.85) > -0.2 ? 1 : -0.35) : Math.sin(rel) > 0 ? 1 : -1;
        let headY = -Infinity;
        let footY = Infinity;
        for (let k = 1; k < sail.base.length; k += 3) {
          headY = Math.max(headY, sail.base[k]!);
          footY = Math.min(footY, sail.base[k]!);
        }
        // Square sails clew up to the yard; fore-and-aft canvas is lowered and lies along its foot.
        const anchor = m.square ? headY : footY;
        for (let v = 0; v < pos.count; v++) {
          const bx = sail.base[v * 3]!;
          const by = sail.base[v * 3 + 1]!;
          const bz = sail.base[v * 3 + 2]!;
          const w = sail.weight[v]!;
          const flutter = Math.sin(time * 9 + by * 1.3 + bx * 0.9 + bz * 0.7 + sail.phase) * luff * 0.45 + Math.sin(time * 1.7 + sail.phase + by * 0.2) * 0.07
            + Math.sin(time * 5.2 - by * 0.9 + sail.phase * 3) * 0.035 * clamp(windSpeed / 12, 0.2, 1.5);
          const belly = w * sail.belly * open * Math.min(1, open * 2.5) * (draw * flip + flutter);
          arr[v * 3 + 1] = anchor + (by - anchor) * open;
          if (m.square) arr[v * 3 + 2] = bz + belly;
          else arr[v * 3] = bx + belly;
        }
        pos.needsUpdate = true;
        sail.mesh.geometry.computeVertexNormals();
      }
      const flag = this.flags[i]!;
      if (!flag.mesh.visible) return;
      flag.mesh.rotation.y = rel + Math.PI;
      const pos = flag.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let v = 0; v < pos.count; v++) {
        const along = -(flag.base[v * 3 + 2]! - 0.2) / 3.6;
        arr[v * 3] = Math.sin(time * (4 + windSpeed * 0.4) - along * 6) * along * 0.5;
        arr[v * 3 + 1] = flag.base[v * 3 + 1]! - along * along * clamp(1 - windSpeed / 16, 0, 0.8);
      }
      pos.needsUpdate = true;
      flag.mesh.geometry.computeVertexNormals();
    });
  }

  /** Marks the hull where a shot struck it. The wound stays for as long as the ship is in sight. */
  event(e: SimEvent): void {
    if (e.kind !== 'hitHull' && e.kind !== 'hitGun') return;
    const spec = this.spec;
    this.root.updateMatrixWorld();
    const l = this.root.worldToLocal(this.local.set(e.x, e.y, e.z));
    const u = clamp(l.z / spec.length, -0.47, 0.44);
    const side = l.x >= 0 ? 1 : -1;
    const y = clamp(l.y, 0.3, sheer(spec, u) + castleAt(spec, u) + 0.4);
    const i = this.scars % MAX_SCARS;
    const size = clamp(e.size, 0.4, 1.2) * this.rng.range(0.4, 0.62);
    const d = this.dummy;
    d.position.set(side * (breadth(spec, u, y) + 0.05), y, u * spec.length);
    d.rotation.set(0, (side * Math.PI) / 2, this.rng.range(-0.5, 0.5));
    d.scale.setScalar(size);
    d.updateMatrix();
    this.holes.setMatrixAt(i, d.matrix);
    for (let k = 0; k < 4; k++) {
      const a = this.rng.range(0, Math.PI * 2);
      d.position.set(side * (breadth(spec, u, y) + 0.1), y + Math.sin(a) * size * 0.6, u * spec.length + Math.cos(a) * size * 0.8);
      d.rotation.set(Math.sin(a) * 0.9, side * this.rng.range(0.5, 1.1), this.rng.range(0, 3));
      d.scale.set(1, 1, size * this.rng.range(0.5, 1.1));
      d.updateMatrix();
      this.slivers.setMatrixAt(i * 4 + k, d.matrix);
    }
    this.scars++;
    this.holes.count = Math.min(this.scars, MAX_SCARS);
    this.slivers.count = this.holes.count * 4;
    this.holes.instanceMatrix.needsUpdate = this.slivers.instanceMatrix.needsUpdate = true;
  }

  /** World position of the lookout used by the deck camera. */
  deckEye(out: THREE.Vector3): THREE.Vector3 {
    const spec = this.spec;
    return this.root.localToWorld(out.set(spec.beam * 0.2, sheer(spec, -0.33) + spec.castle + 2.1, -0.33 * spec.length));
  }

  dispose(): void {
    this.root.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) o.geometry.dispose();
    });
    this.holes.dispose();
    this.slivers.dispose();
    this.root.removeFromParent();
  }
}
