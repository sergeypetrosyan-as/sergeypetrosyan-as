// Procedural molecular props: proteins, antibodies, receptors, small molecules, DNA,
// the mitotic spindle, lipid bilayer, signalling cascades, radiation beams and particle motes.
// Everything is a simplified educational representation, not a structural model.
import * as THREE from 'three';
import { organicMaterial, glowTexture, type OrganicMaterial, type OrganicOptions } from './common.ts';
import { Rng, TAU, clamp01, lerp, smooth, span } from '../core/util.ts';
import {
  Kit, blobGeometry, merge, plain, staticGeo, softShader, makeGlowPoints, noRaycast, tint, GLSL_NOISE, FOG_FADE, type Lobe,
} from './mol-kit.ts';

export interface Prop { readonly group: THREE.Group; update(dt: number, time: number): void; dispose(): void }

const Y = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _d = new THREE.Vector3();
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _s = new THREE.Vector3(), _col = new THREE.Color();
const GREY = new THREE.Color(0x646b72);
const SIGNAL = new THREE.Color(0xffb24d);

function bioMat(color: THREE.ColorRepresentation, seed: number, extra: Partial<OrganicOptions> = {}): OrganicMaterial {
  return organicMaterial({
    color, rim: tint(color, 0xcfeeff, 0.55), rimStrength: 0.5, rimPower: 2.4, inner: color, innerStrength: 0.1,
    wobble: 0.03, wobbleScale: 2.4, wobbleSpeed: 0.6, detail: 0.45, roughness: 0.48, clearcoat: 0.45, seed, ...extra,
  });
}

function tag<T extends Prop>(prop: T): T {
  prop.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.userData.prop = prop; });
  return prop;
}

/** Thermal jitter: a small seeded wander of rotation (and optionally position). */
function jitter(obj: THREE.Object3D, time: number, seed: number, rot: number, pos = 0): void {
  obj.rotation.set(
    Math.sin(time * 1.7 + seed) * rot + Math.sin(time * 4.3 + seed * 2.1) * rot * 0.4,
    Math.sin(time * 1.3 + seed * 1.7) * rot + Math.sin(time * 3.7 + seed * 0.6) * rot * 0.4,
    Math.cos(time * 1.9 + seed * 0.9) * rot + Math.sin(time * 5.1 + seed * 1.3) * rot * 0.3,
  );
  if (pos > 0) obj.position.set(Math.sin(time * 2.3 + seed * 3.1) * pos, Math.sin(time * 2.9 + seed * 1.9) * pos, Math.cos(time * 2.1 + seed * 2.7) * pos);
}

function glowSprite(kit: Kit, color: THREE.ColorRepresentation, size: number, opacity: number): THREE.Sprite {
  const mat = kit.own(new THREE.SpriteMaterial({ map: glowTexture(), color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity }));
  const s = new THREE.Sprite(mat);
  s.scale.setScalar(size);
  s.raycast = noRaycast;
  return s;
}

const unitSphere = (): THREE.BufferGeometry => staticGeo('sphere', () => new THREE.IcosahedronGeometry(1, 2));
const unitCylinder = (): THREE.BufferGeometry => staticGeo('cyl', () => new THREE.CylinderGeometry(1, 1, 1, 7, 1, false));
/** Cone with its base on y=0 and apex at y=1. */
const unitSpike = (): THREE.BufferGeometry => staticGeo('spike', () => new THREE.ConeGeometry(1, 1, 7, 1, false).translate(0, 0.5, 0));

/* ------------------------------------------------------------------ protein */

/** A compact chain of overlapping lobes, normalised to a bounding radius. */
function proteinLobes(rng: Rng, radius: number, n: number, elongate: number): Lobe[] {
  const out: Lobe[] = [];
  for (let i = 0; i < n; i++) {
    const r = rng.range(0.34, 0.52);
    if (i === 0) { out.push({ x: 0, y: 0, z: 0, r }); continue; }
    const p = out[Math.floor(rng.next() * out.length)]!;
    const u = rng.range(-1, 1), a = rng.range(0, TAU), h = Math.sqrt(1 - u * u), d = (p.r + r) * 0.62;
    out.push({ x: p.x + Math.cos(a) * h * d, y: p.y + u * d, z: p.z + Math.sin(a) * h * d, r });
  }
  let cx = 0, cy = 0, cz = 0;
  for (const l of out) { l.y *= elongate; cx += l.x; cy += l.y; cz += l.z; }
  cx /= n; cy /= n; cz /= n;
  let bound = 0;
  for (const l of out) { l.x -= cx; l.y -= cy; l.z -= cz; bound = Math.max(bound, Math.hypot(l.x, l.y, l.z) + l.r); }
  const k = radius / bound;
  for (const l of out) { l.x *= k; l.y *= k; l.z *= k; l.r *= k; }
  return out;
}

const proteinGeo = (kit: Kit, seed: number, lobes: number, elongate: number): THREE.BufferGeometry =>
  kit.shared(`protein:${seed}:${lobes}:${elongate}`, () => blobGeometry(proteinLobes(new Rng(seed * 7919 + 13), 1, lobes, elongate), 0.07, 3));

/** Blobby protein: a cluster of merged-looking spheres (one geometry), deterministic by seed. */
export function makeProtein(o: { radius?: number; seed?: number; color?: THREE.ColorRepresentation; lobes?: number; elongate?: number }): Prop {
  const seed = o.seed ?? 1, kit = new Kit();
  const mat = kit.own(bioMat(o.color ?? 0x6f8fb0, seed));
  const mesh = new THREE.Mesh(proteinGeo(kit, seed, Math.max(1, o.lobes ?? 7), o.elongate ?? 1), mat);
  mesh.scale.setScalar(o.radius ?? 1);
  kit.group.add(mesh);
  return tag({
    group: kit.group,
    update: (_dt: number, time: number) => jitter(mesh, time, seed, 0.06),
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ antibody */

const AB_ARM: Lobe[] = [
  { x: 0, y: 0.1, z: 0, r: 0.085 },
  { x: -0.1, y: 0.36, z: 0.03, r: 0.2 }, { x: -0.1, y: 0.8, z: -0.03, r: 0.2 },
  { x: 0.11, y: 0.38, z: -0.04, r: 0.185, shade: 1.3 }, { x: 0.11, y: 0.8, z: 0.04, r: 0.185, shade: 1.3 },
];
const AB_FC: Lobe[] = [
  { x: 0, y: -0.1, z: 0, r: 0.085, shade: 1 },
  { x: -0.1, y: -0.4, z: 0, r: 0.19 }, { x: 0.1, y: -0.4, z: 0, r: 0.19 },
  { x: -0.09, y: -0.82, z: 0.02, r: 0.2 }, { x: 0.09, y: -0.82, z: -0.02, r: 0.2 },
];

/** Y-shaped antibody (two Fab arms + Fc stem) built from blobby domains; tips are the binding sites. `group` origin at the hinge, arms toward +Y. */
export function makeAntibody(o: { color?: THREE.ColorRepresentation; scale?: number; seed?: number } = {}): Prop & { readonly tips: [THREE.Object3D, THREE.Object3D] } {
  const seed = o.seed ?? 1, kit = new Kit(), color = o.color ?? 0xd2bd84;
  const mat = kit.own(bioMat(color, seed, { vertexColors: true, wobble: 0.02, wobbleScale: 4 }));
  const armGeo = kit.shared('antibody:arm', () => blobGeometry(AB_ARM, 0.035, 3));
  const fcGeo = kit.shared('antibody:fc', () => blobGeometry(AB_FC, 0.035, 3));
  const body = new THREE.Group();
  body.scale.setScalar(o.scale ?? 1);
  const arms: THREE.Group[] = [], tips: THREE.Object3D[] = [];
  for (const side of [1, -1]) {
    const arm = new THREE.Group(), mesh = new THREE.Mesh(armGeo, mat), tip = new THREE.Object3D();
    if (side < 0) mesh.rotation.y = Math.PI; // light chain on the outside of both arms
    tip.position.set(0, 1.03, 0);
    arm.add(mesh, tip);
    arm.rotation.z = side * 0.62;
    body.add(arm); arms.push(arm); tips.push(tip);
  }
  const fc = new THREE.Mesh(fcGeo, mat);
  body.add(fc);
  kit.group.add(body);
  return tag({
    group: kit.group, tips: [tips[0]!, tips[1]!] as [THREE.Object3D, THREE.Object3D],
    update: (_dt: number, time: number) => {
      // Hinge flexibility: the Fab arms and the Fc stem wag independently.
      arms[0]!.rotation.set(Math.sin(time * 1.1 + seed) * 0.07, 0, 0.62 + Math.sin(time * 0.9 + seed * 2.3) * 0.07);
      arms[1]!.rotation.set(Math.sin(time * 1.3 + seed * 1.7) * 0.07, 0, -0.62 + Math.sin(time * 0.8 + seed * 0.7) * 0.07);
      fc.rotation.set(Math.sin(time * 0.7 + seed * 3.1) * 0.05, Math.sin(time * 0.5 + seed) * 0.08, Math.sin(time * 0.6 + seed * 1.3) * 0.04);
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ receptor */

export interface Receptor extends Prop {
  /** Ligand / drug docking point, outside the cell. */
  readonly site: THREE.Object3D;
  /** Inside pocket (ATP site). */
  readonly kinaseSite: THREE.Object3D;
  /** 0 off … 1 signalling: kinase domain glows and pulses. */
  setActivity(a: number): void;
  /** 0..1 blocked look (greyed, glow off). */
  setBlocked(b: number): void;
}

type ReceptorKind = 'rtk' | 'pd1' | 'pdl1' | 'tcr' | 'mhc' | 'ctla4' | 'generic';
interface RecSpec { ecto: Lobe[]; cyto: Lobe[]; stalks: number[]; site: [number, number, number]; pocket: [number, number, number]; color: number; peptide?: boolean }
const TAIL: Lobe[] = [{ x: 0, y: -0.52, z: 0, r: 0.12 }, { x: 0.05, y: -0.72, z: 0.02, r: 0.14 }];
const REC: Record<ReceptorKind, RecSpec> = {
  // Receptor tyrosine kinase (EGFR-like): four stacked extracellular domains, bilobed kinase with the ATP cleft between the lobes.
  rtk: {
    ecto: [{ x: 0, y: 0.56, z: 0, r: 0.24 }, { x: 0.12, y: 0.96, z: 0.04, r: 0.27 }, { x: -0.08, y: 1.36, z: -0.03, r: 0.26 }, { x: 0.1, y: 1.74, z: 0.02, r: 0.24 }],
    cyto: [{ x: 0, y: -0.5, z: 0, r: 0.14 }, { x: -0.02, y: -0.84, z: 0, r: 0.26 }, { x: 0.04, y: -1.32, z: 0, r: 0.33 }],
    stalks: [0], site: [0.1, 2.02, 0.02], pocket: [0.27, -1.04, 0], color: 0x5b8fb0,
  },
  pd1: { ecto: [{ x: 0, y: 0.46, z: 0, r: 0.14 }, { x: 0, y: 0.76, z: 0, r: 0.3 }], cyto: TAIL, stalks: [0], site: [0, 1.09, 0], pocket: [0.16, -0.66, 0], color: 0x8a79b8 },
  pdl1: { ecto: [{ x: 0, y: 0.62, z: 0, r: 0.27 }, { x: 0.03, y: 1.1, z: 0, r: 0.28 }], cyto: TAIL, stalks: [0], site: [0.03, 1.42, 0], pocket: [0.16, -0.66, 0], color: 0xb86a6a },
  tcr: {
    ecto: [{ x: -0.2, y: 0.62, z: 0, r: 0.25 }, { x: -0.19, y: 1.08, z: 0.02, r: 0.25 }, { x: 0.2, y: 0.62, z: 0, r: 0.25, shade: 1.2 }, { x: 0.19, y: 1.08, z: -0.02, r: 0.25, shade: 1.2 }],
    cyto: [{ x: -0.2, y: -0.52, z: 0, r: 0.11 }, { x: 0.2, y: -0.52, z: 0, r: 0.11 }, { x: 0, y: -0.68, z: 0, r: 0.16 }],
    stalks: [-0.2, 0.2], site: [0, 1.36, 0], pocket: [0.14, -0.7, 0], color: 0x5fa39a,
  },
  // MHC class I: heavy chain + beta-2 microglobulin, with the peptide lying in the groove on top.
  mhc: {
    ecto: [{ x: -0.15, y: 0.6, z: 0, r: 0.25 }, { x: 0.2, y: 0.62, z: 0, r: 0.21, shade: 1.25 }, { x: -0.13, y: 1.03, z: 0, r: 0.27 }, { x: 0.14, y: 1.05, z: 0, r: 0.27 }],
    cyto: TAIL.map((l) => ({ ...l, x: l.x - 0.15 })), stalks: [-0.15], site: [0, 1.32, 0], pocket: [0, -0.66, 0], color: 0xb09a62, peptide: true,
  },
  ctla4: {
    ecto: [{ x: -0.17, y: 0.68, z: 0, r: 0.25 }, { x: 0.17, y: 0.68, z: 0, r: 0.25 }, { x: -0.17, y: 0.44, z: 0, r: 0.12 }, { x: 0.17, y: 0.44, z: 0, r: 0.12 }],
    cyto: [{ x: -0.17, y: -0.52, z: 0, r: 0.11 }, { x: 0.17, y: -0.52, z: 0, r: 0.11 }, { x: -0.17, y: -0.7, z: 0, r: 0.12 }, { x: 0.17, y: -0.7, z: 0, r: 0.12 }],
    stalks: [-0.17, 0.17], site: [0, 0.98, 0], pocket: [0, -0.84, 0], color: 0x7a84c2,
  },
  generic: {
    ecto: [{ x: 0, y: 0.58, z: 0, r: 0.22 }, { x: 0.05, y: 0.95, z: 0, r: 0.3 }], cyto: [{ x: 0, y: -0.58, z: 0, r: 0.2 }, { x: 0.03, y: -0.9, z: 0, r: 0.23 }],
    stalks: [0], site: [0.05, 1.28, 0], pocket: [0.2, -0.76, 0], color: 0x7d93a6,
  },
};

function ectoGeo(spec: RecSpec): THREE.BufferGeometry {
  const shaded = spec.ecto.some((l) => l.shade !== undefined);
  const parts = [blobGeometry(spec.ecto, 0.05, 3)];
  for (const x of spec.stalks) {
    // The transmembrane helix: a slim rod crossing the bilayer (y = -0.45 … 0.45).
    const cyl = plain(new THREE.CylinderGeometry(0.072, 0.072, 0.92, 10, 1, false).translate(x, 0, 0));
    if (shaded) cyl.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cyl.getAttribute('position').count * 3).fill(0.85), 3));
    parts.push(cyl);
  }
  return merge(parts);
}

/** Transmembrane receptor: extracellular domain (+Y), a stalk through the membrane plane (y=0), intracellular kinase domain (−Y). */
export function makeReceptor(o: { kind?: ReceptorKind; color?: THREE.ColorRepresentation; scale?: number; seed?: number } = {}): Receptor {
  const kind = o.kind ?? 'generic', spec = REC[kind], seed = o.seed ?? 1, kit = new Kit();
  const baseE = new THREE.Color(o.color ?? spec.color), baseK = tint(baseE, 0x1b2a36, 0.22);
  const matE = kit.own(bioMat(baseE, seed, { vertexColors: spec.ecto.some((l) => l.shade !== undefined), wobble: 0.018, wobbleScale: 4 }));
  const matK = kit.own(bioMat(baseK, seed + 5, { wobble: 0.018, wobbleScale: 4, emissive: SIGNAL, emissiveIntensity: 0 }));
  const rimE = matE.organic.uRimStrength.value, rimK = matK.organic.uRimStrength.value;
  const body = new THREE.Group();
  body.scale.setScalar(o.scale ?? 1);
  body.add(new THREE.Mesh(kit.shared(`rec:e:${kind}`, () => ectoGeo(spec)), matE));
  body.add(new THREE.Mesh(kit.shared(`rec:k:${kind}`, () => blobGeometry(spec.cyto, 0.05, 3)), matK));
  const site = new THREE.Object3D(), kinaseSite = new THREE.Object3D();
  site.position.fromArray(spec.site); kinaseSite.position.fromArray(spec.pocket);
  const glow = glowSprite(kit, SIGNAL, 1.1, 0);
  glow.position.copy(kinaseSite.position);
  body.add(site, kinaseSite, glow);
  let pepMat: OrganicMaterial | null = null;
  if (spec.peptide) {
    // The presented peptide (antigen) in the MHC groove: the thing a T-cell receptor reads.
    pepMat = kit.own(bioMat(0xf0c46a, seed + 9, { wobble: 0, emissive: 0xf0a040, emissiveIntensity: 0.7 }));
    const pep = new THREE.Mesh(staticGeo('peptide', () => new THREE.CapsuleGeometry(0.055, 0.26, 3, 8).rotateZ(Math.PI / 2)), pepMat);
    pep.position.set(spec.site[0], spec.site[1] - 0.06, spec.site[2]);
    body.add(pep);
  }
  kit.group.add(body);
  let activity = 0, blocked = 0;
  return tag({
    group: kit.group, site, kinaseSite,
    setActivity: (a: number) => { activity = clamp01(a); },
    setBlocked: (b: number) => { blocked = clamp01(b); },
    update: (_dt: number, time: number) => {
      // Receptors sway about their anchor in the fluid membrane.
      body.rotation.set(Math.sin(time * 0.9 + seed * 1.3) * 0.05, Math.sin(time * 0.4 + seed) * 0.12, Math.cos(time * 1.1 + seed * 2.1) * 0.05);
      const a = activity * (1 - blocked), pulse = 0.65 + 0.35 * Math.sin(time * 7 + seed);
      matK.emissiveIntensity = a * pulse * 1.3;
      glow.material.opacity = a * pulse * 0.75;
      glow.scale.setScalar(0.9 + 0.35 * pulse * a);
      glow.visible = a > 0.01;
      matE.color.copy(baseE).lerp(GREY, blocked * 0.85);
      matK.color.copy(baseK).lerp(GREY, blocked * 0.85);
      matE.organic.uRimStrength.value = rimE * (1 - 0.75 * blocked);
      matK.organic.uRimStrength.value = rimK * (1 - 0.75 * blocked) + a * 0.3;
      if (pepMat) pepMat.emissiveIntensity = 0.7 * (1 - 0.8 * blocked);
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ small molecules */

type SmallKind = 'drug' | 'ligand' | 'atp' | 'cytokine' | 'chemo' | 'oxygen' | 'glucose';
interface SmallSpec { color: number; glow: number; build: () => THREE.BufferGeometry; flat?: boolean; vertexColors?: boolean }

function facets(parts: Array<{ g: THREE.BufferGeometry; p: [number, number, number]; s?: [number, number, number]; r?: number }>): THREE.BufferGeometry {
  return merge(parts.map(({ g, p, s, r }) => {
    const out = plain(g);
    if (r) out.rotateZ(r).rotateX(r * 0.7);
    if (s) out.scale(s[0], s[1], s[2]);
    return out.translate(p[0], p[1], p[2]);
  }));
}
const ring = (n: number, R: number, r: number): Lobe[] => Array.from({ length: n }, (_, i) => ({ x: Math.cos((i / n) * TAU) * R, y: Math.sin((i / n) * TAU) * R, z: (i % 2 ? 1 : -1) * r * 0.25, r }));

const SMALL: Record<SmallKind, SmallSpec> = {
  // Faceted, crystalline read for man-made drugs; soft blobs for the body's own molecules.
  drug: {
    color: 0x49c9be, glow: 0x7af5e6, flat: true,
    build: () => facets([
      { g: new THREE.DodecahedronGeometry(0.105, 0), p: [0, 0, 0] },
      { g: new THREE.IcosahedronGeometry(0.07, 0), p: [0.125, 0.035, 0.01], r: 0.6 },
      { g: new THREE.OctahedronGeometry(0.06, 0), p: [-0.11, 0.055, 0.03], r: 0.9 },
    ]),
  },
  chemo: {
    color: 0xb6c45c, glow: 0xe2f07a, flat: true,
    build: () => facets([
      { g: new THREE.OctahedronGeometry(0.1, 0), p: [0, 0, 0], s: [1, 1.35, 1] },
      { g: new THREE.TetrahedronGeometry(0.075, 0), p: [0.1, -0.03, 0.02], r: 0.5 },
      { g: new THREE.TetrahedronGeometry(0.07, 0), p: [-0.095, 0.04, -0.02], r: 1.7 },
    ]),
  },
  ligand: { color: 0xdfa256, glow: 0xffc980, build: () => blobGeometry(proteinLobes(new Rng(5), 0.15, 4, 1.25), 0.014, 2) },
  cytokine: { color: 0xc78abb, glow: 0xf0a8e0, build: () => blobGeometry(proteinLobes(new Rng(9), 0.16, 5, 1), 0.014, 2) },
  atp: {
    color: 0xe9b94a, glow: 0xffd070, vertexColors: true,
    // Adenosine (two fused lobes) trailing its three phosphates.
    build: () => blobGeometry([
      { x: -0.105, y: 0.03, z: 0, r: 0.075, shade: 0.8 }, { x: -0.03, y: -0.005, z: 0.01, r: 0.06, shade: 0.9 },
      { x: 0.05, y: 0, z: 0, r: 0.05, shade: 1.35 }, { x: 0.12, y: 0.025, z: 0, r: 0.05, shade: 1.35 }, { x: 0.19, y: 0, z: 0.012, r: 0.05, shade: 1.35 },
    ], 0.012, 2),
  },
  oxygen: { color: 0xd9584c, glow: 0xff8a78, build: () => blobGeometry([{ x: -0.045, y: 0, z: 0, r: 0.07 }, { x: 0.045, y: 0, z: 0, r: 0.07 }], 0.012, 2) },
  glucose: { color: 0xe3dcc2, glow: 0xfff2c8, build: () => blobGeometry([...ring(6, 0.082, 0.046), { x: 0.14, y: 0.035, z: 0.02, r: 0.036 }], 0.012, 2) },
};

/** Small molecule drug / ligand / ATP / cytokine: compact faceted or blobby shape with an emissive core. */
export function makeSmallMolecule(o: { kind?: SmallKind; color?: THREE.ColorRepresentation; scale?: number; seed?: number } = {}): Prop {
  const kind = o.kind ?? 'drug', spec = SMALL[kind], seed = o.seed ?? 1, kit = new Kit(), color = o.color ?? spec.color;
  const glowColor = o.color !== undefined ? tint(o.color, 0xffffff, 0.35) : new THREE.Color(spec.glow);
  const mat = kit.own(bioMat(color, seed, {
    wobble: spec.flat ? 0 : 0.008, wobbleScale: 9, wobbleSpeed: 1.2, vertexColors: spec.vertexColors ?? false,
    emissive: glowColor, emissiveIntensity: 0.28, roughness: spec.flat ? 0.3 : 0.45, clearcoat: spec.flat ? 0.8 : 0.45,
  }));
  if (spec.flat) mat.flatShading = true;
  const body = new THREE.Group(), mesh = new THREE.Mesh(kit.shared(`small:${kind}`, spec.build), mat);
  const glow = glowSprite(kit, glowColor, 0.62, 0.42);
  body.add(mesh, glow);
  body.scale.setScalar(o.scale ?? 1);
  kit.group.add(body);
  const rng = new Rng(seed * 311 + 7);
  const axis = new THREE.Vector3(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)).normalize(), rate = rng.range(0.5, 1.2);
  mesh.quaternion.setFromAxisAngle(axis, rng.range(0, TAU));
  return tag({
    group: kit.group,
    update: (dt: number, time: number) => {
      // Brownian tumbling.
      mesh.rotateOnAxis(axis, dt * rate);
      mesh.rotateY(dt * Math.sin(time * 1.9 + seed) * 0.9);
      glow.material.opacity = 0.36 + 0.1 * Math.sin(time * 3.1 + seed * 2);
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ DNA */

export interface Dna extends Prop {
  readonly length: number;
  /** World-independent local point at fraction f (0..1) along the axis. */
  pointAt(f: number, out?: THREE.Vector3): THREE.Vector3;
  /** Break at fraction f: 'single' nicks one strand, 'double' severs both with frayed ends and a small gap; returns an id. */
  breakAt(f: number, type: 'single' | 'double'): number;
  /** Animate repair of a break (0 broken … 1 repaired, removes it at 1). */
  repair(id: number, k: number): void;
  /** Mark a mutation: one base pair recoloured and glowing. */
  mutate(f: number, color?: THREE.ColorRepresentation): void;
  /** Crosslink/adduct marker on the helix (chemotherapy alkylation visual). */
  adduct(f: number): void;
  /** Removes mutations, adducts and breaks. */
  clearMarks(): void;
}

/** Angular offset between the two backbones: less than half a turn, which opens the major and minor grooves. */
const GROOVE = 0.72 * Math.PI;
/** A (green) pairs with T (terracotta), G (ochre) with C (blue): muted, distinguishable. */
const BASES = [new THREE.Color(0x6fae8f), new THREE.Color(0xc77a62), new THREE.Color(0xc9a95a), new THREE.Color(0x5f8fc4)];
const PAIR = [1, 0, 3, 2];

class HelixCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private readonly R: number, private readonly L: number, private readonly turns: number, private readonly phase: number) { super(); }
  // Right-handed, like B-DNA.
  override getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    const a = t * this.turns * TAU + this.phase;
    return target.set(Math.cos(a) * this.R, (t - 0.5) * this.L, -Math.sin(a) * this.R);
  }
  override getPointAt(u: number, target?: THREE.Vector3): THREE.Vector3 { return this.getPoint(u, target); }
  override getTangent(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    const w = this.turns * TAU, a = t * w + this.phase;
    return target.set(-Math.sin(a) * this.R * w, this.L, -Math.cos(a) * this.R * w).normalize();
  }
  override getTangentAt(u: number, target?: THREE.Vector3): THREE.Vector3 { return this.getTangent(u, target); }
}

/** DNA double helix along +Y, centred. Backbones as tubes, base pairs as coloured rungs (instanced). */
export function makeDna(o: { length?: number; turns?: number; radius?: number; seed?: number } = {}): Dna {
  const R = o.radius ?? 1, length = o.length ?? 13.6 * R, turns = o.turns ?? length / (3.4 * R), seed = o.seed ?? 1;
  const bp = Math.max(4, Math.round(turns * 10.5)), N = bp * 3, RAD = 8, tubeR = 0.17 * R, SEG = RAD * 6;
  const kit = new Kit(), rng = new Rng(seed * 977 + 3);
  const curves = [new HelixCurve(R, length, turns, 0), new HelixCurve(R, length, turns, GROOVE)];

  const backMat = kit.own(bioMat(0x5d7fae, seed, { wobble: 0.022 * R, wobbleScale: 1.7 / R, detail: 0.5, rimStrength: 0.55 }));
  const strands = curves.map((c) => {
    const geo = kit.own(new THREE.TubeGeometry(c, N, tubeR, RAD, false));
    const index = geo.index!;
    const mesh = new THREE.Mesh(geo, backMat);
    kit.group.add(mesh);
    return { index, orig: (index.array as Uint16Array | Uint32Array).slice() };
  });

  const seq = Array.from({ length: bp }, () => Math.floor(rng.next() * 4));
  const rungMat = kit.own(organicMaterial({ color: 0xffffff, rim: 0xcfe6ff, rimStrength: 0.28, innerStrength: 0, roughness: 0.55, clearcoat: 0.3, seed }));
  const rungs = kit.own(new THREE.InstancedMesh(unitCylinder(), rungMat, bp * 2));
  rungs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const FRAY = 120, ADD = 48, GLOW = 96;
  const frays = kit.own(new THREE.InstancedMesh(unitSpike(), backMat, FRAY));
  const adductMat = kit.own(bioMat(0xc3cc58, seed + 3, { wobble: 0.12, wobbleScale: 3, emissive: 0x9aa830, emissiveIntensity: 0.5 }));
  const adducts = kit.own(new THREE.InstancedMesh(unitSphere(), adductMat, ADD));
  frays.count = 0; adducts.count = 0;
  frays.frustumCulled = false; adducts.frustumCulled = false;
  const glows = makeGlowPoints(kit, GLOW);
  const glowBase = new Float32Array(GLOW), glowPhase = new Float32Array(GLOW);
  let glowCount = 0;
  kit.group.add(rungs, frays, adducts, glows.points);

  interface Break { f: number; type: 'single' | 'double'; k: number }
  const breaks = new Map<number, Break>();
  const mutations = new Map<number, THREE.Color>();
  const adductAt: number[] = [];
  let nextId = 1;

  const bpIndex = (f: number): number => Math.min(bp - 1, Math.max(0, Math.floor(clamp01(f) * bp)));
  const addGlow = (p: THREE.Vector3, c: THREE.Color, size: number, alpha: number): void => {
    if (glowCount >= GLOW) return;
    const i = glowCount++;
    glows.pos.set([p.x, p.y, p.z], i * 3);
    glows.col.set([c.r, c.g, c.b, alpha], i * 4);
    glows.size[i] = size; glowBase[i] = alpha; glowPhase[i] = i * 1.7 + p.y;
  };
  const putFray = (strand: number, t: number, dir: number, strength: number, salt: number): void => {
    const c = curves[strand]!;
    c.getPoint(clamp01(t), _a); c.getTangent(clamp01(t), _b).multiplyScalar(dir);
    _c.set(_a.x, 0, _a.z).normalize(); _d.crossVectors(_b, _c).normalize();
    for (let j = 0; j < 3 && frays.count < FRAY; j++) {
      const ang = salt * 2.4 + j * 2.6;
      // One stub capping the cut tube, two thinner strands peeling away from it.
      if (j === 0) _s.copy(_b); else _s.copy(_b).addScaledVector(_c, Math.cos(ang) * 0.9).addScaledVector(_d, Math.sin(ang) * 0.9).normalize();
      _q.setFromUnitVectors(Y, _s);
      const w = (j === 0 ? tubeR : tubeR * 0.42) * (0.35 + 0.65 * strength), h = (j === 0 ? 0.5 : 0.62) * R * strength;
      frays.setMatrixAt(frays.count++, _m.compose(_a, _q, _s.set(w, h, w)));
    }
  };

  function refresh(): void {
    for (const s of strands) (s.index.array as Uint16Array | Uint32Array).set(s.orig);
    const rungScale = new Float32Array(bp).fill(1);
    frays.count = 0; adducts.count = 0; glowCount = 0;

    for (const [id, b] of breaks) {
      const c = b.f * N, h = (b.type === 'double' ? 3.6 : 1.6) * (1 - b.k), open = 1 - b.k;
      const j0 = Math.max(0, Math.round(c - h)), j1 = Math.min(N, Math.round(c + h));
      for (let s = 0; s < (b.type === 'double' ? 2 : 1); s++) {
        if (j1 <= j0) continue;
        (strands[s]!.index.array as Uint16Array | Uint32Array).fill(0, j0 * SEG, j1 * SEG);
        putFray(s, j0 / N, 1, open, id + s * 3.3);
        putFray(s, j1 / N, -1, open, id + s * 3.3 + 1.7);
      }
      if (b.type === 'double') {
        const half = h / 3 + 0.25;
        for (let i = 0; i < bp; i++) if (Math.abs(i + 0.5 - b.f * bp) < half) rungScale[i] = 0;
      }
      // Damage reads hot orange; as repair proceeds the glow cools to the repair-enzyme green and fades.
      _col.setRGB(lerp(1, 0.3, b.k), lerp(0.33, 1, b.k), lerp(0.2, 0.75, b.k));
      if (b.type === 'double') _a.set(0, (b.f - 0.5) * length, 0); else curves[0]!.getPoint(b.f, _a);
      addGlow(_a, _col, (b.type === 'double' ? 3.4 : 1.8) * R, 0.75 * (1 - smooth(span(b.k, 0.75, 1))));
    }

    for (let i = 0; i < bp; i++) {
      const t = (i + 0.5) / bp, mut = mutations.get(i), sc = rungScale[i]!;
      curves[0]!.getPoint(t, _a); curves[1]!.getPoint(t, _b);
      _c.addVectors(_a, _b).multiplyScalar(0.5);
      for (let h = 0; h < 2; h++) {
        const from = h === 0 ? _a : _b;
        _d.subVectors(_c, from);
        const len = _d.length();
        _q.setFromUnitVectors(Y, _d.divideScalar(len || 1));
        _d.addVectors(from, _c).multiplyScalar(0.5);
        const rr = (mut ? 0.17 : 0.105) * R * sc;
        rungs.setMatrixAt(i * 2 + h, _m.compose(_d, _q, _s.set(rr, len * 0.98 * sc, rr)));
        const base = h === 0 ? seq[i]! : PAIR[seq[i]!]!;
        rungs.setColorAt(i * 2 + h, mut ? _col.copy(mut).multiplyScalar(h === 0 ? 1.6 : 1.2) : BASES[base]!);
      }
      if (mut) addGlow(_c, mut, 2.2 * R, 0.7);
    }

    for (const i of adductAt) {
      if (adducts.count >= ADD) break;
      const t = (i + 0.5) / bp;
      curves[0]!.getPoint(t, _a); curves[1]!.getPoint(t, _b);
      _c.addVectors(_a, _b).multiplyScalar(0.5);
      _d.subVectors(_b, _a).normalize();
      _q.setFromUnitVectors(Y, _d);
      // A lumpy bridge welded across the two strands.
      adducts.setMatrixAt(adducts.count++, _m.compose(_c, _q, _s.set(0.3 * R, 0.52 * R, 0.3 * R)));
      addGlow(_c, _col.set(0xd6e04a), 1.9 * R, 0.5);
    }

    for (const s of strands) s.index.needsUpdate = true;
    rungs.instanceMatrix.needsUpdate = true;
    if (rungs.instanceColor) rungs.instanceColor.needsUpdate = true;
    frays.instanceMatrix.needsUpdate = true;
    adducts.instanceMatrix.needsUpdate = true;
    for (let i = glowCount; i < GLOW; i++) { glows.col[i * 4 + 3] = 0; glows.size[i] = 0; }
    glows.commit();
  }
  refresh();

  return tag<Dna>({
    group: kit.group, length,
    pointAt: (f: number, out = new THREE.Vector3()) => out.set(0, (clamp01(f) - 0.5) * length, 0),
    breakAt: (f: number, type: 'single' | 'double') => {
      const id = nextId++;
      breaks.set(id, { f: clamp01(f), type, k: 0 });
      refresh();
      return id;
    },
    repair: (id: number, k: number) => {
      const b = breaks.get(id);
      if (!b) return;
      if (k >= 1) breaks.delete(id); else b.k = clamp01(k);
      refresh();
    },
    mutate: (f: number, color: THREE.ColorRepresentation = 0xff5d73) => { mutations.set(bpIndex(f), new THREE.Color(color)); refresh(); },
    adduct: (f: number) => { const i = bpIndex(f); if (!adductAt.includes(i)) adductAt.push(i); refresh(); },
    clearMarks: () => { mutations.clear(); adductAt.length = 0; breaks.clear(); refresh(); },
    update: (_dt: number, time: number) => {
      if (glowCount === 0) return;
      for (let i = 0; i < glowCount; i++) glows.col[i * 4 + 3] = glowBase[i]! * (0.72 + 0.28 * Math.sin(time * 4.2 + glowPhase[i]!));
      (glows.points.geometry.getAttribute('aColor') as THREE.BufferAttribute).needsUpdate = true;
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ mitotic spindle */

export interface Spindle extends Prop { setPhase(p: number): void; setDisrupted(k: number): void }

/**
 * Mitosis apparatus: chromosomes (X shapes) + spindle fibres between two poles on ±X.
 * phase 0 prophase → 0.35 metaphase → 0.6 anaphase → 1 telophase. setDisrupted(k) frays the fibres
 * and scatters the chromosomes (what anti-mitotic chemotherapy does to a dividing cell).
 */
export function makeSpindle(o: { radius?: number; chromosomes?: number; seed?: number } = {}): Spindle {
  const R = o.radius ?? 3, n = Math.max(1, o.chromosomes ?? 8), seed = o.seed ?? 1;
  const kit = new Kit(), rng = new Rng(seed * 1301 + 17);
  const inBall = (r: number): THREE.Vector3 => {
    const v = new THREE.Vector3();
    do v.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)); while (v.lengthSq() > 1);
    return v.multiplyScalar(r);
  };
  const randQ = (): THREE.Quaternion => new THREE.Quaternion().setFromAxisAngle(inBall(1).normalize(), rng.range(0, TAU));
  const chr = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * TAU + rng.range(-0.25, 0.25), rho = R * (i % 2 ? 0.2 : 0.36) * (n < 4 ? 0.5 : 1);
    const radial = new THREE.Vector3(0, Math.cos(a), Math.sin(a));
    return {
      plate: radial.clone().multiplyScalar(rho), radial, scatter: inBall(R * 0.55), chaos: inBall(R * 0.75),
      qRand: randQ(), qChaos: [randQ(), randQ()], th: [rng.next(), rng.next()],
    };
  });

  const chrMat = kit.own(bioMat(0x6f7fcf, seed, { wobble: 0.02, wobbleScale: 7, detail: 0.8, rimStrength: 0.6 }));
  const chromatids = kit.own(new THREE.InstancedMesh(staticGeo('chromatid', () => new THREE.CapsuleGeometry(0.16, 0.7, 5, 12)), chrMat, n * 2));
  chromatids.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  chromatids.frustumCulled = false;

  const ARCS = 16, ARC = 10, AST = 12;
  const arcs = Array.from({ length: ARCS }, () => ({ phi: rng.range(0, TAU), bulge: R * rng.range(0.12, 0.62), th: rng.next() }));
  const asters = Array.from({ length: AST * 2 }, (_, i) => {
    const d = inBall(1).normalize();
    d.x = Math.abs(d.x) * (i < AST ? -1 : 1) * 0.6 + (i < AST ? -0.2 : 0.2);
    return d.normalize().multiplyScalar(R * rng.range(0.14, 0.3));
  });
  const segs = n * 2 + ARCS * ARC + AST * 2;
  const lp = new Float32Array(segs * 6), lc = new Float32Array(segs * 6);
  const lineGeo = kit.own(new THREE.BufferGeometry());
  const lpA = new THREE.BufferAttribute(lp, 3), lcA = new THREE.BufferAttribute(lc, 3);
  lpA.setUsage(THREE.DynamicDrawUsage); lcA.setUsage(THREE.DynamicDrawUsage);
  lineGeo.setAttribute('position', lpA); lineGeo.setAttribute('color', lcA);
  // Additive hairlines: fog is deliberately off (fog colour would be added on top of the scene).
  const lineMat = kit.own(new THREE.LineBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  lines.frustumCulled = false; lines.raycast = noRaycast;
  const poles = makeGlowPoints(kit, 2);
  kit.group.add(chromatids, lines, poles.points);

  let phase = 0, dis = 0, w = 0;
  const FIB = [0.62, 0.89, 0.82] as const;
  const seg = (a: THREE.Vector3, b: THREE.Vector3, bright: number): void => {
    lp[w] = a.x; lp[w + 1] = a.y; lp[w + 2] = a.z; lp[w + 3] = b.x; lp[w + 4] = b.y; lp[w + 5] = b.z;
    for (let i = 0; i < 6; i++) lc[w + i] = FIB[i % 3]! * bright;
    w += 6;
  };
  const pole = new THREE.Vector3(), pA = new THREE.Vector3(), pB = new THREE.Vector3();

  function compute(time: number): void {
    const t1 = smooth(span(phase, 0, 0.35)), t2 = smooth(span(phase, 0.6, 0.92)) * (1 - dis), tel = span(phase, 0.9, 1);
    const fibre = smooth(span(phase, 0.08, 0.3)) * (1 - 0.75 * tel) * 0.55;
    const P = R * (0.92 + 0.08 * t2);
    w = 0;
    for (let i = 0; i < n; i++) {
      const c = chr[i]!;
      for (let h = 0; h < 2; h++) {
        const s = h === 0 ? -1 : 1;
        _a.copy(c.scatter).lerp(c.plate, t1);
        _a.x += s * (0.04 * R * t1 + t2 * 0.6 * R) + Math.sin(time * 1.3 + i * 2.1) * 0.02 * R * t1 * (1 - t2);
        _a.y *= 1 - 0.45 * t2; _a.z *= 1 - 0.45 * t2;
        _b.copy(c.chaos); _b.x += s * 0.08 * R;
        _a.lerp(_b, dis * 0.85);
        _a.x += Math.sin(time * 2.1 + i * 1.7 + h) * 0.05 * R * dis; _a.y += Math.cos(time * 1.7 + i * 2.3 + h) * 0.05 * R * dis;
        // Sister chromatids cross at the centromere: the X.
        _c.copy(c.radial); _c.x = s * 0.3 * (1 - t2); _c.normalize();
        _q.copy(c.qRand).slerp(_q2.setFromUnitVectors(Y, _c), t1).slerp(c.qChaos[h]!, dis * 0.8);
        const thick = R * 0.27 * lerp(0.55, 1, t1) * (1 + 0.5 * tel), len = R * 0.3 * lerp(1.45, 1, t1) * (1 - 0.3 * tel);
        chromatids.setMatrixAt(i * 2 + h, _m.compose(_a, _q, _s.set(thick, len, thick)));
        // Kinetochore fibre: detaches and retracts toward its pole when the spindle is poisoned.
        const lost = smooth(span(dis, c.th[h]! * 0.7, c.th[h]! * 0.7 + 0.3));
        pole.set(s * P, 0, 0);
        pB.copy(pole).lerp(_a, lerp(1, 0.3, lost));
        seg(pole, pB, fibre * (1 - lost));
      }
    }
    for (let k = 0; k < ARCS; k++) {
      const a = arcs[k]!, v = 1 - smooth(span(dis, a.th * 0.7, a.th * 0.7 + 0.3));
      const cy = Math.cos(a.phi), sz = Math.sin(a.phi);
      for (let j = 0; j < ARC; j++) {
        for (let e = 0; e < 2; e++) {
          const u = (j + e) / ARC, b = a.bulge * Math.sin(Math.PI * u) + dis * Math.sin(time * 3 + (j + e) * 1.9 + k) * 0.05 * R;
          (e === 0 ? pA : pB).set(lerp(-P, P, u), cy * b, sz * b);
        }
        const mid = Math.min(j + 0.5, ARC - j - 0.5) / (ARC * 0.5);
        seg(pA, pB, fibre * 0.8 * clamp01((v * 1.2 - mid) * 5)); // depolymerises from the overlap zone outward
      }
    }
    for (let k = 0; k < AST * 2; k++) {
      pole.set(k < AST ? -P : P, 0, 0);
      seg(pole, pB.copy(pole).add(asters[k]!), fibre * 0.6 * (1 - 0.7 * dis));
    }
    chromatids.instanceMatrix.needsUpdate = true;
    lpA.needsUpdate = true; lcA.needsUpdate = true;
    const glow = smooth(span(phase, 0.02, 0.25)) * (1 - 0.6 * tel) * (1 - 0.5 * dis);
    for (let i = 0; i < 2; i++) {
      poles.pos.set([i === 0 ? -P : P, 0, 0], i * 3);
      poles.col.set([0.8, 0.95, 0.85, 0.7 * glow], i * 4);
      poles.size[i] = R * 0.55;
    }
    poles.commit();
  }
  compute(0);

  return tag<Spindle>({
    group: kit.group,
    setPhase: (p: number) => { phase = clamp01(p); },
    setDisrupted: (k: number) => { dis = clamp01(k); },
    update: (_dt: number, time: number) => compute(time),
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ lipid bilayer */

/** A patch of lipid bilayer: two leaflets of instanced lipid heads with tails, gently undulating, in the XZ plane, size w×d. */
export function makeMembranePatch(o: { width?: number; depth?: number; color?: THREE.ColorRepresentation; density?: number } = {}): Prop {
  const W = o.width ?? 8, D = o.depth ?? 8, density = o.density ?? 6, color = o.color ?? 0x7fa6b8;
  const kit = new Kit(), rng = new Rng(Math.round(W * 131 + D * 17 + density * 7));
  const pitch = 1 / Math.sqrt(Math.max(0.5, density)), row = pitch * 0.866;
  const nx = Math.max(1, Math.round(W / pitch)), nz = Math.max(1, Math.round(D / row));
  const per = Math.min(6000, nx * nz), n = per * 2, headR = pitch * 0.52, HALF = 0.34;
  const headMat = kit.own(organicMaterial({ color, rim: tint(color, 0xd8f2ff, 0.6), rimStrength: 0.45, rimPower: 2.2, inner: color, innerStrength: 0.08, roughness: 0.4, clearcoat: 0.5 }));
  const tailMat = kit.own(organicMaterial({ color: tint(color, 0xd9c58a, 0.75), rimStrength: 0.15, innerStrength: 0.1, roughness: 0.7, clearcoat: 0 }));
  const heads = kit.own(new THREE.InstancedMesh(staticGeo('lipid-head', () => new THREE.IcosahedronGeometry(1, 1)), headMat, n));
  // Two fatty-acid tails per lipid, hanging from y=0 down to y=-1.
  const tails = kit.own(new THREE.InstancedMesh(staticGeo('lipid-tail', () => merge([
    new THREE.CylinderGeometry(0.16, 0.11, 1, 5, 1, true).translate(-0.24, -0.5, 0), new THREE.CylinderGeometry(0.16, 0.11, 1, 5, 1, true).translate(0.24, -0.5, 0),
  ])), tailMat, n));
  heads.instanceMatrix.setUsage(THREE.DynamicDrawUsage); tails.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const hx = new Float32Array(n), hz = new Float32Array(n), ph = new Float32Array(n);
  const hm = heads.instanceMatrix.array as Float32Array, tm = tails.instanceMatrix.array as Float32Array;
  for (let i = 0; i < n; i++) {
    const j = i % per, side = i < per ? 1 : -1, ix = j % nx, iz = Math.floor(j / nx) % nz;
    const x = (ix + (iz % 2 ? 0.5 : 0) + rng.range(-0.22, 0.22)) * pitch - W / 2 + (side < 0 ? pitch * 0.3 : 0);
    const z = (iz + rng.range(-0.22, 0.22)) * row - D / 2;
    hx[i] = x; hz[i] = z; ph[i] = rng.range(0, TAU);
    _q.setFromAxisAngle(Y, rng.range(0, TAU));
    const s = headR * rng.range(0.9, 1.1);
    heads.setMatrixAt(i, _m.compose(_a.set(x, side * HALF, z), _q, _s.set(s, s * 0.85, s)));
    // Tails point at the midplane; the lower leaflet is mirrored.
    if (side < 0) _q.multiply(_q2.setFromAxisAngle(_b.set(1, 0, 0), Math.PI));
    tails.setMatrixAt(i, _m.compose(_a, _q, _s.set(headR, HALF * 0.92, headR)));
  }
  kit.group.add(heads, tails);
  return tag({
    group: kit.group,
    update: (_dt: number, time: number) => {
      // Only the height changes: write the translation row of each instance matrix directly.
      for (let i = 0; i < n; i++) {
        const x = hx[i]!, z = hz[i]!;
        const y = (i < per ? HALF : -HALF) + 0.055 * (Math.sin(x * 0.9 + time * 0.8) + Math.sin(z * 1.1 - time * 0.6 + x * 0.3)) + 0.02 * Math.sin(time * 3.1 + ph[i]!);
        hm[i * 16 + 13] = y; tm[i * 16 + 13] = y;
      }
      heads.instanceMatrix.needsUpdate = true; tails.instanceMatrix.needsUpdate = true;
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ signalling pathway */

export interface Pathway extends Prop { readonly nodes: THREE.Object3D[]; setFlow(k: number): void }

/** Signalling cascade: a chain of protein nodes going down (−Y) from the group origin, with pulses travelling along the links. */
export function makePathway(o: { nodes?: number; spacing?: number; color?: THREE.ColorRepresentation; seed?: number } = {}): Pathway {
  const n = Math.max(2, o.nodes ?? 5), sp = o.spacing ?? 1.4, seed = o.seed ?? 1, color = new THREE.Color(o.color ?? 0x6f9fd0);
  const kit = new Kit(), hot = tint(color, 0xffd9a0, 0.6);
  const nodes: THREE.Mesh[] = [], mats: OrganicMaterial[] = [], pts: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const p = new THREE.Vector3(i === 0 ? 0 : Math.sin(i * 2.1 + seed) * 0.34 * sp, -i * sp, i === 0 ? 0 : Math.cos(i * 1.7 + seed * 1.3) * 0.26 * sp);
    const mat = kit.own(bioMat(color, seed + i, { emissive: hot, emissiveIntensity: 0 }));
    const mesh = new THREE.Mesh(proteinGeo(kit, seed * 31 + i, 5, 1 + (i % 2) * 0.25), mat);
    mesh.position.copy(p); mesh.scale.setScalar(sp * 0.3); mesh.userData.index = i;
    kit.group.add(mesh); nodes.push(mesh); mats.push(mat); pts.push(p);
  }
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
  const linkMat = kit.own(new THREE.MeshBasicMaterial({ color: hot, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  const link = new THREE.Mesh(kit.own(new THREE.TubeGeometry(curve, n * 10, sp * 0.028, 6, false)), linkMat);
  link.raycast = noRaycast;
  const PUL = (n - 1) * 2, pulses = makeGlowPoints(kit, PUL);
  kit.group.add(link, pulses.points);
  let flow = 1, travel = 0;
  const heat = new Float32Array(n);
  return tag<Pathway>({
    group: kit.group, nodes,
    setFlow: (k: number) => { flow = clamp01(k); },
    update: (dt: number, time: number) => {
      travel += dt * (0.12 + 0.5 * flow) * flow;
      linkMat.opacity = 0.07 + 0.2 * flow;
      heat.fill(0);
      for (let j = 0; j < PUL; j++) {
        const u = (travel + j / PUL) % 1;
        curve.getPoint(u, _a);
        pulses.pos.set([_a.x, _a.y, _a.z], j * 3);
        pulses.col.set([hot.r, hot.g, hot.b, flow * 0.9 * Math.sin(Math.PI * u) ** 0.5], j * 4);
        pulses.size[j] = sp * 0.5;
        for (let i = 0; i < n; i++) { const d = (u - i / (n - 1)) * (n - 1); heat[i] = Math.max(heat[i]!, Math.exp(-d * d * 9)); }
      }
      pulses.commit();
      for (let i = 0; i < n; i++) {
        // Each kinase lights up as the signal reaches it; a silenced pathway goes dull.
        mats[i]!.emissiveIntensity = flow * (0.12 + 0.9 * heat[i]!);
        mats[i]!.color.copy(color).lerp(GREY, (1 - flow) * 0.6);
        jitter(nodes[i]!, time, seed + i * 3.7, 0.07);
      }
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ radiation beam */

export interface Beam extends Prop { setIntensity(k: number): void; setWidth(w: number): void }

/**
 * Radiation beam along +Z from the origin: nested additive shells with scrolling noise.
 * (Ionising radiation is invisible; the shaft is a visual aid.) Fog-aware: fades out with distance.
 */
export function makeBeam(o: { length?: number; width?: number; color?: THREE.ColorRepresentation } = {}): Beam {
  const length = o.length ?? 20, kit = new Kit();
  const geo = staticGeo('beam', () => merge([0.5, 0.32, 0.15].map((r, i) => {
    const g = new THREE.CylinderGeometry(r, r, 1, 28, 24, true).rotateX(Math.PI / 2).translate(0, 0, 0.5);
    g.setAttribute('aLayer', new THREE.BufferAttribute(new Float32Array(g.getAttribute('position').count).fill(i), 1));
    return g;
  })));
  const uniforms = {
    uColor: { value: new THREE.Color(o.color ?? 0x9fd4ff) }, uIntensity: { value: 1 }, uTime: { value: 0 }, uLength: { value: length },
  };
  const mat = kit.own(softShader({
    uniforms, side: THREE.DoubleSide,
    vertex: /* glsl */ `
      attribute float aLayer; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vLayer;
      #include <fog_pars_vertex>
      void main() {
        vLayer = aLayer; vP = position;
        vN = normalMatrix * normal;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vV = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragment: /* glsl */ `
      uniform vec3 uColor; uniform float uIntensity; uniform float uTime; uniform float uLength;
      varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vLayer;
      #include <fog_pars_fragment>
      ${GLSL_NOISE}
      void main() {
        // Shells are brightest face-on and vanish at their silhouettes, which reads as a soft volume.
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float body = pow(facing, 1.8);
        vec2 ring = normalize(vP.xy + 1e-5);
        float streak = kNoise(vec3(ring * (2.0 + vLayer), vP.z * uLength * 0.35 - uTime * 5.0));
        float grain = kNoise(vec3(ring * 7.0, vP.z * uLength * 1.6 - uTime * 11.0 + vLayer * 3.0));
        float ends = smoothstep(0.0, 0.04, vP.z) * (1.0 - smoothstep(0.72, 1.0, vP.z));
        float gain = mix(0.16, 0.5, vLayer * 0.5);
        float a = body * ends * gain * (0.45 + 0.75 * streak + 0.3 * grain) * uIntensity;
        vec3 col = mix(uColor, vec3(1.0), 0.25 * vLayer);
        gl_FragColor = vec4(col, a);
        ${FOG_FADE}
      }`,
  }));
  const mesh = new THREE.Mesh(geo, mat);
  mesh.raycast = noRaycast;
  mesh.scale.set(o.width ?? 1, o.width ?? 1, length);
  kit.group.add(mesh);
  let intensity = 1;
  return {
    group: kit.group,
    setIntensity: (k: number) => { intensity = clamp01(k); },
    setWidth: (w: number) => { mesh.scale.x = mesh.scale.y = Math.max(0.001, w); },
    update: (_dt: number, time: number) => {
      uniforms.uTime.value = time;
      uniforms.uIntensity.value = intensity * (0.93 + 0.07 * Math.sin(time * 37));
      mesh.visible = intensity > 0.002;
    },
    dispose: () => kit.dispose(),
  };
}

/* ------------------------------------------------------------------ motes */

export interface Motes extends Prop {
  /** Emit n particles from a point (group-local) with a direction/spread. */
  emit(pos: THREE.Vector3, n: number, o?: {
    dir?: THREE.Vector3; speed?: number; spread?: number; life?: number; color?: THREE.ColorRepresentation; size?: number; gravity?: THREE.Vector3; attract?: THREE.Vector3;
  }): void;
  clear(): void;
}

/** Many small glowing particles (cytokines, drug molecules, oxygen, perforin/granzyme): one Points draw call. */
export function makeMotes(o: { max?: number; additive?: boolean; size?: number } = {}): Motes {
  const max = Math.max(1, o.max ?? 800), baseSize = o.size ?? 0.12, kit = new Kit();
  const gp = makeGlowPoints(kit, max, o.additive ?? true);
  kit.group.add(gp.points);
  const vel = new Float32Array(max * 3), grav = new Float32Array(max * 3), att = new Float32Array(max * 4);
  const life = new Float32Array(max), span0 = new Float32Array(max), alpha = new Float32Array(max), size0 = new Float32Array(max);
  let cursor = 0, alive = 0;
  const rnd = (): number => Math.random() * 2 - 1;
  gp.points.visible = false;
  return {
    group: kit.group,
    emit: (pos, n, e = {}) => {
      const speed = e.speed ?? 0.6, spread = e.dir ? clamp01(e.spread ?? 0.35) : 1, lifeSpan = e.life ?? 2.5;
      _col.set(e.color ?? 0xbfe8ff);
      for (let k = 0; k < n; k++) {
        const i = cursor; cursor = (cursor + 1) % max;
        if (life[i]! <= 0) alive++;
        do _a.set(rnd(), rnd(), rnd()); while (_a.lengthSq() > 1 || _a.lengthSq() < 1e-4);
        _a.normalize();
        if (e.dir) _a.multiplyScalar(spread).addScaledVector(_b.copy(e.dir).normalize(), 1 - spread).normalize();
        const v = speed * (0.55 + 0.45 * Math.random());
        vel.set([_a.x * v, _a.y * v, _a.z * v], i * 3);
        gp.pos.set([pos.x, pos.y, pos.z], i * 3);
        gp.col.set([_col.r, _col.g, _col.b, 0], i * 4);
        grav.set(e.gravity ? [e.gravity.x, e.gravity.y, e.gravity.z] : [0, 0, 0], i * 3);
        att.set(e.attract ? [e.attract.x, e.attract.y, e.attract.z, 1] : [0, 0, 0, 0], i * 4);
        life[i] = span0[i] = lifeSpan * (0.7 + 0.3 * Math.random());
        alpha[i] = 0.55 + 0.45 * Math.random();
        size0[i] = (e.size ?? baseSize) * (0.7 + 0.6 * Math.random());
      }
      gp.points.visible = true;
    },
    clear: () => {
      life.fill(0); gp.size.fill(0); alive = 0;
      for (let i = 0; i < max; i++) gp.col[i * 4 + 3] = 0;
      gp.commit(); gp.points.visible = false;
    },
    update: (dt: number) => {
      if (alive === 0) return;
      const drag = Math.exp(-0.7 * dt), step = Math.min(dt, 0.05), kick = 0.9 * Math.sqrt(step);
      const { pos, col, size } = gp;
      for (let i = 0; i < max; i++) {
        if (life[i]! <= 0) continue;
        const l = (life[i] = life[i]! - dt), j = i * 3;
        if (l <= 0) { col[i * 4 + 3] = 0; size[i] = 0; alive--; continue; }
        let vx = vel[j]! + grav[j]! * step, vy = vel[j + 1]! + grav[j + 1]! * step, vz = vel[j + 2]! + grav[j + 2]! * step;
        if (att[i * 4 + 3]! > 0) {
          vx += (att[i * 4]! - pos[j]!) * 2.2 * step; vy += (att[i * 4 + 1]! - pos[j + 1]!) * 2.2 * step; vz += (att[i * 4 + 2]! - pos[j + 2]!) * 2.2 * step;
        }
        // Brownian kicks keep the cloud alive instead of ballistic.
        vx = (vx + rnd() * kick * 0.25) * drag; vy = (vy + rnd() * kick * 0.25) * drag; vz = (vz + rnd() * kick * 0.25) * drag;
        vel[j] = vx; vel[j + 1] = vy; vel[j + 2] = vz;
        pos[j] = pos[j]! + vx * step; pos[j + 1] = pos[j + 1]! + vy * step; pos[j + 2] = pos[j + 2]! + vz * step;
        const age = span0[i]! - l;
        col[i * 4 + 3] = alpha[i]! * Math.min(1, age / 0.18) * Math.min(1, l / (0.4 * span0[i]!));
        size[i] = size0[i]!;
      }
      gp.commit();
      if (alive <= 0) { alive = 0; gp.points.visible = false; }
    },
    dispose: () => kit.dispose(),
  };
}
