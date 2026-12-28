import {
  CatmullRomCurve3, Color, CylinderGeometry, Group, IcosahedronGeometry, LatheGeometry, Mesh, MeshPhysicalMaterial,
  MeshStandardMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3, type BufferGeometry, type Material, type Object3D,
} from 'three';
import type { ToolId } from '../game/types';

/**
 * Every instrument is modelled at real scale with its working tip at the origin.
 * `axial` tools extend along +Y from the tip; `angled` tools press along -Y with the handle along +Z.
 */
export interface Instrument {
  id: ToolId;
  group: Group;
  mode: 'axial' | 'angled';
  /** Parts animated by the tool controller. */
  spin?: Object3D;
  plunger?: Object3D;
  beaks?: [Object3D, Object3D];
  glow?: MeshStandardMaterial;
}

const steel = new MeshPhysicalMaterial({ color: '#cfd4d6', metalness: 1, roughness: 0.2, envMapIntensity: 1.3 });
const satin = new MeshPhysicalMaterial({ color: '#b9bfc2', metalness: 1, roughness: 0.42 });
const ivory = new MeshPhysicalMaterial({ color: '#f3ecdd', roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.12 });
const cobalt = new MeshPhysicalMaterial({ color: '#1f3f8f', roughness: 0.3, clearcoat: 0.8 });
const brass = new MeshPhysicalMaterial({ color: '#c79a4b', metalness: 1, roughness: 0.28 });
const rubber = new MeshStandardMaterial({ color: '#23272b', roughness: 0.8 });
const glass = new MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transparent: true, opacity: 0.32, clearcoat: 1 });

const mesh = (g: BufferGeometry, m: Material): Mesh => { const o = new Mesh(g, m); o.castShadow = true; return o; };
/** Lathe along +Y from [radius, height] pairs. */
const turn = (pts: [number, number][], m: Material, seg = 28): Mesh => mesh(new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg), m);
const tube = (pts: [number, number, number][], r: number, m: Material): Mesh =>
  mesh(new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), 40, r, 12), m);
const at = <T extends Object3D>(o: T, x: number, y: number, z: number, rx = 0): T => { o.position.set(x, y, z); o.rotation.x = rx; return o; };

/** Straight hand-instrument grip starting at height y. */
function grip(y: number, length = 11, band: Material = cobalt): Group {
  const g = new Group();
  g.add(turn([[0.16, y - 0.6], [0.22, y - 0.2], [0.42, y], [0.45, y + 0.5], [0.45, y + length - 0.6], [0.36, y + length], [0, y + length + 0.05]], satin, 8));
  for (let i = 0; i < 9; i++) g.add(at(mesh(new TorusGeometry(0.44, 0.045, 6, 20), steel), 0, y + 0.8 + i * 0.28, 0, Math.PI / 2));
  g.add(turn([[0.47, y + 4], [0.48, y + 4.1], [0.48, y + 4.7], [0.47, y + 4.8]], band));
  return g;
}

/** Motor handpiece: head over the tip, body leaning away along +Z. */
function handpiece(headY: number, body: Material, ring: Material): Group {
  const g = new Group();
  g.add(turn([[0, headY - 0.38], [0.36, headY - 0.38], [0.42, headY - 0.3], [0.42, headY + 0.28], [0.34, headY + 0.42], [0, headY + 0.45]], steel));
  const arm = new Group();
  arm.position.set(0, headY, 0.25);
  arm.rotation.x = Math.PI / 2 - 0.3;
  arm.add(
    turn([[0.26, 0], [0.3, 1.2], [0.4, 2.6], [0.46, 3]], steel),
    turn([[0.48, 3], [0.5, 3.05], [0.5, 3.4], [0.48, 3.45]], ring),
    turn([[0.46, 3.45], [0.62, 4.6], [0.66, 7.5], [0.6, 11], [0.5, 12], [0, 12.1]], body),
    turn([[0.67, 7], [0.69, 7.1], [0.69, 7.5], [0.67, 7.6]], ring),
    tube([[0, 12, 0], [0, 16, 0.4], [0, 21, 3], [0, 25, 9]], 0.3, rubber),
  );
  g.add(arm);
  return g;
}

const lit = (color: string): MeshStandardMaterial => new MeshStandardMaterial({ color, emissive: new Color(color), emissiveIntensity: 0.6, roughness: 0.3 });

const BUILD: Record<ToolId, () => Omit<Instrument, 'id'>> = {
  probe() {
    const group = new Group();
    group.add(tube([[0, 0, 0], [0.18, 0.35, 0], [0.26, 0.8, 0], [0.05, 1.5, 0], [-0.05, 2.4, 0], [0, 3.2, 0]], 0.055, steel), mesh(new SphereGeometry(0.075, 12, 8), steel), grip(3.6));
    return { group, mode: 'axial' };
  },
  scaler() {
    const group = new Group();
    const glow = lit('#d9f4ff');
    group.add(
      tube([[0, 0, 0], [0.22, 0.3, 0], [0.3, 0.8, 0], [0.12, 1.4, 0], [0, 2, 0]], 0.075, steel),
      turn([[0.12, 1.8], [0.3, 2.2], [0.42, 2.9], [0.5, 3.1]], steel),
      turn([[0.5, 3.1], [0.55, 3.2], [0.55, 3.45], [0.5, 3.5]], glow),
      turn([[0.5, 3.5], [0.62, 4.6], [0.6, 11], [0.45, 12.4], [0, 12.5]], ivory),
      turn([[0.635, 6.6], [0.65, 6.7], [0.65, 7], [0.635, 7.1]], cobalt),
      tube([[0, 12.3, 0], [0, 17, 0.6], [1, 22, 5]], 0.26, rubber),
    );
    return { group, mode: 'axial', glow };
  },
  polisher() {
    const group = new Group(), spin = new Group();
    const cup = turn([[0.06, 0.12], [0.24, 0], [0.27, 0.04], [0.24, 0.5], [0.12, 0.72], [0.1, 0.9]], new MeshPhysicalMaterial({ color: '#3f78c9', roughness: 0.5, clearcoat: 0.3 }), 20);
    for (let i = 0; i < 6; i++) { const rib = mesh(new CylinderGeometry(0.03, 0.02, 0.5, 6), cobalt); const a = (i / 6) * 6.283; rib.position.set(Math.cos(a) * 0.25, 0.28, Math.sin(a) * 0.25); spin.add(rib); }
    spin.add(cup);
    group.add(spin, handpiece(1.25, ivory, brass));
    return { group, mode: 'angled', spin };
  },
  drill() {
    const group = new Group(), spin = new Group();
    const grit = new MeshPhysicalMaterial({ color: '#d8c27a', metalness: 0.7, roughness: 0.55 });
    const ball = mesh(new IcosahedronGeometry(0.1, 1), grit);
    ball.position.y = 0.05;
    spin.add(ball, turn([[0.05, 0.08], [0.05, 0.8]], steel, 10));
    for (let i = 0; i < 4; i++) { const f = mesh(new TorusGeometry(0.1, 0.014, 4, 10), brass); f.position.y = 0.05; f.rotation.y = (i / 4) * Math.PI; spin.add(f); }
    const glow = lit('#fff4d8');
    group.add(spin, handpiece(1.1, satin, cobalt), at(mesh(new SphereGeometry(0.07, 10, 8), glow), 0, 0.72, 0.3));
    return { group, mode: 'angled', spin, glow };
  },
  rinse() {
    const group = new Group();
    group.add(
      tube([[0, 0.25, 0], [0.05, 1, 0], [0.35, 2.4, 0], [0.45, 4, 0], [0.3, 5.4, 0]], 0.13, steel),
      turn([[0.2, 5.2], [0.62, 5.6], [0.7, 6.2], [0.7, 8], [0.55, 9], [0.62, 14], [0.4, 15], [0, 15.1]], ivory),
      at(turn([[0, 0], [0.26, 0], [0.26, 0.24], [0, 0.26]], cobalt), 0, 7, 0.66, Math.PI / 2),
      at(turn([[0, 0], [0.26, 0], [0.26, 0.24], [0, 0.26]], new MeshPhysicalMaterial({ color: '#c8452f', roughness: 0.4 })), 0, 6.3, 0.66, Math.PI / 2),
      tube([[0, 15, 0], [0, 19, 0.5], [-1, 24, 5]], 0.28, rubber),
    );
    return { group, mode: 'axial' };
  },
  syringe() {
    const group = new Group(), plunger = new Group();
    const fluid = new MeshPhysicalMaterial({ color: '#f0c56a', roughness: 0.1, transparent: true, opacity: 0.75 });
    group.add(
      turn([[0, 0], [0.018, 0.12], [0.022, 2.8]], steel, 8),
      turn([[0.03, 2.7], [0.2, 2.9], [0.26, 3.4], [0.5, 3.6], [0.52, 3.9]], steel),
      turn([[0.42, 3.9], [0.42, 8.6]], glass), turn([[0.36, 4], [0.36, 7.2], [0, 7.2]], fluid),
      turn([[0.52, 8.5], [0.56, 8.6], [0.56, 9.3], [0.3, 9.5]], steel),
    );
    for (const s of [-1, 1]) { const w = mesh(new TorusGeometry(0.62, 0.12, 10, 24), steel); w.position.set(s * 1.1, 9, 0); group.add(w); const rail = mesh(new CylinderGeometry(0.07, 0.07, 5, 8), steel); rail.position.set(0, 6.2, s * 0.5); group.add(rail); }
    const thumb = mesh(new TorusGeometry(0.75, 0.13, 10, 28), steel);
    thumb.position.y = 13;
    plunger.add(turn([[0.1, 7.3], [0.1, 12.3]], steel, 10), turn([[0, 7.1], [0.35, 7.1], [0.35, 7.5], [0, 7.5]], rubber), thumb);
    group.add(plunger);
    return { group, mode: 'axial', plunger };
  },
  composite() {
    const group = new Group(), plunger = new Group();
    group.add(
      tube([[0, 0, 0], [0.08, 0.6, 0], [0.4, 1.4, 0], [0.9, 2, 0]], 0.13, rubber),
      at(turn([[0.2, 0], [0.42, 0.3], [0.45, 2.2], [0.6, 2.3], [0.62, 3], [0.45, 3.2], [0.45, 11], [0, 11.1]], satin), 0.8, 1.9, 0),
      at(turn([[0.47, 0], [0.48, 0.05], [0.48, 0.8], [0.47, 0.85]], new MeshPhysicalMaterial({ color: '#dfc79a', roughness: 0.4 })), 0.8, 2.7, 0),
    );
    const lever = tube([[1.2, 5, 0], [2, 7, 0], [2.3, 10, 0], [2, 13, 0]], 0.16, steel);
    plunger.add(lever);
    group.add(plunger);
    return { group, mode: 'axial', plunger };
  },
  lamp() {
    const group = new Group();
    const glow = lit('#5aa2ff');
    group.add(
      turn([[0, 0.3], [0.3, 0.3], [0.32, 0.36], [0.3, 0.45]], glow),
      tube([[0, 0.4, 0], [0, 1.3, 0], [0, 2.1, 0.7], [0, 2.6, 2.2], [0, 2.9, 4.5]], 0.31, new MeshPhysicalMaterial({ color: '#1d2230', roughness: 0.12, clearcoat: 1 })),
      at(turn([[0.45, 0], [0.75, 0.3], [0.95, 1.2], [0.95, 6], [0.8, 11], [0.6, 12], [0, 12.1]], ivory), 0, 2.85, 4.4, Math.PI / 2 - 0.2),
      at(turn([[0.97, 0], [0.99, 0.05], [0.99, 0.6], [0.97, 0.65]], cobalt), 0, 3.3, 6.6, Math.PI / 2 - 0.2),
    );
    return { group, mode: 'angled', glow };
  },
  forceps() {
    const group = new Group();
    const beaks: Object3D[] = [];
    for (const s of [-1, 1]) {
      const half = new Group();
      half.position.y = 4;
      half.add(
        tube([[0, -4.0, s * 0.42], [0, -3.4, s * 0.62], [0, -2, s * 0.66], [0, -0.6, s * 0.3], [0, 0, 0]], 0.13, steel),
        tube([[0, 0, 0], [0, 1.2, -s * 0.55], [0, 4, -s * 1.25], [0, 8, -s * 1.35], [0, 11.5, -s * 1.0]], 0.29, satin),
        at(mesh(new SphereGeometry(0.15, 12, 10), steel), 0, -3.95, s * 0.42),
      );
      group.add(half);
      beaks.push(half);
    }
    const pin = mesh(new CylinderGeometry(0.42, 0.42, 0.7, 20), steel);
    pin.position.y = 4; pin.rotation.z = Math.PI / 2;
    group.add(pin);
    return { group, mode: 'axial', beaks: beaks as [Object3D, Object3D] };
  },
  gauze() {
    const group = new Group();
    const pad = mesh(new IcosahedronGeometry(0.5, 4), new MeshStandardMaterial({ color: '#f7f4ec', roughness: 1 }));
    const p = (pad.geometry as IcosahedronGeometry).attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 1 + 0.09 * Math.sin(p.getX(i) * 19) * Math.cos(p.getZ(i) * 17); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.75 + 0.3, p.getZ(i) * k); }
    pad.geometry.computeVertexNormals();
    group.add(pad);
    for (const s of [-1, 1]) group.add(tube([[0, 0.45, s * 0.36], [0, 2, s * 0.5], [0, 6, s * 0.62], [0, 12, s * 0.1]], 0.11, steel));
    return { group, mode: 'axial' };
  },
  laser() {
    const group = new Group();
    const glow = lit('#ff5a48');
    group.add(
      turn([[0, 0.02], [0.05, 0.08], [0.06, 0.6]], glow, 12), tube([[0, 0.5, 0], [0.05, 1.2, 0], [0.3, 2.1, 0], [0.45, 2.8, 0]], 0.1, steel),
      at(turn([[0.12, 0], [0.4, 0.5], [0.46, 1.4], [0.46, 9], [0.3, 10.4], [0, 10.5]], new MeshPhysicalMaterial({ color: '#2b3038', roughness: 0.3, clearcoat: 0.7 })), 0.45, 2.7, 0),
      at(turn([[0.475, 0], [0.49, 0.05], [0.49, 0.35], [0.475, 0.4]], glow), 0.45, 5, 0),
      tube([[0.45, 13, 0], [0.5, 17, 0.6], [2, 23, 4]], 0.16, rubber),
    );
    return { group, mode: 'axial', glow };
  },
  file() {
    const group = new Group(), spin = new Group();
    const spiral: [number, number, number][] = [];
    for (let i = 0; i <= 60; i++) { const t = i / 60, a = t * 40; spiral.push([Math.cos(a) * (0.018 + 0.03 * t), t * 2.2, Math.sin(a) * (0.018 + 0.03 * t)]); }
    spin.add(tube(spiral, 0.016, steel), turn([[0, 0], [0.04, 2.2]], steel, 8), turn([[0.1, 2.15], [0.16, 2.2], [0.16, 2.34], [0.1, 2.4]], new MeshStandardMaterial({ color: '#d2432f', roughness: 0.6 })),
      turn([[0.05, 2.5], [0.24, 2.6], [0.2, 3], [0.26, 3.5], [0.18, 3.8], [0, 3.85]], new MeshPhysicalMaterial({ color: '#e5b32f', roughness: 0.4, clearcoat: 0.5 }), 8));
    group.add(spin);
    return { group, mode: 'axial', spin };
  },
  gel() {
    const group = new Group(), plunger = new Group();
    const blue = new MeshPhysicalMaterial({ color: '#4fb7ea', roughness: 0.1, transparent: true, opacity: 0.85 });
    group.add(
      tube([[0, 0.05, 0], [0.04, 0.6, 0], [0.2, 1.4, 0], [0.3, 2.2, 0]], 0.06, blue),
      at(turn([[0.1, 0], [0.22, 0.4], [0.55, 0.7], [0.55, 6.4], [0.9, 6.45], [0.9, 6.7], [0.5, 6.7]], glass), 0.3, 2.1, 0),
      at(turn([[0.46, 0.8], [0.46, 5], [0, 5]], blue), 0.3, 2.1, 0),
    );
    plunger.add(at(turn([[0.42, 7.2], [0.42, 7.5], [0.12, 7.6], [0.12, 11], [0.7, 11.05], [0.7, 11.3], [0, 11.35]], ivory), 0.3, 0, 0));
    group.add(plunger);
    return { group, mode: 'axial', plunger };
  },
  driver() {
    const group = new Group(), spin = new Group();
    spin.add(implantScrew(), turn([[0.1, 0.05], [0.1, 1.3], [0.16, 1.35], [0.16, 1.9]], brass, 12));
    group.add(spin, handpiece(2.1, satin, brass));
    return { group, mode: 'angled', spin };
  },
  crown() {
    const group = new Group();
    const cap = turn([[0.36, -0.75], [0.46, -0.45], [0.47, -0.2], [0.38, -0.02], [0.2, -0.08], [0, -0.1]], new MeshPhysicalMaterial({ color: '#faf6ec', roughness: 0.12, clearcoat: 1, side: 2 }), 8);
    group.add(cap, turn([[0.09, -0.05], [0.07, 0.2], [0.08, 7]], new MeshPhysicalMaterial({ color: '#e08a5c', roughness: 0.4 }), 12), grip(7.4, 6, brass));
    return { group, mode: 'axial' };
  },
};

/** Titanium implant, top at y = 0, thread below. Shared with the fitted implant in the jaw. */
export function implantScrew(): Group {
  const g = new Group();
  const ti = new MeshPhysicalMaterial({ color: '#aab3ba', metalness: 1, roughness: 0.34 });
  g.add(turn([[0, 0.06], [0.2, 0.06], [0.23, 0], [0.22, -0.2], [0.19, -0.8], [0.1, -1.15], [0, -1.2]], ti, 20));
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * 44; pts.push([Math.cos(a) * (0.235 - 0.09 * t * t), -0.12 - t * 0.95, Math.sin(a) * (0.235 - 0.09 * t * t)]); }
  g.add(tube(pts, 0.026, ti));
  return g;
}

export function createInstrument(id: ToolId): Instrument {
  return { id, ...BUILD[id]() };
}
