/** Procedural sailing ships: lofted hulls, decks, guns, masts, rigging, canvas and colours. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Rng, clamp, lerp, smooth, wrapAngle } from '../sim/math.ts';
import { SHIPS } from '../sim/ships.ts';
import type { ShipClass, ShipSpec } from '../sim/ships.ts';
import type { Faction, Ship, SimEvent } from '../sim/types.ts';
import { breadth, castleAt, deckAt, keelY, sheer } from './hull-form.ts';
import { fitOut } from './ship-fittings.ts';
import { cloth, flagTexture, planks, ropeTexture } from './textures.ts';

export type MatKey = 'hull' | 'deck' | 'trim' | 'band' | 'gilt' | 'iron' | 'spar' | 'window' | 'dark' | 'cloth' | 'skin' | 'hemp' | 'tar';

export interface ShipMaterials {
  get(faction: Faction): Record<MatKey, THREE.MeshStandardMaterial>;
  sail(faction: Faction, damage: number): THREE.MeshStandardMaterial;
  flag(faction: Faction): THREE.MeshStandardMaterial;
  /** A plain streamer in the faction's colour, for the mastheads that carry no flag. */
  pennant(faction: Faction): THREE.MeshStandardMaterial;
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

/**
 * Timber near the waterline is soaked: darker, and glossy enough to carry the sky. Along the
 * waterline itself weed takes hold, barnacles crust the planking and salt dries in pale runs above.
 */
function soak(m: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  m.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vShipP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvShipP = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vShipP;
        float sHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float sNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(sHash(i), sHash(i + vec3(1,0,0)), f.x), mix(sHash(i + vec3(0,1,0)), sHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(sHash(i + vec3(0,0,1)), sHash(i + vec3(1,0,1)), f.x), mix(sHash(i + vec3(0,1,1)), sHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float wetHull = 1.0 - smoothstep(0.1, 1.5, vShipP.y);
        float crust = 0.0;
        if (vShipP.y < 2.2) {
          float ragged = sNoise(vShipP * vec3(0.9, 2.5, 0.9));
          float line = 1.0 - smoothstep(0.0, 0.3 + ragged * 0.75, abs(vShipP.y - 0.1));
          float weed = line * smoothstep(0.3, 0.68, sNoise(vShipP * 3.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.075, 0.03) + sNoise(vShipP * 13.0) * vec3(0.03, 0.05, 0.01), weed * 0.8);
          crust = line * step(0.74, sNoise(vShipP * 19.0)) * step(0.4, sNoise(vShipP * 2.1 + 9.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.47, 0.4) * (0.6 + 0.4 * sNoise(vShipP * 60.0)), crust * 0.85);
          float salt = smoothstep(0.55, 0.85, sNoise(vShipP * vec3(5.0, 0.6, 5.0))) * (1.0 - smoothstep(0.6, 2.2, vShipP.y)) * (1.0 - line);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.55 + 0.2, salt * 0.3);
        }
        diffuseColor.rgb *= 1.0 - wetHull * 0.45;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor * (1.0 - wetHull * 0.66), 0.95, crust);');
  };
  m.customProgramCacheKey = () => 'soak2';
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
  const ropeMap = ropeTexture();
  const deckMaps = planks([158, 124, 86], 9, 14);
  const disposables: { dispose(): void }[] = [...Object.values(hullMaps), ...Object.values(deckMaps), ropeMap];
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
  const pennants = new Map<Faction, THREE.MeshStandardMaterial>();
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
          spar: std({ color: 0x6a4c30, roughness: 0.74, normalMap: hullMaps.normalMap, roughnessMap: hullMaps.roughnessMap, vertexColors: true }),
          window: std({ color: 0x1a1408, roughness: 0.15, metalness: 0.4, emissive: 0xffa347, emissiveIntensity: 0, vertexColors: true }),
          dark: std({ color: 0x0a0806, roughness: 0.95, vertexColors: true }),
          hemp: std({ map: ropeMap, bumpMap: ropeMap, bumpScale: 2.5, color: 0xb9a06e, roughness: 0.95, vertexColors: true }),
          tar: std({ map: ropeMap, bumpMap: ropeMap, bumpScale: 2.5, color: 0x33281f, roughness: 0.78, vertexColors: true }),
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
    pennant(faction) {
      let m = pennants.get(faction);
      if (!m) {
        m = std({ color: paint[faction].band, roughness: 0.9, side: THREE.DoubleSide });
        pennants.set(faction, m);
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
  private readonly frames: THREE.Matrix4[] = [];

  /** Everything added until the matching `pop` is built in this frame: origin, yaw, then scale. */
  push(x: number, y: number, z: number, ry = 0, s = 1, rx = 0, rz = 0): void {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s));
    const outer = this.frames[this.frames.length - 1];
    this.frames.push(outer ? m.premultiply(outer) : m);
  }

  pop(): void {
    this.frames.pop();
  }

  add(key: K, geometry: THREE.BufferGeometry, shade = 1): void {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (g !== geometry) geometry.dispose();
    const frame = this.frames[this.frames.length - 1];
    if (frame) g.applyMatrix4(frame);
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

  /** A line with real thickness, hanging in a shallow curve when `sag` is given. */
  rope(key: K, a: THREE.Vector3, b: THREE.Vector3, r = 0.03, sag = 0, shade = 1): void {
    const n = sag > 0 ? 6 : 1;
    const p0 = new THREE.Vector3();
    const p1 = new THREE.Vector3();
    const d = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const t0 = i / n;
      const t1 = (i + 1) / n;
      p0.lerpVectors(a, b, t0).y -= sag * 4 * t0 * (1 - t0);
      p1.lerpVectors(a, b, t1).y -= sag * 4 * t1 * (1 - t1);
      const len = d.subVectors(p1, p0).length();
      if (len < 1e-4) continue;
      const g = new THREE.CylinderGeometry(r, r, len, 5, 1, true);
      const uv = g.getAttribute('uv') as THREE.BufferAttribute;
      for (let k = 0; k < uv.count; k++) uv.setY(k, (uv.getY(k) * len) / (r * 14));
      g.applyMatrix4(this.m.compose(new THREE.Vector3().addVectors(p0, p1).multiplyScalar(0.5), this.q.setFromUnitVectors(this.up, d.normalize()), new THREE.Vector3(1, 1, 1)));
      this.add(key, g, shade);
    }
  }

  get empty(): boolean {
    return this.parts.size === 0;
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

  // Channels where the shrouds come down, and scrollwork at the head.
  for (const m of spec.masts) {
    for (const side of [-1, 1]) {
      const u = m.at - 0.04;
      const y = sheer(spec, m.at) + castleAt(spec, m.at) + 0.25;
      b.box('trim', 0.5, 0.1, L * 0.1, side * (breadth(spec, u, y) + 0.22), y, u * L);
    }
  }
  for (const side of [-1, 1]) {
    const scroll = new THREE.TorusGeometry(0.42 + L / 140, 0.07, 5, 14, Math.PI * 1.5);
    scroll.rotateY(Math.PI / 2);
    scroll.translate(side * 0.22, sheer(spec, 0.5) + 0.15, L * 0.52);
    b.add('gilt', scroll);
  }
  // Rudder, stem, beakhead and bowsprit.
  b.box('trim', 0.28, spec.draft + spec.free * 0.5, 1.3, 0, (spec.free * 0.5 - spec.draft) / 2, stern - 0.6);
  b.rod('trim', v3(0, keelY(spec, 0.46), L * 0.46), v3(0, sheer(spec, 0.5) + 0.9, L * 0.5), 0.34, 0.26, 8);
  b.rod('spar', v3(0, sheer(spec, 0.42) + 0.4, L * 0.4), v3(0, sheer(spec, 0.5) + L * 0.17, L * 0.74), L * 0.0085, L * 0.004, 14);
  b.rod('gilt', v3(0, spec.free * 0.45, L * 0.49), v3(0, sheer(spec, 0.5) + 0.5, L * 0.545), 0.16, 0.34, 8);

  const fittings = new Builder<MatKey>();
  fitOut(fittings, spec, rng, crewed);
  const group = b.build(mats);
  const detail = fittings.build(mats);
  detail.name = 'detail';
  group.add(detail);
  return group;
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
  /** Set fore-and-aft: it bellies to leeward across the ship, whatever kind of mast carries it. */
  fore: boolean;
  base: Float32Array;
  weight: Float32Array;
  belly: number;
  phase: number;
}

/** A four-cornered sheet; corners run head-left, head-right, foot-left, foot-right. */
function sheet(c: THREE.Vector3[], material: THREE.Material, belly: number, phase: number, fore = false): Sail {
  const nx = 20;
  const ny = 16;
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
  return { mesh, fore, base: Float32Array.from(pos.array as Float32Array), weight, belly, phase };
}

const MAX_SCARS = 36;
/** Seen by the main camera only. */
export const DETAIL_LAYER = 4;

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
  /** Fittings and fine rigging: drawn only near the camera, and never in the sea's mirror. */
  private readonly details: THREE.Object3D[] = [];
  private detailed = true;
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
    const hull = buildHull(spec, set);
    const fittings = hull.getObjectByName('detail');
    if (fittings) this.details.push(fittings);
    this.root.add(hull);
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
    for (const g of this.details) g.traverse((o) => o.layers.set(DETAIL_LAYER));
  }

  private addMast(m: ShipSpec['masts'][number], index: number, set: Record<MatKey, THREE.MeshStandardMaterial>): void {
    const spec = this.spec;
    const L = spec.length;
    const group = new THREE.Group();
    const yardGroup = new THREE.Group();
    const z = m.at * L;
    const deck = deckAt(spec, m.at);
    group.position.set(0, deck, z);
    group.add(yardGroup);
    const h = m.height;
    const r = L * 0.0085 + 0.08;
    const b = new Builder<MatKey>();
    const yb = new Builder<MatKey>();
    // Fine work, dropped at range: rope with thickness, tops, irons, blocks and footropes.
    const d = new Builder<MatKey>();
    const yd = new Builder<MatKey>();
    const sails: Sail[] = [];
    const yrope: number[] = [];
    const fore = m.squares === 0;
    const canvas = this.mats.sail(this.faction, 0);
    const block = (on: Builder<MatKey>, at: THREE.Vector3): void => {
      on.box('deck', 0.12, 0.2, 0.09, at.x, at.y, at.z, 0, 0.5);
    };
    b.rod('spar', v3(0, -spec.free, 0), v3(0, h * 0.62, 0), r, r * 0.78, 16);
    b.rod('spar', v3(0, h * 0.57, 0.28), v3(0, h, 0.28), r * 0.6, r * 0.25, 12);
    const platform = h * 0.57;
    b.box('trim', r * 7, 0.16, r * 5, 0, platform, 0.1);
    b.box('trim', r * 2.6, 0.22, r * 3.6, 0, h * 0.62, 0.14);
    for (const hoop of [0.12, 0.28, 0.44]) b.rod('iron', v3(0, h * hoop, 0), v3(0, h * hoop + 0.14, 0), r * 1.08, r * 1.08, 16);
    const truck = new THREE.SphereGeometry(r * 0.5, 8, 6);
    truck.scale(1, 0.6, 1);
    truck.translate(0, h + 0.04, 0.28);
    b.add('gilt', truck);
    // Mast coat at the deck, the top's rim and rail, trestle-trees under it, crosstrees above.
    d.rod('trim', v3(0, 0, 0), v3(0, 0.3, 0), r * 1.7, r * 1.15, 12, 1.2);
    for (const side of [-1, 1]) {
      d.box('trim', 0.12, 0.26, r * 6, side * r * 1.2, platform - 0.2, 0.1, 0, 1.2);
      d.box('trim', r * 7.2, 0.07, 0.09, 0, platform + 0.1, 0.1 + side * r * 2.5, 0, 1.3);
      d.box('trim', 0.09, 0.07, r * 5, side * r * 3.5, platform + 0.1, 0.1, 0, 1.3);
      d.box('trim', r * 3.4, 0.08, 0.1, 0, h * 0.8, 0.28 + side * r * 0.9, 0, 1.2);
    }
    for (let i = -2; i <= 2; i++) d.rod('trim', v3(i * r * 1.6, platform + 0.08, 0.1 - r * 2.5), v3(i * r * 1.6, platform + 0.95, 0.1 - r * 2.5), 0.03, 0.03, 5, 1.3);
    d.box('trim', r * 7, 0.06, 0.08, 0, platform + 0.95, 0.1 - r * 2.5, 0, 1.3);
    for (const y of [h * 0.59, h * 0.61]) d.rod('iron', v3(0, y, 0.14), v3(0, y + 0.07, 0.14), r * 1.45, r * 1.45, 10);

    if (m.squares > 0) {
      const width = spec.beam * 1.55 * (0.82 + h / 260);
      let y = h * 0.2;
      const usable = h * 0.96 - y;
      for (let s = 0; s < m.squares; s++) {
        const height = (usable / m.squares) * (m.squares === 4 ? [1.3, 1.12, 0.92, 0.66][s]! : m.squares === 3 ? [1.22, 1.02, 0.76][s]! : [1.15, 0.85][s]!);
        const wLow = width * (1 - s * 0.17);
        const wTop = width * (1 - (s + 1) * 0.17) + 0.5;
        const top = y + height;
        const arm = wTop / 2 + 0.6;
        yb.rod('spar', v3(-arm, top, 0.62), v3(arm, top, 0.62), r * 0.2, r * 0.2, 8);
        yb.rod('spar', v3(0, top, 0.62), v3(arm, top, 0.62), r * 0.3, r * 0.14, 10);
        yb.rod('spar', v3(0, top, 0.62), v3(-arm, top, 0.62), r * 0.3, r * 0.14, 10);
        // Sling and quarter irons, the parrel holding the yard to the mast, and blocks at the arms.
        for (const x of [-arm * 0.45, -0.12, 0.12, arm * 0.45]) yd.rod('iron', v3(x - 0.04, top, 0.62), v3(x + 0.04, top, 0.62), r * 0.34, r * 0.34, 8);
        const parrel = new THREE.TorusGeometry(0.32 + r * 0.6, 0.035, 4, 12);
        parrel.rotateX(Math.PI / 2);
        parrel.translate(0, top, 0.3);
        yd.add('hemp', parrel, 0.7);
        for (const side of [-1, 1]) {
          const end = v3(side * (arm - 0.1), top, 0.62);
          // Lifts from the mast down to each yardarm, clew lines to the corners, and a brace led aft.
          yrope.push(end.x, top, 0.62, 0, top + height * 0.42, 0.3);
          yrope.push(side * wLow / 2, y + 0.5, 0.75, side * (wLow / 2 + 0.3), y - 0.1, 0.62);
          yrope.push(side * (wTop / 2 + 0.55), top, 0.62, side * spec.beam * 0.42, 1.2 - h * 0.02, -L * 0.2);
          yd.rope('hemp', end, v3(0, top + height * 0.42, 0.3), 0.02);
          yd.rope('hemp', v3(side * wLow / 2, y + 0.5, 0.75), v3(side * (wLow / 2 + 0.3), y - 0.1, 0.62), 0.022);
          yd.rope('hemp', v3(side * (wTop / 2 + 0.55), top, 0.62), v3(side * spec.beam * 0.42, 1.2 - h * 0.02, -L * 0.2), 0.022, 0.6);
          block(yd, v3(end.x, top - 0.16, 0.62));
          block(yd, v3(side * wLow / 2, y + 0.42, 0.78));
          // Footrope under the yard, hung in stirrups, for the hands who work the canvas.
          const drop = 0.75 + r;
          yd.rope('tar', v3(side * 0.3, top - 0.1, 0.5), v3(side * (arm - 0.3), top - 0.1, 0.5), 0.02, drop);
          for (const t of [0.25, 0.5, 0.75]) {
            const x = side * lerp(0.3, arm - 0.3, t);
            yd.rope('tar', v3(x, top, 0.52), v3(x, top - 0.1 - drop * 4 * t * (1 - t), 0.5), 0.012);
          }
          // Gaskets ready along the yard, and the leech's bolt-rope cringle.
          for (const t of [0.2, 0.4, 0.6, 0.8]) {
            const turn = new THREE.TorusGeometry(r * 0.26 + 0.02, 0.014, 4, 8);
            turn.rotateY(Math.PI / 2);
            turn.translate(side * arm * t, top, 0.62);
            yd.add('hemp', turn, 0.85);
          }
        }
        const sail = sheet([v3(-wTop / 2, top - 0.15, 0.75), v3(wTop / 2, top - 0.15, 0.75), v3(-wLow / 2, y + 0.5, 0.75), v3(wLow / 2, y + 0.5, 0.75)],
          canvas, height * 0.24, index * 1.7 + s);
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
      yb.rod('spar', v3(0, foot, -0.2), v3(0, foot + 0.3, -boom), r * 0.45, r * 0.3, 14);
      yb.rod('spar', v3(0, throat, -0.2), v3(0, peak, -boom * 0.7), r * 0.35, r * 0.2, 12);
      // Jaws clasping the mast, hoops up the luff, topping lift and peak halyards, sheet blocks.
      for (const [y, key] of [[foot, 'trim'], [throat, 'trim']] as const) {
        for (const side of [-1, 1]) yd.box(key, 0.09, 0.2, r * 2.6, side * r * 0.9, y, 0, 0, 1.3);
        const band = new THREE.TorusGeometry(r * 1.2, 0.03, 4, 12);
        band.rotateX(Math.PI / 2);
        band.translate(0, y, 0);
        yd.add('hemp', band, 0.7);
      }
      for (let i = 1; i < 9; i++) {
        const hoop = new THREE.TorusGeometry(r * 1.06, 0.022, 4, 12);
        hoop.rotateX(Math.PI / 2);
        hoop.translate(0, lerp(foot + 0.4, throat - 0.3, i / 9), 0);
        yd.add('deck', hoop, 0.55);
      }
      for (const t of [0.35, 0.7, 1]) yd.rod('iron', v3(0, foot + 0.3 * t, -boom * t + 0.05), v3(0, foot + 0.3 * t, -boom * t - 0.05), r * 0.5 - t * r * 0.14, r * 0.5 - t * r * 0.14, 8);
      yd.rope('hemp', v3(0, foot + 0.3, -boom), v3(0, h * 0.96, 0.2), 0.022, 0.5);
      for (const t of [0.45, 0.95]) {
        yd.rope('hemp', v3(0, lerp(throat, peak, t), -boom * 0.7 * t), v3(0, h * 0.94, 0.25), 0.02);
        block(yd, v3(0, lerp(throat, peak, t) + 0.14, -boom * 0.7 * t));
      }
      block(yd, v3(0, foot + 0.1, -boom * 0.92));
      yd.rope('hemp', v3(0, foot + 0.1, -boom * 0.92), v3(0, 0.6, -boom * 0.92), 0.024);
      block(yd, v3(0, 0.5, -boom * 0.92));
      const main = sheet([v3(0, throat - 0.2, -0.5), v3(0, peak - 0.2, -boom * 0.68), v3(0, foot + 0.35, -0.5), v3(0, foot + 0.6, -boom * 0.96)],
        canvas, L * 0.075, index * 2.3, true);
      sails.push(main);
      yardGroup.add(main.mesh);
    }
    if (index === 0) {
      // Headsails set on the stays to the bowsprit; a square-rigged ship carries two.
      const bow = L * 0.72 - z;
      const sprit = (t: number): THREE.Vector3 => v3(0, lerp(sheer(spec, 0.42) + 0.4, sheer(spec, 0.5) + L * 0.17, t) - deck, lerp(L * 0.4, L * 0.74, t) - z);
      const outer = sheet([v3(0, h * 0.93, 0.4), v3(0, h * 0.92, 0.55), v3(0, 3, 1.4), v3(0, sheer(spec, 0.5) - deck + L * 0.15, bow)], canvas, L * 0.055, 4, true);
      sails.push(outer);
      group.add(outer.mesh);
      if (!fore) {
        const tack = sprit(0.55);
        const inner = sheet([v3(0, h * 0.6, 0.5), v3(0, h * 0.59, 0.62), v3(0, 2.8, 1.5), v3(0, tack.y + 0.3, tack.z)], canvas, L * 0.04, 6, true);
        sails.push(inner);
        group.add(inner.mesh);
      }
    }

    // Standing rigging: shrouds with ratlines on each side, stays fore and aft.
    const rope: number[] = [];
    const line = (a: THREE.Vector3, c: THREE.Vector3, thick = 0.03): void => {
      rope.push(a.x, a.y, a.z, c.x, c.y, c.z);
      d.rope('tar', a, c, thick);
    };
    const chain = breadth(spec, m.at, sheer(spec, m.at)) + 0.15;
    for (const side of [-1, 1]) {
      const feet: THREE.Vector3[] = [];
      const top = v3(side * r * 2.5, platform, 0);
      for (let k = 0; k < 5; k++) {
        const foot = v3(side * chain, 0.9, -k * L * 0.019 - 0.2);
        feet.push(foot);
        line(foot, top);
      }
      for (let t = 0.08; t < 0.93; t += 0.055) line(feet[0]!.clone().lerp(top, t), feet[4]!.clone().lerp(top, t), 0.012);
      line(v3(side * chain, 0.9, -L * 0.1), v3(0, h * 0.97, 0.28));
      // Topmast shrouds from the rim of the top, rattled down, and futtocks beneath it.
      const head = v3(0, h * 0.95, 0.28);
      const rim = [-0.3, 0.1, 0.5].map((o) => v3(side * r * 3.4, platform + 0.08, o));
      for (const p of rim) {
        line(p, head, 0.022);
        d.rope('tar', p, v3(side * r * 0.9, platform - 1.6 - r * 4, 0), 0.02);
      }
      for (let t = 0.1; t < 0.8; t += 0.1) d.rope('tar', rim[0]!.clone().lerp(head, t), rim[2]!.clone().lerp(head, t), 0.01);
      // Backstays, led well aft to hold the topmast against the pull of the canvas.
      line(v3(side * chain, 0.9, -L * 0.17), v3(0, h * 0.8, 0.2));
      line(v3(side * chain, 0.9, -L * 0.21), v3(0, h * 0.99, 0.28));
    }
    const forward = index === 0 ? v3(0, sheer(spec, 0.5) - deck + L * 0.14, L * 0.72 - z) : v3(0, h * 0.2, (spec.masts[index - 1]!.at - m.at) * L);
    line(v3(0, h * 0.98, 0.28), forward, 0.035);
    line(v3(0, platform, 0), forward.clone().multiplyScalar(0.75).setY(forward.y * 0.75 + 0.5), 0.04);
    const lines = new THREE.LineSegments(new THREE.BufferGeometry(), this.mats.rope);
    lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(rope, 3));
    const fine = d.build(set);
    const yardFine = yd.build(set);
    this.details.push(fine, yardFine);
    group.add(b.build(set), lines, fine);
    yardGroup.add(yb.build(set), yardFine);
    if (yrope.length) {
      const running = new THREE.LineSegments(new THREE.BufferGeometry(), this.mats.rope);
      running.geometry.setAttribute('position', new THREE.Float32BufferAttribute(yrope, 3));
      yardGroup.add(running);
    }

    // The tallest mast wears the colours; the others fly a long pennant.
    const tall = index === (spec.masts.length > 1 ? 1 : 0);
    const flag = tall
      ? sheet([v3(0, h + 1.9, 0.2), v3(0, h + 1.9, -3.4), v3(0, h + 0.1, 0.2), v3(0, h + 0.1, -3.4)], this.mats.flag(this.faction), 0, 0)
      : sheet([v3(0, h + 0.75, 0.2), v3(0, h + 0.45, -4.6), v3(0, h + 0.15, 0.2), v3(0, h + 0.4, -4.6)], this.mats.pennant(this.faction), 0, 0);
    flag.mesh.position.z = 0.28;
    this.flags.push(flag);
    group.add(flag.mesh);
    this.root.add(group);
    this.masts.push({ group, yardGroup, sails, square: m.squares > 0, fall: 0, top: h });
  }

  /** Shows or hides everything too small to matter at this range. */
  setDetail(on: boolean): void {
    if (on === this.detailed) return;
    this.detailed = on;
    for (const g of this.details) g.visible = on;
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
        const square = m.square && !sail.fore;
        const open = square ? clamp(set * 1.25 - 0.02, 0.07, 1) : set > 0.05 ? clamp(0.35 + set * 0.65, 0.35, 1) : 0.045;
        const pos = sail.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = pos.array as Float32Array;
        const flip = square ? (Math.cos(rel - s.yard * 0.85) > -0.2 ? 1 : -0.35) : Math.sin(rel) > 0 ? 1 : -1;
        let headY = -Infinity;
        let footY = Infinity;
        for (let k = 1; k < sail.base.length; k += 3) {
          headY = Math.max(headY, sail.base[k]!);
          footY = Math.min(footY, sail.base[k]!);
        }
        // Square sails clew up to the yard; fore-and-aft canvas is lowered and lies along its foot.
        const anchor = square ? headY : footY;
        // Canvas that is not drawing hangs in folds; clewed up, it bunches along the yard.
        const slack = (1 - clamp(draw, 0, 1)) * 0.5 + (1 - open) * 0.9;
        for (let v = 0; v < pos.count; v++) {
          const bx = sail.base[v * 3]!;
          const by = sail.base[v * 3 + 1]!;
          const bz = sail.base[v * 3 + 2]!;
          const w = sail.weight[v]!;
          const flutter = Math.sin(time * 9 + by * 1.3 + bx * 0.9 + bz * 0.7 + sail.phase) * luff * 0.45 + Math.sin(time * 1.7 + sail.phase + by * 0.2) * 0.07
            + Math.sin(time * 5.2 - by * 0.9 + sail.phase * 3) * 0.035 * clamp(windSpeed / 12, 0.2, 1.5);
          const fold = Math.sin((square ? bx : bz) * 2.9 + sail.phase * 5) * Math.sin(by * 0.7 + sail.phase) * slack * 0.16;
          const belly = w * sail.belly * open * Math.min(1, open * 2.5) * (draw * flip + flutter) + fold * Math.min(1, w * 3 + 0.25);
          arr[v * 3 + 1] = anchor + (by - anchor) * open;
          if (square) arr[v * 3 + 2] = bz + belly;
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
