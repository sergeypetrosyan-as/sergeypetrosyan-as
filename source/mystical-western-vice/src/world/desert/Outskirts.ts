import * as THREE from 'three';
import { buildCarModel } from '../../vehicles/CarModel';
import { staticBatch } from '../batch';
import { createFilmScreenMaterial } from '../Materials';
import { ANCHORS, HANGOUTS, VEHICLE_SPAWNS } from '../WorldMap';
import { boardwalk, buildFacade, buildShell, counter, fence } from './Interiors';
import { Site, SURFACE, TONE, type BuildContext } from './Kit';

const BLUSH = 0xeeb9b9;

function motelRoom(site: Site): void {
  buildShell(site, 'room', { wall: TONE.adobeLight, kind: SURFACE.adobe, floor: TONE.wood, roof: TONE.wine, lightColor: 0xffc9a0 });
  // Bed along the north wall beside ANCHORS.roomBed.
  site.box(-158.4, 0, -27, 2.2, 0.5, 1.0, TONE.woodDark, SURFACE.wood, { collide: true });
  site.box(-158.4, 0.5, -27, 2.1, 0.18, 0.95, TONE.canvas, SURFACE.canvas);
  site.box(-159.2, 0.68, -27, 0.5, 0.12, 0.7, TONE.bone, SURFACE.canvas);
  site.box(-157.9, 0.68, -27, 1.2, 0.04, 0.95, TONE.wine, SURFACE.canvas);
  site.box(-159.52, 0, -27, 0.1, 1.2, 1.0, TONE.wood, SURFACE.wood);
  // Wardrobe at ANCHORS.roomWardrobe (the player stands in front of it).
  site.box(-152, 0, -27.35, 1.6, 2.3, 0.5, TONE.wood, SURFACE.wood, { collide: true });
  site.box(-152, 0.1, -27.09, 0.04, 2.0, 0.02, TONE.dark);
  site.box(-155, 0.035, -24, 3.2, 0.02, 2.2, TONE.wine, SURFACE.canvas);
  site.box(-156.7, 0, -27.25, 0.5, 0.6, 0.5, TONE.woodDark, SURFACE.wood);
  site.glowBox(-156.7, 0.62, -27.25, 0.18, 0.3, 0.18, 0xffc58a, 2.2);
  site.box(-151.3, 0, -21.5, 0.7, 0.72, 0.7, TONE.wood, SURFACE.wood, { collide: true });
  site.box(-151.3, 0.72, -21.5, 0.25, 0.3, 0.2, TONE.iron, SURFACE.metal);
}

function motel(ctx: BuildContext, parent: THREE.Object3D): void {
  ctx.clear.addRect(-212, -34, -142, -6);
  const site = new Site(ctx, 'moonglow');
  motelRoom(site);
  site.box(-180, 0, -24, 40, 4.2, 8, TONE.adobeLight, SURFACE.adobe, { collide: true });
  site.box(-180, 4.2, -24, 40.6, 0.25, 8.6, TONE.wine, SURFACE.wood);
  site.block(-200, -160, -28, -20, 'building');
  for (let i = 0; i < 6; i++) {
    const x = -164 - i * 6;
    site.box(x, 0, -19.97, 1.1, 2.2, 0.06, TONE.wine, SURFACE.wood);
    site.box(x + 0.9, 1.6, -19.96, 0.26, 0.26, 0.03, TONE.bone);
    site.glowBox(x - 2, 1.2, -19.96, 1.2, 1.0, 0.05, i % 3 === 1 ? TONE.tan : TONE.saddle, i % 3 === 1 ? 1.2 : 0.35);
  }
  site.sign('1', -152.6, 2.2, -19.97, 0, 0.6, 0.6, TONE.bone, 'steady', undefined, true);
  boardwalk(site, -200, -150, -20, -18.4, 'S', -155);
  buildFacade(site, -208, -200, -28, -10, { wall: TONE.adobe, kind: SURFACE.adobe, height: 4.6, front: 'E', sign: { text: 'OFFICE', sub: 'RING BELL', color: TONE.tan } });
  for (let x = -196; x <= -164; x += 4) site.box(x, 0.02, -12.5, 0.12, 0.02, 5, TONE.bone);
  // Roadside sign: a crescent over MOONGLOW, readable from both directions on Route 19.
  site.box(-145, 0, -9, 0.4, 9, 0.4, TONE.iron, SURFACE.metal, { collide: true });
  site.sign('MOONGLOW', -144.75, 7.4, -9, Math.PI / 2, 6, 2.4, BLUSH, 'flicker', 'MOTOR INN · VACANCY');
  site.sign('MOONGLOW', -145.25, 7.4, -9, -Math.PI / 2, 6, 2.4, BLUSH, 'steady', 'MOTOR INN · VACANCY');
  site.glowDisc(-145, 10, -9, 0.9, TONE.bone, 1.8, Math.PI / 2);
  site.cyl(-145, 10.07, -8.62, 0.8, 0.8, 0.06, TONE.dark, SURFACE.plain, { rotZ: Math.PI / 2, seg: 20 });
  site.light(-146, 7, -9, BLUSH, 26, 24, true, 0.1);
  // Ice machine and courtyard clutter.
  site.box(-149.2, 0, -21, 1, 1.8, 0.9, TONE.metal, SURFACE.metal, { collide: true });
  site.glowBox(-149.2, 1.1, -20.53, 0.7, 0.4, 0.03, TONE.bone, 1.3);
  for (const x of [-161.5, -199]) {
    site.cyl(x, 0.1, -18.9, 0.3, 0.24, 0.5, TONE.adobe, SURFACE.adobe);
    site.sphere(x, 0.85, -18.9, 0.3, 0x6b5650, SURFACE.plain, 1.2);
  }
  site.box(-190, 0.1, -19.5, 1.6, 0.42, 0.45, TONE.wood, SURFACE.wood);
  site.light(-176, 4.5, -14, 0xffd0b0, 30, 30, true);
  site.finish(parent);
}

function gasStation(ctx: BuildContext, parent: THREE.Object3D): void {
  ctx.clear.addRect(-196, 6, -168, 32);
  const site = new Site(ctx, 'last-drop');
  site.box(-185, 4.6, 13, 14, 0.4, 8, TONE.plaster, SURFACE.metal);
  ctx.world.addBox(-192, 4.6, 9, -178, 5, 17, false);
  for (const z of [8.98, 17.02]) site.glowBox(-185, 4.65, z, 14, 0.14, 0.05, TONE.ember, 1.7);
  for (const x of [-191.4, -178.6]) site.box(x, 0, 13, 0.4, 4.6, 0.4, TONE.metal, SURFACE.metal, { collide: true });
  site.box(-185, 0, 13, 8.4, 0.16, 1.3, TONE.stone, SURFACE.stone);
  for (const pump of [ANCHORS.gasPumpA, ANCHORS.gasPumpB]) {
    site.box(pump.x, 0, pump.z, 0.6, 1.6, 0.5, TONE.wine, SURFACE.metal, { collide: true });
    site.glowBox(pump.x, 1.05, pump.z + 0.26, 0.4, 0.26, 0.02, TONE.bone, 1.2);
    site.glowBox(pump.x, 1.05, pump.z - 0.26, 0.4, 0.26, 0.02, TONE.bone, 1.2);
    site.glowSphere(pump.x, 1.84, pump.z, 0.2, TONE.bone, 1.6);
  }
  // Kiosk: the clerk stands in an alcove behind the service counter.
  site.box(-185, 0, 25.2, 10, 3.4, 3.6, TONE.adobeLight, SURFACE.adobe, { collide: true });
  for (const x of [-189.8, -180.2]) site.box(x, 0, 22.2, 0.4, 3.4, 2.4, TONE.adobeLight, SURFACE.adobe, { collide: true });
  counter(site, -189.6, -180.4, 21, 21.6);
  site.box(-185, 2.6, 21.2, 9.2, 0.8, 0.3, TONE.adobeLight, SURFACE.adobe);
  site.box(-185, 3.4, 24, 10.8, 0.25, 6.8, TONE.rust, SURFACE.metal);
  site.glowBox(-185, 2.2, 23.36, 6, 0.5, 0.04, TONE.tan, 1.1);
  site.block(-190, -180, 21, 27, 'structure');
  site.sign('LAST DROP', -185, 4.5, 20.8, Math.PI, 7, 1.7, TONE.ember, 'pulse', 'FUEL · ICE · LIES');
  site.box(-171, 0, 8, 0.3, 6, 0.3, TONE.iron, SURFACE.metal, { collide: true });
  site.sign('FUEL 19¢', -170.82, 5, 8, Math.PI / 2, 3.6, 1.6, TONE.bone, 'steady', 'LAST PUMPS FOR 40 MILES');
  for (let i = 0; i < 4; i++) site.cyl(-191.4, i * 0.26, 23.2, 0.4, 0.4, 0.25, TONE.dark, SURFACE.plain, { seg: 10 });
  site.collider(-191.4, 23.2, 0.7, 0.7, 1.05);
  site.box(-178.9, 0, 28.3, 1.6, 1.6, 0.9, TONE.metal, SURFACE.metal, { collide: true });
  for (const ox of [-0.4, 0.4]) site.cyl(-178.9 + ox, 1.6, 28.3, 0.2, 0.2, 0.5, TONE.bone);
  for (const [x, z, r] of [[-186.6, 11.2, 0.9], [-181, 15.2, 0.7], [-176, 12, 1.1]]) site.cyl(x, 0.012, z, r, r, 0.012, 0x1a1212, SURFACE.plain, { seg: 12 });
  site.light(-185, 4.1, 13, 0xffe2c0, 34, 22, true);
  site.light(-185, 2.5, 22.3, 0xffc9a0, 14, 10, false, 0.05);
  site.finish(parent);
}

function speakerPostAllowed(x: number, z: number, cars: ReadonlyArray<[number, number]>): boolean {
  if (x > -176 && Math.abs(z - 62) < 4.5) return false;
  for (const h of HANGOUTS) if (Math.hypot(x - h.x, z - h.z) < 2.6) return false;
  for (const v of VEHICLE_SPAWNS) if (Math.hypot(x - v.x, z - v.z) < 4.2) return false;
  for (const [cx, cz] of cars) if (Math.abs(x - cx) < 3 && Math.abs(z - cz) < 1.8) return false;
  return true;
}

function driveIn(ctx: BuildContext, parent: THREE.Object3D): void {
  ctx.clear.addRect(-204, 46, -134, 78);
  const site = new Site(ctx, 'starlite');
  const s = ANCHORS.driveInScreen;
  site.box(s.x - 0.25, 3.8, s.z, 0.3, 9.6, 18.8, TONE.dark, SURFACE.wood);
  ctx.world.addCentered(s.x - 0.25, s.z, 0.5, 18.8, 9.6, 3.8);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), createFilmScreenMaterial());
  screen.position.set(s.x - 0.05, 8.5, s.z);
  screen.rotation.y = Math.PI / 2;
  site.add(screen);
  for (const z of [54.5, 59.5, 64.5, 69.5]) {
    site.box(s.x - 0.6, 0, z, 0.35, 4, 0.35, TONE.woodDark, SURFACE.wood, { collide: true });
    site.box(s.x - 2, 0, z, 0.2, 9.5, 0.2, TONE.woodDark, SURFACE.wood, { rotZ: -0.32 });
    site.collider(s.x - 3.5, z, 0.4, 0.4, 1.5);
  }
  // Projection booth north of the lane; ANCHORS.driveInBooth is the spot in front of it.
  site.box(-159, 0, 68, 4, 3.4, 4, TONE.adobe, SURFACE.adobe, { collide: true });
  site.box(-159, 3.4, 68, 4.5, 0.2, 4.5, TONE.rust, SURFACE.metal);
  site.glowBox(-161.03, 2.3, 68, 0.04, 0.4, 0.6, TONE.bone, 2.6);
  site.block(-161, -157, 66, 70, 'structure');
  const cars: Array<[number, number]> = [[-182, 52], [-182, 70], [-174, 72]];
  for (const x of [-186, -178, -170]) {
    for (let z = 50; z <= 74; z += 4) {
      if (!speakerPostAllowed(x, z, cars)) continue;
      site.box(x, 0, z, 0.08, 1.1, 0.08, TONE.iron);
      site.box(x, 1.1, z, 0.22, 0.26, 0.16, TONE.metal, SURFACE.metal);
    }
  }
  const parked = new THREE.Group();
  const paints = [0x8f6263, 0x480e13, 0xe6dfd8];
  cars.forEach(([x, z], i) => {
    const car = buildCarModel(i === 1 ? 'taxi' : 'sedan', paints[i], 0, false);
    car.headMat.color.multiplyScalar(0.12);
    car.tailMat.color.multiplyScalar(0.3);
    car.group.position.set(x, 0, z);
    car.group.rotation.y = -Math.PI / 2;
    parked.add(car.group);
    ctx.world.addCentered(x, z, 4.5, 1.95, 1.5);
  });
  staticBatch(parked);
  site.add(parked);
  // Ticket hut and marquee over the lane entrance.
  site.box(-139.5, 0, 67, 3, 2.8, 3, TONE.wood, SURFACE.wood, { collide: true });
  site.box(-139.5, 2.8, 67, 3.5, 0.18, 3.5, TONE.wine, SURFACE.wood);
  site.glowBox(-139.5, 1.2, 65.47, 1.2, 0.9, 0.04, TONE.tan, 1.2);
  for (const z of [58.4, 65.6]) site.box(-136, 0, z, 0.3, 6.6, 0.3, TONE.woodDark, SURFACE.wood, { collide: true });
  site.box(-136, 4.3, 62, 0.2, 2.3, 7.4, TONE.dark, SURFACE.wood);
  site.sign('STARLITE', -135.88, 5.45, 62, Math.PI / 2, 6.6, 2, BLUSH, 'chase', 'DRIVE-IN · TONIGHT: MOONRISE', false);
  site.sign('GOOD NIGHT', -136.12, 5.45, 62, -Math.PI / 2, 6.6, 2, TONE.tan, 'steady', 'DRIVE SLOW · THE BASIN IS DARK', false);
  fence(site, -200, 48, -140, 48, 1.1);
  fence(site, -200, 76, -144, 76, 1.1);
  site.light(-160, 3, 64.5, TONE.bone, 18, 16, true);
  site.light(-188, 6, 62, 0xd9cfc4, 26, 34, true, 0.5);
  site.finish(parent);
}

/** The strip between the city and the freight line: motel safehouse, fuel stop and drive-in. */
export function buildOutskirts(ctx: BuildContext, parent: THREE.Object3D): void {
  motel(ctx, parent);
  gasStation(ctx, parent);
  driveIn(ctx, parent);
}
