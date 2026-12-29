/** Islands and everything on them: terrain, jungle, rock, towns, forts, wrecks and the cave. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PORTS } from '../sim/economy.ts';
import { Rng, clamp, fbm, lerp, smooth } from '../sim/math.ts';
import { SHIPS } from '../sim/ships.ts';
import { FORTS, ISLANDS, fortPosition, islandHeight } from '../sim/world.ts';
import type { Island } from '../sim/world.ts';
import { Builder, buildHull } from './ship-model.ts';
import type { ShipMaterials } from './ship-model.ts';
import { frondTexture, ground, leafTexture, stone } from './textures.ts';

type Key = 'stone' | 'wood' | 'roof' | 'plaster' | 'glow' | 'iron' | 'dark';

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

function palmGeometry(): { trunk: THREE.BufferGeometry; crown: THREE.BufferGeometry } {
  const trunk = new THREE.CylinderGeometry(0.2, 0.38, 9, 7, 8);
  trunk.translate(0, 4.5, 0);
  const pos = trunk.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / 9;
    pos.setX(i, pos.getX(i) * (1 + 0.14 * Math.sin(pos.getY(i) * 7)) + t * t * 1.8);
  }
  trunk.computeVertexNormals();
  const fronds: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 9; k++) {
    const f = new THREE.PlaneGeometry(6, 2.2, 8, 2);
    f.translate(3, 0, 0);
    f.rotateX(-Math.PI / 2);
    const p = f.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const t = p.getX(i) / 6;
      p.setY(i, 1.7 * t - 3.4 * t * t + Math.abs(p.getZ(i)) * -0.3);
    }
    f.rotateY((k / 9) * Math.PI * 2 + (k % 2) * 0.2);
    f.translate(1.8, 8.9 + (k % 3) * 0.25, 0);
    f.computeVertexNormals();
    fronds.push(f);
  }
  const crown = mergeGeometries(fronds, false)!;
  for (const f of fronds) f.dispose();
  return { trunk, crown };
}

/** A broadleaf canopy: leaf cards scattered through an ellipsoid. */
function canopyGeometry(seed: number, count: number, spread: number, base: number, lift: number): THREE.BufferGeometry {
  const rng = new Rng(seed);
  const cards: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const size = rng.range(2.6, 4.6);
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

function rockGeometry(seed: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, 3);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = 0.62 + fbm(v.x * 2.2 + seed, (v.z + v.y * 1.3) * 2.2, 3) * 0.85;
    v.multiplyScalar(n);
    pos.setXYZ(i, v.x, v.y * 0.75, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export interface Islands {
  group: THREE.Group;
  /** Treasure markers and campfire flames are refreshed each frame. */
  update(time: number, night: number): void;
  dispose(): void;
}

export function buildIslands(shipMats: ShipMaterials, density: number): Islands {
  const group = new THREE.Group();
  const stoneMaps = stone(2);
  const gmaps = ground(8);
  const terrainMat = new THREE.MeshStandardMaterial({ map: gmaps.map, normalMap: gmaps.normalMap, roughness: 0.96, vertexColors: true });
  const mats: Record<Key, THREE.MeshStandardMaterial> = {
    stone: new THREE.MeshStandardMaterial({ ...stoneMaps, vertexColors: true, roughness: 1 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x6b4c33, roughness: 0.9, vertexColors: true }),
    roof: new THREE.MeshStandardMaterial({ color: 0x8a3f2a, roughness: 0.85, vertexColors: true, normalMap: stoneMaps.normalMap }),
    plaster: new THREE.MeshStandardMaterial({ color: 0xc2b191, roughness: 0.92, vertexColors: true, normalMap: stoneMaps.normalMap }),
    glow: new THREE.MeshStandardMaterial({ color: 0x241708, emissive: 0xffa040, emissiveIntensity: 0, vertexColors: true }),
    iron: new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.5, metalness: 0.8, vertexColors: true }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050403, roughness: 1, vertexColors: true }),
  };
  const fronds = frondTexture();
  const leaves = leafTexture();
  const frondMat = new THREE.MeshStandardMaterial({ map: fronds, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.8 });
  const leafMat = new THREE.MeshStandardMaterial({ map: leaves, alphaTest: 0.4, roughness: 0.85, shadowSide: THREE.DoubleSide });
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x6e5a40, roughness: 0.95 });
  const rockMat = new THREE.MeshStandardMaterial({ map: stoneMaps.map, normalMap: stoneMaps.normalMap, color: 0xb0a89c, roughness: 0.95 });
  const palm = palmGeometry();
  const canopy = canopyGeometry(5, 22, 3.1, 3.9, 4.4);
  const tall = canopyGeometry(9, 20, 2.3, 4.2, 6.2);
  const bush = canopyGeometry(13, 9, 2.2, 0.3, 1.9);
  const bole = new THREE.CylinderGeometry(0.22, 0.4, 6, 6);
  bole.translate(0, 3, 0);
  const trunk = new THREE.CylinderGeometry(0.2, 0.46, 8.5, 6);
  trunk.translate(0, 4.25, 0);
  const rock = rockGeometry(3);
  const flames: THREE.Vector3[] = [];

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
    b.box('wood', 1.1, 2.1, 0.12, dx, y + 1.05, dz, ry, 0.7);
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

  const dock = (b: Builder<Key>, isle: Island, x: number, z: number): void => {
    const a = Math.atan2(z - isle.z, x - isle.x);
    let r = isle.r * 1.5;
    while (r > 0 && islandHeight(isle, isle.x + Math.cos(a) * r, isle.z + Math.sin(a) * r) < 1.6) r -= 2;
    const end = Math.hypot(x - isle.x, z - isle.z) - 22;
    const yaw = Math.atan2(Math.cos(a), Math.sin(a));
    for (let d = r - 4; d < end; d += 3) {
      const px = isle.x + Math.cos(a) * d;
      const pz = isle.z + Math.sin(a) * d;
      b.box('wood', 6, 0.3, 3.05, px, 2.1, pz, yaw, 0.85 + ((d * 7) % 3) * 0.12);
      for (const side of [-2.7, 2.7]) {
        const sx = px - Math.sin(a) * side;
        const sz = pz + Math.cos(a) * side;
        b.box('wood', 0.5, 9, 0.5, sx, -1.7, sz, yaw, 0.55);
      }
      if (Math.round(d) % 12 < 3) {
        b.box('wood', 1.1, 1.1, 1.1, px - Math.sin(a) * 1.8, 2.8, pz + Math.cos(a) * 1.8, yaw + 0.3, 1.1);
        b.box('glow', 0.35, 0.5, 0.35, px + Math.sin(a) * 2.5, 3.9, pz - Math.cos(a) * 2.5);
        b.box('wood', 0.15, 1.6, 0.15, px + Math.sin(a) * 2.5, 2.9, pz - Math.cos(a) * 2.5);
      }
    }
  };

  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  const scatter = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, places: { p: THREE.Vector3; ry: number; s: number; tilt: number }[], shadows: boolean, foliage = false): void => {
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
      }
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
    const palms: { p: THREE.Vector3; ry: number; s: number; tilt: number }[] = [];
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
    scatter(near, palm.trunk, barkMat, palms, true);
    scatter(near, palm.crown, frondMat, palms, true, true);
    scatter(near, bole, barkMat, trees, false);
    scatter(near, canopy, leafMat, trees, true, true);
    scatter(near, trunk, barkMat, giants, false);
    scatter(near, tall, leafMat, giants, true, true);
    scatter(near, bush, leafMat, scrub, false, true);
    scatter(near, rock, rockMat, rocks, true);
    scatter(far, canopy, leafMat, trees.filter((_, i) => i % 3 === 0).map((t) => ({ ...t, s: t.s * 1.7 })), false, true);
    scatter(far, tall, leafMat, giants.filter((_, i) => i % 2 === 0).map((t) => ({ ...t, s: t.s * 1.5 })), false, true);
    scatter(far, rock, rockMat, rocks.filter((q) => q.s > 4), false);

    const b = new Builder<Key>();
    const port = PORTS.find((p) => p.islandId === isle.id);
    if (port) {
      const toward = Math.atan2(port.z - isle.z, port.x - isle.x);
      settlement(b, isle, rng, 14, false, toward);
      dock(b, isle, port.x, port.z);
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
    }
    if (isle.kind === 'ruins') settlement(b, isle, rng, 16, true, 1.6);
    if (isle.kind === 'hideout') {
      settlement(b, isle, rng, 9, false, 0.7);
      for (let i = 0; i < 4; i++) {
        const p = site(isle, rng, 2, 14);
        if (p) flames.push(p.setY(p.y + 0.8));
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
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, 22, 7), barkMat);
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
  const stacks = [] as { p: THREE.Vector3; ry: number; s: number; tilt: number }[];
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
    update(time, night) {
      mats.glow.emissiveIntensity = night * 3;
      fires.forEach((f, i) => {
        f.visible = night > 0.2;
        f.scale.setScalar(lerp(0.7, 1.3, clamp(0.5 + 0.5 * Math.sin(time * 11 + i * 9) * Math.sin(time * 7.3 + i), 0, 1)));
      });
    },
    dispose() {
      group.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      for (const m of [...Object.values(mats), terrainMat, frondMat, leafMat, barkMat, rockMat, stackMat, fireMat]) m.dispose();
      for (const t of [...Object.values(stoneMaps), gmaps.map, gmaps.normalMap, fronds, leaves]) t.dispose();
    },
  };
}
