import * as THREE from 'three';
import { ANCHORS } from '../WorldMap';
import { barrel, crate, fence, lantern } from './Interiors';
import { compose, glyphPlane, Site, SURFACE, TONE, type BuildContext } from './Kit';
import type { Machines } from './Machines';

const TENT = 0xb9a394;

/** Closed A-frame tent, ridge along its yaw direction. */
function tent(site: Site, x: number, z: number, yaw: number): void {
  const tilt = 0.95, slope = 2.1;
  const rx = Math.cos(yaw), rz = -Math.sin(yaw);
  for (const side of [-1, 1]) {
    site.box(x + rx * side * 0.61, 0.855 - 0.03, z + rz * side * 0.61, slope, 0.06, 3.2, TENT, SURFACE.canvas, { rotY: yaw, rotZ: -side * tilt });
  }
  site.box(x, 0, z, 0.08, 1.72, 3.3, TONE.woodDark, SURFACE.wood, { rotY: yaw });
  site.collider(x, z, 3, 3.2, 1.7);
}

function barricade(site: Site, x: number, z: number, yaw: number): void {
  site.box(x, 0, z, 2.8, 1.1, 0.5, TONE.wood, SURFACE.wood, { rotY: yaw, collide: true });
  site.box(x, 1.1, z, 2.8, 0.14, 0.2, TONE.woodDark, SURFACE.wood, { rotY: yaw });
  for (const off of [-1, 0, 1]) {
    site.box(x + Math.cos(yaw) * off, 0.5, z - Math.sin(yaw) * off, 0.1, 1.3, 0.1, TONE.woodDark, SURFACE.wood, { rotY: yaw, rotX: 0.6 });
  }
}

function palisade(site: Site, x0: number, x1: number, z: number): void {
  for (let x = x0; x <= x1; x += 0.5) {
    const h = 2.8 + site.ctx.rng() * 0.6;
    site.cyl(x, 0, z + (site.ctx.rng() - 0.5) * 0.1, 0.2, 0.23, h, TONE.wood, SURFACE.wood, { seg: 6 });
    site.cyl(x, h, z, 0.02, 0.2, 0.4, TONE.woodDark, SURFACE.wood, { seg: 6 });
  }
  site.collider((x0 + x1) / 2, z, x1 - x0 + 0.5, 0.5, 3);
}

function scorpionGulch(ctx: BuildContext, parent: THREE.Object3D): void {
  ctx.clear.addRect(-336, -228, -274, -176);
  const site = new Site(ctx, 'scorpion-gulch');
  tent(site, -310.5, -200.5, 0.4);
  tent(site, -290, -205, -0.5);
  tent(site, -293, -212, 0.2);
  tent(site, -311, -211, -0.3);
  // The lieutenant's open pavilion behind ANCHORS.gulchBoss.
  for (const [x, z] of [[-303.6, -217.4], [-296.4, -217.4], [-303.6, -223.6], [-296.4, -223.6]]) site.box(x, 0, z, 0.14, 2.6, 0.14, TONE.woodDark, SURFACE.wood);
  site.gable(-304, -296, -224, -217, 2.6, 1.2, TONE.wine, SURFACE.canvas, true);
  site.box(-300, 0, -223.9, 8, 2.6, 0.08, TONE.wine, SURFACE.canvas, { collide: true });
  site.box(-300, 0, -222.2, 2, 0.8, 0.9, TONE.wood, SURFACE.wood, { collide: true });
  site.box(-300, 0.8, -222.2, 1.2, 0.02, 0.7, TONE.bone);
  site.box(-302.6, 0, -222.6, 1.1, 0.6, 0.7, TONE.woodDark, SURFACE.wood, { collide: true });
  site.add(glyphPlane('hand', -300, 1.7, -223.82, 0, 1.4, ctx.layout));
  crate(site, -305.6, -219.2, 1, 0.2);
  crate(site, -305.4, -220.6, 0.9, -0.3);
  crate(site, -305.5, -219.8, 0.7, 0.5, 1);
  barrel(site, -294.5, -219.4);
  barrel(site, -294.3, -220.6);
  site.sphere(-295.6, 0.25, -221.4, 0.4, TONE.canvas, SURFACE.canvas, 0.7);
  // Campfire at ANCHORS.gulchFire with log seats.
  const f = ANCHORS.gulchFire;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    site.sphere(f.x + Math.cos(a) * 0.7, 0.08, f.z + Math.sin(a) * 0.7, 0.2, TONE.stoneDark, SURFACE.stone, 0.8);
  }
  site.log(f.x, 0.14, f.z, 0.09, 1.0, 0.5, 0x2a1a17);
  site.log(f.x, 0.2, f.z, 0.08, 1.0, 2.1, 0x2a1a17);
  site.glowSphere(f.x, 0.22, f.z, 0.22, 0xff7a3a, 2.4);
  site.log(f.x - 2.5, 0.25, f.z + 0.4, 0.25, 2.2, 0.2, TONE.wood, SURFACE.wood);
  site.log(f.x + 0.6, 0.25, f.z - 2.6, 0.25, 2.2, 1.4, TONE.wood, SURFACE.wood);
  site.emit('fire', f.x, 0.25, f.z, 1);
  site.emit('embers', f.x, 0.6, f.z, 1);
  site.emit('smoke', f.x, 1.4, f.z, 0.8);
  site.light(f.x, 1.1, f.z, 0xff8a4a, 38, 26, false, 0.6);
  barricade(site, -307, -184, 0.1);
  barricade(site, -297, -193.5, 0.3);
  barricade(site, -286, -199, 1.3);
  for (const [x, z] of [[-304.5, -206.5], [-294, -197]]) {
    site.box(x, 0, z, 0.08, 3.2, 0.08, TONE.woodDark, SURFACE.wood);
    site.box(x + 0.48, 1.5, z, 0.9, 1.6, 0.04, TONE.wine, SURFACE.canvas);
  }
  // Watchtower.
  for (const [ox, oz] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) site.box(-281 + ox, 0, -181 + oz, 0.25, 6.6, 0.25, TONE.woodDark, SURFACE.wood);
  site.box(-281, 4.6, -181, 3, 0.15, 3, TONE.wood, SURFACE.wood);
  for (const [ox, oz, w, d] of [[0, -1.45, 3, 0.08], [0, 1.45, 3, 0.08], [-1.45, 0, 0.08, 3], [1.45, 0, 0.08, 3]]) site.box(-281 + ox, 4.75, -181 + oz, w, 0.9, d, TONE.wood, SURFACE.wood);
  site.box(-281, 6.6, -181, 3.6, 0.12, 3.6, TONE.rust, SURFACE.metal);
  site.box(-282.6, 0, -181, 0.5, 4.7, 0.06, TONE.woodDark, SURFACE.wood, { rotZ: 0.12 });
  site.collider(-281, -181, 2.7, 2.7, 6.6);
  site.block(-282.5, -279.5, -182.5, -179.5, 'structure');
  lantern(site, -281, 6.2, -181, 14);
  // Palisade with a gate on the trail; the Red Hand's mark hangs over it.
  palisade(site, -334, -320.5, -181);
  palisade(site, -309.5, -292, -181);
  for (const x of [-320, -310]) site.cyl(x, 0, -181, 0.26, 0.3, 4.8, TONE.woodDark, SURFACE.wood, { seg: 7, collide: true });
  site.box(-315, 4.2, -181, 10.4, 0.22, 0.22, TONE.woodDark, SURFACE.wood);
  site.box(-315, 2.9, -181, 1.5, 1.3, 0.04, TONE.dark, SURFACE.canvas);
  site.add(glyphPlane('hand', -315, 3.55, -180.95, 0, 1.2, ctx.layout));
  site.finish(parent);
}

function blackwater(ctx: BuildContext, parent: THREE.Object3D, machines: Machines): void {
  ctx.clear.addRect(-292, 144, -230, 204);
  const site = new Site(ctx, 'blackwater-field');
  for (const pump of [ANCHORS.pumpA, ANCHORS.pumpB, ANCHORS.pumpC]) {
    machines.pumpjack(site, pump.x, pump.z);
    site.cyl(pump.x + 0.6, 0.012, pump.z - 0.4, 1.6, 1.6, 0.012, 0x120b0b, SURFACE.plain, { seg: 12 });
  }
  // Flare stack: always burning, lights the whole field.
  const flare = ANCHORS.flareStack;
  site.cyl(flare.x, 0, flare.z, 0.3, 0.42, 9, TONE.rust, SURFACE.metal, { collide: true });
  site.box(flare.x, 0, flare.z, 1.4, 0.3, 1.4, TONE.stoneDark, SURFACE.stone);
  site.emit('fire', flare.x, 9.3, flare.z, 2);
  site.emit('smoke', flare.x, 10.6, flare.z, 1.2);
  site.light(flare.x, 9, flare.z, 0xff8a4a, 60, 45, false, 0.5);
  for (const z of [176, 183]) {
    site.cyl(-281, 0, z, 2.4, 2.4, 4, 0xb9a79c, SURFACE.metal, { seg: 14 });
    site.cyl(-281, 4, z, 0.4, 2.4, 0.5, TONE.rust, SURFACE.metal, { seg: 14 });
    site.box(-278.5, 0, z, 0.08, 4.1, 0.5, TONE.iron);
    site.collider(-281, z, 4.3, 4.3, 4);
  }
  site.block(-283.4, -278.6, 173.6, 185.4, 'structure');
  // Field office.
  site.box(-243, 0, 194.5, 6, 3, 5, TONE.wood, SURFACE.wood, { collide: true });
  site.box(-243, 3, 194.5, 6.6, 0.14, 5.6, TONE.rust, SURFACE.metal, { rotX: 0.06 });
  site.box(-244.4, 0, 191.97, 1, 2.1, 0.06, TONE.dark, SURFACE.wood);
  site.glowBox(-241.6, 1.3, 191.97, 1.1, 0.9, 0.05, TONE.tan, 1.1);
  site.block(-246, -240, 192, 197, 'building');
  site.sign('BLACKWATER', -243, 2.55, 191.9, Math.PI, 4, 0.9, TONE.tan, 'steady', 'FIELD OFFICE · KEEP OUT');
  site.light(-243, 2.6, 190.8, 0xffc9a0, 14, 12, true, 0.2);
  // Pipe runs low enough to step over.
  const pipe = (x: number, z: number, w: number, d: number) => site.box(x, 0, z, w, 0.22, d, TONE.rust, SURFACE.metal, { collide: true });
  pipe(-278.6, 167.5, 0.22, 17);
  pipe(-276.8, 159, 3.6, 0.22);
  pipe(-261.3, 180.5, 39.4, 0.22);
  pipe(-241.6, 168.8, 0.22, 23.4);
  pipe(-240.8, 157, 1.6, 0.22);
  pipe(-256.4, 178.75, 0.22, 3.5);
  pipe(-255.7, 177, 1.4, 0.22);
  for (const [x, z, r] of [[-268, 170, 2.2], [-250, 166, 1.6], [-262, 184, 2.6]]) site.cyl(x, 0.012, z, r, r, 0.012, 0x120b0b, SURFACE.plain, { seg: 12 });
  barrel(site, -236, 186);
  barrel(site, -236.9, 186.7);
  barrel(site, -236.1, 187.5);
  fence(site, -290, 146, -266, 146, 1.8);
  fence(site, -254, 146, -232, 146, 1.8);
  fence(site, -290, 202, -232, 202, 1.8);
  fence(site, -290, 146, -290, 202, 1.8);
  fence(site, -232, 146, -232, 168, 1.8);
  fence(site, -232, 176, -232, 202, 1.8);
  for (const x of [-265.8, -254.2]) site.box(x, 0, 146, 0.24, 4.6, 0.24, TONE.iron, SURFACE.metal);
  site.sign('BLACKWATER FIELD', -260, 3.7, 146, Math.PI, 8.4, 1.6, TONE.ember, 'steady', 'PRIVATE · RED HAND SECURITY');
  site.finish(parent);
}

function moonfallHenge(ctx: BuildContext, parent: THREE.Object3D): void {
  ctx.clear.addRect(-464, 172, -436, 200);
  const site = new Site(ctx, 'moonfall-henge');
  const c = ANCHORS.hengeAltar;
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) * Math.PI) / 4;
    const x = c.x + Math.cos(a) * 9, z = c.z + Math.sin(a) * 9;
    const inward = Math.atan2(-Math.cos(a), -Math.sin(a));
    const h = 4.2 + (k % 3) * 0.5;
    site.cyl(x, 0, z, 0.36, 0.62, h, TONE.stone, SURFACE.stone, { seg: 4, rotY: inward - Math.PI / 4, collide: true });
    site.cyl(x, h, z, 0.02, 0.36, 0.6, TONE.stoneDark, SURFACE.stone, { seg: 4, rotY: inward - Math.PI / 4 });
    const gx = x + Math.sin(inward) * 0.42, gz = z + Math.cos(inward) * 0.42;
    site.glowBox(gx, 1.5, gz, 0.08, 1.5, 0.04, TONE.bone, 1.5, inward);
    site.glowBox(gx, 2.5 - (k % 2) * 0.6, gz, 0.4, 0.08, 0.04, TONE.bone, 1.5, inward);
    if (k % 2) site.glowBox(gx, 1.7, gz, 0.26, 0.08, 0.04, TONE.ember, 1.6, inward);
  }
  // Altar slab: low enough to step onto; the carved moon glows on top.
  site.cyl(c.x, 0, c.z, 1.5, 1.7, 0.4, TONE.stoneDark, SURFACE.stone, { seg: 8 });
  site.collider(c.x, c.z, 2.6, 2.6, 0.4);
  site.glowDisc(c.x, 0.43, c.z, 0.9, TONE.bone, 1.4, 0, true);
  for (const r of [4, 6.5, 11.5]) {
    site.mesh(new THREE.RingGeometry(r - 0.12, r + 0.12, 48), compose(c.x, 0.02, c.z, 1, 1, 1, 0, -Math.PI / 2, 0), 0x3a2422, SURFACE.stone);
  }
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    site.box(c.x + Math.cos(a) * 4.1, 0.01, c.z + Math.sin(a) * 4.1, 0.14, 0.02, 4.4, 0x3a2422, SURFACE.stone, { rotY: Math.PI / 2 - a });
  }
  site.block(c.x - 2, c.x + 2, c.z - 2, c.z + 2, 'structure');
  site.light(c.x, 2.5, c.z, 0xd9cfc4, 16, 22, true, 0.15);
  site.finish(parent, 0.3);
}

/** Red Hand camp, the oil field and the standing stones. */
export function buildWilds(ctx: BuildContext, parent: THREE.Object3D, machines: Machines): void {
  scorpionGulch(ctx, parent);
  blackwater(ctx, parent, machines);
  moonfallHenge(ctx, parent);
}
