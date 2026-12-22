import * as THREE from 'three';
import { damp } from '../core/util.ts';
import { JOINTS, POSE_SIZE, POS_AT, TILT_AT } from './pose.ts';
import type { JointName, Pose } from './pose.ts';
import type { Look } from './types.ts';
import { dressHead, dressBody, buildWeapon } from './outfit.ts';

export type Face = 'neutral' | 'angry' | 'hurt' | 'shout' | 'smug' | 'ko';
export type Anchor = 'handL' | 'handR' | 'footL' | 'footR' | 'head' | 'chest' | 'hips' | 'tip';

export interface Mats {
  skin: THREE.MeshPhysicalMaterial; hair: THREE.MeshStandardMaterial; coat: THREE.MeshPhysicalMaterial;
  shirt: THREE.MeshStandardMaterial; trousers: THREE.MeshStandardMaterial; boots: THREE.MeshStandardMaterial;
  trim: THREE.MeshStandardMaterial; accent: THREE.MeshStandardMaterial; hat: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial; eyeWhite: THREE.MeshStandardMaterial; iris: THREE.MeshStandardMaterial;
}

/** A capsule that hangs from its origin down -Y and tapers from rTop to rBot, with an optional muscle bulge. */
export function taper(len: number, rTop: number, rBot: number, bulge = 0): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const add = (r: number, y: number): void => { pts.push(new THREE.Vector2(Math.max(0.0001, r), y)); };
  add(0, -len - rBot * 0.7); add(rBot * 0.72, -len - rBot * 0.42); add(rBot, -len);
  add(rBot + (rTop - rBot) * 0.3 + bulge * 0.4, -len * 0.72);
  add(rBot + (rTop - rBot) * 0.7 + bulge, -len * 0.32);
  add(rTop, 0); add(rTop * 0.72, rTop * 0.42); add(0, rTop * 0.7);
  return new THREE.LatheGeometry(pts, 14);
}

/** A lathe from a profile of [radius, y], squashed front-to-back. */
export function lathe(profile: ReadonlyArray<readonly [number, number]>, sx: number, sz: number, seg = 20): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y)), seg);
  g.scale(sx, 1, sz);
  return g;
}

interface Panel { pivot: THREE.Group; angle: number; a: number; v: number; axis: THREE.Vector3 }

const tmp = new THREE.Vector3();
const ANCHOR_RADIUS: Record<Exclude<Anchor, 'tip'>, number> = { handL: 0.045, handR: 0.045, footL: 0.035, footR: 0.035, head: 0.12, chest: 0.15, hips: 0.13 };

/** A procedural, fully articulated humanoid driven by flat pose arrays. */
export class Rig {
  readonly root = new THREE.Group();
  readonly body = new THREE.Group();
  readonly joints = {} as Record<JointName, THREE.Group>;
  readonly anchors = {} as Record<Anchor, THREE.Object3D>;
  readonly mats: Mats;
  readonly scale: number;
  /** Height above the ground added by the game (jumps, launches). */
  lift = 0;
  /** When false the body is not snapped to the ground (finisher levitation etc.). */
  grounded = true;
  private cur = new Float32Array(POSE_SIZE);
  private target = new Float32Array(POSE_SIZE);
  private rate = 18;
  private panels: Panel[] = [];
  private lastPos = new THREE.Vector3();
  private vel = new THREE.Vector3();
  private brows: THREE.Object3D[] = [];
  private mouth!: THREE.Object3D;
  private eyes: THREE.Object3D[] = [];
  private face: Face = 'neutral';
  private faceK = { brow: 0, mouth: 1, lid: 1 };
  private blink = 2;
  private meshes: THREE.Mesh[] = [];
  private tint = 0;
  private tintColor = new THREE.Color();
  private weapon: THREE.Object3D | null = null;

  constructor(readonly look: Look) {
    this.scale = look.scale;
    const c = look.colors;
    const std = (color: number, rough: number, metal = 0): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
    this.mats = {
      skin: new THREE.MeshPhysicalMaterial({ color: look.skin, roughness: 0.52, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xff8a6a), emissive: new THREE.Color(look.skin).multiplyScalar(0.06) }),
      hair: std(look.hairColor, 0.62),
      coat: new THREE.MeshPhysicalMaterial({ color: c.coat, roughness: 0.82, sheen: 0.5, sheenRoughness: 0.8, sheenColor: new THREE.Color(c.coat).lerp(new THREE.Color(0xffffff), 0.35), side: THREE.DoubleSide }),
      shirt: std(c.shirt, 0.8), trousers: std(c.trousers, 0.85), boots: std(c.boots, 0.42, 0.1),
      trim: std(c.trim, 0.3, 0.9), accent: std(c.accent, 0.6), hat: std(c.hat, 0.75),
      dark: std(0x0a0706, 0.6), eyeWhite: std(0xe9e2d6, 0.18),
      iris: new THREE.MeshStandardMaterial({ color: look.eye, roughness: 0.15, emissive: new THREE.Color(look.eyeGlow ?? 0x000000), emissiveIntensity: look.eyeGlow ? 3 : 0 }),
    };
    this.root.add(this.body);
    this.build();
    this.root.scale.setScalar(look.scale);
    this.root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) { const m = o as THREE.Mesh; m.castShadow = true; m.receiveShadow = false; this.meshes.push(m); }
    });
  }

  private joint(name: JointName, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    this.joints[name] = g;
    return g;
  }

  private mesh(geo: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  private build(): void {
    const L = this.look, M = this.mats, k = L.limb;
    const sleeves = L.coat !== 'none' && L.coat !== 'vest' && L.coat !== 'poncho';
    const armMat = sleeves ? M.coat : M.shirt;
    const sw = L.shoulders, cd = 0.118 * L.chest;

    const hips = this.joint('hips', this.body, 0, 0.96, 0);
    const spine = this.joint('spine', hips, 0, 0.1, 0);
    const chest = this.joint('chest', spine, 0, 0.2, 0);
    const neck = this.joint('neck', chest, 0, 0.32, 0);
    const head = this.joint('head', neck, 0, 0.07, 0);

    // Torso: pelvis, abdomen and chest overlap so bends never open a gap.
    this.mesh(lathe([[0, -0.16], [0.6, -0.14], [0.98, -0.05], [1, 0.03], [0.86, 0.1], [0, 0.12]], sw * 0.86, cd * 1.02), M.trousers, hips);
    const belly = 0.86 + L.belly * 0.42;
    this.mesh(lathe([[0, -0.06], [0.8, -0.05], [belly, 0.06], [belly * 0.98, 0.14], [0.88, 0.24], [0, 0.26]], sw * 0.84, cd * (0.95 + L.belly * 0.5)), M.shirt, spine).position.z = L.belly * 0.03;
    this.mesh(lathe([[0, -0.04], [0.78, -0.02], [0.92, 0.08], [1.02, 0.2], [0.98, 0.27], [0.7, 0.325], [0.3, 0.35], [0, 0.352]], sw, cd * 1.08), M.shirt, chest);
    this.mesh(new THREE.CylinderGeometry(0.048 * k, 0.056 * k, 0.12, 12), M.skin, neck, 0, 0.0, 0);

    // Arms.
    for (const side of ['L', 'R'] as const) {
      const s = side === 'L' ? 1 : -1;
      const sh = this.joint(`sh${side}`, chest, s * sw, 0.27, 0);
      this.mesh(new THREE.SphereGeometry(0.068 * k, 14, 10), armMat, sh);
      this.mesh(taper(0.29, 0.06 * k, 0.047 * k, 0.008), armMat, sh);
      const elb = this.joint(`el${side}`, sh, 0, -0.29, 0);
      this.mesh(taper(0.25, 0.046 * k, 0.036 * k, 0.006), armMat, elb);
      const ha = this.joint(`ha${side}`, elb, 0, -0.27, 0);
      const handMat = L.extras.includes('gloves') ? M.boots : M.skin;
      const hand = this.mesh(new THREE.SphereGeometry(0.046 * k, 12, 10), handMat, ha, 0, -0.03, 0.005);
      hand.scale.set(0.82, 1.15, 1);
      this.anchors[`hand${side}`] = hand;
    }

    // Legs.
    for (const side of ['L', 'R'] as const) {
      const s = side === 'L' ? 1 : -1;
      const hp = this.joint(`hp${side}`, hips, s * 0.092, -0.05, 0);
      this.mesh(taper(0.43, 0.082 * k, 0.058 * k, 0.012), M.trousers, hp);
      const kn = this.joint(`kn${side}`, hp, 0, -0.44, 0);
      this.mesh(taper(0.4, 0.058 * k, 0.042 * k, 0.014), M.boots, kn).position.z = -0.004;
      const ft = this.joint(`ft${side}`, kn, 0, -0.44, 0);
      const boot = this.mesh(new THREE.SphereGeometry(0.058, 12, 10), M.boots, ft, 0, -0.035, 0.055);
      boot.scale.set(0.86, 0.72, 2.05);
      this.mesh(new THREE.BoxGeometry(0.075, 0.03, 0.06), M.dark, ft, 0, -0.068, -0.025);
      const sole = new THREE.Object3D(); sole.position.set(0, -0.045, 0.03); ft.add(sole);
      this.anchors[`foot${side}`] = sole;
    }

    this.anchors.head = new THREE.Object3D(); this.anchors.head.position.set(0, 0.13, 0); head.add(this.anchors.head);
    this.anchors.chest = new THREE.Object3D(); this.anchors.chest.position.set(0, 0.15, 0); chest.add(this.anchors.chest);
    this.anchors.hips = hips;

    const faceParts = dressHead(head, L, M);
    this.brows = faceParts.brows; this.mouth = faceParts.mouth; this.eyes = faceParts.eyes;
    const skirts = dressBody(this.joints, L, M);
    for (const sk of skirts) this.panels.push({ ...sk, a: 0, v: 0 });

    const w = buildWeapon(L.weapon, M);
    this.weapon = w.object;
    (L.weapon === 'gauntlet' ? this.joints.elR : this.joints.haR).add(w.object);
    this.anchors.tip = w.tip;
  }

  setWeaponVisible(v: boolean): void { if (this.weapon) this.weapon.visible = v; }

  /** Next pose to ease toward; `rate` is the stiffness in 1/s (higher snaps harder). */
  setTarget(p: Pose, rate = 18): void { this.target.set(p); this.rate = rate; }
  snap(p: Pose): void { this.target.set(p); this.cur.set(p); }
  setFace(f: Face): void { this.face = f; }
  /** Brief colour flash over the whole body (hit feedback). */
  flash(color: number, amount = 1): void { this.tintColor.setHex(color); this.tint = amount; }

  /** World position of an anchor. */
  point(a: Anchor, out: THREE.Vector3): THREE.Vector3 { return this.anchors[a].getWorldPosition(out); }

  /** Replaces every material (statue, gold, shadow); pass null to restore. */
  override(mat: THREE.Material | null): void {
    for (const m of this.meshes) {
      if (mat) { m.userData.orig ??= m.material; m.material = mat; }
      else if (m.userData.orig) { m.material = m.userData.orig as THREE.Material; delete m.userData.orig; }
    }
  }

  /** Clips the body by a world-space plane (used to wipe a fighter out of existence); null removes it. */
  clip(plane: THREE.Plane | null): void {
    for (const m of Object.values(this.mats)) { m.clippingPlanes = plane ? [plane] : null; m.needsUpdate = true; }
  }

  update(dt: number): void {
    const c = this.cur, t = this.target, k = 1 - Math.exp(-this.rate * dt);
    for (let i = 0; i < POSE_SIZE; i++) c[i] = c[i]! + (t[i]! - c[i]!) * k;
    for (let j = 0; j < JOINTS.length; j++) {
      const name = JOINTS[j]!, g = this.joints[name], at = j * 3;
      const mirror = name.endsWith('R') && name.length === 3 ? -1 : 1;
      g.rotation.set(c[at]!, c[at + 1]! * mirror, c[at + 2]! * mirror);
    }
    const hips = this.joints.hips;
    hips.position.set(c[POS_AT]!, 0.96 + c[POS_AT + 1]!, c[POS_AT + 2]!);
    this.body.rotation.set(c[TILT_AT]!, 0, c[TILT_AT + 2]!);
    this.body.position.y = 0;

    // Rest the lowest body part on the ground, then add game lift.
    this.root.updateMatrixWorld(true);
    if (this.grounded) {
      let low = Infinity;
      for (const key of Object.keys(ANCHOR_RADIUS) as Array<keyof typeof ANCHOR_RADIUS>) {
        const y = this.anchors[key].getWorldPosition(tmp).y - ANCHOR_RADIUS[key] * this.scale;
        if (y < low) low = y;
      }
      this.body.position.y = (this.root.position.y - low) / this.scale + this.lift / this.scale + c[TILT_AT + 1]!;
    } else this.body.position.y = this.lift / this.scale + c[TILT_AT + 1]!;

    this.updateCloth(dt);
    this.updateFace(dt);
    if (this.tint > 0) {
      this.tint = Math.max(0, this.tint - dt * 5);
      for (const m of [this.mats.skin, this.mats.coat, this.mats.shirt, this.mats.trousers]) m.emissive.copy(this.tintColor).multiplyScalar(this.tint * 0.38);
      if (this.tint === 0) this.mats.skin.emissive.setHex(this.look.skin).multiplyScalar(0.06);
    }
    this.root.updateMatrixWorld(true);
  }

  private updateCloth(dt: number): void {
    if (!this.panels.length || dt <= 0) return;
    const c = this.cur;
    this.root.getWorldPosition(tmp);
    this.vel.subVectors(tmp, this.lastPos).divideScalar(dt); this.lastPos.copy(tmp);
    if (this.vel.lengthSq() > 900) this.vel.set(0, 0, 0);
    const yaw = this.root.rotation.y + c[1]!;
    const lvx = this.vel.x * Math.cos(yaw) - this.vel.z * Math.sin(yaw), lvz = this.vel.x * Math.sin(yaw) + this.vel.z * Math.cos(yaw);
    const at = (j: JointName): number => JOINTS.indexOf(j) * 3;
    const hl = c[at('hpL')]!, hr = c[at('hpR')]!, zl = c[at('hpL') + 2]!, zr = c[at('hpR') + 2]!;
    for (const p of this.panels) {
      const sf = Math.cos(p.angle), ss = Math.sin(p.angle);
      const wl = Math.min(1, Math.max(0, 0.5 + ss)), wr = Math.min(1, Math.max(0, 0.5 - ss));
      let push = Math.max(0, sf) * (wl * Math.max(0, -hl) + wr * Math.max(0, -hr)) + Math.max(0, -sf) * (wl * Math.max(0, hl) + wr * Math.max(0, hr));
      push += Math.max(0, ss) * Math.max(0, zl) + Math.max(0, -ss) * Math.max(0, zr);
      const inertia = -(ss * lvx + sf * lvz) * 0.09;
      const goal = Math.min(1.5, 0.06 + push * 0.95 + Math.max(-0.1, inertia) + Math.abs(this.vel.y) * 0.05);
      p.v += ((goal - p.a) * 90 - p.v * 11) * dt;
      p.a += p.v * dt;
      p.pivot.quaternion.setFromAxisAngle(p.axis, -p.a);
    }
  }

  private updateFace(dt: number): void {
    const f = this.face, k = this.faceK;
    const brow = f === 'angry' || f === 'shout' ? -0.38 : f === 'hurt' || f === 'ko' ? 0.4 : f === 'smug' ? 0.12 : -0.08;
    const mouth = f === 'shout' ? 5 : f === 'hurt' ? 3.4 : f === 'ko' ? 2.2 : f === 'smug' ? 0.8 : 1;
    this.blink -= dt;
    if (this.blink < -0.12) this.blink = 1.5 + Math.random() * 3.5;
    const lid = f === 'ko' ? 0.12 : f === 'hurt' ? 0.45 : this.blink < 0 ? 0.1 : f === 'angry' ? 0.75 : 1;
    k.brow = damp(k.brow, brow, 14, dt); k.mouth = damp(k.mouth, mouth, 16, dt); k.lid = damp(k.lid, lid, 30, dt);
    this.brows[0]!.rotation.z = k.brow; this.brows[1]!.rotation.z = -k.brow;
    this.mouth.scale.y = k.mouth;
    for (const e of this.eyes) e.scale.y = k.lid;
  }

  dispose(): void {
    this.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose(); });
    for (const m of Object.values(this.mats)) m.dispose();
  }
}
