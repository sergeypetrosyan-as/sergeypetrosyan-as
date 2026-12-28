import { CircleGeometry, Group, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, PointLight, SphereGeometry, TorusGeometry, type Material } from 'three';
import { damp, lerp } from '../core/math';
import { radiograph } from '../engine/textures';
import type { Finish } from './clinic';
import { bake } from './bake';
import { block, lightbulb, rod, solid, spun } from './kit';

export type RoomId = 'lounge' | 'imaging' | 'surgery';

export interface RoomBay {
  id: RoomId;
  group: Group;
  /** Where the camera should look when the bay is presented. */
  z: number;
  setOpen(open: boolean, instant?: boolean): void;
  /** Returns true while something moved. */
  update(dt: number): boolean;
}

const WALL = 330, WIDE = 150, HIGH = 214, DEEP = 170;

/** Alcoves behind the right-hand wall. Each hides behind a roller shutter until it is bought. */
export function buildRooms(f: Finish, tile: (rx: number) => Material): RoomBay[] {
  const list: [RoomId, number, (f: Finish) => Group, string][] = [
    ['lounge', -110, lounge, '#ffb469'], ['imaging', 60, imaging, '#7cc4ff'], ['surgery', 230, surgery, '#e8fbff'],
  ];
  return list.map(([id, z, furnish, glow], i) => {
    const group = new Group();
    group.position.set(WALL, 0, z);
    group.rotation.y = -Math.PI / 2; // local +Z faces the clinic, -Z goes into the bay

    const floor = new Mesh(new PlaneGeometry(WIDE + 20, DEEP), new MeshPhysicalMaterial({ color: id === 'lounge' ? '#7a4a33' : '#b8c8c6', roughness: 0.35, clearcoat: 0.3 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0.2, -DEEP / 2);
    const back = new Mesh(new PlaneGeometry(WIDE + 20, HIGH + 30), id === 'lounge' ? new MeshStandardMaterial({ color: '#27545a', roughness: 0.95 }) : tile(2));
    back.position.set(0, (HIGH + 30) / 2, -DEEP);
    const sideMat = new MeshStandardMaterial({ color: id === 'lounge' ? '#27545a' : '#dfe7e3', roughness: 0.9, side: 2 });
    for (const s of [-1, 1]) { const w = new Mesh(new PlaneGeometry(DEEP, HIGH + 30), sideMat); w.rotation.y = s * -Math.PI / 2; w.position.set(s * (WIDE / 2 + 9), (HIGH + 30) / 2, -DEEP / 2); w.receiveShadow = true; group.add(w); }
    const top = new Mesh(new PlaneGeometry(WIDE + 20, DEEP), sideMat);
    top.rotation.x = Math.PI / 2;
    top.position.set(0, HIGH + 20, -DEEP / 2);
    floor.receiveShadow = back.receiveShadow = true;
    group.add(floor, back, top);

    // wall around the opening
    group.add(block(20, 300, 8, f.cream, WIDE / 2 + 10, 150, 0, 0.5), block(20, 300, 8, f.cream, -WIDE / 2 - 10, 150, 0, 0.5), block(WIDE + 20, 300 - HIGH, 8, f.cream, 0, HIGH + (300 - HIGH) / 2, 0, 0.5));
    if (i === 0) group.add(block(80, 300, 8, f.cream, -WIDE / 2 - 58, 150, 0, 0.5));
    for (const s of [-1, 1]) group.add(block(5, HIGH, 11, f.oak, s * (WIDE / 2 + 1), HIGH / 2, 0, 1));
    group.add(block(WIDE + 12, 6, 12, f.oak, 0, HIGH + 2, 0, 1));

    // roller shutter
    const shutter = new Group();
    const slat = new MeshPhysicalMaterial({ color: '#2f6067', roughness: 0.4, clearcoat: 0.4 });
    for (let k = 0; k < 18; k++) shutter.add(block(WIDE, 11.2, 3, slat, 0, 6 + k * 11.8, 0, 1.4));
    shutter.add(block(30, 3, 3, f.brass, 0, 4, 2.4, 1));
    group.add(shutter);

    const inside = furnish(f);
    const light = new PointLight(glow, 0, 330, 2);
    light.position.set(0, 178, -80);
    bake(inside);
    group.add(inside, light);

    let target = 0, now = 0;
    const settle = () => {
      shutter.position.y = lerp(0, HIGH - 8, now);
      shutter.scale.y = lerp(1, 0.1, now);
      light.intensity = now * (id === 'surgery' ? 26000 : 17000);
      inside.visible = now > 0.01;
      light.visible = now > 0.01;
    };
    settle();
    return {
      id, group, z,
      setOpen(open, instant) { target = open ? 1 : 0; if (instant) { now = target; settle(); } },
      update(dt) {
        if (Math.abs(target - now) < 0.002) return false;
        now = lerp(now, target, damp(1.6, dt));
        if (Math.abs(target - now) < 0.004) now = target;
        settle();
        return true;
      },
    };
  });
}

function lounge(f: Finish): Group {
  const g = new Group();
  const velvet = new MeshPhysicalMaterial({ color: '#c98a3c', roughness: 0.8, sheen: 1, sheenRoughness: 0.4 });
  g.add(block(104, 22, 46, velvet, 0, 32, -132, 8), block(108, 46, 16, velvet, 0, 56, -154, 7));
  for (const s of [-1, 1]) g.add(block(15, 34, 48, velvet, s * 54, 40, -132, 6), rod(2, 18, f.brass, s * 46, 10, -114), block(30, 26, 10, new MeshStandardMaterial({ color: '#7c2f2a', roughness: 0.95 }), s * 30, 56, -141, 5));
  g.add(spun([[0, 0], [26, 0], [27, 2], [26, 4], [0, 4]], f.marble, 0, 38, -74), rod(2, 38, f.brass, 0, 19, -74), spun([[0, 0], [14, 0], [14, 2], [0, 2]], f.brass, 0, 0, -74));
  g.add(solid(new PlaneGeometry(64, 44), new MeshBasicMaterial({ color: '#0d3b46' }), 0, 130, -167));
  // aquarium
  const water = new MeshPhysicalMaterial({ color: '#4fc3d9', emissive: '#1b7f95', emissiveIntensity: 0.9, roughness: 0.05, transparent: true, opacity: 0.6 });
  g.add(block(70, 40, 20, water, 0, 130, -156, 2), block(74, 5, 24, f.oak, 0, 108, -156, 1.5), block(74, 5, 24, f.oak, 0, 152, -156, 1.5));
  for (let i = 0; i < 9; i++) { const fish = solid(new SphereGeometry(2.6, 14, 10), lightbulb(['#ff8a3c', '#ffd45c', '#f4f0e6'][i % 3], 0.8), -28 + ((i * 23) % 57), 118 + ((i * 11) % 27), -148 + (i % 3) * 1.5); fish.scale.set(1.5, 0.9, 0.5); g.add(fish); }
  const lamp = spun([[10, 0], [15, 0], [10, 20], [7, 20]], lightbulb('#ffdca8', 1.2), 62, 120, -140);
  g.add(lamp, rod(1, 118, f.brass, 62, 60, -140), spun([[0, 0], [13, 0], [13, 2], [0, 2]], f.brass, 62, 0, -140));
  return g;
}

function imaging(f: Finish): Group {
  const g = new Group();
  // panoramic unit: column, rotating C-arm and chin rest
  g.add(block(26, 206, 20, f.enamel, 0, 103, -148, 5), block(27, 4, 21, f.cobalt, 0, 160, -148, 1.5), block(20, 20, 60, f.enamel, 0, 186, -112, 7));
  const arm = new Group();
  arm.position.set(0, 176, -88);
  arm.rotation.y = 0.5;
  arm.add(block(92, 10, 16, f.enamel, 0, 0, 0, 5), block(15, 56, 20, f.enamel, -40, -30, 0, 6), block(11, 48, 24, f.dark, 40, -28, 0, 4), solid(new CircleGeometry(4, 24), lightbulb('#8fe0ff', 3), -32.3, -34, 0).rotateY(Math.PI / 2));
  g.add(arm, rod(1.8, 40, f.steel, 0, 122, -100), block(18, 3, 9, f.dark, 0, 143, -96, 1.4), rod(1.4, 44, f.steel, 0, 128, -106).rotateZ(Math.PI / 2));
  const film = solid(new PlaneGeometry(58, 29), new MeshBasicMaterial({ map: radiograph() }), 40, 128, -167);
  g.add(film, block(64, 35, 3, f.steel, 40, 128, -169, 1.5));
  g.add(solid(new TorusGeometry(26, 1.2, 10, 60), lightbulb('#8fd2ff', 1.6), 0, 214, -90).rotateX(Math.PI / 2));
  return g;
}

function surgery(f: Finish): Group {
  const g = new Group();
  g.add(block(118, 78, 34, f.enamel, 0, 41, -148, 3), block(122, 4, 38, f.steel, 0, 82, -147, 1.4));
  for (let i = 0; i < 3; i++) g.add(block(34, 32, 2, f.steel, -39 + i * 39, 56, -130.5, 1), block(34, 30, 2, f.steel, -39 + i * 39, 23, -130.5, 1), rod(0.9, 14, f.cobalt, -39 + i * 39, 66, -128).rotateZ(Math.PI / 2));
  g.add(block(116, 46, 18, f.glass, 0, 146, -158, 2), block(118, 2.4, 20, f.steel, 0, 122, -158, 0.8), block(118, 2.4, 20, f.steel, 0, 170, -158, 0.8));
  for (let i = 0; i < 8; i++) g.add(spun([[0, 0], [4, 0], [4, 10], [1.6, 13], [1.6, 16]], new MeshPhysicalMaterial({ color: ['#7fa6b8', '#f3ecdd', '#c8583c'][i % 3], roughness: 0.2, clearcoat: 1 }), -48 + i * 13.5, 123.5, -158));
  const lampHead = new Group();
  lampHead.position.set(14, 186, -82);
  lampHead.rotation.set(0.35, 0, 0.2);
  lampHead.add(spun([[0, 5], [10, 5], [27, 1], [28, -2], [0, -2]], f.enamel), rod(1.6, 36, f.steel, 0, 22, 0));
  for (let i = 0; i < 7; i++) { const a = (i / 6) * Math.PI * 2, k = i === 6 ? 0 : 16; lampHead.add(solid(new SphereGeometry(5, 18, 12), lightbulb('#f4feff', 3.2), Math.cos(a) * k, -2, Math.sin(a) * k)); }
  g.add(lampHead);
  g.add(block(44, 3, 30, f.steel, -34, 84, -78, 1.2), rod(1.6, 84, f.steel, -34, 42, -78), spun([[0, 0], [15, 0], [15, 2.4], [0, 2.4]], f.steel, -34, 0, -78));
  for (let i = 0; i < 5; i++) g.add(block(1.4, 1.4, 20, i % 2 ? f.brass : f.steel, -48 + i * 7, 86.5, -78, 0.6));
  return g;
}
