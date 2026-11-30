import * as THREE from 'three';
import type { CoatKind, HatKind, WeaponId } from '../game/Types';
import { HIP_HEIGHT, PALETTE_WIDTH, SLOT, rigGeometry } from './HumanoidRig';

export interface HumanoidLook {
  skin: number;
  jacket: number;
  shirt: number;
  pants: number;
  shoes: number;
  hair: number;
  /** Emissive trim colour (visor, jacket piping, weapon glow). */
  mysticalWestern: number;
  /** Horizontal bulk multiplier — enforcers are broader than gunners. */
  bulk: number;
  height: number;
  visor: boolean;
  weapon: WeaponId | 'knuckles' | 'none';
  hat?: HatKind;
  hatColor?: number;
  coat?: CoatKind;
  coatColor?: number;
  bandana?: boolean;
  skirt?: boolean;
  badge?: boolean;
  longHair?: boolean;
  beard?: boolean;
  /** Wraith: translucent additive, no shadows, no lower legs. */
  spectral?: boolean;
}

export type HumanoidAction =
  | 'none' | 'talk' | 'wave' | 'cower' | 'handsUp' | 'sit' | 'lean' | 'punch'
  | 'interact' | 'throw' | 'drink' | 'cheer' | 'kneel' | 'draw' | 'roll';

export interface PoseState {
  /** Horizontal speed in m/s. */
  speed: number;
  grounded: boolean;
  /** 0..1: how much the weapon is raised toward the aim direction. */
  aim: number;
  /** Camera pitch (positive looks down); points the arms while aiming. */
  aimPitch: number;
  /** 0..1 recoil impulse that decays each frame. */
  kick: number;
  /** 0..1 melee swing progress (same motion as the `punch` action). */
  swing: number;
  /** Travel direction relative to facing: 0 forward, ±π/2 strafe, π backpedal. */
  moveAngle?: number;
  crouch?: number;
  vy?: number;
  /** Yaw rate in rad/s; the body leans into turns. */
  turn?: number;
  action?: HumanoidAction;
  /** 0..1 progress for one-shot actions (punch, interact, throw, drink, draw, roll). */
  actionT?: number;
  /** Head look relative to the body. Yaw positive = to the character's left, pitch positive = down. */
  lookYaw?: number;
  lookPitch?: number;
  /** Default true. False hides the weapon and relaxes the arms. */
  armed?: boolean;
  fear?: number;
}

const ACTIONS: readonly HumanoidAction[] = ['none', 'talk', 'wave', 'cower', 'handsUp', 'sit', 'lean', 'punch', 'interact', 'throw', 'drink', 'cheer', 'kneel', 'draw', 'roll'];
const A_PUNCH = ACTIONS.indexOf('punch');
const A_ROLL = ACTIONS.indexOf('roll');
const A_DRAW = ACTIONS.indexOf('draw');

// Pose channels.
const HY = 0, HX = 1, HZ = 2, HRX = 3, HRY = 4, HRZ = 5, TRX = 6, TRY = 7, TRZ = 8, NRX = 9, NRY = 10, NRZ = 11;
const ALX = 12, ALY = 13, ALZ = 14, ARX = 15, ARY = 16, ARZ = 17, EL = 18, ER = 19;
const LLX = 20, LLZ = 21, LRX = 22, LRZ = 23, KL = 24, KR = 25, WRX = 26, CHANNELS = 27;

const EMISSIVE_INTENSITY = 2.2;
const HALF_PI = Math.PI / 2;
const BANDANA_COLOR = 0xab0b1a;
const BADGE_COLOR = 0xf1ede7;
const GUN_METAL = 0x120506;
const GUN_WOOD = 0x5a2a2c;
const SHADES_COLOR = 0x0a0405;

const _c = new THREE.Color();
const _trim = new THREE.Color();

const clamp = THREE.MathUtils.clamp;
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
/** Rises 0→1 over [a, b], falls back to 0 over [c, d]. */
const pulse = (a: number, b: number, c: number, d: number, t: number) => smooth(a, b, t) * (1 - smooth(c, d, t));

/**
 * Procedurally articulated character: hips → torso → head/arms, hips → legs.
 * Animation is layered every frame from a few gameplay parameters: locomotion
 * cycle, stance (crouch / air / aim), blended actions and a death fall. All
 * inputs are smoothed here, so callers may switch states abruptly.
 */
export class Humanoid {
  readonly root = new THREE.Group();
  readonly hips = new THREE.Group();
  readonly torso = new THREE.Group();
  readonly head = new THREE.Group();
  readonly armL = new THREE.Group();
  readonly armR = new THREE.Group();
  readonly elbowL = new THREE.Group();
  readonly elbowR = new THREE.Group();
  readonly legL = new THREE.Group();
  readonly legR = new THREE.Group();
  readonly kneeL = new THREE.Group();
  readonly kneeR = new THREE.Group();
  readonly weapon = new THREE.Group();
  readonly muzzle = new THREE.Object3D();
  look: HumanoidLook;

  /** Sits between root and hips: turn lean, dodge roll, death sink, spectral waver. */
  private readonly pivot = new THREE.Group();
  private readonly material: THREE.MeshStandardMaterial;
  private readonly colorData = new Uint8Array(PALETTE_WIDTH * 4);
  private readonly glowData = new Uint8Array(PALETTE_WIDTH * 4);
  private readonly glowBase = new Float32Array(PALETTE_WIDTH * 3);
  private readonly colorTex: THREE.DataTexture;
  private readonly glowTex: THREE.DataTexture;
  private readonly meshes: THREE.Mesh[] = [];
  private readonly guns: Record<WeaponId, THREE.Mesh>;
  private readonly tailL: THREE.Mesh;
  private readonly tailR: THREE.Mesh;
  private readonly shinL: THREE.Mesh;
  private readonly shinR: THREE.Mesh;
  private readonly limbMeshes: THREE.Mesh[] = [];
  private readonly torsoMesh: THREE.Mesh;
  private readonly pelvisMesh: THREE.Mesh;

  private readonly pose = new Float32Array(CHANNELS);
  private readonly deathFrom = new Float32Array(CHANNELS);
  private readonly deathTo = new Float32Array(CHANNELS);
  private readonly actionW = new Float32Array(ACTIONS.length);
  private readonly actionTime = new Float32Array(ACTIONS.length);

  private trimColor = 0xffffff;
  private weaponKind: WeaponId | null = null;
  private opacity = 1;
  private time = Math.random() * 10;
  private phase = Math.random() * 6;
  private flash = 0;
  private deathT = -1;
  private deathYaw = 0;
  private speedS = 0;
  private prevSpeed = 0;
  private accelLean = 0;
  private aimS = 0;
  private longS = 0;
  private armedS = 1;
  private crouchS = 0;
  private fearS = 0;
  private fwdS = 1;
  private sideS = 0;
  private leanS = 0;
  private airS = 0;
  private riseS = 0;
  private landing = 0;
  private launch = 0;
  private wasGrounded = true;
  private lookYawS = 0;
  private lookPitchS = 0;
  private glance = 0;
  private glanceTarget = 0;
  private glanceTimer = 1 + Math.random() * 3;
  private tailAngleL = 0.1;
  private tailAngleR = 0.1;

  constructor(look: HumanoidLook) {
    this.look = look;
    const g = rigGeometry();
    this.colorTex = this.createStrip(this.colorData);
    this.glowTex = this.createStrip(this.glowData);
    this.material = new THREE.MeshStandardMaterial({
      map: this.colorTex,
      emissiveMap: this.glowTex,
      emissive: 0xffffff,
      emissiveIntensity: EMISSIVE_INTENSITY,
      roughness: 0.62,
      metalness: 0.08,
      envMapIntensity: 0.6,
      alphaTest: 0.5,
    });
    const mesh = (geo: THREE.BufferGeometry, parent: THREE.Object3D): THREE.Mesh => {
      const m = new THREE.Mesh(geo, this.material);
      m.castShadow = true;
      parent.add(m);
      this.meshes.push(m);
      return m;
    };

    this.root.add(this.pivot);
    this.pivot.add(this.hips);
    this.hips.position.y = HIP_HEIGHT;
    this.pelvisMesh = mesh(g.pelvis, this.hips);
    this.tailL = mesh(g.tail, this.hips);
    this.tailR = mesh(g.tail, this.hips);

    this.hips.add(this.torso);
    this.torso.position.y = 0.08;
    this.torsoMesh = mesh(g.torso, this.torso);
    this.torso.add(this.head);
    this.head.position.y = 0.86;
    mesh(g.head, this.head);

    for (const [arm, elbow] of [[this.armL, this.elbowL], [this.armR, this.elbowR]] as const) {
      this.torso.add(arm);
      this.limbMeshes.push(mesh(g.upperArm, arm));
      arm.add(elbow);
      elbow.position.y = -0.34;
      this.limbMeshes.push(mesh(g.foreArm, elbow));
    }
    for (const [leg, knee] of [[this.legL, this.kneeL], [this.legR, this.kneeR]] as const) {
      this.hips.add(leg);
      this.limbMeshes.push(mesh(g.thigh, leg));
      leg.add(knee);
      knee.position.y = -0.45;
      this.limbMeshes.push(mesh(g.shin, knee));
    }
    this.shinL = this.kneeL.children[0] as THREE.Mesh;
    this.shinR = this.kneeR.children[0] as THREE.Mesh;

    this.elbowR.add(this.weapon);
    this.weapon.position.set(0, -0.36, 0.04);
    this.guns = { pistol: mesh(g.pistol, this.weapon), rifle: mesh(g.rifle, this.weapon), shotgun: mesh(g.shotgun, this.weapon) };
    this.weapon.add(this.muzzle);

    this.setLook(look);
  }

  private createStrip(data: Uint8Array): THREE.DataTexture {
    const tex = new THREE.DataTexture(data, PALETTE_WIDTH, 1, THREE.RGBAFormat);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    return tex;
  }

  // ------------------------------------------------------------------ look
  /** Re-skins the rig (pooled NPCs). No geometry is rebuilt. */
  setLook(look: HumanoidLook): void {
    this.look = look;
    this.trimColor = look.mysticalWestern;
    const b = look.bulk;
    this.root.scale.setScalar(0.88 * look.height);
    this.pelvisMesh.scale.set(b, 1, 1 + (b - 1) * 0.5);
    this.torsoMesh.scale.set(b, 1, 1 + (b - 1) * 0.5);
    for (const m of this.limbMeshes) m.scale.set(b, 1, b);
    this.armL.position.set(0.31 * b, 0.6, 0);
    this.armR.position.set(-0.31 * b, 0.6, 0);
    this.legL.position.set(0.12 * b, -0.05, 0);
    this.legR.position.set(-0.12 * b, -0.05, 0);
    this.tailL.position.set(0.115 * b, -0.04, -0.145);
    this.tailR.position.set(-0.115 * b, -0.04, -0.145);
    const duster = look.coat === 'duster';
    this.tailL.visible = this.tailR.visible = duster;
    const spectral = look.spectral === true;
    this.shinL.visible = this.shinR.visible = !spectral;
    for (const m of this.meshes) m.castShadow = !spectral;
    this.applyPalette();
    this.applyMaterialMode();
    this.setWeapon(look.weapon === 'knuckles' || look.weapon === 'none' ? null : look.weapon);
  }

  private applyPalette(): void {
    const l = this.look;
    const S = SLOT;
    const coat = l.coat ?? 'none';
    const hat = l.hat ?? 'none';
    const coatColor = l.coatColor ?? l.jacket;
    const hatColor = l.hatColor ?? l.hair;
    this.colorData.fill(0);
    this.glowBase.fill(0);
    this.slot(S.skin, l.skin);
    this.slot(S.jacket, coat === 'duster' ? coatColor : l.jacket);
    this.slot(S.shirt, l.shirt);
    this.slot(S.pants, l.pants);
    this.slot(S.shoes, l.shoes);
    this.slot(S.hair, l.hair);
    this.slot(S.metal, GUN_METAL);
    this.slot(S.trim, this.trimColor, true, 1);
    this.slot(S.visor, this.trimColor, l.visor, 1);
    this.slot(S.shades, SHADES_COLOR, !l.visor && hat === 'none' && !l.spectral);
    this.slot(S.knuckles, this.trimColor, l.weapon === 'knuckles', 1);
    this.slot(S.hatCowboy, hatColor, hat === 'cowboy');
    this.slot(S.hatBowler, hatColor, hat === 'bowler');
    this.slot(S.hatCap, hatColor, hat === 'cap');
    this.slot(S.hatHood, hatColor, hat === 'hood');
    this.slot(S.coatLower, coatColor, coat === 'duster');
    this.slot(S.vest, coatColor, coat === 'vest');
    this.slot(S.poncho, coatColor, coat === 'poncho');
    this.slot(S.bandana, BANDANA_COLOR, l.bandana === true);
    this.slot(S.badge, BADGE_COLOR, l.badge === true, 0.12);
    this.slot(S.longHair, l.hair, l.longHair === true);
    this.slot(S.beard, l.hair, l.beard === true);
    this.slot(S.skirt, l.pants, l.skirt === true);
    this.slot(S.gunMetal, GUN_METAL);
    this.slot(S.gunWood, GUN_WOOD);
    this.slot(S.gunGlow, this.trimColor, true, 1);
    this.colorTex.needsUpdate = true;
    this.writeGlow();
  }

  /** Writes one palette texel; `glow` is the emissive strength of the trim colour on that slot. */
  private slot(index: number, color: number, visible = true, glow = 0): void {
    _c.setHex(color, THREE.LinearSRGBColorSpace);
    _trim.setHex(this.trimColor, THREE.LinearSRGBColorSpace);
    if (this.look.spectral) {
      // Additive blending needs bright albedo; pull everything toward the trim colour.
      _c.lerp(_trim, 0.6).multiplyScalar(1.3);
      glow = Math.max(glow, 0.25);
    }
    const i = index * 4;
    this.colorData[i] = Math.min(255, _c.r * 255);
    this.colorData[i + 1] = Math.min(255, _c.g * 255);
    this.colorData[i + 2] = Math.min(255, _c.b * 255);
    this.colorData[i + 3] = visible ? 255 : 0;
    const j = index * 3;
    this.glowBase[j] = _trim.r * glow;
    this.glowBase[j + 1] = _trim.g * glow;
    this.glowBase[j + 2] = _trim.b * glow;
  }

  private writeGlow(): void {
    const f = this.flash;
    const fr = (f * 0.6) / EMISSIVE_INTENSITY, fg = (f * 0.12) / EMISSIVE_INTENSITY, fb = (f * 0.1) / EMISSIVE_INTENSITY;
    for (let s = 0; s < PALETTE_WIDTH; s++) {
      const i = s * 4, j = s * 3;
      this.glowData[i] = Math.min(255, (this.glowBase[j] * (1 + f) + fr) * 255);
      this.glowData[i + 1] = Math.min(255, (this.glowBase[j + 1] * (1 + f) + fg) * 255);
      this.glowData[i + 2] = Math.min(255, (this.glowBase[j + 2] * (1 + f) + fb) * 255);
      this.glowData[i + 3] = 255;
    }
    this.glowTex.needsUpdate = true;
  }

  private applyMaterialMode(): void {
    const m = this.material;
    const spectral = this.look.spectral === true;
    const transparent = spectral || this.opacity < 0.999;
    const blending = spectral ? THREE.AdditiveBlending : THREE.NormalBlending;
    if (m.transparent !== transparent || m.blending !== blending) {
      m.transparent = transparent;
      m.blending = blending;
      m.depthWrite = !spectral;
      m.needsUpdate = true;
    }
    this.applyOpacity(1);
  }

  private applyOpacity(flicker: number): void {
    const alpha = this.opacity * (this.look.spectral ? 0.6 * flicker : 1);
    this.material.opacity = alpha;
    // Hidden palette slots have alpha 0, so the cut-off only has to stay above zero while fading.
    this.material.alphaTest = Math.max(0.01, alpha * 0.5);
  }

  /** Fade in / out (pooled spawn and despawn, wraiths). */
  setOpacity(alpha: number): void {
    const a = clamp(alpha, 0, 1);
    if (a === this.opacity) return;
    this.opacity = a;
    this.root.visible = a > 0.01;
    this.applyMaterialMode();
  }

  setWeapon(kind: WeaponId | null): void {
    this.weaponKind = kind;
    this.muzzle.position.set(0, 0.02, kind === 'rifle' ? 0.64 : kind === 'shotgun' ? 0.7 : 0.28);
    this.syncGuns();
  }

  private syncGuns(): void {
    const show = this.armedS > 0.5 || this.actionW[A_DRAW] > 0.3;
    this.guns.pistol.visible = show && this.weaponKind === 'pistol';
    this.guns.rifle.visible = show && this.weaponKind === 'rifle';
    this.guns.shotgun.visible = show && this.weaponKind === 'shotgun';
  }

  setMysticalWestern(color: number): void {
    if (color === this.trimColor) return;
    this.trimColor = color;
    this.applyPalette();
  }

  hitFlash(): void {
    this.flash = 1;
  }

  /** World position just above the head, for speech bubbles and markers. */
  headWorld(out: THREE.Vector3): THREE.Vector3 {
    this.head.getWorldPosition(out);
    out.y += 0.34 * this.root.scale.y;
    return out;
  }

  // ----------------------------------------------------------------- death
  /**
   * Falls away from the hit. `dirX/dirZ` is the world-space travel direction
   * of whatever struck the character; without it a variation is picked at random.
   */
  startDeath(dirX = 0, dirZ = 0): void {
    if (this.deathT >= 0) return;
    this.deathT = 0;
    this.deathFrom.set(this.pose);
    const to = this.deathTo;
    to.fill(0);
    const facing = this.root.rotation.y;
    let fwd = dirX * Math.sin(facing) + dirZ * Math.cos(facing);
    let side = dirX * Math.cos(facing) - dirZ * Math.sin(facing);
    if (Math.abs(fwd) + Math.abs(side) < 0.05) {
      const r = Math.random();
      fwd = r < 0.4 ? -1 : r < 0.7 ? 1 : 0;
      side = fwd === 0 ? (Math.random() < 0.5 ? -1 : 1) : 0;
    }
    to[WRX] = HALF_PI - 0.3;
    this.deathYaw = 0;
    if (Math.abs(side) > Math.abs(fwd) * 1.2) {
      // Spun off the feet and down on one side.
      const g = Math.sign(side);
      to[HRZ] = -1.5 * g; to[HY] = 0.22 - HIP_HEIGHT; to[HX] = 0.42 * g; to[HRY] = 0.5 * g;
      to[ALZ] = 0.9; to[ARZ] = -0.9; to[ALX] = -0.6; to[ARX] = 0.4;
      to[LLX] = -0.5; to[KL] = 0.9; to[LRX] = 0.25; to[KR] = 0.4; to[NRZ] = -0.3 * g;
      this.deathYaw = 1.3 * g;
    } else if (fwd < 0) {
      // Knocked flat on the back.
      to[HRX] = -1.47; to[HY] = 0.2 - HIP_HEIGHT; to[HZ] = -0.5;
      to[ALX] = -2.4; to[ARX] = -2.2; to[ALZ] = 0.5; to[ARZ] = -0.5;
      to[LLX] = 0.3; to[KL] = 0.4; to[LRX] = -0.1; to[NRX] = -0.25;
    } else {
      // Knees buckle, then face down.
      to[HRX] = 1.5; to[HY] = 0.2 - HIP_HEIGHT; to[HZ] = 0.45;
      to[ALX] = -2.7; to[ARX] = -0.3; to[ALZ] = 0.4; to[ARZ] = -0.6; to[EL] = -0.6; to[ER] = -0.4;
      to[LLX] = 0.1; to[KL] = 0.25; to[LRX] = -0.15; to[KR] = 0.5; to[NRY] = 0.7;
    }
  }

  get dead(): boolean {
    return this.deathT >= 0;
  }

  get deathTime(): number {
    return this.deathT;
  }

  reset(): void {
    this.deathT = -1;
    this.flash = 0;
    this.writeGlow();
    this.root.rotation.set(0, this.root.rotation.y, 0);
    this.pivot.position.set(0, 0, 0);
    this.pivot.rotation.set(0, 0, 0);
    this.actionW.fill(0);
    this.actionTime.fill(0);
    this.pose.fill(0);
    this.pose[WRX] = HALF_PI - 0.3;
    this.speedS = this.prevSpeed = this.accelLean = 0;
    this.aimS = this.crouchS = this.fearS = this.airS = this.landing = this.launch = this.leanS = 0;
    this.lookYawS = this.lookPitchS = 0;
    this.fwdS = 1;
    this.sideS = 0;
    this.wasGrounded = true;
    this.writeBones();
  }

  // ---------------------------------------------------------------- update
  update(dt: number, pose: PoseState): void {
    this.time += dt;
    if (this.flash > 0) {
      this.flash = Math.max(0, this.flash - dt * 6);
      this.writeGlow();
    }
    if (this.look.spectral) this.applyOpacity(0.82 + 0.18 * Math.sin(this.time * 9.3) * Math.sin(this.time * 3.1));
    if (this.deathT >= 0) {
      this.animateDeath(dt);
      return;
    }
    this.smoothInputs(dt, pose);
    this.locomotion(pose);
    this.stance(pose);
    this.arms(pose);
    this.blendActions(dt, pose);
    this.headLook();
    this.writeBones();
    this.updateTails(dt);
    this.syncGuns();
  }

  private smoothInputs(dt: number, pose: PoseState): void {
    const k = (rate: number) => 1 - Math.exp(-dt * rate);
    this.speedS += (pose.speed - this.speedS) * k(14);
    const accel = dt > 1e-5 ? (pose.speed - this.prevSpeed) / dt : 0;
    this.prevSpeed = pose.speed;
    this.accelLean += (clamp(accel * 0.012, -0.14, 0.16) - this.accelLean) * k(6);
    this.aimS += (pose.aim - this.aimS) * k(22);
    const long = this.weaponKind === 'rifle' || this.weaponKind === 'shotgun';
    this.longS += ((long ? 1 : 0) - this.longS) * k(12);
    const armed = pose.armed !== false && this.weaponKind !== null;
    this.armedS += ((armed ? 1 : 0) - this.armedS) * k(12);
    this.crouchS += ((pose.crouch ?? 0) - this.crouchS) * k(10);
    this.fearS += ((pose.fear ?? 0) - this.fearS) * k(7);
    const angle = pose.moveAngle ?? 0;
    this.fwdS += (Math.cos(angle) - this.fwdS) * k(10);
    this.sideS += (Math.sin(angle) - this.sideS) * k(10);
    const speedLean = clamp(this.speedS / 6, 0, 1);
    this.leanS += (clamp((pose.turn ?? 0) * 0.05, -0.2, 0.2) * speedLean - this.leanS) * k(7);
    this.lookYawS += (clamp(pose.lookYaw ?? 0, -1.2, 1.2) - this.lookYawS) * k(8);
    this.lookPitchS += (clamp(pose.lookPitch ?? 0, -0.6, 0.6) - this.lookPitchS) * k(8);

    if (pose.grounded && !this.wasGrounded) this.landing = clamp(0.45 + Math.abs(pose.vy ?? -6) * 0.07, 0.4, 1);
    if (!pose.grounded && this.wasGrounded && (pose.vy ?? 1) > 0) this.launch = 1;
    this.wasGrounded = pose.grounded;
    this.landing = Math.max(0, this.landing - dt * 4.5);
    this.launch = Math.max(0, this.launch - dt * 7);
    this.airS += ((pose.grounded ? 0 : 1) - this.airS) * k(pose.grounded ? 16 : 12);
    this.riseS += (clamp((pose.vy ?? 0) / 5, -1, 1) - this.riseS) * k(10);

    const moving = clamp(this.speedS / 1.6, 0, 1);
    this.phase += dt * (this.speedS * 1.65 + (moving > 0.04 ? 1.5 : 0)) * (1 - this.crouchS * 0.2);

    this.glanceTimer -= dt;
    if (this.glanceTimer <= 0) {
      this.glanceTarget = Math.random() < 0.6 ? (Math.random() - 0.5) * 1.1 : 0;
      this.glanceTimer = 1.6 + Math.random() * 4;
    }
    this.glance += (this.glanceTarget - this.glance) * k(3.5);
  }

  /** Legs, hips and torso for idle → walk → jog → sprint, including strafing and backpedalling. */
  private locomotion(pose: PoseState): void {
    const p = this.pose;
    p.fill(0);
    const t = this.time;
    const moving = clamp(this.speedS / 1.6, 0, 1);
    const run = clamp((this.speedS - 4.2) / 3, 0, 1);
    const idle = 1 - moving;
    const dir = this.fwdS >= 0 ? 1 : -1;
    const fwd = Math.abs(this.fwdS) > 0.25 ? this.fwdS : 0.25 * dir;
    const s = Math.sin(this.phase), c = Math.cos(this.phase);
    const stride = (0.5 + run * 0.4) * moving;
    const ease = (x: number) => x * x * (3 - 2 * x);

    // Left leg leads on +s; knees fold on the forward swing and ease out at the plant.
    p[LLX] = s * stride * fwd;
    p[LRX] = -s * stride * fwd;
    p[KL] = ease(Math.max(0, -c * dir)) * (0.95 + run * 0.6) * moving + 0.05;
    p[KR] = ease(Math.max(0, c * dir)) * (0.95 + run * 0.6) * moving + 0.05;
    p[LLZ] = this.sideS * s * 0.26 * moving;
    p[LRZ] = this.sideS * s * 0.26 * moving;

    // Body drops as the legs spread, pelvis rocks and twists against the shoulders.
    p[HY] = -s * s * 0.045 * moving * (1 + run * 0.7) + idle * Math.sin(t * 1.6) * 0.006;
    p[HX] = idle * Math.sin(t * 0.37) * 0.018;
    p[HRZ] = s * 0.035 * moving + idle * Math.sin(t * 0.37) * 0.022;
    p[HRY] = -s * 0.09 * moving + this.sideS * 0.22 * moving;
    p[TRY] = s * 0.13 * moving * (1 - this.aimS) - this.sideS * 0.16 * moving;
    p[TRZ] = -p[HRZ] * 0.8;
    p[TRX] = 0.04 + run * 0.17 * Math.max(0, this.fwdS) + this.accelLean - pose.kick * 0.05 + idle * Math.sin(t * 1.6) * 0.012;
    // Head stays level and pointed where the body is going.
    p[NRY] = -p[TRY] * 0.75 - p[HRY] * 0.5;
    p[NRX] = -p[TRX] * 0.5;
    p[NRZ] = -p[TRZ] * 0.5;
  }

  /** Crouch, airborne poses, take-off and landing compression. */
  private stance(pose: PoseState): void {
    const p = this.pose;
    const cr = this.crouchS;
    if (cr > 0.001) {
      p[HY] -= 0.3 * cr;
      p[LLX] -= 0.9 * cr; p[LRX] -= 0.9 * cr;
      p[KL] += 1.5 * cr; p[KR] += 1.5 * cr;
      p[TRX] += 0.38 * cr;
      p[NRX] -= 0.3 * cr;
    }
    const air = this.airS;
    if (air > 0.001) {
      const rise = Math.max(0, this.riseS), fall = Math.max(0, -this.riseS);
      this.mix(LLX, -0.75 * rise - 0.3 * fall - 0.2, air);
      this.mix(KL, 1.3 * rise + 0.45 * fall + 0.3, air);
      this.mix(LRX, 0.3 * rise + 0.1 * fall, air);
      this.mix(KR, 0.6 * rise + 0.3 * fall + 0.15, air);
      p[TRX] += (0.12 * fall - 0.05 * rise) * air;
      p[ALZ] += (0.25 + 0.4 * fall) * air;
      p[ARZ] -= (0.25 + 0.4 * fall) * air;
      p[ALX] -= 0.5 * rise * air;
      p[ARX] -= 0.5 * rise * air;
    }
    if (this.launch > 0.001) {
      // Push-off: legs snap straight, chest lifts.
      const l = this.launch;
      this.mix(KL, 0, l * 0.7); this.mix(KR, 0, l * 0.7);
      p[TRX] -= 0.1 * l;
    }
    if (this.landing > 0.001) {
      const l = this.landing * (pose.grounded ? 1 : 0);
      p[HY] -= 0.15 * l;
      p[LLX] -= 0.32 * l; p[LRX] -= 0.32 * l;
      p[KL] += 0.62 * l; p[KR] += 0.62 * l;
      p[TRX] += 0.2 * l;
    }
  }

  /** Arm swing, weapon carry and the per-weapon aim poses. */
  private arms(pose: PoseState): void {
    const p = this.pose;
    const t = this.time;
    const moving = clamp(this.speedS / 1.6, 0, 1);
    const run = clamp((this.speedS - 4.2) / 3, 0, 1);
    const s = Math.sin(this.phase);
    const fear = this.fearS;
    const swing = (0.42 + 0.55 * run + 0.4 * fear) * moving * this.fwdS;
    const bend = 0.22 + 0.8 * run + 0.9 * fear * moving;
    const breathe = (1 - moving) * Math.sin(t * 1.6) * 0.015;

    p[ALX] = -s * swing;
    p[ARX] = s * swing;
    p[EL] = -bend - Math.max(0, s) * 0.32 * moving;
    p[ER] = -bend - Math.max(0, -s) * 0.32 * moving;
    p[ALZ] += 0.08 + run * 0.07 + breathe;
    p[ARZ] -= 0.08 + run * 0.07 + breathe;
    p[WRX] = HALF_PI - 0.3;

    if (fear > 0.001) {
      // Hunched, flinching, glancing back over the shoulder.
      p[TRX] += 0.24 * fear;
      p[NRX] += 0.1 * fear;
      const look = Math.sin(t * 1.7);
      p[NRY] += fear * 0.75 * look * look * look;
      this.mix(ALX, -0.55, fear * (1 - moving));
      this.mix(ARX, -0.55, fear * (1 - moving));
      this.mix(EL, -1.6, fear * (1 - moving));
      this.mix(ER, -1.6, fear * (1 - moving));
      p[TRZ] += Math.sin(t * 31) * 0.008 * fear;
    }

    const armed = this.armedS;
    const aim = this.aimS * armed;
    const long = this.longS;
    const pitch = pose.aimPitch * 0.9;

    // Carry: the sidearm hangs, long guns ride low across the body.
    const steady = armed * (1 - aim);
    this.mix(ARX, p[ARX] * 0.45, steady * (1 - long));
    const carry = steady * long;
    if (carry > 0.001) {
      this.mix(ARX, -0.45, carry); this.mix(ER, -1.05, carry); this.mix(ARZ, 0.14, carry);
      this.mix(ALX, -0.78, carry); this.mix(EL, -1.0, carry); this.mix(ALZ, -0.5, carry);
      this.mix(WRX, HALF_PI - 0.12, carry);
    }

    const oneHand = aim * (1 - long);
    if (oneHand > 0.001) {
      // Bladed revolver stance: gun arm straight out, off hand loose at the belt.
      this.mix(ARX, -HALF_PI + pitch - pose.kick * 0.24, oneHand);
      this.mix(ARZ, -0.2, oneHand);
      this.mix(ARY, 0, oneHand);
      this.mix(ER, -0.06 - pose.kick * 0.12, oneHand);
      this.mix(ALX, 0.06, oneHand); this.mix(ALZ, 0.14, oneHand); this.mix(EL, -0.6, oneHand);
      p[TRY] += 0.25 * oneHand;
      p[NRY] -= 0.25 * oneHand;
    }
    const twoHand = aim * long;
    if (twoHand > 0.001) {
      this.mix(ARX, -HALF_PI + pitch - pose.kick * 0.13, twoHand);
      this.mix(ARZ, 0.06, twoHand);
      this.mix(ER, -0.05, twoHand);
      this.mix(ALX, -HALF_PI + 0.15 + pitch, twoHand);
      this.mix(ALZ, -0.5, twoHand);
      this.mix(EL, -0.45, twoHand);
      p[TRY] += 0.12 * twoHand;
      p[NRY] -= 0.12 * twoHand;
      p[TRX] -= pose.kick * 0.04 * twoHand;
    }
    this.mix(WRX, HALF_PI, aim);
    p[NRX] += pose.aimPitch * 0.4 * this.aimS;
  }

  private blendActions(dt: number, pose: PoseState): void {
    const current = pose.swing > 0 ? A_PUNCH : ACTIONS.indexOf(pose.action ?? 'none');
    const progress = pose.swing > 0 ? pose.swing : clamp(pose.actionT ?? 0, 0, 1);
    for (let i = 1; i < ACTIONS.length; i++) {
      const on = i === current;
      if (on) this.actionTime[i] = progress;
      const rate = i === A_ROLL ? 26 : on ? 12 : 9;
      this.actionW[i] += ((on ? 1 : 0) - this.actionW[i]) * (1 - Math.exp(-dt * rate));
      if (this.actionW[i] > 0.002) this.applyAction(i, this.actionW[i], this.actionTime[i]);
      else this.actionW[i] = 0;
    }
    const roll = this.actionW[A_ROLL];
    const turns = current === A_ROLL ? smooth(0, 1, progress) : 0;
    this.pivot.rotation.x = turns * Math.PI * 2;
    this.pivot.position.y = 0.5 * roll + (this.look.spectral ? 0.06 + Math.sin(this.time * 1.9) * 0.05 : 0);
    this.pivot.rotation.z = -this.leanS * (1 - roll);
  }

  private applyAction(index: number, w: number, at: number): void {
    const p = this.pose;
    const t = this.time;
    const m = (i: number, v: number, k = 1) => this.mix(i, v, w * k);
    switch (ACTIONS[index]) {
      case 'talk': {
        const beat = Math.sin(t * 3.1), beat2 = Math.sin(t * 4.3 + 1);
        m(ARX, -0.62 + beat * 0.2); m(ARZ, 0.12); m(ER, -1.15 + beat2 * 0.3);
        m(ALX, -0.2 + Math.sin(t * 1.3) * 0.12, 0.7); m(EL, -0.55 + Math.sin(t * 2.1) * 0.2, 0.7);
        p[NRX] += Math.sin(t * 2.6) * 0.05 * w;
        p[NRY] += Math.sin(t * 1.1) * 0.1 * w;
        p[TRY] += Math.sin(t * 0.9) * 0.05 * w;
        break;
      }
      case 'wave':
        m(ALX, -2.75); m(ALZ, 0.42 + Math.sin(t * 8.5) * 0.3); m(EL, -0.35 + Math.sin(t * 8.5 + 0.6) * 0.2);
        p[TRZ] -= 0.05 * w;
        break;
      case 'cower':
        m(HY, -0.3); m(LLX, -0.88); m(LRX, -0.88); m(KL, 1.5); m(KR, 1.5);
        m(TRX, 0.78); m(NRX, 0.35);
        m(ALX, -2.45); m(ARX, -2.45); m(ALZ, -0.45); m(ARZ, 0.45); m(EL, -1.9); m(ER, -1.9);
        p[TRZ] += Math.sin(t * 29) * 0.012 * w;
        break;
      case 'handsUp':
        m(ALX, -0.25); m(ARX, -0.25); m(ALZ, 2.25); m(ARZ, -2.25); m(EL, -0.45); m(ER, -0.45);
        m(TRX, -0.04); m(WRX, HALF_PI);
        p[ALZ] += Math.sin(t * 17) * 0.015 * w;
        break;
      case 'sit':
        m(HY, -0.4); m(LLX, -1.5); m(LRX, -1.5); m(KL, 1.5); m(KR, 1.5); m(LLZ, 0.1); m(LRZ, -0.1);
        m(TRX, 0.03 + Math.sin(t * 1.4) * 0.012); m(HRZ, 0); m(HRY, 0); m(HX, 0);
        m(ALX, -0.55); m(ARX, -0.55); m(EL, -0.85); m(ER, -0.85); m(ALZ, 0.02); m(ARZ, -0.02);
        break;
      case 'lean':
        m(HZ, -0.07); m(HRX, -0.1); m(TRX, -0.06); m(NRX, 0.12);
        m(LLX, -0.52); m(KL, 1.5); m(LRX, 0.1); m(KR, 0.05);
        m(ALX, -0.72); m(ALZ, -0.72); m(EL, -1.7);
        m(ARX, -0.62); m(ARZ, 0.72); m(ER, -1.62);
        break;
      case 'punch': {
        const wind = pulse(0, 0.28, 0.3, 0.44, at);
        const strike = pulse(0.3, 0.46, 0.62, 1, at);
        const live = Math.max(wind, strike);
        m(ALX, -0.95, live); m(EL, -1.9, live); m(ALZ, -0.2, live);
        m(ARX, 0.5 * wind - 1.5 * strike, live);
        m(ARZ, -0.5 * wind + 0.28 * strike, live);
        m(ER, -1.9 * wind - 0.15 * strike, live);
        p[TRY] += (-0.5 * wind + 0.58 * strike) * w;
        p[TRX] += 0.16 * strike * w;
        p[HRY] += (-0.15 * wind + 0.22 * strike) * w;
        p[HZ] += 0.1 * strike * w;
        break;
      }
      case 'interact': {
        const reach = Math.sin(Math.PI * smooth(0, 1, at));
        m(ALX, -1.35, reach); m(EL, -0.5, reach); m(ALZ, -0.1, reach);
        p[TRX] += 0.16 * reach * w;
        p[NRX] += 0.15 * reach * w;
        break;
      }
      case 'throw': {
        // Off-hand overhand lob so the gun hand stays ready.
        const wind = pulse(0, 0.3, 0.34, 0.5, at);
        const release = pulse(0.36, 0.52, 0.7, 1, at);
        const live = Math.max(wind, release);
        m(ALX, -3.6 * wind - 1.2 * release, live);
        m(EL, -1.4 * wind - 0.1 * release, live);
        m(ALZ, 0.3 * wind, live);
        p[TRY] += (0.42 * wind - 0.46 * release) * w;
        p[TRX] += (-0.1 * wind + 0.26 * release) * w;
        p[HZ] += 0.08 * release * w;
        break;
      }
      case 'drink': {
        const lift = pulse(0, 0.22, 0.74, 1, at);
        m(ALX, -1.12, lift); m(ALZ, -0.36, lift); m(EL, -2.12, lift);
        p[NRX] -= 0.26 * pulse(0.2, 0.36, 0.66, 0.8, at) * w;
        break;
      }
      case 'cheer': {
        const pump = Math.sin(t * 10);
        m(ALX, -2.8 + pump * 0.2); m(ARX, -2.8 - pump * 0.2); m(ALZ, 0.3); m(ARZ, -0.3); m(EL, -0.3); m(ER, -0.3);
        p[HY] += Math.abs(pump) * 0.035 * w;
        p[NRX] -= 0.15 * w;
        break;
      }
      case 'kneel':
        m(HY, -0.43); m(LLX, -1.42); m(KL, 1.5); m(LRX, 0.16); m(KR, 1.62);
        m(TRX, 0.2); m(ALX, -0.95); m(EL, -0.6); m(ALZ, -0.1); m(HRZ, 0); m(HX, 0);
        break;
      case 'draw': {
        // Hand drops to the holster, then snaps up level.
        const grab = pulse(0, 0.18, 0.34, 0.5, at);
        const up = smooth(0.34, 0.7, at);
        const hold = up * (1 - smooth(0.85, 1, at) * this.aimS);
        m(ARX, 0.28, grab); m(ER, -0.95, grab); m(ARZ, -0.1, grab);
        m(ARX, -HALF_PI, hold); m(ER, -0.06, hold); m(ARZ, -0.2, hold); m(WRX, HALF_PI, hold);
        p[TRY] += 0.2 * up * w;
        break;
      }
      case 'roll':
        m(HY, -HIP_HEIGHT); m(HX, 0); m(HRZ, 0); m(HRY, 0);
        m(TRX, 1.25); m(NRX, 0.6); m(TRY, 0); m(TRZ, 0);
        m(LLX, -1.95); m(LRX, -1.95); m(KL, 2.25); m(KR, 2.25);
        m(ALX, -1.2); m(ARX, -1.2); m(EL, -1.8); m(ER, -1.8); m(ALZ, -0.2); m(ARZ, 0.2);
        break;
      default:
        break;
    }
  }

  private headLook(): void {
    const p = this.pose;
    const calm = (1 - clamp(this.speedS / 1.6, 0, 1)) * (1 - this.aimS) * (1 - this.fearS);
    p[NRY] += this.lookYawS * 0.75 + this.glance * calm;
    p[TRY] += this.lookYawS * 0.25;
    p[NRX] += this.lookPitchS;
    p[NRY] = clamp(p[NRY], -1.35, 1.35);
    p[NRX] = clamp(p[NRX], -0.7, 0.8);
  }

  private mix(channel: number, value: number, weight: number): void {
    this.pose[channel] += (value - this.pose[channel]) * weight;
  }

  private writeBones(): void {
    const p = this.pose;
    this.hips.position.set(p[HX], HIP_HEIGHT + p[HY], p[HZ]);
    this.hips.rotation.set(p[HRX], p[HRY], p[HRZ]);
    this.torso.rotation.set(p[TRX], p[TRY], p[TRZ]);
    this.head.rotation.set(p[NRX], p[NRY], p[NRZ]);
    this.armL.rotation.set(p[ALX], p[ALY], p[ALZ]);
    this.armR.rotation.set(p[ARX], p[ARY], p[ARZ]);
    this.elbowL.rotation.x = p[EL];
    this.elbowR.rotation.x = p[ER];
    this.legL.rotation.set(p[LLX], 0, p[LLZ]);
    this.legR.rotation.set(p[LRX], 0, p[LRZ]);
    this.kneeL.rotation.x = p[KL];
    this.kneeR.rotation.x = p[KR];
    this.weapon.rotation.x = p[WRX];
  }

  /** Duster tails trail behind with speed and get kicked back by the leg on their side. */
  private updateTails(dt: number): void {
    if (!this.tailL.visible) return;
    const p = this.pose;
    const k = 1 - Math.exp(-dt * 9);
    const drag = clamp(this.speedS * 0.07 * this.fwdS, -0.1, 0.75) + this.airS * 0.5;
    const flutter = Math.sin(this.phase * 2) * 0.05 * clamp(this.speedS / 3, 0, 1);
    // Cancel the hip pitch so the cloth keeps hanging when the body bends.
    const hang = -p[HRX] - p[TRX] * 0.3;
    const seated = Math.max(0, -p[LLX] - 0.6) * 0.9;
    this.tailAngleL += (0.08 + drag + flutter + Math.max(0, p[LLX]) * 0.7 + seated + hang - this.tailAngleL) * k;
    this.tailAngleR += (0.08 + drag - flutter + Math.max(0, p[LRX]) * 0.7 + seated + hang - this.tailAngleR) * k;
    this.tailL.rotation.set(this.tailAngleL, 0, 0.07);
    this.tailR.rotation.set(this.tailAngleR, 0, -0.07);
  }

  private animateDeath(dt: number): void {
    this.deathT += dt;
    const t = Math.min(1, this.deathT / 0.7);
    const e = 1 - Math.pow(1 - t, 3);
    const p = this.pose;
    for (let i = 0; i < CHANNELS; i++) p[i] = this.deathFrom[i] + (this.deathTo[i] - this.deathFrom[i]) * e;
    // Knees give way first, and the body settles with one soft bounce.
    const buckle = Math.sin(Math.PI * Math.min(1, t * 1.15));
    p[KL] += buckle * 0.8;
    p[KR] += buckle * 0.6;
    p[HY] += Math.max(0, Math.sin((this.deathT - 0.62) * 9)) * 0.04 * Math.exp(-Math.max(0, this.deathT - 0.62) * 6) * (this.deathT > 0.62 ? 1 : 0);
    this.writeBones();
    this.pivot.rotation.set(0, this.deathYaw * e, 0);
    this.updateTails(dt);
    if (this.deathT > 1.6) this.pivot.position.y -= dt * 0.6;
  }

  dispose(): void {
    this.material.dispose();
    this.colorTex.dispose();
    this.glowTex.dispose();
  }
}
