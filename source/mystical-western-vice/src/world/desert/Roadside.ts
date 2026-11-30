import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildCarModel } from '../../vehicles/CarModel';
import { staticBatch } from '../batch';
import { RAIL } from '../WorldMap';
import { fence } from './Interiors';
import { Site, SURFACE, TONE, type BuildContext } from './Kit';

function railLine(ctx: BuildContext, parent: THREE.Object3D): void {
  const site = new Site(ctx, 'rail');
  const length = RAIL.maxZ - RAIL.minZ;
  for (const ox of [-0.75, 0.75]) site.box(RAIL.x + ox, 0.1, 0, 0.1, 0.14, length, TONE.iron, SURFACE.plain);
  for (let z = RAIL.minZ + 0.6; z < RAIL.maxZ; z += 1.3) {
    if (RAIL.crossings.some((c) => Math.abs(z - c) < 5.2)) continue;
    site.box(RAIL.x, 0, z, 2.6, 0.12, 0.3, TONE.woodDark, SURFACE.wood);
  }
  // Tunnel portals where the line enters the boundary cliffs.
  for (const side of [-1, 1]) {
    const z = side * 241.5;
    for (const ox of [-4.6, 4.6]) site.box(RAIL.x + ox, 0, z, 1.4, 7, 2.2, TONE.stone, SURFACE.stone, { collide: true });
    site.box(RAIL.x, 6.2, z, 10.6, 1.6, 2.2, TONE.stone, SURFACE.stone);
    site.box(RAIL.x, 7.8, z, 11.4, 0.4, 2.6, TONE.stoneDark, SURFACE.stone);
    site.box(RAIL.x, 0, z + side * 1.6, 7.8, 6.2, 1.2, 0x050303);
  }
  site.finish(parent, 0.12, false);
}

function crossings(ctx: BuildContext, parent: THREE.Object3D): void {
  const site = new Site(ctx, 'crossings');
  const lampGeo = new THREE.SphereGeometry(0.17, 10, 8);
  for (const cz of RAIL.crossings) {
    const posts: Array<[number, number]> = [[RAIL.x + 4, cz + 6.4], [RAIL.x - 4, cz - 6.4]];
    const lampA: THREE.BufferGeometry[] = [];
    const lampB: THREE.BufferGeometry[] = [];
    for (const [x, z] of posts) {
      site.box(x, 0, z, 0.16, 3.7, 0.16, TONE.iron, SURFACE.metal);
      site.collider(x, z, 0.3, 0.3, 3.7);
      for (const tilt of [-Math.PI / 4, Math.PI / 4]) site.box(x, 2.55, z, 0.06, 1.5, 0.18, TONE.bone, SURFACE.plain, { rotX: tilt });
      site.box(x, 2.25, z, 0.1, 0.12, 1.0, TONE.iron);
      site.box(x, 1.3, z, 0.08, 0.5, 0.7, TONE.dark);
      // Raised gate arm.
      site.box(x, 1.0, z + (z > cz ? -0.3 : 0.3), 0.1, 4.4, 0.1, TONE.bone);
      site.box(x, 4.6, z + (z > cz ? -0.3 : 0.3), 0.12, 0.8, 0.12, TONE.ember);
      lampA.push(lampGeo.clone().translate(x, 2.31, z - 0.4));
      lampB.push(lampGeo.clone().translate(x, 2.31, z + 0.4));
    }
    const lamps: [THREE.MeshBasicMaterial, THREE.MeshBasicMaterial] = [
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.01, 0.02), toneMapped: false }),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.01, 0.02), toneMapped: false }),
    ];
    site.add(new THREE.Mesh(mergeGeometries(lampA)!, lamps[0]));
    site.add(new THREE.Mesh(mergeGeometries(lampB)!, lamps[1]));
    ctx.layout.crossings.push({ x: RAIL.x, z: cz, lamps });
  }
  lampGeo.dispose();
  site.finish(parent);
}

/** Basin Crossing halt: a plank platform, shelter and water tank beside Route 19. */
function halt(ctx: BuildContext, parent: THREE.Object3D): void {
  ctx.clear.addRect(-223, 6, -211, 33);
  const site = new Site(ctx, 'basin-crossing');
  site.box(-220, 0, 15, 3.2, 0.4, 14, TONE.woodLight, SURFACE.wood, { collide: true });
  for (const z of [11, 19]) site.box(-218.8, 0.4, z, 0.16, 2.6, 0.16, TONE.woodDark, SURFACE.wood);
  site.box(-219.4, 3.0, 15, 2.4, 0.1, 9.4, TONE.rust, SURFACE.metal);
  site.box(-218.9, 0.4, 15, 0.5, 0.42, 3, TONE.wood, SURFACE.wood);
  site.sign('BASIN CROSSING', -218.7, 2.4, 15, -Math.PI / 2, 4.6, 0.9, TONE.bone, 'steady');
  for (const [ox, oz] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) site.box(-216.5 + ox, 0, 28 + oz, 0.24, 5, 0.24, TONE.woodDark, SURFACE.wood);
  site.box(-216.5, 5, 28, 3.6, 0.18, 3.6, TONE.woodDark, SURFACE.wood);
  site.cyl(-216.5, 5.18, 28, 1.9, 1.9, 2.8, TONE.wood, SURFACE.wood, { seg: 12 });
  site.cyl(-216.5, 7.98, 28, 0.1, 2.1, 0.9, TONE.rust, SURFACE.metal, { seg: 12 });
  site.box(-219, 5.6, 28, 3.4, 0.14, 0.14, TONE.iron, SURFACE.metal, { rotZ: -0.25 });
  site.collider(-216.5, 28, 3.2, 3.2, 5);
  site.block(-218.4, -214.6, 26.1, 29.9, 'structure');
  site.light(-219.4, 2.7, 15, 0xffb27a, 14, 12, true, 0.3);
  site.glowBox(-219.4, 2.72, 15, 0.2, 0.24, 0.2, 0xffb27a, 2.2);
  site.finish(parent);
}

function telegraph(site: Site): void {
  const skip = (x: number) => x > -346 && x < -284;
  let prev: number | null = null;
  for (let x = -140; x >= -494; x -= 30) {
    if (skip(x) || Math.abs(x - RAIL.x) < 6) {
      prev = null;
      continue;
    }
    site.box(x, 0, -7.6, 0.2, 7, 0.2, TONE.woodDark, SURFACE.wood);
    site.box(x, 6.3, -7.6, 0.12, 0.12, 1.8, TONE.woodDark, SURFACE.wood);
    site.collider(x, -7.6, 0.35, 0.35, 7);
    if (prev !== null) {
      const mid = (prev + x) / 2, half = (prev - x) / 2;
      const droop = Math.atan2(0.5, half);
      const len = Math.hypot(half, 0.5);
      for (const oz of [-0.75, 0.75]) {
        site.box(mid + half / 2, 6.13, -7.6 + oz, len, 0.025, 0.025, TONE.dark, SURFACE.plain, { rotZ: droop });
        site.box(mid - half / 2, 6.13, -7.6 + oz, len, 0.025, 0.025, TONE.dark, SURFACE.plain, { rotZ: -droop });
      }
    }
    prev = x;
  }
}

function billboard(site: Site, x: number, z: number, rotY: number, text: string, sub: string, color: number, mode: 'steady' | 'pulse' | 'flicker'): void {
  const nx = Math.sin(rotY), nz = Math.cos(rotY);
  for (const off of [-2.6, 2.6]) {
    const px = x + nz * off, pz = z - nx * off;
    site.box(px, 0, pz, 0.24, 5.2, 0.24, TONE.woodDark, SURFACE.wood);
    site.collider(px, pz, 0.4, 0.4, 5.2);
  }
  site.sign(text, x + nx * 0.14, 5, z + nz * 0.14, rotY, 7.4, 2.8, color, mode, sub);
  site.ctx.clear.addPoint(x, z, 4);
}

function stories(ctx: BuildContext, site: Site, parent: THREE.Object3D): void {
  // Abandoned wagon, one wheel gone, its load spilled.
  site.box(-468, 0.55, 28, 3.2, 0.7, 1.5, TONE.wood, SURFACE.wood, { rotZ: 0.14, rotY: 0.5 });
  for (const [ox, oz] of [[-1.3, -0.5], [0.4, -1.4], [0.5, 1.1]]) site.cyl(-468 + ox, 0.55, 28 + oz, 0.6, 0.6, 0.1, TONE.woodDark, SURFACE.wood, { rotX: Math.PI / 2, rotY: 0.5, seg: 12 });
  site.cyl(-465.4, 0.05, 30.4, 0.6, 0.6, 0.1, TONE.woodDark, SURFACE.wood, { seg: 12 });
  site.box(-470.6, 0, 30, 0.8, 0.8, 0.8, TONE.woodLight, SURFACE.wood, { rotY: 0.7, collide: true });
  site.sphere(-469.4, 0.25, 31.2, 0.4, TONE.canvas, SURFACE.canvas, 0.7);
  site.collider(-468, 28, 3.2, 2.4, 1.3);
  ctx.clear.addPoint(-468, 29, 5);

  // Burned-out car on the north loop shoulder, still smouldering.
  const wreck = buildCarModel('sedan', 0x0b0606, 0, false);
  wreck.headMat.color.setScalar(0.01);
  wreck.tailMat.color.setScalar(0.01);
  wreck.group.position.set(-380, -0.12, -109.5);
  wreck.group.rotation.set(0.05, 0.4, 0.09);
  const holder = new THREE.Group();
  holder.add(wreck.group);
  staticBatch(holder);
  parent.add(holder);
  ctx.world.addCentered(-380, -109.5, 4.4, 2.6, 1.4);
  site.emit('smoke', -379.4, 1.1, -109.2, 0.6);
  site.cyl(-380, 0.012, -109.5, 3.2, 3.2, 0.012, 0x140c0c, SURFACE.plain, { seg: 14 });
  ctx.clear.addPoint(-380, -109.5, 5);

  // Trackside shrine by the north crossing: crosses, candles, a hat nobody came back for.
  const sx = RAIL.x + 7, sz = -108.6;
  for (const [ox, h] of [[-0.8, 1.2], [0, 1.6], [0.9, 1.0]]) {
    site.box(sx + ox, 0, sz, 0.1, h, 0.1, TONE.bone, SURFACE.wood);
    site.box(sx + ox, h * 0.68, sz, 0.55, 0.1, 0.1, TONE.bone, SURFACE.wood);
  }
  for (const [ox, oz] of [[-0.5, 0.5], [0.2, 0.6], [0.7, 0.45], [-0.1, 0.9]]) {
    site.cyl(sx + ox, 0, sz + oz, 0.05, 0.06, 0.2, TONE.bone);
    site.glowSphere(sx + ox, 0.26, sz + oz, 0.05, 0xffb27a, 2.6);
  }
  site.cyl(sx + 0.5, 0, sz + 1.1, 0.34, 0.36, 0.04, TONE.hide, SURFACE.plain, { seg: 12 });
  site.cyl(sx + 0.5, 0.04, sz + 1.1, 0.16, 0.18, 0.16, TONE.hide, SURFACE.plain, { seg: 10 });
  site.light(sx, 0.7, sz + 0.6, 0xffa868, 9, 9, true, 0.5);
  site.emit('embers', sx, 0.3, sz + 0.6, 0.25);
  ctx.clear.addPoint(sx, sz, 3.5);
}

function roadFurniture(ctx: BuildContext, site: Site): void {
  for (let x = -160, mile = 1; x >= -480; x -= 64, mile++) {
    if ((x > -346 && x < -284) || Math.abs(x - RAIL.x) < 6) continue;
    site.box(x, 0, 6.6, 0.3, 0.8, 0.14, TONE.bone, SURFACE.stone);
    site.box(x, 0.8, 6.6, 0.3, 0.12, 0.14, mile % 2 ? TONE.ember : TONE.wine);
  }
  // Cattle guard where Calloway Drive leaves Route 19.
  for (let i = 0; i < 9; i++) site.box(-404, 0.02, 6 + i * 0.32, 5.6, 0.05, 0.12, TONE.iron, SURFACE.metal);
  fence(site, -480, 8.4, -408, 8.4, 1.15);
  fence(site, -400, 8.4, -366, 8.4, 1.15);
  fence(site, -400.4, 9, -400.4, 50, 1.15);
  fence(site, -470, -8.6, -400, -8.6, 1.15, false);
  billboard(site, -262, 10, Math.PI / 2, 'DUSTWATER 1 MILE', 'SALOON · GUNSMITH · NO QUESTIONS', TONE.tan, 'steady');
  billboard(site, -138.5, -62, Math.PI / 2, 'CALLOWAY BEEF', 'THE LAST HONEST HERD', TONE.bone, 'steady');
  billboard(site, -380, 108.5, Math.PI, 'BLACKWATER OIL', 'PROGRESS FOR SOMEBODY', TONE.ember, 'pulse');
  billboard(site, -307.5, -122, 0, 'TURN BACK', 'THE RED HAND IS WATCHING', TONE.red, 'flicker');
  ctx.clear.addRect(-482, 7.4, -364, 9.4);
}

/** Freight line, crossings, telegraph, billboards and the small roadside stories. */
export function buildRoadside(ctx: BuildContext, parent: THREE.Object3D): void {
  railLine(ctx, parent);
  crossings(ctx, parent);
  halt(ctx, parent);
  const site = new Site(ctx, 'roadside');
  telegraph(site);
  roadFurniture(ctx, site);
  stories(ctx, site, parent);
  site.finish(parent, 0.12, false);
}
