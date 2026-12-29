/** Islands and everything on them: terrain, jungle, rock, towns, forts, wrecks and the cave. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PORTS } from '../sim/economy.ts';
import { Rng, clamp, fbm, lerp, smooth } from '../sim/math.ts';
import { SHIPS } from '../sim/ships.ts';
import { FORTS, ISLANDS, fortPosition, islandHeight } from '../sim/world.ts';
import type { Island } from '../sim/world.ts';
import { buildHarbour, campfire } from './harbour.ts';
import type { HarbourKey } from './harbour.ts';
import { Builder, buildHull } from './ship-model.ts';
import type { ShipMaterials } from './ship-model.ts';
import { barkTexture, rockTexture, frondTexture, grassTexture, ground, leafTexture, netTexture, planks, roofTiles, ropeTexture, stone, vineTexture } from './textures.ts';

type Key = HarbourKey;

/**
 * What the ground is made of shows up close: bedding and cracks in the cliffs, shingle and ripple
 * marks on the beach, a dark line of wrack at high water, and sand that shines where the last
 * wave ran back off it.
 */
function weathered(m: THREE.MeshStandardMaterial, time: { value: number }): THREE.MeshStandardMaterial {
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTerrP;\nvarying float vTerrUp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTerrP = position;\nvTerrUp = normal.y;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uTime;
        varying vec3 vTerrP;
        varying float vTerrUp;
        float tWet;
        float tHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float tNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(tHash(i), tHash(i + vec3(1,0,0)), f.x), mix(tHash(i + vec3(0,1,0)), tHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(tHash(i + vec3(0,0,1)), tHash(i + vec3(1,0,1)), f.x), mix(tHash(i + vec3(0,1,1)), tHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float steep = 1.0 - vTerrUp;
        float broad = tNoise(vTerrP * 0.07);
        float rockFace = smoothstep(0.2, 0.42, steep) * smoothstep(-1.0, 2.0, vTerrP.y);
        // Bedding planes, tilted and folded, with harder beds standing pale and soft ones eaten back.
        float beds = sin((vTerrP.y + vTerrP.x * 0.16) * 2.3 + broad * 9.0 + tNoise(vTerrP * vec3(0.3, 1.9, 0.3)) * 4.0);
        float fineBeds = tNoise(vec3(vTerrP.x * 0.4, vTerrP.y * 7.0, vTerrP.z * 0.4));
        float joints = tNoise(vTerrP * vec3(1.3, 0.22, 1.3));
        float crack = 1.0 - smoothstep(0.0, 0.035, abs(joints - 0.5));
        float runoff = smoothstep(0.55, 0.8, tNoise(vTerrP * vec3(0.9, 0.08, 0.9)));
        vec3 stoneCol = diffuseColor.rgb * (0.74 + 0.2 * beds + (fineBeds - 0.5) * 0.4 + (tNoise(vTerrP * 4.3) - 0.5) * 0.3);
        stoneCol *= 1.0 - crack * 0.6;
        stoneCol = mix(stoneCol, stoneCol * vec3(0.62, 0.6, 0.56), runoff * 0.6);
        stoneCol = mix(stoneCol, vec3(0.2, 0.24, 0.1) * (0.5 + broad), smoothstep(0.6, 0.8, tNoise(vTerrP * 0.9)) * (1.0 - smoothstep(0.3, 0.6, steep)) * 0.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, stoneCol, rockFace);
        float beach = (1.0 - smoothstep(2.6, 4.6, vTerrP.y)) * (1.0 - rockFace) * smoothstep(-6.0, -1.0, vTerrP.y);
        float shingle = step(0.77, tNoise(vTerrP * 8.0)) * smoothstep(0.35, 0.6, tNoise(vTerrP * 0.31 + 4.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.42, 0.4, 0.4), vec3(0.95, 0.9, 0.84), tHash(floor(vTerrP * 8.0))), shingle * beach * 0.8);
        float ripples = sin((vTerrP.x * 0.8 + vTerrP.z * 0.6) * 5.5 + tNoise(vTerrP * 0.35) * 7.0);
        diffuseColor.rgb *= 1.0 + ripples * 0.05 * beach;
        diffuseColor.rgb *= 1.0 + (tNoise(vTerrP * 31.0) - 0.5) * 0.22;
        float tide = 1.25 + (tNoise(vTerrP * 0.21) - 0.5) * 0.7;
        float wrack = (1.0 - smoothstep(0.0, 0.14, abs(vTerrP.y - tide))) * step(0.42, tNoise(vTerrP * 2.7)) * (1.0 - rockFace);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.055, 0.03), wrack * 0.85);
        // Weed and limpets where rock stands in the tide.
        float tidal = rockFace * (1.0 - smoothstep(0.4, 1.9, vTerrP.y)) * smoothstep(-2.5, -0.2, vTerrP.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.07, 0.03), tidal * 0.75);
        float swash = 0.28 + 0.3 * sin(uTime * 0.55 + broad * 12.0) + (tNoise(vTerrP * 0.6) - 0.5) * 0.25;
        tWet = (1.0 - smoothstep(swash, swash + 0.85, vTerrP.y)) * step(-3.0, vTerrP.y);
        diffuseColor.rgb *= 1.0 - tWet * 0.42;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.14, tWet * 0.88);');
  };
  m.customProgramCacheKey = () => 'weathered';
  return m;
}

function terrain(isle: Island, segments: number, material: THREE.Material): THREE.Mesh {
  const size = isle.r * 3;
  const g = new THREE.PlaneGeometry(size, size, segments, segments);
  g.rotateX(-Math.PI / 2);
  g.translate(isle.x, 0, isle.z);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) pos.setY(i, islandHeight(isle, pos.getX(i), pos.getZ(i)));
  g.computeVertexNormals();
  const normal = g.getAttribute('normal') as THREE.BufferAttribute;
  const uv = g.getAttribute('uv') as THREE.BufferAttribute;
  const colour = new Float32Array(pos.count * 3);
  const sand = new THREE.Color(0xb59c6c);
  const wetSand = new THREE.Color(0x665438);
  const bed = new THREE.Color(0x3f5b4c);
  const grass = new THREE.Color(isle.kind === 'ruins' ? 0x6b6a3a : 0x4a5a28);
  const jungle = new THREE.Color(0x1d3418);
  const rock = new THREE.Color(isle.kind === 'hideout' ? 0x3a3534 : 0x655d52);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const patch = fbm(x * 0.045, z * 0.045, 3);
    if (y < -2) c.copy(bed).lerp(sand, smooth(-14, -2, y));
    else if (y < 0.9) c.copy(wetSand).lerp(sand, smooth(0.2, 0.9, y));
    else {
      c.copy(sand).lerp(grass, smooth(2.2, 5.5, y + (patch - 0.5) * 6));
      c.lerp(jungle, smooth(0.45, 0.62, patch) * smooth(5, 12, y));
    }
    const steep = 1 - normal.getY(i);
    c.lerp(rock, smooth(0.18, 0.38, steep + (patch - 0.5) * 0.15) * smooth(-1, 2, y));
    c.multiplyScalar(0.82 + fbm(x * 0.2, z * 0.2, 2) * 0.36);
    colour.set([c.r, c.g, c.b], i * 3);
    uv.setXY(i, x / 14, z / 14);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colour, 3));
  const mesh = new THREE.Mesh(g, material);
  mesh.receiveShadow = true;
  return mesh;
}

/** A coconut palm: a ringed trunk swept by the wind, two tiers of arching fronds, and its nuts. */
function palmGeometry(seed: number, height: number, sweep: number): { trunk: THREE.BufferGeometry; crown: THREE.BufferGeometry } {
  const rng = new Rng(seed);
  const trunk = new THREE.CylinderGeometry(0.17, 0.4, height, 10, 22);
  trunk.translate(0, height / 2, 0);
  const pos = trunk.getAttribute('position') as THREE.BufferAttribute;
  const uv = trunk.getAttribute('uv') as THREE.BufferAttribute;
  const bend = (y: number): number => Math.pow(y / height, 1.7) * sweep;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    // Swollen at the foot, ringed all the way up where old fronds fell away.
    const swell = 1 + 0.5 * Math.exp(-y * 1.6) + 0.09 * Math.sin(y * 9.5);
    pos.setXYZ(i, pos.getX(i) * swell + bend(y), y, pos.getZ(i) * swell);
    uv.setXY(i, uv.getX(i) * 2, y / 4);
  }
  trunk.computeVertexNormals();
  const parts: THREE.BufferGeometry[] = [];
  const topX = bend(height);
  const count = 15;
  for (let k = 0; k < count; k++) {
    const young = k < 6;
    const len = (young ? 4.6 : 6.4) * rng.range(0.85, 1.1);
    const f = new THREE.PlaneGeometry(len, 2.3, 10, 4);
    f.translate(len / 2, 0, 0);
    f.rotateX(-Math.PI / 2);
    const p = f.getAttribute('position') as THREE.BufferAttribute;
    const lift = young ? rng.range(1.5, 2.4) : rng.range(0.3, 1.2);
    const droop = young ? rng.range(2.2, 3.2) : rng.range(3.4, 5.2);
    for (let i = 0; i < p.count; i++) {
      const t = p.getX(i) / len;
      const across = p.getZ(i);
      // The rib arches up and over; the leaflets hang from it in a V and twist toward the tip.
      p.setY(i, (lift * t - droop * t * t) * (len / 6) - Math.abs(across) * (0.34 + t * 0.5));
      p.setZ(i, across * (1 - t * 0.3));
    }
    f.rotateX(rng.range(-0.25, 0.25));
    f.rotateY((k / count) * Math.PI * 2 * 2.4 + rng.range(-0.2, 0.2));
    f.translate(topX, height - 0.15 + (young ? 0.3 : 0), 0);
    f.computeVertexNormals();
    parts.push(f);
  }
  const crown = mergeGeometries(parts, false)!;
  for (const f of parts) f.dispose();
  // Nuts clustered under the crown ride with the trunk, so they take the bark's shadowing.
  const extra: THREE.BufferGeometry[] = [trunk];
  for (let i = 0; i < 5; i++) {
    const a = rng.range(0, 6.283);
    const nut = new THREE.SphereGeometry(0.17, 7, 5);
    nut.scale(1, 1.25, 1);
    nut.translate(topX + Math.cos(a) * 0.3, height - 0.5 - rng.range(0, 0.25), Math.sin(a) * 0.3);
    extra.push(nut);
  }
  const boot = new THREE.SphereGeometry(0.34, 8, 6);
  boot.scale(1, 1.5, 1);
  boot.translate(topX, height - 0.1, 0);
  extra.push(boot);
  const whole = mergeGeometries(extra.map((g) => (g.index ? g.toNonIndexed() : g)), false)!;
  for (const g of extra) g.dispose();
  return { trunk: whole, crown };
}

/** A forest tree's bole with buttress roots flaring from the foot. */
function boleGeometry(height: number, girth: number, seed: number): THREE.BufferGeometry {
  const rng = new Rng(seed);
  const g = new THREE.CylinderGeometry(girth * 0.55, girth, height, 9, 8);
  g.translate(0, height / 2, 0);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const a = Math.atan2(pos.getZ(i), pos.getX(i));
    const flare = 1 + Math.exp(-y * 1.1) * (0.9 + 0.8 * Math.max(0, Math.sin(a * 2.5 + seed))) + Math.sin(y * 1.7 + a * 3) * 0.06;
    pos.setXYZ(i, pos.getX(i) * flare + Math.sin(y * 0.6 + seed) * 0.12, y, pos.getZ(i) * flare);
  }
  g.computeVertexNormals();
  const parts: THREE.BufferGeometry[] = [g.toNonIndexed()];
  g.dispose();
  // A couple of bare limbs reaching into the crown.
  for (let i = 0; i < 3; i++) {
    const a = rng.range(0, 6.283);
    const limb = new THREE.CylinderGeometry(girth * 0.12, girth * 0.3, height * 0.5, 5);
    limb.translate(0, height * 0.25, 0);
    limb.rotateZ(rng.range(0.5, 0.9));
    limb.rotateY(a);
    limb.translate(0, height * rng.range(0.62, 0.85), 0);
    parts.push(limb.toNonIndexed());
    limb.dispose();
  }
  const out = mergeGeometries(parts, false)!;
  for (const p of parts) p.dispose();
  return out;
}

/** Cards crossed through one root: grass, or a curtain of vine. */
function tuftGeometry(width: number, height: number, blades: number, hang = false): THREE.BufferGeometry {
  const cards: THREE.BufferGeometry[] = [];
  for (let i = 0; i < blades; i++) {
    const card = new THREE.PlaneGeometry(width, height);
    card.translate(0, hang ? -height / 2 : height / 2, 0);
    card.rotateY((i / blades) * Math.PI + i * 0.3);
    if (hang) card.translate(Math.sin(i * 2.4) * width * 0.35, 0, Math.cos(i * 2.4) * width * 0.35);
    // Lit as the ground beneath it, so a meadow shades as one surface; drawn from both sides with that same normal.
    const n = card.getAttribute('normal') as THREE.BufferAttribute;
    for (let k = 0; k < n.count; k++) n.setXYZ(k, 0, 1, 0);
    const back = card.clone();
    const idx = back.getIndex()!;
    for (let k = 0; k < idx.count; k += 3) {
      const first = idx.getX(k);
      idx.setX(k, idx.getX(k + 2));
      idx.setX(k + 2, first);
    }
    cards.push(card, back);
  }
  const g = mergeGeometries(cards, false)!;
  for (const c of cards) c.dispose();
  return g;
}

/** A sea-worn log with the stubs of its branches. */
function driftwoodGeometry(): THREE.BufferGeometry {
  const log = new THREE.CylinderGeometry(0.1, 0.19, 3.6, 7, 8);
  const pos = log.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    pos.setX(i, pos.getX(i) + Math.sin(y * 1.1) * 0.22);
    pos.setZ(i, pos.getZ(i) + Math.cos(y * 0.7) * 0.12);
  }
  const parts: THREE.BufferGeometry[] = [log.toNonIndexed()];
  log.dispose();
  for (const [y, a, len] of [[-0.9, 0.9, 0.9], [0.5, -1.1, 1.2], [1.3, 0.7, 0.6]] as const) {
    const stub = new THREE.CylinderGeometry(0.02, 0.07, len, 5);
    stub.translate(0, len / 2, 0);
    stub.rotateZ(a);
    stub.translate(Math.sin(y * 1.1) * 0.22, y, 0);
    parts.push(stub.toNonIndexed());
    stub.dispose();
  }
  const g = mergeGeometries(parts, false)!;
  for (const p of parts) p.dispose();
  g.rotateZ(Math.PI / 2);
  g.translate(0, 0.14, 0);
  g.computeVertexNormals();
  return g;
}

/** Three corals: a branching stag's horn, a ribbed brain and a fan. */
function coralGeometry(kind: number): THREE.BufferGeometry {
  const rng = new Rng(kind * 17 + 5);
  const parts: THREE.BufferGeometry[] = [];
  if (kind === 0) {
    const grow = (x: number, y: number, z: number, len: number, rx: number, rz: number, depth: number): void => {
      const twig = new THREE.CylinderGeometry(len * 0.07, len * 0.12, len, 5);
      twig.translate(0, len / 2, 0);
      twig.rotateX(rx);
      twig.rotateZ(rz);
      twig.translate(x, y, z);
      parts.push(twig.toNonIndexed());
      twig.dispose();
      if (depth === 0) return;
      const end = new THREE.Vector3(0, len, 0).applyEuler(new THREE.Euler(rx, 0, rz)).add(new THREE.Vector3(x, y, z));
      for (let i = 0; i < 2; i++) grow(end.x, end.y, end.z, len * 0.72, rx + rng.range(-0.8, 0.8), rz + rng.range(-0.8, 0.8), depth - 1);
    };
    for (let i = 0; i < 3; i++) grow(rng.range(-0.2, 0.2), 0, rng.range(-0.2, 0.2), 0.7, rng.range(-0.5, 0.5), rng.range(-0.5, 0.5), 3);
  } else if (kind === 1) {
    const dome = new THREE.SphereGeometry(0.7, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.6);
    const pos = dome.getAttribute('position') as THREE.BufferAttribute;
    const p = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i);
      p.multiplyScalar(1 + 0.07 * Math.sin(p.x * 14 + Math.sin(p.z * 9) * 2) + 0.05 * Math.sin(p.z * 11));
      pos.setXYZ(i, p.x, p.y * 0.75, p.z);
    }
    dome.computeVertexNormals();
    parts.push(dome.toNonIndexed());
    dome.dispose();
  } else {
    for (let i = 0; i < 3; i++) {
      const fan = new THREE.CircleGeometry(rng.range(0.6, 1), 9, 0.25, Math.PI - 0.5);
      const pos = fan.getAttribute('position') as THREE.BufferAttribute;
      for (let k = 0; k < pos.count; k++) pos.setZ(k, Math.sin(pos.getX(k) * 4) * 0.08);
      fan.rotateY(i * 1.1 + 0.3);
      fan.translate(i * 0.2 - 0.2, 0, 0);
      fan.computeVertexNormals();
      parts.push(fan.toNonIndexed());
      fan.dispose();
    }
  }
  const g = mergeGeometries(parts, false)!;
  for (const p of parts) p.dispose();
  return g;
}

/** A broadleaf canopy: leaf cards scattered through an ellipsoid. */
function canopyGeometry(seed: number, count: number, spread: number, base: number, lift: number): THREE.BufferGeometry {
  const rng = new Rng(seed);
  const cards: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const size = rng.range(2.2, 4.2);
    const card = new THREE.PlaneGeometry(size, size);
    card.rotateX(rng.range(-1.4, 0.2));
    card.rotateY(rng.range(0, 6.3));
    // Boughs fill a rounded crown that is widest a little below its middle.
    const h = rng.next();
    const reach = spread * Math.sqrt(1 - (h * 1.25 - 0.4) ** 2 * 0.9) * Math.sqrt(rng.next());
    const a = rng.range(0, 6.283);
    const at = new THREE.Vector3(Math.cos(a) * reach, base + h * lift, Math.sin(a) * reach);
    card.translate(at.x, at.y, at.z);
    // Normals point out and up from the crown so the whole mass shades as one sunlit volume.
    const n = card.getAttribute('normal') as THREE.BufferAttribute;
    const out = at.clone().setY(at.y - base - lift * 0.2 + spread * 0.55).normalize();
    for (let k = 0; k < n.count; k++) n.setXYZ(k, out.x, out.y, out.z);
    // Each card is drawn from both sides with the same outward normal, so its back never goes black.
    const back = card.clone();
    const idx = back.getIndex()!;
    for (let k = 0; k < idx.count; k += 3) {
      const a = idx.getX(k);
      idx.setX(k, idx.getX(k + 2));
      idx.setX(k + 2, a);
    }
    cards.push(card, back);
  }
  const g = mergeGeometries(cards, false)!;
  for (const c of cards) c.dispose();
  return g;
}

/** A boulder: split along its bedding, with a few flat fracture faces and a pitted skin. */
function rockGeometry(seed: number, detail: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const rng = new Rng(seed * 13 + 1);
  const cuts = Array.from({ length: 4 }, () => ({ n: new THREE.Vector3(rng.range(-1, 1), rng.range(-0.3, 1), rng.range(-1, 1)).normalize(), d: rng.range(0.55, 0.85) }));
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const lump = 0.62 + fbm(v.x * 2.2 + seed, (v.z + v.y * 1.3) * 2.2, 3) * 0.85;
    // Ledges where softer beds have weathered back, and a fine pitting over everything.
    const ledge = Math.round((v.y * lump + fbm(v.x + seed, v.z, 2) * 0.3) * 4.5) / 4.5 - v.y * lump;
    const pit = (fbm(v.x * 9 + seed, v.z * 9 + v.y * 7, 2) - 0.5) * 0.07;
    v.multiplyScalar(lump + pit);
    v.y += ledge * 0.35;
    for (const c of cuts) {
      const over = v.dot(c.n) - c.d;
      if (over > 0) v.addScaledVector(c.n, -over * 0.92);
    }
    pos.setXYZ(i, v.x, v.y * 0.75, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export interface Islands {
  group: THREE.Group;
  /** Chimneys and camp fires, for the smoke that rises from them. */
  smokes: { p: THREE.Vector3; fire: boolean }[];
  /** Lamps, fires and the wash on the beaches are refreshed each frame; fine ground cover follows the eye. */
  update(time: number, night: number, eye: THREE.Vector3): void;
  dispose(): void;
}

export function buildIslands(shipMats: ShipMaterials, density: number): Islands {
  const group = new THREE.Group();
  const stoneMaps = stone(2);
  const gmaps = ground(8);
  const clock = { value: 0 };
  const terrainMat = weathered(new THREE.MeshStandardMaterial({ map: gmaps.map, normalMap: gmaps.normalMap, roughness: 0.96, vertexColors: true }), clock);
  const woodMaps = planks([150, 122, 92], 21, 8, 512);
  const tiles = roofTiles();
  const ropeMap = ropeTexture();
  const netMap = netTexture();
  const mats: Record<Key, THREE.MeshStandardMaterial> = {
    stone: new THREE.MeshStandardMaterial({ ...stoneMaps, vertexColors: true, roughness: 1 }),
    wood: new THREE.MeshStandardMaterial({ ...woodMaps, roughness: 1, vertexColors: true }),
    roof: new THREE.MeshStandardMaterial({ ...tiles, color: 0xa2523a, roughness: 0.82, vertexColors: true }),
    plaster: new THREE.MeshStandardMaterial({ color: 0xc2b191, roughness: 0.92, vertexColors: true, normalMap: stoneMaps.normalMap, normalScale: new THREE.Vector2(0.35, 0.35) }),
    glow: new THREE.MeshStandardMaterial({ color: 0x241708, emissive: 0xffa040, emissiveIntensity: 0, vertexColors: true, roughness: 0.25 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.5, metalness: 0.8, vertexColors: true }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050403, roughness: 1, vertexColors: true }),
    rope: new THREE.MeshStandardMaterial({ map: ropeMap, bumpMap: ropeMap, bumpScale: 2.5, color: 0xb9a06e, roughness: 0.95, vertexColors: true }),
    cloth: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, vertexColors: true }),
    skin: new THREE.MeshStandardMaterial({ color: 0xb07a56, roughness: 0.8, vertexColors: true }),
    net: new THREE.MeshStandardMaterial({ map: netMap, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1, vertexColors: true }),
  };
  const fronds = frondTexture();
  const leaves = leafTexture();
  const bark = barkTexture();
  const grassMap = grassTexture();
  const vineMap = vineTexture();
  // A flat card catches the whole sky at a glancing angle and turns white; leaves are not mirrors.
  const frondMat = new THREE.MeshStandardMaterial({ map: fronds, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.12 });
  const leafMat = new THREE.MeshStandardMaterial({ map: leaves, alphaTest: 0.4, roughness: 1, envMapIntensity: 0.12, shadowSide: THREE.DoubleSide });
  const barkMat = new THREE.MeshStandardMaterial({ ...bark, color: 0xb8a48a, roughness: 0.95 });
  const rockMaps = rockTexture(6);
  const rockMat = new THREE.MeshStandardMaterial({ ...rockMaps, color: 0xc4bcb0, roughness: 0.95 });
  const grassMat = new THREE.MeshStandardMaterial({ map: grassMap, alphaTest: 0.45, roughness: 1, envMapIntensity: 0.12 });
  const vineMat = new THREE.MeshStandardMaterial({ map: vineMap, alphaTest: 0.4, roughness: 1, envMapIntensity: 0.12 });
  const driftMat = new THREE.MeshStandardMaterial({ ...bark, color: 0xd9d2c4, roughness: 1 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, side: THREE.DoubleSide });
  const palmKinds = [palmGeometry(1, 9, 1.8), palmGeometry(2, 11.5, 3.4), palmGeometry(3, 7, 0.6)];
  const canopy = canopyGeometry(5, 38, 3.1, 3.9, 4.4);
  const tall = canopyGeometry(9, 34, 2.3, 4.2, 6.2);
  const bush = canopyGeometry(13, 14, 2.2, 0.3, 1.9);
  const bole = boleGeometry(6, 0.4, 2);
  const trunk = boleGeometry(8.5, 0.46, 5);
  // A boulder is four times the triangles at the finer cut, and a rocky island carries a hundred of them.
  const cut = density >= 1 ? 3 : 2;
  const rockKinds = [rockGeometry(3, cut), rockGeometry(8, cut), rockGeometry(14, cut)];
  const rock = rockKinds[0]!;
  const pebble = new THREE.IcosahedronGeometry(1, 1);
  pebble.scale(1, 0.55, 0.8);
  const grass = tuftGeometry(1.5, 1.1, 3);
  const vine = tuftGeometry(2.2, 4.6, 3, true);
  const drift = driftwoodGeometry();
  const corals = [coralGeometry(0), coralGeometry(1), coralGeometry(2)];
  const flames: THREE.Vector3[] = [];
  const smokes: { p: THREE.Vector3; fire: boolean }[] = [];
  /** Ground cover too fine to matter from the offing, shown island by island as the eye comes close. */
  const fineCover: { group: THREE.Group; isle: Island }[] = [];

  let homes = 0;
  const house = (b: Builder<Key>, x: number, y: number, z: number, ry: number, w: number, d: number, ruined: boolean): void => {
    const h = 3.6;
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    const at = (lx: number, lz: number): [number, number] => [x + lx * c + lz * s, z - lx * s + lz * c];
    b.box('stone', w + 0.4, 2.4, d + 0.4, x, y - 0.6, z, ry);
    if (ruined) {
      for (const [lx, lz, ww, dd, hh] of [[0, -d / 2, w, 0.4, 2.6], [-w / 2, 0, 0.4, d, 1.7], [w / 2, d * 0.2, 0.4, d * 0.5, 3.1]] as const) {
        const [px, pz] = at(lx, lz);
        b.box('plaster', ww, hh, dd, px, y + hh / 2, pz, ry, 0.6);
      }
      b.box('wood', 0.25, 0.25, d * 1.1, x, y + 1.6, z, ry + 0.5, 0.6, 0.35);
      return;
    }
    b.box('plaster', w, h, d, x, y + h / 2, z, ry);
    const rise = w * 0.34;
    const slope = Math.atan2(rise, w / 2);
    const len = Math.hypot(rise, w / 2) + 0.5;
    for (const side of [-1, 1]) {
      const [px, pz] = at((side * w) / 4, 0);
      b.box('roof', len, 0.22, d + 0.8, px, y + h + rise / 2, pz, ry, 1, 0, -side * slope);
    }
    const tri = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, rise)]);
    for (const side of [-1, 1]) {
      const gable = new THREE.ShapeGeometry(tri);
      if (side < 0) gable.rotateY(Math.PI);
      gable.translate(0, h, (side * d) / 2);
      gable.rotateY(ry);
      gable.translate(x, y, z);
      b.add('plaster', gable);
    }
    for (const side of [-1, 1]) {
      for (const lx of [-w * 0.27, w * 0.27]) {
        const [px, pz] = at(lx, (side * d) / 2 + side * 0.06);
        b.box('glow', 0.7, 0.9, 0.1, px, y + 2, pz, ry);
        b.box('wood', 0.9, 0.12, 0.2, px, y + 2.55, pz, ry);
      }
    }
    const [dx, dz] = at(0, d / 2 + 0.07);
    b.box('wood', 1.1, 2.1, 0.12, dx, y + 1.05, dz, ry, 0.5);
    // The things a lived-in house gathers: shutters, sills, a ridge, rafter ends, a step, a chimney.
    b.push(x, y, z, ry);
    for (const side of [-1, 1]) {
      for (const lx of [-w * 0.27, w * 0.27]) {
        const fz = side * (d / 2 + 0.07);
        for (const s of [-1, 1]) b.box('wood', 0.36, 0.96, 0.05, lx + s * 0.55, 2, fz, s * side * 0.25, 0.42 + ((lx + side) % 2 ? 0.1 : 0));
        b.box('stone', 0.95, 0.09, 0.22, lx, 1.5, fz, 0, 1.2);
        b.box('wood', 0.04, 0.9, 0.12, lx, 2, fz, 0, 0.35);
        b.box('wood', 0.7, 0.04, 0.12, lx, 2, fz, 0, 0.35);
      }
      for (let rz = -d / 2 - 0.2; rz <= d / 2 + 0.21; rz += (d + 0.4) / 5) b.box('wood', 0.5, 0.12, 0.12, side * (w / 2 + 0.22), h - 0.08, rz, 0, 0.4);
    }
    b.box('roof', 0.34, 0.2, d + 0.9, 0, h + rise + 0.07, 0, 0, 0.8);
    for (const s of [-1, 1]) b.box('wood', 0.12, 2.3, 0.16, s * 0.62, 1.15, d / 2 + 0.1, 0, 0.4);
    b.box('wood', 1.4, 0.14, 0.18, 0, 2.2, d / 2 + 0.1, 0, 0.4);
    b.box('stone', 1.7, 0.18, 0.7, 0, 0.02, d / 2 + 0.42, 0, 1.1);
    b.box('iron', 0.06, 0.06, 0.06, 0.38, 1.05, d / 2 + 0.15);
    const cx = w * 0.26;
    b.box('stone', 0.8, rise * 0.5 + 1.5, 0.8, cx, h + rise * 0.5 + 0.35, -d * 0.22, 0, 1.05);
    b.box('stone', 0.96, 0.14, 0.96, cx, h + rise * 0.75 + 1.1, -d * 0.22, 0, 0.8);
    b.box('dark', 0.5, 0.06, 0.5, cx, h + rise * 0.75 + 1.18, -d * 0.22);
    b.pop();
    if (homes++ % 3 === 0) {
      const [sx, sz] = at(cx, -d * 0.22);
      smokes.push({ p: new THREE.Vector3(sx, y + h + rise * 0.75 + 1.4, sz), fire: false });
    }
  };

  /** Finds level, dry ground near the island's heart along a random bearing. */
  const site = (isle: Island, rng: Rng, lo: number, hi: number): THREE.Vector3 | null => {
    for (let i = 0; i < 40; i++) {
      const a = rng.range(0, 6.283);
      const r = rng.range(0.05, 1.05) * isle.r;
      const x = isle.x + Math.cos(a) * r;
      const z = isle.z + Math.sin(a) * r;
      const y = islandHeight(isle, x, z);
      if (y >= lo && y <= hi && Math.abs(islandHeight(isle, x + 3, z) - y) < 2.4) return new THREE.Vector3(x, y, z);
    }
    return null;
  };

  const settlement = (b: Builder<Key>, isle: Island, rng: Rng, count: number, ruined: boolean, toward: number): void => {
    let placed = 0;
    for (let i = 0; i < count * 8 && placed < count; i++) {
      const a = toward + rng.range(-1.1, 1.1);
      let r = isle.r * 1.2;
      while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < 2) r -= 4;
      r -= rng.range(5, 55);
      const x = isle.x + Math.cos(a) * r;
      const z = isle.z + Math.sin(a) * r;
      const y = islandHeight(isle, x, z);
      if (y < 1.4 || y > 26) continue;
      house(b, x, y, z, rng.range(0, 6.3), rng.range(5, 8), rng.range(6, 10), ruined);
      placed++;
    }
  };

  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  type Place = { p: THREE.Vector3; ry: number; s: number; tilt: number; c?: number };
  const scatter = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, places: Place[], shadows: boolean, foliage = false): void => {
    if (!places.length) return;
    const mesh = new THREE.InstancedMesh(geometry, material, places.length);
    places.forEach((q, i) => {
      dummy.position.copy(q.p);
      dummy.rotation.set(q.tilt, q.ry, q.tilt * 0.5);
      dummy.scale.setScalar(q.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (foliage) {
        // No two crowns are the same green: some sun-bleached, some deep, a few turning.
        const k = (Math.sin(q.ry * 37.7 + q.s * 91.3) + 1) / 2;
        const dry = (Math.sin(q.ry * 13.1 + q.p.x * 0.37) + 1) / 2;
        mesh.setColorAt(i, tint.setRGB(0.68 + k * 0.36 + dry * 0.2, 0.76 + k * 0.32, 0.5 + k * 0.3 - dry * 0.12));
      } else if (q.c !== undefined) mesh.setColorAt(i, tint.setHex(q.c));
    });
    mesh.castShadow = shadows;
    // Leaf cards shadowing one another read as black holes; the crown's own shading carries its form.
    mesh.receiveShadow = !foliage;
    mesh.computeBoundingSphere();
    parent.add(mesh);
  };

  for (const isle of ISLANDS) {
    const rng = new Rng(isle.seed * 991);
    const lod = new THREE.LOD();
    lod.position.set(isle.x, 0, isle.z);
    const near = new THREE.Group();
    near.position.set(-isle.x, 0, -isle.z);
    const far = new THREE.Group();
    far.position.copy(near.position);
    near.add(terrain(isle, 190, terrainMat));
    far.add(terrain(isle, 56, terrainMat));

    const lush = { haven: 1, port: 0.6, fort: 0.45, tropical: 1.5, rocky: 0.15, hideout: 0.45, ruins: 0.8, wreck: 0.25, cave: 0.6 }[isle.kind];
    const palms: Place[] = [];
    const trees: typeof palms = [];
    const giants: typeof palms = [];
    const scrub: typeof palms = [];
    const rocks: typeof palms = [];
    for (let i = 0; i < 160 * lush * density; i++) {
      const p = site(isle, rng, 1.2, 9);
      if (p) palms.push({ p: p.setY(p.y - 0.2), ry: rng.range(0, 6.3), s: rng.range(0.7, 1.35), tilt: rng.range(-0.12, 0.12) });
    }
    for (let i = 0; i < 720 * lush * density; i++) {
      const p = site(isle, rng, 6, isle.peak);
      if (p) (i % 4 === 3 ? giants : trees).push({ p: p.setY(p.y - 0.8), ry: rng.range(0, 6.3), s: rng.range(0.7, 1.5), tilt: rng.range(-0.08, 0.08) });
    }
    // Undergrowth from the back of the beach up into the trees.
    for (let i = 0; i < 520 * (0.25 + lush) * density; i++) {
      const p = site(isle, rng, 2.4, isle.peak * 0.8);
      if (p) scrub.push({ p: p.setY(p.y - 0.25), ry: rng.range(0, 6.3), s: rng.range(0.45, 1.25), tilt: rng.range(-0.15, 0.15) });
    }
    const boulders = (isle.kind === 'rocky' || isle.kind === 'cave' || isle.kind === 'hideout' ? 130 : 45) * density;
    for (let i = 0; i < boulders; i++) {
      const a = rng.range(0, 6.3);
      let r = isle.r * 1.4;
      while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < -3) r -= 5;
      r += rng.range(-14, 6);
      const x = isle.x + Math.cos(a) * r;
      const z = isle.z + Math.sin(a) * r;
      rocks.push({ p: new THREE.Vector3(x, islandHeight(isle, x, z), z), ry: rng.range(0, 6.3), s: rng.range(1, rng.chance(0.08) ? 13 : 5), tilt: rng.range(-0.4, 0.4) });
    }
    palmKinds.forEach((kind, k) => {
      const some = palms.filter((_, i) => i % 3 === k);
      scatter(near, kind.trunk, barkMat, some, true);
      scatter(near, kind.crown, frondMat, some, true, true);
    });
    scatter(near, bole, barkMat, trees, false);
    scatter(near, canopy, leafMat, trees, true, true);
    scatter(near, trunk, barkMat, giants, false);
    scatter(near, tall, leafMat, giants, true, true);
    scatter(near, bush, leafMat, scrub, false, true);
    rockKinds.forEach((kind, k) => scatter(near, kind, rockMat, rocks.filter((_, i) => i % 3 === k), true));

    // Storm-felled trunks in the forest, driftwood along the strand, coral on the shelf.
    const felled: Place[] = [];
    for (let i = 0; i < 10 * lush * density; i++) {
      const p = site(isle, rng, 4, isle.peak * 0.7);
      if (p) felled.push({ p: p.setY(p.y + 0.3), ry: rng.range(0, 6.3), s: rng.range(0.7, 1.2), tilt: rng.range(1.42, 1.56), c: 0x8f9a78 });
    }
    scatter(near, bole, barkMat, felled, true);
    const strand: Place[] = [];
    for (let i = 0; i < 26 * density; i++) {
      const p = site(isle, rng, 0.5, 2.1);
      if (p) strand.push({ p, ry: rng.range(0, 6.3), s: rng.range(0.6, 1.7), tilt: rng.range(-0.12, 0.12) });
    }
    scatter(near, drift, driftMat, strand, true);
    const reef: Place[][] = [[], [], []];
    const hues = [0xd9684e, 0xe0b25a, 0xb86a9c, 0x7fb0a0, 0xe8dcc0, 0xc9552f, 0x8a6fb0];
    for (let i = 0; i < 260 * density * (0.6 + lush * 0.4); i++) {
      const a = rng.range(0, 6.283);
      let r = isle.r * 1.6;
      while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < -9) r -= 3;
      r -= rng.range(0, 14);
      const x = isle.x + Math.cos(a) * r;
      const z = isle.z + Math.sin(a) * r;
      const y = islandHeight(isle, x, z);
      if (y > -2.4 || y < -11) continue;
      reef[i % 3]!.push({ p: new THREE.Vector3(x, y - 0.1, z), ry: rng.range(0, 6.3), s: rng.range(0.5, 1.5), tilt: rng.range(-0.2, 0.2), c: rng.pick(hues) });
    }
    corals.forEach((g, k) => scatter(near, g, coralMat, reef[k]!, false));

    // Fine cover: grass in the clearings, shingle on the beach, vines under the tall trees.
    const fine = new THREE.Group();
    const sward: Place[] = [];
    for (let i = 0; i < 2600 * (0.3 + lush) * density; i++) {
      const p = site(isle, rng, 2.6, isle.peak * 0.75);
      if (p) sward.push({ p: p.setY(p.y - 0.05), ry: rng.range(0, 6.3), s: rng.range(0.6, 1.5), tilt: rng.range(-0.1, 0.1), c: rng.pick([0xa8b060, 0x8fa052, 0xc2b86a, 0x7c9648]) });
    }
    scatter(fine, grass, grassMat, sward, false);
    const shingle: Place[] = [];
    for (let i = 0; i < 700 * density; i++) {
      const p = site(isle, rng, -0.6, 2.4);
      if (p) shingle.push({ p, ry: rng.range(0, 6.3), s: rng.range(0.08, rng.chance(0.1) ? 0.7 : 0.3), tilt: rng.range(-0.3, 0.3), c: rng.pick([0x9a948a, 0x6f6a64, 0xb8ae9c, 0x55504c, 0xc8c0b0]) });
    }
    scatter(fine, pebble, rockMat, shingle, false);
    scatter(fine, vine, vineMat, giants.filter((_, i) => i % 2 === 0).map((t) => ({ p: t.p.clone().setY(t.p.y + 7.6 * t.s), ry: t.ry, s: t.s * 0.9, tilt: 0, c: 0xb0c080 })), false);
    near.add(fine);
    fineCover.push({ group: fine, isle });

    scatter(far, canopy, leafMat, trees.filter((_, i) => i % 3 === 0).map((t) => ({ ...t, s: t.s * 1.7 })), false, true);
    scatter(far, tall, leafMat, giants.filter((_, i) => i % 2 === 0).map((t) => ({ ...t, s: t.s * 1.5 })), false, true);
    scatter(far, rock, rockMat, rocks.filter((q) => q.s > 4), false);

    const b = new Builder<Key>();
    const port = PORTS.find((p) => p.islandId === isle.id);
    if (port) {
      const toward = Math.atan2(port.z - isle.z, port.x - isle.x);
      settlement(b, isle, rng, 14, false, toward);
      buildHarbour(b, isle, port, rng, smokes);
      // A lighthouse on the harbour point.
      let r = isle.r * 1.4;
      const a = toward + 0.7;
      while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < 3) r -= 4;
      const x = isle.x + Math.cos(a) * (r - 6);
      const z = isle.z + Math.sin(a) * (r - 6);
      const y = islandHeight(isle, x, z);
      b.rod('plaster', new THREE.Vector3(x, y - 2, z), new THREE.Vector3(x, y + 19, z), 3.4, 2.1, 12);
      b.rod('stone', new THREE.Vector3(x, y + 19, z), new THREE.Vector3(x, y + 19.6, z), 3, 3, 12);
      b.rod('glow', new THREE.Vector3(x, y + 19.6, z), new THREE.Vector3(x, y + 22, z), 1.5, 1.5, 10);
      b.rod('roof', new THREE.Vector3(x, y + 22, z), new THREE.Vector3(x, y + 24.4, z), 2.2, 0.1, 10);
      flames.push(new THREE.Vector3(x, y + 21, z));
      // Gallery and rail round the lamp, glazing bars, a door, slit windows up the stair, a painted band.
      const gallery = new THREE.TorusGeometry(3.25, 0.07, 5, 20);
      gallery.rotateX(Math.PI / 2);
      gallery.translate(x, y + 20.6, z);
      b.add('iron', gallery);
      for (let i = 0; i < 12; i++) {
        const t = (i / 12) * Math.PI * 2;
        b.rod('iron', new THREE.Vector3(x + Math.cos(t) * 3.25, y + 19.6, z + Math.sin(t) * 3.25), new THREE.Vector3(x + Math.cos(t) * 3.25, y + 20.6, z + Math.sin(t) * 3.25), 0.035, 0.035, 4);
        if (i % 2 === 0) b.rod('iron', new THREE.Vector3(x + Math.cos(t) * 1.52, y + 19.6, z + Math.sin(t) * 1.52), new THREE.Vector3(x + Math.cos(t) * 1.52, y + 22, z + Math.sin(t) * 1.52), 0.05, 0.05, 4);
      }
      b.rod('roof', new THREE.Vector3(x, y + 10.2, z), new THREE.Vector3(x, y + 13.4, z), 2.83, 2.61, 12);
      const ball = new THREE.SphereGeometry(0.3, 8, 6);
      ball.translate(x, y + 24.6, z);
      b.add('iron', ball);
      const face = Math.atan2(Math.cos(toward), Math.sin(toward));
      b.push(x, y, z, face);
      b.box('wood', 1.2, 2.3, 0.3, 0, 1.0, 3.2, 0, 0.4);
      b.box('stone', 1.6, 0.25, 0.4, 0, 2.3, 3.2, 0, 1.2);
      for (const wy of [6, 10.5, 15]) b.box('dark', 0.5, 1.1, 0.4, 0, wy, 3.26 - wy * 0.06, 0, 3);
      b.pop();
    }
    if (isle.kind === 'ruins') settlement(b, isle, rng, 16, true, 1.6);
    if (isle.kind === 'hideout') {
      settlement(b, isle, rng, 9, false, 0.7);
      for (let i = 0; i < 4; i++) {
        const p = site(isle, rng, 2, 14);
        if (!p) continue;
        b.push(p.x, p.y, p.z, rng.range(0, 6.3));
        campfire(b);
        b.pop();
        smokes.push({ p: p.clone().setY(p.y + 0.5), fire: true });
        flames.push(p.setY(p.y + 0.5));
      }
    }
    for (const spec of FORTS.filter((f) => f.islandId === isle.id)) {
      const at = fortPosition(spec);
      const yaw = Math.atan2(Math.cos(spec.angle), Math.sin(spec.angle));
      const c = Math.cos(yaw);
      const s = Math.sin(yaw);
      const local = (lx: number, ly: number, lz: number): [number, number, number] => [at.x + lx * c + lz * s, at.y + ly, at.z - lx * s + lz * c];
      const block = (key: Key, w: number, h: number, d: number, lx: number, ly: number, lz: number, shade = 1): void => b.box(key, w, h, d, ...local(lx, ly, lz), yaw, shade);
      block('stone', 34, 16, 14, 0, 1, -4);
      for (let lx = -16; lx <= 16; lx += 4) block('stone', 2.2, 1.6, 1.4, lx, 9.8, 2.4);
      for (let i = 0; i < spec.guns; i++) {
        const lx = (i - (spec.guns - 1) / 2) * 4.2;
        block('dark', 1.3, 1.3, 0.3, lx, 6, 3.05);
        b.rod('iron', new THREE.Vector3(...local(lx, 9.3, 0.4)), new THREE.Vector3(...local(lx, 9.3, 4)), 0.34, 0.22, 8);
      }
      for (const lx of [-19, 19]) {
        b.rod('stone', new THREE.Vector3(...local(lx, -8, -2)), new THREE.Vector3(...local(lx, 15, -2)), 6, 4.6, 12);
        b.rod('roof', new THREE.Vector3(...local(lx, 15, -2)), new THREE.Vector3(...local(lx, 20, -2)), 5.4, 0.2, 12);
        for (const wy of [5, 10]) block('glow', 0.8, 1.2, 0.4, lx, wy, 3.1);
      }
      block('wood', 0.3, 12, 0.3, 0, 15, -8);
      block('roof', 5, 3, 0.1, 2.7, 19.4, -8);
    }
    if (isle.kind === 'cave') {
      // A sea cave: a ragged arch of rock around a black mouth on the southern shore.
      const a = 1.4;
      let r = isle.r * 1.4;
      while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < 1) r -= 4;
      const x = isle.x + Math.cos(a) * r;
      const z = isle.z + Math.sin(a) * r;
      const arch: typeof rocks = [];
      for (let i = 0; i <= 14; i++) {
        const t = (i / 14) * Math.PI;
        arch.push({ p: new THREE.Vector3(x + Math.cos(t) * 17 * Math.sin(a), Math.sin(t) * 19, z - Math.cos(t) * 17 * Math.cos(a)), ry: i * 2.1, s: rng.range(6, 9), tilt: rng.range(-0.5, 0.5) });
      }
      scatter(near, rock, rockMat, arch, true);
      const mouth = new THREE.CircleGeometry(15, 24, 0, Math.PI);
      mouth.rotateY(Math.atan2(Math.cos(a), Math.sin(a)));
      mouth.translate(x - Math.cos(a) * 3, -0.5, z - Math.sin(a) * 3);
      b.add('dark', mouth);
    }
    if (isle.kind === 'wreck') {
      for (let i = 0; i < 4; i++) {
        const a = i * 1.7 + 0.4;
        const r = isle.r * rng.range(0.85, 1.25);
        const wreck = buildHull(SHIPS[i % 2 ? 'frigate' : 'brigantine'], shipMats.get(i % 2 ? 'choir' : 'crown'), false);
        wreck.position.set(isle.x + Math.cos(a) * r, rng.range(-1.8, 0.4), isle.z + Math.sin(a) * r);
        wreck.rotation.set(rng.range(-0.25, 0.25), rng.range(0, 6.3), rng.range(0.25, 0.75) * (i % 2 ? 1 : -1));
        near.add(wreck);
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, 22, 10), driftMat);
        mast.position.copy(wreck.position).y += 8;
        mast.rotation.set(rng.range(-0.5, 0.5), 0, rng.range(0.3, 0.8));
        near.add(mast);
      }
    }
    near.add(b.build(mats));
    lod.addLevel(near, 0);
    lod.addLevel(far, isle.r + 1500);
    group.add(lod);
  }

  // Sea stacks between the islands give the horizon depth.
  const rng = new Rng(404);
  const stacks: Place[] = [];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * 6.283 + rng.range(-0.1, 0.1);
    const r = rng.range(6400, 8200);
    stacks.push({ p: new THREE.Vector3(Math.cos(a) * r, -20, Math.sin(a) * r), ry: rng.range(0, 6.3), s: rng.range(90, 300), tilt: 0 });
  }
  scatter(group, rock, terrainMat.clone(), stacks, false);
  const stackMesh = group.children[group.children.length - 1] as THREE.InstancedMesh;
  const stackMat = new THREE.MeshStandardMaterial({ color: 0x2c3a2c, roughness: 1 });
  (stackMesh.material as THREE.Material).dispose();
  stackMesh.material = stackMat;

  const fireMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 3.2, 0.7) });
  const fireGeo = new THREE.IcosahedronGeometry(0.55, 1);
  const fires = flames.map((p) => {
    const m = new THREE.Mesh(fireGeo, fireMat);
    m.position.copy(p);
    group.add(m);
    return m;
  });
  group.traverse((o) => o.layers.set(1));

  return {
    group,
    smokes,
    update(time, night, eye) {
      clock.value = time;
      mats.glow.emissiveIntensity = night * 3;
      for (const f of fineCover) f.group.visible = Math.hypot(eye.x - f.isle.x, eye.z - f.isle.z) < f.isle.r + 380 * Math.min(1.4, 0.6 + density * 0.4);
      fires.forEach((f, i) => {
        f.visible = night > 0.2;
        f.scale.setScalar(lerp(0.7, 1.3, clamp(0.5 + 0.5 * Math.sin(time * 11 + i * 9) * Math.sin(time * 7.3 + i), 0, 1)));
      });
    },
    dispose() {
      group.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      for (const m of [...Object.values(mats), terrainMat, frondMat, leafMat, barkMat, rockMat, stackMat, fireMat, grassMat, vineMat, driftMat, coralMat]) m.dispose();
      for (const t of [...Object.values(stoneMaps), ...Object.values(woodMaps), gmaps.map, gmaps.normalMap, rockMaps.map, rockMaps.normalMap, fronds, leaves, bark.map, bark.normalMap, tiles.map, tiles.normalMap, ropeMap, netMap, grassMap, vineMap]) t.dispose();
    },
  };
}
