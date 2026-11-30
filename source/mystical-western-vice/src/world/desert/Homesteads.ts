import * as THREE from 'three';
import { createWispMaterial } from '../Materials';
import { ANCHORS, SEATS } from '../WorldMap';
import { boardwalk, buildShell, chair, fence, lantern } from './Interiors';
import { glyphPlane, Site, SURFACE, TONE, type BuildContext } from './Kit';
import type { Machines } from './Machines';

const SOIL = 0x4a2e28;

function cow(site: Site, x: number, z: number, yaw: number, hide: number): void {
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  site.box(x, 0.65, z, 0.8, 0.85, 1.9, hide, SURFACE.plain, { rotY: yaw });
  site.box(x + fx * 1.15, 0.95, z + fz * 1.15, 0.45, 0.5, 0.55, hide, SURFACE.plain, { rotY: yaw });
  site.box(x + fx * 1.2, 1.42, z + fz * 1.2, 0.8, 0.07, 0.07, TONE.bone, SURFACE.plain, { rotY: yaw });
  for (const [side, along] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    site.box(x + fz * side * 0.28 + fx * along * 0.7, 0, z - fx * side * 0.28 + fz * along * 0.7, 0.16, 0.66, 0.16, hide, SURFACE.plain, { rotY: yaw });
  }
  site.collider(x, z, 1.7, 1.7, 1.4);
}

function ranch(ctx: BuildContext, parent: THREE.Object3D, machines: Machines): void {
  ctx.clear.addRect(-444, 36, -384, 86);
  const site = new Site(ctx, 'calloway-ranch');
  // House with an east porch; Rosa waits at ANCHORS.rosa.
  site.box(-416, 0, 49, 12, 3.6, 10, TONE.woodLight, SURFACE.wood, { collide: true });
  site.box(-416, 3.6, 49, 12, 0.9, 4.6, TONE.woodLight, SURFACE.wood);
  site.gable(-422, -410, 44, 54, 3.6, 1.9, TONE.wine, SURFACE.wood, true);
  site.block(-422, -410, 44, 54, 'building');
  site.box(-409.97, 0, 49, 0.06, 2.2, 1.1, TONE.dark, SURFACE.wood);
  for (const z of [46, 52]) site.glowBox(-409.96, 1.3, z, 0.05, 1.1, 1.2, TONE.tan, 1.1);
  boardwalk(site, -410, -407, 44, 54, 'E', ANCHORS.rosa.z);
  const porchSeat = SEATS[SEATS.length - 1];
  chair(site, porchSeat.x, porchSeat.z, porchSeat.yaw);
  site.box(-420.5, 3.6, 46, 0.9, 3, 0.9, TONE.stone, SURFACE.stone);
  site.emit('smoke', -420.5, 6.8, 46, 0.5);
  lantern(site, -407.4, 2.6, 46.4);
  // Barn.
  site.box(-394, 0, 72, 12, 5.2, 10, TONE.wine, SURFACE.wood, { collide: true });
  site.box(-394, 5.2, 72, 5, 1.2, 10, TONE.wine, SURFACE.wood);
  site.gable(-400, -388, 67, 77, 5.2, 2.5, TONE.rust, SURFACE.metal, false);
  site.block(-400, -388, 67, 77, 'building');
  site.box(-394, 0, 66.96, 4, 3.6, 0.06, TONE.woodDark, SURFACE.wood);
  for (const tilt of [-0.75, 0.75]) site.box(-394, 1.75, 66.92, 0.14, 4.6, 0.03, TONE.bone, SURFACE.plain, { rotZ: tilt });
  site.glowBox(-394, 4.3, 66.95, 1, 0.8, 0.05, TONE.tan, 0.8);
  for (const [x, y, z] of [[-386.6, 0, 69.5], [-386.6, 0, 71], [-386.6, 0.9, 70.2]]) site.box(x, y, z, 1.4, 0.9, 0.9, TONE.hay, SURFACE.canvas, { collide: y === 0 });
  // Corral with a gate on the east side.
  fence(site, -440, 60, -415, 60);
  fence(site, -440, 82, -415, 82);
  fence(site, -440, 60, -440, 82);
  fence(site, -415, 60, -415, 68);
  fence(site, -415, 72, -415, 82);
  site.box(-413.6, 0.3, 73, 0.08, 0.9, 2.8, TONE.wood, SURFACE.wood, { rotY: 0.9 });
  cow(site, -434, 66, 0.5, TONE.hide);
  cow(site, -430.5, 76.5, 2.1, 0x8a6a5c);
  cow(site, -422, 78, -1, TONE.hide);
  cow(site, -436, 75, 3, 0x3a2622);
  site.box(-438.6, 0, 70, 0.7, 0.5, 2.4, TONE.wood, SURFACE.wood, { collide: true });
  machines.windmill(site, -425, 40, 0);
  site.box(-428, 0, 40, 2, 0.55, 0.8, TONE.wood, SURFACE.wood, { collide: true });
  site.finish(parent);
}

function deadTree(site: Site, x: number, z: number, s: number): void {
  const bark = 0x3a2a27;
  site.cyl(x, 0, z, 0.1 * s, 0.24 * s, 3.2 * s, bark, SURFACE.wood, { seg: 6, collide: true });
  site.cyl(x + 0.5 * s, 2.0 * s, z, 0.04 * s, 0.1 * s, 1.8 * s, bark, SURFACE.wood, { seg: 5, rotZ: -0.8 });
  site.cyl(x - 0.45 * s, 1.7 * s, z + 0.1 * s, 0.04 * s, 0.09 * s, 1.5 * s, bark, SURFACE.wood, { seg: 5, rotZ: 0.9 });
  site.cyl(x, 2.9 * s, z - 0.3 * s, 0.03 * s, 0.08 * s, 1.4 * s, bark, SURFACE.wood, { seg: 5, rotX: -0.5 });
}

function grave(site: Site, x: number, z: number, kind: number, lean: number): void {
  if (kind === 0) {
    site.box(x, 0, z, 0.7, 0.9, 0.16, TONE.stone, SURFACE.stone, { rotZ: lean });
    site.cyl(x, 0.9, z, 0.35, 0.35, 0.16, TONE.stone, SURFACE.stone, { rotX: Math.PI / 2, rotZ: lean, seg: 10 });
  } else if (kind === 1) {
    site.box(x, 0, z, 0.14, 1.4, 0.14, TONE.woodDark, SURFACE.wood, { rotZ: lean });
    site.box(x, 0.9, z, 0.8, 0.14, 0.14, TONE.woodDark, SURFACE.wood, { rotZ: lean });
  } else {
    site.box(x, 0, z, 0.6, 0.3, 0.6, TONE.stoneDark, SURFACE.stone);
    site.cyl(x, 0.3, z, 0.12, 0.26, 1.5, TONE.stone, SURFACE.stone, { seg: 4, rotY: Math.PI / 4 });
  }
  site.box(x, 0.02, z + 1.2, 0.9, 0.08, 1.9, SOIL, SURFACE.stone);
  site.collider(x, z, 0.8, 0.4, 1.0);
}

function graveyard(ctx: BuildContext, site: Site): void {
  const keep = [ANCHORS.relicA, ANCHORS.relicB, ANCHORS.relicC, ANCHORS.chapelDoorOutside];
  for (let gx = -464; gx <= -422; gx += 4.4) {
    for (let gz = -170; gz <= -148; gz += 5.5) {
      const x = gx + (ctx.rng() - 0.5), z = gz + (ctx.rng() - 0.5);
      const kind = Math.floor(ctx.rng() * 3);
      const lean = (ctx.rng() - 0.5) * 0.3;
      if (Math.abs(x + 441) < 4.6) continue;
      if (keep.some((k) => Math.hypot(x - k.x, z + 0.6 - k.z) < 3.4)) continue;
      grave(site, x, z, kind, lean);
    }
  }
  // Each relic lies beside a freshly disturbed grave.
  for (const r of [ANCHORS.relicA, ANCHORS.relicB, ANCHORS.relicC]) {
    site.box(r.x, 0.012, r.z + 2, 1.0, 0.02, 2.0, 0x0a0505);
    site.sphere(r.x + 1.5, 0.05, r.z + 2, 0.9, SOIL, SURFACE.stone, 0.45);
    site.box(r.x - 0.9, 0, r.z + 2.6, 0.06, 1.3, 0.06, TONE.woodDark, SURFACE.wood, { rotZ: 0.5 });
  }
  deadTree(site, -467, -175, 1.2);
  deadTree(site, -419, -150, 1);
  deadTree(site, -431, -176, 1.4);
  deadTree(site, -452, -145, 0.9);
  // Leaning iron gate over the path in.
  for (const x of [-444.6, -437.4]) site.box(x, 0, -144.5, 0.3, 3.6, 0.3, TONE.iron, SURFACE.metal, { collide: true });
  site.box(-441, 3.5, -144.5, 7.6, 0.14, 0.14, TONE.iron, SURFACE.metal, { rotZ: 0.06 });
  site.sign('HOLLOW REST', -441, 4.3, -144.5, 0, 5.4, 1.1, TONE.bone, 'flicker', undefined, false);
}

function wisps(ctx: BuildContext): THREE.Points {
  const count = 16;
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = -464 + ctx.rng() * 42;
    pos[i * 3 + 1] = 0.8 + ctx.rng() * 1.5;
    pos[i * 3 + 2] = -171 + ctx.rng() * 24;
    seed[i] = ctx.rng();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.computeBoundingSphere();
  geo.boundingSphere!.radius += 3;
  const points = new THREE.Points(geo, createWispMaterial());
  points.renderOrder = 4;
  return points;
}

function hollowRest(ctx: BuildContext, parent: THREE.Object3D): void {
  ctx.clear.addRect(-470, -196, -416, -142);
  const site = new Site(ctx, 'hollow-rest');
  buildShell(site, 'chapel', { wall: TONE.plaster, kind: SURFACE.adobe, floor: TONE.wood, roof: TONE.woodDark, lightColor: 0xffb27a });
  site.gable(-446, -436, -192, -178, 4.45, 2.6, TONE.wine, SURFACE.wood, false);
  site.box(-441, 4.45, -178.2, 7, 1.2, 0.4, TONE.plaster, SURFACE.adobe);
  site.box(-441, 5.65, -178.2, 3.4, 1.2, 0.4, TONE.plaster, SURFACE.adobe);
  // Bell cote and cross above the door.
  for (const x of [-441.7, -440.3]) site.box(x, 6.85, -178.2, 0.2, 1.4, 0.3, TONE.plaster, SURFACE.adobe);
  site.box(-441, 8.25, -178.2, 1.9, 0.2, 0.4, TONE.plaster, SURFACE.adobe);
  site.cyl(-441, 7.2, -178.2, 0.16, 0.38, 0.6, TONE.rust, SURFACE.metal, { seg: 10 });
  site.box(-441, 8.45, -178.2, 0.12, 1.2, 0.12, TONE.woodDark, SURFACE.wood);
  site.box(-441, 9.1, -178.2, 0.7, 0.12, 0.12, TONE.woodDark, SURFACE.wood);
  for (const z of [-181.6, -183.6, -185.6]) {
    for (const x of [-444.1, -437.9]) {
      site.box(x, 0, z, 2.6, 0.45, 0.5, TONE.wood, SURFACE.wood, { collide: true });
      site.box(x, 0.45, z + 0.22, 2.6, 0.5, 0.06, TONE.wood, SURFACE.wood);
    }
  }
  // Altar behind the preacher, with candles and the carved moon on the wall.
  site.box(-441, 0, -191, 2.4, 1.0, 0.8, TONE.stone, SURFACE.stone, { collide: true });
  site.box(-441, 1.0, -191, 2.6, 0.04, 0.9, TONE.wine, SURFACE.canvas);
  for (const x of [-441.9, -441.5, -440.5, -440.1]) {
    site.cyl(x, 1.04, -191, 0.04, 0.05, 0.3, TONE.bone);
    site.glowSphere(x, 1.4, -191, 0.05, 0xffb27a, 2.6);
  }
  site.add(glyphPlane('moon', -441, 2.8, -191.55, 0, 1.6, ctx.layout, 0.7));
  site.light(-441, 1.7, -190.4, 0xffa868, 14, 10, false, 0.4);
  lantern(site, -438.6, 2.6, -177.6);
  graveyard(ctx, site);
  site.add(wisps(ctx));
  site.light(-441, 3, -160, 0xd9cfc4, 10, 30, true, 0.2);
  site.finish(parent);
}

/** Calloway Ranch and the Hollow Rest chapel with its graveyard. */
export function buildHomesteads(ctx: BuildContext, parent: THREE.Object3D, machines: Machines): void {
  ranch(ctx, parent, machines);
  hollowRest(ctx, parent);
}
