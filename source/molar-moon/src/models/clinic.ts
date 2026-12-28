import {
  CanvasTexture, CatmullRomCurve3, CircleGeometry, Color, Group, HemisphereLight, IcosahedronGeometry, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial,
  PlaneGeometry, PointLight, SphereGeometry, SpotLight, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3, DirectionalLight, type Material, type ShaderMaterial,
} from 'three';
import { rng } from '../core/math';
import { plaster, radiograph, sign, terrazzo, tiles, tilesBump, wood } from '../engine/textures';
import { createChair } from './chair';
import { createHarbour } from './harbour';
import { createInstrument } from './instruments';
import { bake } from './bake';
import { block, lightbulb, rod, solid, spun } from './kit';
import { buildRooms, type RoomBay } from './rooms';
import type { ToolId } from '../game/types';

const ROOM = { x: 330, back: -260, front: 330, h: 300 };

export interface Finish {
  enamel: Material; cobalt: Material; oak: Material; brass: Material; steel: Material; cream: Material; dark: Material; marble: Material; glass: Material; leaf: Material; terracotta: Material;
}

function finishes(): Finish {
  return {
    enamel: new MeshPhysicalMaterial({ color: '#f1ead9', roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
    cobalt: new MeshPhysicalMaterial({ color: '#1f3f8f', roughness: 0.3, clearcoat: 0.8 }),
    oak: new MeshPhysicalMaterial({ map: wood([1, 1]), roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4 }),
    brass: new MeshPhysicalMaterial({ color: '#c79a4b', metalness: 1, roughness: 0.3 }),
    steel: new MeshPhysicalMaterial({ color: '#c4c9cb', metalness: 1, roughness: 0.28 }),
    cream: new MeshStandardMaterial({ color: '#efe3cb', roughness: 0.9, bumpMap: plaster([3, 1.5]), bumpScale: 1.2 }),
    dark: new MeshStandardMaterial({ color: '#22262a', roughness: 0.7 }),
    marble: new MeshPhysicalMaterial({ color: '#e9e4da', roughness: 0.2, clearcoat: 0.6 }),
    glass: new MeshPhysicalMaterial({ color: '#dff2f2', roughness: 0.04, transparent: true, opacity: 0.22, clearcoat: 1 }),
    leaf: new MeshPhysicalMaterial({ color: '#3f7a4a', roughness: 0.5, side: 2, clearcoat: 0.2 }),
    terracotta: new MeshStandardMaterial({ color: '#b5613f', roughness: 0.85 }),
  };
}

function plant(f: Finish, scale: number, seed: number): Group {
  const g = new Group(), r = rng(seed);
  g.add(spun([[0, 0], [9, 0], [12, 18], [13, 18], [13, 21], [11, 21], [10.5, 18], [0, 18]], f.terracotta));
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4, reach = 12 + r() * 18, high = 24 + r() * 34;
    const curve = new CatmullRomCurve3([new Vector3(0, 17, 0), new Vector3(Math.cos(a) * reach * 0.35, 17 + high * 0.7, Math.sin(a) * reach * 0.35), new Vector3(Math.cos(a) * reach, 17 + high, Math.sin(a) * reach), new Vector3(Math.cos(a) * reach * 1.5, 17 + high * 0.72, Math.sin(a) * reach * 1.5)]);
    const leaf = new PlaneGeometry(1, 1, 4, 14), p = leaf.attributes.position;
    const side = new Vector3(-Math.sin(a), 0, Math.cos(a)), c = new Vector3();
    for (let k = 0; k < p.count; k++) {
      const u = p.getX(k) * 2, t = p.getY(k) + 0.5, w = 4.6 * Math.sin(Math.PI * Math.min(1, t * 0.93 + 0.05)) ** 0.7;
      curve.getPoint(t, c).addScaledVector(side, u * w);
      p.setXYZ(k, c.x, c.y - Math.abs(u) * 1.2, c.z);
    }
    leaf.computeVertexNormals();
    g.add(solid(leaf, f.leaf));
  }
  g.scale.setScalar(scale);
  return g;
}

/** The treatment room and its three extension bays. */
export class Clinic {
  readonly group = new Group();
  /** Upholstery that has to be placed in patient space by the stage. */
  readonly cushions: Group;
  readonly leather: MeshPhysicalMaterial;
  readonly lamp: SpotLight;
  readonly lampHead = new Group();
  readonly room: DirectionalLight;
  private readonly sky: HemisphereLight;
  private readonly floor: MeshPhysicalMaterial;
  readonly bays: RoomBay[];
  private readonly harbour: Mesh<CircleGeometry, ShaderMaterial>;
  private readonly hands: { hour: Group; minute: Group; second: Group };
  private readonly screen: { canvas: HTMLCanvasElement; texture: CanvasTexture };
  private readonly pendants: PointLight[] = [];
  private readonly lampGlow = lightbulb('#fff1d6', 4);

  constructor() {
    const f = finishes();
    const g = this.group;

    // ---- shell
    const floor = new Mesh(new PlaneGeometry(ROOM.x * 2, ROOM.front - ROOM.back), new MeshPhysicalMaterial({ map: terrazzo([4, 3.6]), roughness: 0.26, clearcoat: 0.35, clearcoatRoughness: 0.2 }));
    this.floor = floor.material;
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, (ROOM.front + ROOM.back) / 2);
    floor.receiveShadow = true;
    const ceiling = new Mesh(new PlaneGeometry(ROOM.x * 2, ROOM.front - ROOM.back), new MeshStandardMaterial({ color: '#e4d7bd', roughness: 1 }));
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, ROOM.h, (ROOM.front + ROOM.back) / 2);
    g.add(floor, ceiling);

    const tileMat = (rx: number) => new MeshPhysicalMaterial({ map: tiles([rx, 1.5]), bumpMap: tilesBump([rx, 1.5]), bumpScale: 2.2, roughness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.1 });
    const wall = (w: number, x: number, z: number, ry: number) => {
      const o = new Group();
      const low = new Mesh(new PlaneGeometry(w, 120), tileMat(w / 80));
      low.position.y = 60;
      const high = new Mesh(new PlaneGeometry(w, ROOM.h - 120), f.cream);
      high.position.y = 120 + (ROOM.h - 120) / 2;
      low.receiveShadow = high.receiveShadow = true;
      o.add(low, high, block(w, 7, 3, f.oak, 0, 121, 1.5, 1), block(w, 12, 2.5, f.oak, 0, 6, 1.2, 1), block(w, 6, 5, f.cream, 0, ROOM.h - 3, 2.5, 2));
      o.position.set(x, 0, z);
      o.rotation.y = ry;
      return o;
    };
    g.add(wall(ROOM.x * 2, 0, ROOM.back, 0), wall(ROOM.front - ROOM.back, -ROOM.x, (ROOM.front + ROOM.back) / 2, Math.PI / 2), wall(ROOM.x * 2, 0, ROOM.front, Math.PI));

    // ---- moon window
    this.harbour = createHarbour(88);
    this.harbour.position.set(35, 176, ROOM.back + 1.2);
    const frame = solid(new TorusGeometry(91, 6.5, 20, 96), f.oak, 35, 176, ROOM.back + 4);
    const inner = solid(new TorusGeometry(86, 1.6, 10, 96), f.brass, 35, 176, ROOM.back + 8);
    g.add(this.harbour, frame, inner, block(2.4, 172, 2.4, f.oak, 35, 176, ROOM.back + 4, 1), block(172, 2.4, 2.4, f.oak, 35, 176, ROOM.back + 4, 1));

    // ---- counter along the back wall
    const counter = new Group();
    counter.position.set(-205, 0, ROOM.back + 30);
    counter.add(block(226, 76, 52, f.oak, 0, 46, 0, 2), block(234, 5, 58, f.marble, 0, 87, 1, 1.6), block(222, 8, 46, f.dark, 0, 4, 0, 1));
    for (let i = 0; i < 4; i++) {
      const x = -84 + i * 56;
      counter.add(block(50, 18, 2.4, f.enamel, x, 72, 26.5, 1.2), block(50, 44, 2.4, f.enamel, x, 38, 26.5, 1.2), rod(0.9, 14, f.brass, x, 72, 29.5).rotateZ(Math.PI / 2), rod(0.9, 14, f.brass, x, 54, 29.5).rotateZ(Math.PI / 2));
    }
    counter.add(spun([[0, 0], [15, 1], [20, 8], [21, 9], [22, 9], [21, 6], [16, -1], [0, -2]], f.enamel, 58, 89, 2));
    counter.add(solid(new TubeGeometry(new CatmullRomCurve3([new Vector3(58, 90, -20), new Vector3(58, 118, -20), new Vector3(58, 124, -10), new Vector3(58, 116, 0)]), 30, 1.3, 12), f.brass));
    const jars: [number, number, string][] = [[-96, 1, '#f7f4ec'], [-78, 0.8, '#d7a45b'], [-63, 0.9, '#7fa6b8']];
    for (const [x, s, c] of jars) {
      const j = new Group();
      j.add(spun([[0, 0], [8, 0], [9, 2], [9, 18], [7, 20], [7, 21]], f.glass), spun([[0, 21], [8, 21], [8, 23], [2, 24.5], [2.4, 27], [0, 28]], f.steel));
      const r = rng(x + 200);
      for (let i = 0; i < 26; i++) j.add(solid(new IcosahedronGeometry(2.5, 1), new MeshStandardMaterial({ color: c, roughness: 0.95 }), (r() - 0.5) * 9, 2.5 + r() * 11, (r() - 0.5) * 9));
      j.position.set(x, 89.5, 4);
      j.scale.setScalar(s);
      counter.add(j);
    }
    const autoclave = new Group();
    autoclave.add(block(46, 34, 38, f.enamel, 0, 17, 0, 5), solid(new TorusGeometry(11, 1.6, 12, 40), f.steel, -6, 17, 19.5), solid(new CircleGeometry(10.5, 40), new MeshPhysicalMaterial({ color: '#0e1a22', roughness: 0.08, clearcoat: 1 }), -6, 17, 19.8), solid(new SphereGeometry(1.5, 12, 8), lightbulb('#7dff9a', 2.5), 15, 25, 19), rod(2.6, 3, f.cobalt, 15, 13, 19).rotateX(Math.PI / 2));
    autoclave.position.set(-12, 89.5, -2);
    counter.add(autoclave);
    g.add(counter);

    // ---- shelves with plaster casts, bottles and books
    const shelf = new Group();
    shelf.position.set(-205, 0, ROOM.back + 14);
    const r = rng(5);
    for (const y of [150, 192]) {
      shelf.add(block(200, 3.4, 25, f.oak, 0, y, 0, 1));
      for (const x of [-80, 80]) shelf.add(block(3, 14, 20, f.brass, x, y - 8, 0, 1));
      let x = -92;
      while (x < 88) {
        const kind = r();
        if (kind < 0.42) {
          const n = 3 + Math.floor(r() * 5);
          for (let i = 0; i < n && x < 90; i++) { const w = 2.6 + r() * 3, h = 17 + r() * 10; shelf.add(block(w, h, 16, new MeshStandardMaterial({ color: ['#7c2f2a', '#1f3f8f', '#2f5d52', '#d9bd86', '#51362a'][Math.floor(r() * 5)], roughness: 0.75 }), x + w / 2, y + 2 + h / 2, 0, 0.6)); x += w + 0.4; }
          x += 6;
        } else if (kind < 0.75) {
          const h = 12 + r() * 12;
          shelf.add(spun([[0, 0], [5, 0], [5.4, 1], [5.4, h * 0.7], [2, h * 0.84], [2, h], [0, h]], new MeshPhysicalMaterial({ color: ['#6b3e1e', '#2b5b6b', '#466b3a'][Math.floor(r() * 3)], roughness: 0.08, transparent: true, opacity: 0.8, clearcoat: 1 }), x + 6, y + 1.8, 0));
          shelf.add(block(8, h * 0.35, 0.4, f.cream, x + 6, y + 2 + h * 0.38, 5.4, 0.1));
          x += 16;
        } else {
          shelf.add(bigTooth(f.marble, x + 9, y + 1.8, 0, 0.75));
          x += 24;
        }
      }
    }
    g.add(shelf);

    // ---- chair and unit
    const chair = createChair();
    this.cushions = chair.cushions;
    this.leather = chair.leather;
    g.add(chair.base);

    const unit = new Group();
    unit.position.set(-76, 0, 62);
    unit.add(spun([[0, 0], [22, 0], [23, 3], [8, 6], [5, 10], [5, 84], [0, 84]], f.enamel), block(6, 5, 52, f.enamel, 0, 84, 20, 2));
    const tray = new Group();
    tray.position.set(6, 90, 34);
    tray.rotation.y = 0.35;
    tray.add(block(54, 3, 36, f.steel, 0, 0, 0, 1.2), block(50, 0.8, 32, new MeshStandardMaterial({ color: '#bcd9e6', roughness: 0.9 }), 0, 1.8, 0, 0.3), block(56, 1.6, 38, f.cobalt, 0, -1.6, 0, 0.8));
    (['probe', 'scaler', 'syringe', 'forceps', 'composite', 'rinse', 'laser'] as ToolId[]).forEach((id, i) => {
      const t = createInstrument(id).group;
      t.rotation.set(Math.PI / 2, 0, 0);
      const holder = new Group();
      holder.add(t);
      holder.position.set(-21 + i * 7, 3, -13);
      tray.add(holder);
    });
    unit.add(tray);
    g.add(unit);

    // cuspidor and tumbler
    const spit = new Group();
    spit.position.set(-72, 0, 6);
    spit.add(spun([[0, 0], [16, 0], [17, 4], [9, 10], [8, 74], [14, 82], [0, 82]], f.enamel), spun([[0, 80], [6, 80], [17, 90], [18, 91], [19, 90], [8, 77], [0, 76]], new MeshPhysicalMaterial({ color: '#cfe5e4', roughness: 0.06, clearcoat: 1 })), spun([[0, 0], [3, 0], [3.6, 9]], f.glass, 13, 90, 11));
    g.add(spit);

    // monitor arm
    const monitor = new Group();
    monitor.position.set(96, 0, -60);
    monitor.add(rod(2.6, 170, f.steel, 0, 85, 0), spun([[0, 0], [20, 0], [21, 3], [5, 6]], f.enamel), block(4, 4, 24, f.steel, 0, 158, 10, 1.6));
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 640;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    this.screen = { canvas, texture };
    const panel = new Group();
    panel.position.set(0, 158, 25);
    panel.rotation.set(-0.12, -0.35, 0);
    const image = new Mesh(new PlaneGeometry(62, 38.75), new MeshBasicMaterial({ map: texture, toneMapped: false }));
    image.position.z = 2.6;
    panel.add(block(67, 44, 5, f.enamel, 0, 0, 0, 2.4), image);
    monitor.add(panel);
    g.add(monitor);

    // stool
    const stool = new Group();
    stool.position.set(74, 0, 74);
    stool.add(spun([[0, 0], [20, 0], [20.6, 7], [16, 9.5], [0, 10]], chair.leather, 0, 50, 0), rod(2.4, 34, f.steel, 0, 33, 0));
    for (let i = 0; i < 5; i++) { const leg = block(23, 3, 4, f.steel, 11, 14, 0, 1.4); const h = new Group(); h.rotation.y = (i / 5) * Math.PI * 2; h.add(leg, solid(new SphereGeometry(3.4, 16, 12), f.dark, 22, 6, 0)); stool.add(h); }
    g.add(stool);

    // ---- operating light
    const mount = new Group();
    mount.add(rod(3, 70, f.enamel, 62, ROOM.h - 35, 10), spun([[0, 0], [14, 0], [12, 6], [0, 7]], f.enamel, 62, ROOM.h - 7, 10));
    const boom = solid(new TubeGeometry(new CatmullRomCurve3([new Vector3(62, 232, 10), new Vector3(66, 238, 42), new Vector3(46, 226, 74), new Vector3(20, 208, 76)]), 40, 2.6, 14), f.enamel);
    mount.add(boom);
    this.lampHead.position.set(10, 200, 74);
    this.lampHead.add(spun([[0, 9], [6, 9], [17, 5], [20, -1], [20.6, -3], [19, -3.4], [0, -2.4]], f.enamel), solid(new TorusGeometry(20.3, 0.9, 10, 48), f.cobalt, 0, -2.6, 0).rotateX(Math.PI / 2));
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, k = i === 0 ? 0 : 1; const lens = solid(new SphereGeometry(4.4, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), this.lampGlow, k * Math.cos(a) * 11.5, -2, k * Math.sin(a) * 11.5); lens.scale.y = 0.4; lens.castShadow = false; this.lampHead.add(lens); }
    for (const s of [-1, 1]) { const h = solid(new TorusGeometry(6, 1, 10, 24, Math.PI), f.steel, s * 21, 1, 0); h.rotation.z = s * -Math.PI / 2; this.lampHead.add(h); }
    this.lampHead.lookAt(0, 105, 12);
    this.lampHead.rotateX(-Math.PI / 2);
    this.lampHead.traverse((o) => { o.castShadow = false; });
    g.add(mount, this.lampHead);

    this.lamp = new SpotLight('#ffefd6', 60000, 0, 0.42, 0.5, 2);
    this.lamp.castShadow = true;
    this.lamp.shadow.mapSize.set(2048, 2048);
    this.lamp.shadow.bias = -0.0004;
    this.lamp.shadow.normalBias = 0.06;
    this.lamp.shadow.camera.near = 40;
    this.lamp.shadow.camera.far = 240;
    this.lamp.position.copy(this.lampHead.position);
    g.add(this.lamp, this.lamp.target);

    // ---- room lighting
    this.sky = new HemisphereLight('#bcd2dd', '#6b4a34', 0.75);
    g.add(this.sky);
    this.room = new DirectionalLight('#ffdcae', 1.25);
    this.room.position.set(150, 290, 190);
    this.room.target.position.set(-20, 40, -40);
    this.room.castShadow = true;
    this.room.shadow.mapSize.set(2048, 2048);
    Object.assign(this.room.shadow.camera, { left: -330, right: 330, top: 300, bottom: -260, near: 20, far: 720 });
    this.room.shadow.bias = -0.0008;
    this.room.shadow.normalBias = 1.2;
    this.room.shadow.autoUpdate = false;
    this.room.shadow.needsUpdate = true;
    const moonlight = new DirectionalLight('#8fb4e6', 0.6);
    moonlight.position.set(60, 230, -300);
    g.add(this.room, this.room.target, moonlight);
    for (const [x, z] of [[-205, -170], [175, -150]] as const) {
      const shade = lightbulb('#ffd9a0', 1.7);
      const p = new Group();
      p.add(rod(0.5, 74, f.dark, 0, 263, 0), spun([[3, 24], [5, 20], [19, 5], [24, 0], [23, 0], [17, 5.5], [3, 20]], f.enamel, 0, 206, 0), solid(new TorusGeometry(23.7, 0.9, 8, 40), f.cobalt, 0, 206, 0).rotateX(Math.PI / 2), solid(new SphereGeometry(7, 20, 16), shade, 0, 211, 0));
      p.position.set(x, 0, z);
      p.traverse((o) => { o.castShadow = false; });
      const l = new PointLight('#ffbf78', 24000, 460, 2);
      l.position.set(x, 198, z);
      this.pendants.push(l);
      g.add(p, l);
    }

    // ---- clock, chart, sign and greenery
    const clock = new Group();
    clock.position.set(178, 226, ROOM.back + 4);
    const face = sign(256, 256, (c, w) => {
      c.fillStyle = '#f7f2e6'; c.fillRect(0, 0, w, w); c.translate(w / 2, w / 2); c.fillStyle = '#1b2c4e';
      for (let i = 0; i < 60; i++) { c.save(); c.rotate((i / 60) * Math.PI * 2); c.fillRect(i % 5 ? -1 : -3.5, -114, i % 5 ? 2 : 7, i % 5 ? 8 : 24); c.restore(); }
    });
    const hand = (l: number, w: number, m: Material) => { const h = new Group(); h.position.z = 2.2; h.add(block(w, l, 0.5, m, 0, l * 0.42, 0, 0.2)); clock.add(h); return h; };
    clock.add(solid(new CircleGeometry(20, 48), new MeshStandardMaterial({ map: face, roughness: 0.4 }), 0, 0, 1.6), solid(new TorusGeometry(20.5, 2, 14, 56), f.cobalt, 0, 0, 1));
    this.hands = { hour: hand(11, 1.6, f.dark), minute: hand(16.5, 1.1, f.dark), second: hand(17.5, 0.4, new MeshStandardMaterial({ color: '#c8452f' })) };
    g.add(clock);

    const chart = sign(512, 720, (c, w, h) => {
      c.fillStyle = '#b5452f'; c.font = '700 56px "Sofia Sans Extra Condensed", sans-serif'; c.textAlign = 'center';
      c.strokeStyle = '#1f3f8f'; c.lineWidth = 5;
      const drawTooth = (x: number, y: number, s: number) => {
        c.fillStyle = '#fffdf6'; c.beginPath(); c.moveTo(x - 30 * s, y - 20 * s);
        c.bezierCurveTo(x - 30 * s, y - 56 * s, x - 8 * s, y - 46 * s, x, y - 42 * s); c.bezierCurveTo(x + 8 * s, y - 46 * s, x + 30 * s, y - 56 * s, x + 30 * s, y - 20 * s);
        c.bezierCurveTo(x + 30 * s, y + 10 * s, x + 20 * s, y + 52 * s, x + 14 * s, y + 52 * s); c.bezierCurveTo(x + 6 * s, y + 52 * s, x + 8 * s, y + 14 * s, x, y + 14 * s);
        c.bezierCurveTo(x - 8 * s, y + 14 * s, x - 6 * s, y + 52 * s, x - 14 * s, y + 52 * s); c.bezierCurveTo(x - 20 * s, y + 52 * s, x - 30 * s, y + 10 * s, x - 30 * s, y - 20 * s); c.fill(); c.stroke();
      };
      drawTooth(w / 2, h * 0.4, 3.6);
      for (let i = 0; i < 5; i++) drawTooth(92 + i * 82, h * 0.86, 0.85);
      c.setLineDash([4, 10]); c.lineWidth = 3; c.beginPath(); c.moveTo(60, h * 0.38); c.lineTo(w - 60, h * 0.38); c.stroke();
    });
    const poster = solid(new PlaneGeometry(56, 79), new MeshPhysicalMaterial({ map: chart, roughness: 0.3, clearcoat: 0.6 }), 235, 178, ROOM.back + 3);
    g.add(poster, block(60, 83, 2, f.oak, 235, 178, ROOM.back + 1.5, 0.8));

    const p1 = plant(f, 1.55, 3); p1.position.set(292, 0, -214);
    const p2 = plant(f, 0.8, 9); p2.position.set(-300, 89, ROOM.back + 34);
    g.add(p1, p2);

    // side table with a radio, under the poster
    const table = new Group();
    table.position.set(205, 0, ROOM.back + 32);
    table.add(block(104, 60, 44, f.oak, 0, 34, 0, 2), block(110, 4, 50, f.marble, 0, 66, 0, 1.4), block(98, 5, 38, f.dark, 0, 3, 0, 1));
    for (const s of [-1, 1]) table.add(block(47, 50, 2, f.enamel, s * 25, 34, 22.5, 1), solid(new SphereGeometry(1.7, 16, 12), f.brass, s * 5, 36, 24.5));
    const radio = new Group();
    radio.position.set(-20, 68, 2);
    radio.add(block(40, 24, 15, new MeshPhysicalMaterial({ color: '#c8583c', roughness: 0.35, clearcoat: 0.5 }), 0, 12, 0, 5), block(18, 15, 1, f.cream, -8, 12, 7.6, 1), solid(new CircleGeometry(5, 32), lightbulb('#ffcf87', 1.1), 11, 14, 7.7), rod(0.4, 34, f.steel, 15, 34, -3).rotateZ(-0.4));
    table.add(radio, bigTooth(f.marble, 30, 68, 0, 1.25));
    g.add(table);

    bake(g, [this.lampHead, this.hands.hour, this.hands.minute, this.hands.second, this.harbour, this.cushions]);

    // ---- bays in the right-hand wall
    this.bays = buildRooms(f, tileMat);
    for (const b of this.bays) g.add(b.group);

    this.drawScreen(null);
  }

  /** Shows a radiograph (or an idle card) on the monitor beside the chair. */
  drawScreen(marks: { fdi: number; color: string }[] | null): void {
    const { canvas, texture } = this.screen;
    const c = canvas.getContext('2d') as CanvasRenderingContext2D;
    const w = canvas.width, h = canvas.height;
    c.fillStyle = '#071017'; c.fillRect(0, 0, w, h);
    c.drawImage(radiograph().image as HTMLCanvasElement, 0, 60, w, 512);
    for (const m of marks ?? []) {
      const q = Math.floor(m.fdi / 10), n = m.fdi % 10, side = q === 1 || q === 4 ? -1 : 1, up = q < 3 ? -1 : 1;
      c.strokeStyle = m.color; c.lineWidth = 6;
      c.beginPath(); c.arc(w / 2 + side * (n - 0.5) * 54, 326 - n * n * 1.8 + up * 52, 34, 0, 7); c.stroke();
    }
    texture.needsUpdate = true;
  }

  /** Turns the house lights down so that only the operating lamp matters. 0 = evening, 1 = treatment. */
  dim(k: number): void {
    this.sky.intensity = 0.75 - 0.4 * k;
    this.room.intensity = 1.25 - 1.0 * k;
    for (const p of this.pendants) p.intensity = 24000 * (1 - 0.8 * k);
    this.floor.color.setScalar(1 - 0.78 * k);
    this.floor.envMapIntensity = 1 - 0.7 * k;
  }

  setUpholstery(color: string): void { this.leather.color = new Color(color); }

  update(time: number, dt: number): void {
    this.harbour.material.uniforms.uTime.value = time;
    const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60;
    this.hands.second.rotation.z = -(Math.floor(s) / 60) * Math.PI * 2;
    this.hands.minute.rotation.z = -(m / 60) * Math.PI * 2;
    this.hands.hour.rotation.z = -((d.getHours() + m / 60) / 12) * Math.PI * 2;
    for (const b of this.bays) if (b.update(dt)) this.room.shadow.needsUpdate = true;
  }
}

export function bigTooth(m: Material, x: number, y: number, z: number, s: number): Group {
  const g = new Group();
  g.add(spun([[0, 13], [4, 14], [8, 16.6], [9.6, 13], [9.4, 8], [7.4, 5], [0, 4]], m));
  for (const [a, b] of [[-3.8, 3], [3.8, 3], [0, -4]] as const) g.add(spun([[0, 0], [1.1, 0.4], [2.9, 5], [3.4, 8]], m, a, 0, b));
  g.position.set(x, y, z);
  g.scale.setScalar(s);
  return g;
}
