import * as THREE from 'three';
import type { JointName } from './pose.ts';
import type { Look, Weapon } from './types.ts';
import { lathe, taper } from './rig.ts';
import type { Mats } from './rig.ts';

const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1): THREE.Mesh => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz);
  parent.add(m);
  return m;
};
const sphere = (r: number, w = 16, h = 12): THREE.SphereGeometry => new THREE.SphereGeometry(r, w, h);

export interface FaceParts { brows: THREE.Object3D[]; mouth: THREE.Object3D; eyes: THREE.Object3D[] }

/** Skull, features, hair, beard and hat. Head origin is the base of the skull. */
export function dressHead(head: THREE.Object3D, L: Look, M: Mats): FaceParts {
  const gaunt = L.age;
  add(head, sphere(0.104, 22, 16), M.skin, 0, 0.128, 0.004, 0.9, 1.12, 1);
  // Jaw and cheeks.
  add(head, sphere(0.085, 18, 12), M.skin, 0, 0.062, 0.02, 0.86 * L.jaw, 0.8 - gaunt * 0.08, 0.92);
  add(head, sphere(0.03), M.skin, 0, 0.012, 0.072, 1.2 * L.jaw, 0.8, 0.9);
  for (const s of [1, -1]) {
    add(head, sphere(0.03), M.skin, s * 0.058, 0.092, 0.06, 1, 1 - gaunt * 0.4, 0.7 - gaunt * 0.25);
    add(head, sphere(0.024, 10, 8), M.skin, s * 0.096, 0.115, -0.004, 0.4, 1.2, 0.8);
  }
  // Nose: bridge and tip.
  const bridge = add(head, new THREE.CapsuleGeometry(0.011, 0.04, 4, 8), M.skin, 0, 0.118, 0.1);
  bridge.rotation.x = -0.32; bridge.scale.set(1, 1, 1 + L.nose * 0.5);
  add(head, sphere(0.017 + L.nose * 0.006, 10, 8), M.skin, 0, 0.094, 0.108 + L.nose * 0.008, 1.1, 0.8, 1);
  // Brow ridge.
  add(head, new THREE.CapsuleGeometry(0.014 + L.brow * 0.006, 0.085, 4, 8), M.skin, 0, 0.152, 0.086).rotation.z = Math.PI / 2;
  // Eyes sit in darkened sockets.
  const eyes: THREE.Object3D[] = [], brows: THREE.Object3D[] = [];
  for (const s of [1, -1]) {
    add(head, sphere(0.021, 10, 8), M.dark, s * 0.037, 0.134, 0.077, 1.15, 0.8, 0.6);
    const eye = new THREE.Group();
    eye.position.set(s * 0.037, 0.134, 0.083);
    add(eye, sphere(0.0135, 12, 10), M.eyeWhite);
    add(eye, sphere(0.0078, 10, 8), M.iris, 0, 0, 0.0085, 1, 1, 0.6);
    add(eye, sphere(0.004, 8, 6), M.dark, 0, 0, 0.0125, 1, 1, 0.5);
    head.add(eye); eyes.push(eye);
    const brow = new THREE.Group();
    brow.position.set(s * 0.038, 0.158 + L.brow * 0.002, 0.098);
    add(brow, new THREE.BoxGeometry(0.044, 0.008 + L.brow * 0.006, 0.014), M.hair).rotation.y = s * 0.25;
    head.add(brow); brows.push(brow);
  }
  const mouth = add(head, new THREE.BoxGeometry(0.046, 0.005, 0.012), M.dark, 0, 0.052, 0.094);
  add(head, new THREE.CapsuleGeometry(0.006, 0.03, 3, 6), M.skin, 0, 0.044, 0.095, 1, 1, 0.8).rotation.z = Math.PI / 2;
  if (gaunt > 0.5) for (const s of [1, -1]) add(head, new THREE.BoxGeometry(0.004, 0.03, 0.004), M.dark, s * 0.05, 0.075, 0.082).rotation.z = s * 0.3;

  hair(head, L, M); beard(head, L, M); hat(head, L, M);

  if (L.extras.includes('monocle')) {
    const ring = add(head, new THREE.TorusGeometry(0.02, 0.0028, 6, 20), M.trim, -0.037, 0.134, 0.099);
    ring.userData.keep = true;
    add(head, new THREE.CircleGeometry(0.019, 16), new THREE.MeshStandardMaterial({ color: 0xbfe0ff, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.35 }), -0.037, 0.134, 0.099);
    add(head, new THREE.CylinderGeometry(0.0012, 0.0012, 0.14, 4), M.trim, -0.06, 0.07, 0.09).rotation.z = 0.25;
  }
  if (L.extras.includes('cigar')) {
    const c = add(head, new THREE.CylinderGeometry(0.007, 0.008, 0.07, 8), new THREE.MeshStandardMaterial({ color: 0x4a2c18, roughness: 0.9 }), 0.022, 0.05, 0.128);
    c.rotation.set(Math.PI / 2 - 0.2, 0, -0.3);
    add(head, sphere(0.008, 8, 6), new THREE.MeshStandardMaterial({ color: 0xff5a1a, emissive: 0xff4a10, emissiveIntensity: 4 }), 0.032, 0.057, 0.162);
  }
  if (L.extras.includes('shadowface')) {
    // The face stays in permanent shadow under the brim: a dark veil with only the eyes burning through.
    add(head, sphere(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: 0x050304, transparent: true, opacity: 0.82, depthWrite: false }), 0, 0.105, 0.03, 0.9, 0.95, 0.95);
  }
  if (L.extras.includes('veil')) {
    const veil = new THREE.MeshStandardMaterial({ color: 0x1a1216, roughness: 0.9, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
    add(head, new THREE.CylinderGeometry(0.11, 0.15, 0.3, 18, 1, true, Math.PI * 0.45, Math.PI * 1.1), veil, 0, 0.1, -0.01);
  }
  return { brows, mouth, eyes };
}

function hair(head: THREE.Object3D, L: Look, M: Mats): void {
  if (L.hair === 'bald') return;
  const cap = new THREE.SphereGeometry(0.108, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const c = add(head, cap, M.hair, 0, 0.134, -0.008, 0.93, 1.13, 1.04);
  c.rotation.x = -0.34;
  for (const s of [1, -1]) add(head, sphere(0.03, 8, 6), M.hair, s * 0.088, 0.13, 0.012, 0.5, 1.5, 1);
  if (L.hair === 'long') {
    add(head, taper(0.2, 0.085, 0.06), M.hair, 0, 0.11, -0.06, 1.1, 1, 0.5);
  } else if (L.hair === 'bun') {
    add(head, sphere(0.045), M.hair, 0, 0.21, -0.07);
  } else if (L.hair === 'braid') {
    for (let i = 0; i < 6; i++) add(head, sphere(0.024 - i * 0.002, 8, 6), M.hair, 0.02, 0.07 - i * 0.045, -0.1 - Math.sin(i * 0.5) * 0.015);
  } else if (L.hair === 'wild') {
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2, r = 0.085;
      const spike = add(head, new THREE.ConeGeometry(0.024, 0.11, 6), M.hair, Math.sin(a) * r, 0.2 + Math.cos(i * 2.1) * 0.012, Math.cos(a) * r * 0.9 - 0.02);
      spike.rotation.set(Math.cos(a) * 0.85, 0, -Math.sin(a) * 0.85);
    }
    add(head, new THREE.ConeGeometry(0.03, 0.12, 6), M.hair, 0, 0.26, -0.01);
  }
}

function beard(head: THREE.Object3D, L: Look, M: Mats): void {
  const b = L.beard;
  if (b === 'none') return;
  if (b === 'mustache' || b === 'handlebar' || b === 'full' || b === 'long' || b === 'goatee') {
    for (const s of [1, -1]) {
      const m = add(head, new THREE.CapsuleGeometry(0.008, b === 'handlebar' ? 0.045 : 0.026, 3, 6), M.hair, s * 0.02, 0.066, 0.104);
      m.rotation.z = Math.PI / 2 + s * (b === 'handlebar' ? -0.15 : 0.35);
      if (b === 'handlebar') { const tip = add(head, new THREE.ConeGeometry(0.007, 0.035, 6), M.hair, s * 0.052, 0.078, 0.098); tip.rotation.z = -s * 0.5; }
    }
  }
  if (b === 'full' || b === 'long') {
    add(head, new THREE.SphereGeometry(0.088, 16, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), M.hair, 0, 0.066, 0.022, 0.9 * L.jaw, 0.86, 0.98);
    if (b === 'long') add(head, new THREE.ConeGeometry(0.05, 0.24, 10), M.hair, 0, -0.07, 0.07, 1, 1, 0.6).rotation.x = Math.PI + 0.12;
  }
  if (b === 'goatee') add(head, new THREE.ConeGeometry(0.02, 0.07, 8), M.hair, 0, -0.012, 0.082).rotation.x = Math.PI + 0.25;
  if (b === 'chops') for (const s of [1, -1]) add(head, sphere(0.04, 10, 8), M.hair, s * 0.078, 0.07, 0.03, 0.35, 1.15, 0.85);
}

function hat(head: THREE.Object3D, L: Look, M: Mats): void {
  const h = L.hat;
  if (h === 'none') return;
  const g = new THREE.Group();
  g.position.set(0, 0.19, -0.005); g.rotation.x = -0.12;
  head.add(g);
  const brim = (r: number, droop: number): THREE.Mesh => add(g, lathe([[0.09, 0.012], [r * 0.6, 0.002], [r, droop], [r, droop - 0.008], [r * 0.6, -0.008], [0.09, 0]], 1, 1, 28), M.hat);
  const band = (r: number, y: number): THREE.Mesh => add(g, new THREE.CylinderGeometry(r, r, 0.022, 24), M.accent, 0, y, 0);
  if (h === 'stetson') {
    brim(0.25, 0.03).scale.set(1, 1, 1.08);
    add(g, lathe([[0.105, 0], [0.1, 0.07], [0.085, 0.13], [0.05, 0.135], [0, 0.118]], 1, 1.1, 22), M.hat);
    band(0.106, 0.014).scale.z = 1.1;
  } else if (h === 'preacher') {
    brim(0.23, -0.004);
    add(g, new THREE.CylinderGeometry(0.098, 0.104, 0.085, 24), M.hat, 0, 0.042, 0);
    band(0.106, 0.014);
  } else if (h === 'bowler') {
    brim(0.15, 0.012);
    add(g, new THREE.SphereGeometry(0.106, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.hat, 0, 0, 0, 1, 1.05, 1.06);
    band(0.108, 0.012);
  } else if (h === 'tophat') {
    brim(0.16, 0.014);
    add(g, new THREE.CylinderGeometry(0.108, 0.098, 0.2, 24), M.hat, 0, 0.1, 0);
    band(0.103, 0.02);
  } else if (h === 'bicorne') {
    // A fore-and-aft crescent with a gold edge and a cockade.
    const body = add(g, new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.hat, 0, -0.01, 0, 1.05, 0.85, 0.42);
    body.rotation.y = Math.PI / 2;
    add(g, new THREE.TorusGeometry(0.2, 0.006, 6, 28, Math.PI), M.trim, 0, -0.01, 0, 0.42, 0.85, 1.05).rotation.y = Math.PI / 2;
    add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.008, 12), M.accent, 0.088, 0.07, 0).rotation.z = Math.PI / 2;
    add(g, new THREE.ConeGeometry(0.014, 0.16, 6), M.accent, 0, 0.2, 0);
  } else if (h === 'goggles') {
    g.position.set(0, 0.165, 0.01); g.rotation.x = 0;
    add(g, new THREE.TorusGeometry(0.1, 0.009, 6, 24), M.boots).rotation.x = Math.PI / 2;
    const lens = new THREE.MeshStandardMaterial({ color: 0x66e0ff, emissive: 0x2ac8ff, emissiveIntensity: 2.2, roughness: 0.1 });
    for (const s of [1, -1]) {
      const c = add(g, new THREE.CylinderGeometry(0.026, 0.03, 0.03, 14), M.trim, s * 0.04, 0.0, 0.093);
      c.rotation.x = Math.PI / 2;
      add(g, new THREE.CircleGeometry(0.022, 14), lens, s * 0.04, 0.0, 0.109);
    }
  } else if (h === 'crown') {
    g.position.set(0, 0.2, 0); g.rotation.x = 0;
    add(g, new THREE.TorusGeometry(0.094, 0.01, 6, 24), M.trim).rotation.x = Math.PI / 2;
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const s = add(g, new THREE.ConeGeometry(0.011, 0.1 + (i % 3) * 0.05, 5), M.trim, Math.sin(a) * 0.094, 0.06 + (i % 3) * 0.02, Math.cos(a) * 0.094);
      s.rotation.set(Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35);
    }
  } else if (h === 'bandana') {
    g.position.set(0, 0.17, 0); g.rotation.x = -0.1;
    add(g, new THREE.CylinderGeometry(0.101, 0.103, 0.04, 22, 1, true), M.accent); M.accent.side = THREE.DoubleSide;
    for (const r of [0.5, 0.9]) add(g, new THREE.BoxGeometry(0.03, 0.11, 0.006), M.accent, 0.03 - r * 0.04, -0.05, -0.106).rotation.set(0.4, 0, r - 0.6);
  }
}

export interface SkirtPanel { pivot: THREE.Group; angle: number; axis: THREE.Vector3 }

/** Coat shells, skirts and accessories. Returns the hanging panels the rig should swing. */
export function dressBody(J: Record<JointName, THREE.Group>, L: Look, M: Mats): SkirtPanel[] {
  const sw = L.shoulders, cd = 0.118 * L.chest;
  const panels: SkirtPanel[] = [];
  const chest = J.chest, hips = J.hips, spine = J.spine;
  const coatShell = (open: number): void => {
    // The coat is a slightly larger chest shell left open at the front to show the shirt.
    const prof: Array<[number, number]> = [[0.84, -0.06], [0.97, 0.08], [1.06, 0.2], [1.03, 0.275], [0.72, 0.335], [0.36, 0.355]];
    const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 22, open, Math.PI * 2 - open * 2);
    g.scale(sw * 1.05, 1, cd * 1.16);
    add(chest, g, M.coat);
    const b = 0.9 + L.belly * 0.44;
    const g2 = new THREE.LatheGeometry([[0.86, -0.06], [b, 0.06], [b, 0.15], [0.9, 0.25]].map(([r, y]) => new THREE.Vector2(r!, y!)), 22, open, Math.PI * 2 - open * 2);
    g2.scale(sw * 0.9, 1, cd * (1.08 + L.belly * 0.5));
    add(spine, g2, M.coat).position.z = L.belly * 0.03;
    // Lapels / collar.
    for (const s of [1, -1]) {
      const lap = add(chest, new THREE.BoxGeometry(0.05, 0.2, 0.012), M.accent, s * 0.055, 0.2, cd * 1.14);
      lap.rotation.set(-0.12, -s * 0.5, s * 0.22);
    }
  };
  const skirt = (len: number, from: number, to: number, count: number, rTop: number, rBot: number): void => {
    const span = (to - from) / count;
    for (let i = 0; i < count; i++) {
      const a0 = from + i * span, am = a0 + span / 2;
      const geo = new THREE.CylinderGeometry(rTop, rBot, len, 3, 3, true, a0 - 0.02, span + 0.04);
      geo.translate(0, -len / 2, 0); geo.scale(1, 1, 0.78);
      const pivot = new THREE.Group();
      const px = Math.sin(am) * rTop, pz = Math.cos(am) * rTop * 0.78;
      pivot.position.set(px, 0.07, pz);
      const m = new THREE.Mesh(geo, M.coat); m.position.set(-px, 0, -pz);
      pivot.add(m); hips.add(pivot);
      panels.push({ pivot, angle: am, axis: new THREE.Vector3(Math.cos(am), 0, -Math.sin(am)).normalize() });
    }
  };

  const waist = sw * 0.92;
  switch (L.coat) {
    case 'greatcoat': coatShell(0.3); skirt(0.62, 0.38, Math.PI * 2 - 0.38, 9, waist, waist * 1.5); break;
    case 'duster': coatShell(0.42); skirt(0.74, 0.5, Math.PI * 2 - 0.5, 9, waist, waist * 1.45); break;
    case 'robe': coatShell(0.12); skirt(0.84, 0.1, Math.PI * 2 - 0.1, 11, waist, waist * 1.7); break;
    case 'tailcoat': coatShell(0.55); skirt(0.56, Math.PI - 0.85, Math.PI + 0.85, 4, waist, waist * 1.15); break;
    case 'vest': coatShell(0.5); break;
    case 'poncho': {
      const g = lathe([[0.34, 0.36], [0.9, 0.3], [1.5, 0.08], [1.62, -0.12], [1.6, -0.14]], sw, cd * 1.9, 24);
      add(chest, g, M.coat);
      break;
    }
    case 'none': break;
  }
  // Belt and buckle for everyone.
  add(hips, new THREE.CylinderGeometry(1, 1, 0.045, 20), M.boots, 0, 0.085, 0, sw * 0.87, 1, cd * 1.08);
  add(hips, new THREE.BoxGeometry(0.05, 0.04, 0.012), M.trim, 0, 0.085, cd * 1.08);

  const X = L.extras;
  if (X.includes('epaulettes')) for (const s of [1, -1]) {
    add(chest, new THREE.CylinderGeometry(0.06, 0.07, 0.022, 14), M.trim, s * (sw + 0.005), 0.325, 0, 1.2, 1, 0.9);
    for (let i = 0; i < 6; i++) add(chest, new THREE.CylinderGeometry(0.005, 0.005, 0.05, 4), M.trim, s * (sw + 0.05 * Math.cos(i - 2.5) + 0.03), 0.295, 0.055 * Math.sin(i - 2.5));
  }
  if (X.includes('sash')) {
    const s = add(chest, new THREE.TorusGeometry(0.2, 0.016, 6, 28), M.accent, 0, 0.14, 0, sw * 5.1, cd * 6.6, 1.6);
    s.rotation.set(Math.PI / 2 - 0.1, 0.75, 0);
  }
  if (X.includes('medals')) for (let i = 0; i < 5; i++) {
    add(chest, new THREE.CylinderGeometry(0.013, 0.013, 0.005, 10), M.trim, 0.05 + (i % 3) * 0.032, 0.21 - Math.floor(i / 3) * 0.04, cd * 1.2).rotation.x = Math.PI / 2;
  }
  if (X.includes('chain')) {
    const ch = add(spine, new THREE.TorusGeometry(0.07, 0.006, 5, 20, Math.PI), M.trim, 0.02, 0.17, cd * (1.2 + L.belly * 0.55));
    ch.rotation.z = Math.PI; ch.scale.set(1, 0.55, 1);
    add(spine, new THREE.CylinderGeometry(0.022, 0.022, 0.008, 12), M.trim, -0.055, 0.13, cd * (1.22 + L.belly * 0.55)).rotation.x = Math.PI / 2;
  }
  if (X.includes('stole')) for (const s of [1, -1]) {
    add(chest, new THREE.BoxGeometry(0.06, 0.6, 0.012), M.accent, s * 0.075, 0.02, cd * 1.22).rotation.x = -0.06;
    add(chest, new THREE.BoxGeometry(0.03, 0.03, 0.014), M.trim, s * 0.075, -0.2, cd * 1.25);
  }
  if (X.includes('cravat')) {
    add(chest, sphere(0.04, 10, 8), M.accent, 0, 0.3, cd * 0.95, 1.2, 0.9, 0.6);
    add(chest, new THREE.ConeGeometry(0.035, 0.11, 8), M.accent, 0, 0.23, cd * 1.08, 1, 1, 0.4).rotation.x = Math.PI;
    add(chest, sphere(0.009, 8, 6), M.trim, 0, 0.285, cd * 1.2);
  }
  if (X.includes('collar')) add(J.neck, new THREE.CylinderGeometry(0.066, 0.075, 0.08, 16, 1, true), M.coat, 0, 0.01, -0.004);
  if (X.includes('bandolier')) {
    const b = add(chest, new THREE.TorusGeometry(0.2, 0.014, 5, 28), M.boots, 0, 0.13, 0, sw * 5.1, cd * 6.6, 1.5);
    b.rotation.set(Math.PI / 2 - 0.08, -0.75, 0);
    for (let i = 0; i < 7; i++) add(chest, new THREE.CylinderGeometry(0.007, 0.007, 0.03, 6), M.trim, 0.1 - i * 0.033, 0.25 - i * 0.04, cd * 1.2).rotation.z = 0.7;
  }
  if (X.includes('raven')) {
    const r = new THREE.Group();
    r.position.set(-sw - 0.01, 0.39, -0.01);
    add(r, sphere(0.05, 10, 8), M.dark, 0, 0, 0, 0.8, 0.9, 1.5);
    add(r, sphere(0.03, 10, 8), M.dark, 0, 0.045, 0.05);
    add(r, new THREE.ConeGeometry(0.01, 0.045, 5), M.boots, 0, 0.042, 0.09).rotation.x = Math.PI / 2;
    add(r, new THREE.ConeGeometry(0.03, 0.12, 4), M.dark, 0, -0.01, -0.1, 1, 1, 0.3).rotation.x = -Math.PI / 2 + 0.3;
    for (const s of [1, -1]) add(r, sphere(0.005, 6, 4), new THREE.MeshStandardMaterial({ color: 0xff2030, emissive: 0xff1020, emissiveIntensity: 5 }), s * 0.016, 0.052, 0.072);
    chest.add(r);
  }
  if (X.includes('coilpack')) {
    const p = new THREE.Group(); p.position.set(0, 0.16, -cd * 1.25);
    add(p, new THREE.BoxGeometry(0.2, 0.26, 0.09), M.boots);
    const glow = new THREE.MeshStandardMaterial({ color: 0x7fe6ff, emissive: 0x38c8ff, emissiveIntensity: 4 });
    for (const s of [1, -1]) {
      add(p, new THREE.CylinderGeometry(0.014, 0.014, 0.3, 8), M.trim, s * 0.06, 0.24, 0);
      for (let i = 0; i < 5; i++) add(p, new THREE.TorusGeometry(0.024, 0.005, 5, 12), M.trim, s * 0.06, 0.16 + i * 0.045, 0).rotation.x = Math.PI / 2;
      add(p, sphere(0.03, 10, 8), glow, s * 0.06, 0.41, 0);
    }
    chest.add(p);
  }
  return panels;
}

/** Signature weapons. Hand-held ones point along the hand's +Z; `tip` marks the business end. */
export function buildWeapon(kind: Weapon, M: Mats): { object: THREE.Object3D; tip: THREE.Object3D } {
  const g = new THREE.Group();
  g.position.set(0, -0.035, 0.01);
  const tip = new THREE.Object3D();
  const steel = new THREE.MeshStandardMaterial({ color: 0xcfd6dc, roughness: 0.22, metalness: 1 });
  const blade = (len: number, w: number, curve: number): void => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -w / 2); shape.quadraticCurveTo(len * 0.5, -w / 2 - curve, len, curve * 0.6);
    shape.quadraticCurveTo(len * 0.5, w / 2 - curve * 0.5, 0, w / 2);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.006, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1 });
    geo.rotateY(-Math.PI / 2); geo.translate(0.003, 0, 0.06);
    add(g, geo, steel);
    tip.position.set(0, curve * 0.6, len + 0.06);
  };
  const grip = (len = 0.12): THREE.Mesh => { const m = add(g, new THREE.CylinderGeometry(0.014, 0.016, len, 8), M.boots, 0, 0, 0); m.rotation.x = Math.PI / 2; return m; };
  switch (kind) {
    case 'saber':
      grip(); blade(0.86, 0.045, 0.07);
      add(g, new THREE.TorusGeometry(0.05, 0.007, 5, 14, Math.PI), M.trim, 0, -0.035, 0.03).rotation.y = Math.PI / 2;
      add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.008, 12), M.trim, 0, 0, 0.065).rotation.x = Math.PI / 2;
      break;
    case 'rapier':
      grip();
      add(g, new THREE.CylinderGeometry(0.003, 0.008, 0.95, 6), steel, 0, 0, 0.54).rotation.x = Math.PI / 2;
      add(g, new THREE.SphereGeometry(0.045, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.trim, 0, 0, 0.06).rotation.x = -Math.PI / 2;
      add(g, new THREE.ConeGeometry(0.012, 0.06, 6), M.trim, 0, 0, 1.03).rotation.x = Math.PI / 2;
      tip.position.set(0, 0, 1.05);
      break;
    case 'machete':
      grip(0.13); blade(0.6, 0.085, -0.02);
      break;
    case 'knife':
      grip(0.1); blade(0.3, 0.04, 0.01);
      add(g, new THREE.BoxGeometry(0.012, 0.07, 0.012), M.trim, 0, 0, 0.056);
      break;
    case 'megaphone': {
      grip(0.1);
      const horn = add(g, lathe([[0.02, 0], [0.03, 0.1], [0.06, 0.25], [0.12, 0.36], [0.125, 0.37]], 1, 1, 18), M.trim, 0, 0.05, -0.03);
      horn.rotation.x = Math.PI / 2; (horn.material as THREE.Material).side = THREE.DoubleSide;
      add(g, new THREE.TorusGeometry(0.123, 0.008, 5, 22), M.accent, 0, 0.05, 0.34);
      tip.position.set(0, 0.05, 0.36);
      break;
    }
    case 'knuckles':
      for (let i = 0; i < 4; i++) add(g, new THREE.TorusGeometry(0.012, 0.006, 5, 10), M.trim, -0.03 + i * 0.02, -0.015, 0.03).rotation.y = Math.PI / 2;
      add(g, new THREE.BoxGeometry(0.085, 0.016, 0.02), M.trim, 0, -0.015, 0.045);
      tip.position.set(0, -0.02, 0.06);
      break;
    case 'gauntlet': {
      // Worn on the forearm: brass bracer, coil and three arc prongs.
      g.position.set(0, -0.13, 0);
      add(g, new THREE.CylinderGeometry(0.058, 0.05, 0.2, 14), M.trim);
      const glow = new THREE.MeshStandardMaterial({ color: 0x7fe6ff, emissive: 0x38c8ff, emissiveIntensity: 4 });
      for (let i = 0; i < 4; i++) add(g, new THREE.TorusGeometry(0.062, 0.006, 5, 16), M.boots, 0, -0.07 + i * 0.045, 0).rotation.x = Math.PI / 2;
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; add(g, new THREE.ConeGeometry(0.008, 0.12, 5), M.trim, Math.sin(a) * 0.05, -0.2, Math.cos(a) * 0.05).rotation.x = Math.PI; }
      add(g, new THREE.SphereGeometry(0.022, 10, 8), glow, 0, -0.24, 0);
      tip.position.set(0, -0.26, 0);
      break;
    }
    case 'strings': {
      // A marionette control cross with trailing wires.
      const bar = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.7 });
      add(g, new THREE.BoxGeometry(0.26, 0.016, 0.026), bar, 0, -0.01, 0.05);
      add(g, new THREE.BoxGeometry(0.026, 0.016, 0.2), bar, 0, -0.01, 0.05);
      const wire = new THREE.MeshBasicMaterial({ color: 0xff3848 });
      for (const [x, z] of [[0.12, 0.05], [-0.12, 0.05], [0, 0.14], [0, -0.04]] as const) add(g, new THREE.CylinderGeometry(0.0016, 0.0016, 0.32, 3), wire, x, -0.17, z);
      tip.position.set(0, -0.3, 0.1);
      break;
    }
  }
  g.add(tip);
  return { object: g, tip };
}
