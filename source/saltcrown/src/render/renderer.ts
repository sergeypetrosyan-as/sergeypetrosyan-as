/** Owns the WebGL context, the cameras and the frame: solids, then sea, then everything airborne. */
import * as THREE from 'three';
import { AMMO_SPEC, BROADSIDE_ARC, bearing, muzzle, solveElevation, gunsOn } from '../sim/combat.ts';
import { clamp, dist2d, wrapAngle } from '../sim/math.ts';
import { SHIPS } from '../sim/ships.ts';
import type { Ammo, Game, Ship, SimEvent } from '../sim/types.ts';
import { seaHeight } from '../sim/waves.ts';
import { terrainHeight } from '../sim/world.ts';
import { Effects } from './fx.ts';
import { buildIslands } from './islands.ts';
import type { Islands } from './islands.ts';
import { Ocean } from './ocean.ts';
import { Post } from './post.ts';
import { DETAIL_LAYER, ShipView, createShipMaterials } from './ship-model.ts';
import { Sky } from './sky.ts';

export type Quality = 'low' | 'medium' | 'high' | 'ultra';
export type CameraMode = 'chase' | 'deck' | 'cinematic';

interface Preset {
  tier: number;
  ratio: number;
  shadow: number;
  reflect: number;
  bloom: boolean;
  sky: number;
  density: number;
  /** Ray-march steps through the cloud deck. */
  clouds: number;
  /** Screen-space ambient occlusion, light shafts, depth of field. */
  ao: boolean;
  rays: boolean;
  dof: boolean;
}

export const QUALITY: Readonly<Record<Quality, Preset>> = {
  low: { tier: 0, ratio: 0.75, shadow: 0, reflect: 0, bloom: false, sky: 512, density: 0.4, clouds: 12, ao: false, rays: false, dof: false },
  medium: { tier: 1, ratio: 1, shadow: 1024, reflect: 0.35, bloom: true, sky: 768, density: 0.65, clouds: 16, ao: false, rays: true, dof: false },
  high: { tier: 2, ratio: 1.25, shadow: 2048, reflect: 0.5, bloom: true, sky: 1024, density: 1, clouds: 22, ao: true, rays: true, dof: true },
  ultra: { tier: 2, ratio: 2, shadow: 4096, reflect: 0.75, bloom: true, sky: 1536, density: 1.4, clouds: 30, ao: true, rays: true, dof: true },
};

export interface View {
  mode: CameraMode;
  yaw: number;
  pitch: number;
  zoom: number;
  spyglass: boolean;
  shake: boolean;
  /** Title screen: a slow orbit that ignores the mouse. */
  orbit: boolean;
}

export interface Aim {
  x: number;
  y: number;
  z: number;
  range: number;
  side: 'port' | 'starboard';
  bears: boolean;
}

export class Renderer {
  readonly gl: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(55, 1, 0.5, 20000);
  private readonly mirror = new THREE.PerspectiveCamera();
  private readonly quality;
  private readonly sky: Sky;
  private readonly ocean: Ocean;
  private readonly islands: Islands;
  private readonly fx: Effects;
  private readonly mats = createShipMaterials();
  private readonly post = new Post();
  private readonly ships = new Map<number, ShipView>();
  private readonly sun = new THREE.DirectionalLight(0xffffff, 3);
  private readonly hemi = new THREE.HemisphereLight(0xbfd4ff, 0x223038, 0.4);
  private readonly lightRight = new THREE.Vector3();
  private readonly lightUp = new THREE.Vector3();
  /** Haze for the mirrored pass only: a far island must be as pale in the water as in the air. */
  private readonly mirrorFog = new THREE.FogExp2(0xffffff, 0);
  private mirrorDensity = 0.0002;
  private readonly clipPlane = new THREE.Plane();
  private readonly clip = new THREE.Vector4();
  private readonly clipQ = new THREE.Vector4();
  private readonly waterUp = new THREE.Vector3(0, 1, 0);
  /** The ship's height as the camera follows it: slow, so the hull is seen to heave. */
  private followY = 0;
  private speedEase = 0;
  private punch = 0;
  private dof = 0;
  private focus = 60;
  private solid!: THREE.WebGLRenderTarget;
  private main!: THREE.WebGLRenderTarget;
  private reflection!: THREE.WebGLRenderTarget;
  private readonly copy: THREE.Mesh;
  private readonly copyScene = new THREE.Scene();
  private readonly copyCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly eye = new THREE.Vector3();
  private readonly target = new THREE.Vector3();
  private readonly tmp = new THREE.Vector3();
  private readonly tmp2 = new THREE.Vector3();
  private shown: CameraMode | null = null;
  private cine = 0;
  private hurt = 0;
  private lastHp = 0;
  private clock = 0;
  private dynamicScale = 1;
  private slow = 0;
  private fast = 0;

  constructor(canvas: HTMLCanvasElement, quality: Quality) {
    this.quality = QUALITY[quality];
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.gl.shadowMap.enabled = this.quality.shadow > 0;
    this.gl.shadowMap.type = this.quality.tier === 2 ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.gl.info.autoReset = false;
    this.sky = new Sky(this.gl, this.quality.sky, this.quality.clouds);
    this.ocean = new Ocean(this.quality.tier);
    this.islands = buildIslands(this.mats, this.quality.density);
    this.fx = new Effects(this.quality.density, this.quality.tier > 0);
    this.fx.setSmokers(this.islands.smokes);

    const s = this.sun.shadow;
    this.sun.castShadow = this.quality.shadow > 0;
    s.mapSize.setScalar(this.quality.shadow || 512);
    s.camera.left = s.camera.bottom = -75;
    s.camera.right = s.camera.top = 75;
    s.camera.near = 10;
    s.camera.far = 500;
    s.bias = -0.0004;
    s.normalBias = 0.45;
    s.radius = 1.6;
    this.ocean.uniforms.uShadowTexel.value = 1 / (this.quality.shadow || 512);
    this.sun.layers.enableAll();
    this.hemi.layers.enableAll();
    this.sky.dome.layers.set(0);
    this.ocean.mesh.layers.set(3);
    this.scene.add(this.sky.dome, this.sun, this.sun.target, this.hemi, this.islands.group, this.ocean.mesh, this.fx.group, this.fx.solids);

    // Carries the solid pass, colour and depth, into the frame the sea is drawn in.
    this.copy = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: { uTex: { value: null }, uDepth: { value: null } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: 'uniform sampler2D uTex, uDepth; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uTex, vUv); gl_FragDepth = texture2D(uDepth, vUv).x; }',
      depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth,
    }));
    this.copy.frustumCulled = false;
    this.copyScene.add(this.copy);
    this.resize();
  }

  resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, this.quality.ratio) * this.dynamicScale;
    this.gl.setPixelRatio(ratio);
    this.gl.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const bw = Math.max(2, Math.round(w * ratio));
    const bh = Math.max(2, Math.round(h * ratio));
    for (const t of [this.solid, this.main, this.reflection]) t?.dispose();
    const target = (samples: number): THREE.WebGLRenderTarget => new THREE.WebGLRenderTarget(bw, bh, {
      type: THREE.HalfFloatType, samples, depthTexture: new THREE.DepthTexture(bw, bh, THREE.FloatType),
    });
    this.solid = target(this.quality.ratio >= 2 ? 4 : this.quality.tier === 2 ? 2 : 0);
    this.main = target(0);
    const r = this.quality.reflect || 0.1;
    this.reflection = new THREE.WebGLRenderTarget(Math.max(2, Math.round(bw * r)), Math.max(2, Math.round(bh * r)), { type: THREE.HalfFloatType });
    this.post.setSize(bw, bh);
    this.fx.setScene(this.solid.depthTexture, bw, bh, this.camera.near, this.camera.far);
    this.ocean.uniforms.uResolution.value.set(bw, bh);
  }

  /** Drops resolution under about 27 fps (some displays cap at 30), and restores it when there is room. */
  adapt(frameMs: number): void {
    this.slow = frameMs > 37 ? this.slow + 1 : Math.max(0, this.slow - 2);
    this.fast = frameMs < 17.5 ? this.fast + 1 : 0;
    if (this.slow > 90 && this.dynamicScale > 0.55) {
      this.dynamicScale -= 0.15;
      this.slow = 0;
      this.resize();
    } else if (this.fast > 900 && this.dynamicScale < 1) {
      this.dynamicScale += 0.15;
      this.fast = 0;
      this.resize();
    }
  }

  /** Forget the previous voyage. */
  reset(g: Game): void {
    for (const v of this.ships.values()) v.dispose();
    this.ships.clear();
    this.sky.reset();
    this.shown = null;
    this.lastHp = g.player.hp;
    this.hurt = 0;
    this.followY = g.player.y;
    this.punch = 0;
  }

  event(e: SimEvent, g: Game): void {
    this.fx.event(e, g, this.camera);
    this.ships.get(e.ship)?.event(e);
    // The player's own broadside, and anything that strikes her, nudges the lens.
    if (e.ship !== g.player.id) return;
    if (e.kind === 'fire') this.punch = Math.min(1, this.punch + 0.22);
    else if (e.kind === 'hitHull' || e.kind === 'collide' || e.kind === 'aground' || e.kind === 'mastFall') this.punch = Math.min(1.4, this.punch + 0.5);
  }

  private syncShips(g: Game, dt: number): void {
    const live = new Set<number>();
    for (const s of g.ships) {
      live.add(s.id);
      let view = this.ships.get(s.id);
      if (view && view.cls !== s.cls) {
        view.dispose();
        view = undefined;
      }
      if (!view) {
        view = new ShipView(s.cls, s.faction, this.mats);
        this.scene.add(view.root);
        this.ships.set(s.id, view);
      }
      const range = dist2d(s.x, s.z, this.camera.position.x, this.camera.position.z);
      view.root.visible = s === g.player || range < 2600;
      if (!view.root.visible) continue;
      // Fittings and rope come in while they are still a pixel or two across, so nothing pops.
      view.setDetail(range < 380 * this.quality.density + SHIPS[s.cls].length * 2);
      view.update(s, g.time, g.weather.windHeading, g.weather.windSpeed, dt);
      // Only hulls inside the shadow frustum are worth a shadow pass.
      view.setShadows(dist2d(s.x, s.z, g.player.x, g.player.z) < 110);
    }
    for (const [id, view] of this.ships) {
      if (live.has(id)) continue;
      view.dispose();
      this.ships.delete(id);
    }
  }

  private placeCamera(g: Game, view: View, dt: number): void {
    const p = g.player;
    const spec = SHIPS[p.cls];
    const cam = this.camera;
    const jump = this.shown !== view.mode;
    this.shown = view.mode;
    const speed = clamp(Math.hypot(p.vx, p.vz) / spec.speed, 0, 1.2);
    this.speedEase += (speed - this.speedEase) * clamp(dt * 0.8, 0, 1);
    this.punch = Math.max(0, this.punch - dt * 2.4);
    const motion = view.shake ? 1 : 0;
    const fov = view.spyglass ? 16 : (view.mode === 'deck' ? 68 : 52 + this.speedEase * 5 * motion) + this.punch * 2.2 * motion;
    cam.fov += (fov - cam.fov) * clamp(dt * 8, 0, 1);
    if (jump) this.followY = p.y;
    this.followY += (p.y - this.followY) * clamp(dt * 0.9, 0, 1);

    if (view.orbit || view.mode === 'cinematic') {
      // Slow passes that change side and height every few seconds.
      this.cine += dt;
      const shot = view.orbit ? 0 : Math.floor(this.cine / 9) % 4;
      const t = this.cine % 9;
      const a = p.heading + (view.orbit ? this.cine * 0.045 + 2.3 : [0.9 + t * 0.06, 2.6 + t * 0.03, -1.45 + t * 0.04, -2.7 - t * 0.05][shot]!);
      const r = spec.length * (view.orbit ? 2.3 : [1.5, 2.6, 1.15, 2.1][shot]!);
      const h = view.orbit ? spec.length * 0.42 : [spec.free + 3, spec.length * 0.9, spec.free + 1, spec.length * 0.4][shot]!;
      this.eye.set(p.x + Math.sin(a) * r, p.y + h, p.z + Math.cos(a) * r);
      this.target.set(p.x, p.y + spec.masts[0]!.height * 0.32, p.z);
      cam.position.copy(this.eye);
      this.focus = cam.position.distanceTo(this.target);
    } else if (view.mode === 'deck') {
      const ship = this.ships.get(p.id);
      if (ship) {
        ship.root.updateMatrixWorld();
        ship.deckEye(this.eye);
      }
      cam.position.copy(this.eye);
      const yaw = view.yaw;
      this.target.set(this.eye.x + Math.sin(yaw) * Math.cos(view.pitch), this.eye.y - Math.sin(view.pitch), this.eye.z + Math.cos(yaw) * Math.cos(view.pitch));
    } else {
      // Under way the camera eases back and the horizon opens up.
      const r = (spec.length * 1.9 * view.zoom + 8) * (1 + this.speedEase * 0.1 * motion);
      const look = this.followY + spec.free + spec.length * 0.2;
      this.eye.set(
        p.x - Math.sin(view.yaw) * Math.cos(view.pitch) * r,
        look + Math.sin(view.pitch) * r,
        p.z - Math.cos(view.yaw) * Math.cos(view.pitch) * r,
      );
      if (jump) cam.position.copy(this.eye);
      else cam.position.lerp(this.eye, clamp(dt * 9, 0, 1));
      this.target.set(p.x + Math.sin(view.yaw) * spec.length, look, p.z + Math.cos(view.yaw) * spec.length);
    }
    if (view.mode !== 'deck' || view.orbit) {
      const floor = Math.max(seaHeight(g.waves, cam.position.x, cam.position.z, g.time) + 1.4, terrainHeight(cam.position.x, cam.position.z) + 3);
      cam.position.y = Math.max(cam.position.y, floor);
    }
    // In heavy weather the deck view heels with the ship; the chase view leans a little with her.
    cam.up.set(0, 1, 0);
    if (view.mode === 'chase' && view.shake && !view.orbit) {
      const rel = wrapAngle(view.yaw - p.heading);
      const tilt = (p.roll * Math.cos(rel) - p.pitch * Math.sin(rel)) * 0.14;
      cam.up.set(Math.cos(view.yaw) * tilt, 1, -Math.sin(view.yaw) * tilt).normalize();
    }
    if (view.mode === 'deck' && view.shake && !view.orbit) {
      const rel = wrapAngle(view.yaw - p.heading);
      const tilt = p.roll * Math.cos(rel) - p.pitch * Math.sin(rel);
      cam.up.set(Math.cos(view.yaw) * tilt * 0.6, 1, -Math.sin(view.yaw) * tilt * 0.6).normalize();
    }
    cam.lookAt(this.target);
    if (view.shake) {
      // Trauma squared, driven by layered sines: sharp at the blow, gone within a second.
      const k = this.fx.shake * this.fx.shake * 0.016 + g.weather.lightning * 0.001 + clamp(g.weather.sea - 1.6, 0, 1.5) * 0.0012;
      const c = this.clock;
      cam.rotateX((Math.sin(c * 61) + Math.sin(c * 23.7 + 1.3) * 0.6) * k);
      cam.rotateY((Math.sin(c * 47) + Math.sin(c * 31.1 + 4.1) * 0.6) * k);
      cam.rotateZ((Math.sin(c * 53) + Math.sin(c * 17.3 + 2.2) * 0.5) * k * 0.6);
    }
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }

  /** Where the gunner is looking: along the view until the shot meets sea or a hull. */
  aim(g: Game, view: View, ammo: Ammo): Aim {
    const p = g.player;
    const dir = this.camera.getWorldDirection(this.tmp);
    const o = this.camera.position;
    let range = 0;
    let x = o.x;
    let z = o.z;
    for (let t = 8; t < 900; t += 4) {
      x = o.x + dir.x * t;
      z = o.z + dir.z * t;
      if (o.y + dir.y * t <= 1) break;
    }
    // Looking at or above the horizon means "as far as she will carry".
    range = dist2d(p.x, p.z, x, z);
    let angle = Math.atan2(x - p.x, z - p.z);
    if (range < 30 || (view.mode === 'chase' && dist2d(o.x, o.z, x, z) < dist2d(o.x, o.z, p.x, p.z))) {
      angle = Math.atan2(dir.x, dir.z);
      range = 200;
    }
    const reach = ammo === 'grape' ? 190 : ammo === 'chain' ? 320 : 480;
    range = clamp(range, 30, reach);
    // Lock on to a hull near the line of sight so ranging is not guesswork.
    let y = 1;
    let best = 0.09;
    let found: Ship | null = null;
    for (const s of g.ships) {
      if (s === p || s.sinking > 0) continue;
      const to = this.tmp2.set(s.x - o.x, s.y + SHIPS[s.cls].free - o.y, s.z - o.z);
      const off = Math.abs(wrapAngle(Math.atan2(to.x, to.z) - Math.atan2(dir.x, dir.z)));
      const d = dist2d(p.x, p.z, s.x, s.z);
      if (off < best && d < reach) {
        best = off;
        found = s;
      }
    }
    if (found) {
      range = dist2d(p.x, p.z, found.x, found.z);
      angle = Math.atan2(found.x - p.x, found.z - p.z) + clamp(wrapAngle(angle - Math.atan2(found.x - p.x, found.z - p.z)), -0.05, 0.05);
      const up = Math.atan2(dir.y, Math.hypot(dir.x, dir.z));
      y = found.y + SHIPS[found.cls].free * 0.55 + clamp((up + view.pitch * 0) * range * 0.25 + 4, -2, ammo === 'chain' ? 18 : 6);
    }
    for (const f of g.forts) {
      if (f.hp <= 0) continue;
      const off = Math.abs(wrapAngle(Math.atan2(f.x - o.x, f.z - o.z) - Math.atan2(dir.x, dir.z)));
      const d = dist2d(p.x, p.z, f.x, f.z);
      if (off < best && d < reach) {
        best = off;
        range = d;
        angle = Math.atan2(f.x - p.x, f.z - p.z);
        y = f.y + 5;
      }
    }
    const tx = p.x + Math.sin(angle) * range;
    const tz = p.z + Math.cos(angle) * range;
    const b = bearing(p, tx, tz);
    return { x: tx, y, z: tz, range, side: b.side, bears: b.off <= BROADSIDE_ARC };
  }

  private trajectory(g: Game, aim: Aim | null, ammo: Ammo): void {
    const points: number[] = [];
    const p = g.player;
    if (aim && aim.bears && p.sinking === 0) {
      const spec = AMMO_SPEC[ammo];
      const guns = gunsOn(p);
      for (const gun of [0, Math.floor(guns / 2), guns - 1]) {
        const m = muzzle(p, aim.side, gun);
        const range = dist2d(m.x, m.z, aim.x, aim.z);
        const yaw = Math.atan2(aim.x - m.x, aim.z - m.z);
        const pitch = solveElevation(ammo, range, aim.y - m.y);
        let { x, y, z } = m;
        let vx = Math.sin(yaw) * Math.cos(pitch) * spec.speed;
        let vy = Math.sin(pitch) * spec.speed;
        let vz = Math.cos(yaw) * Math.cos(pitch) * spec.speed;
        for (let i = 0; i < 160 && y > -0.5 && Math.hypot(x - m.x, z - m.z) < range + 8; i++) {
          const v = Math.hypot(vx, vy, vz);
          vx -= spec.drag * v * vx * 0.05;
          vy -= (spec.drag * v * vy + 9.81) * 0.05;
          vz -= spec.drag * v * vz * 0.05;
          const nx = x + vx * 0.05;
          const ny = y + vy * 0.05;
          const nz = z + vz * 0.05;
          if (i % 2 === 0) points.push(x, y, z, nx, ny, nz);
          x = nx;
          y = ny;
          z = nz;
        }
      }
    }
    this.fx.setTrajectory(points);
  }

  private reflect(): void {
    const c = this.camera;
    const m = this.mirror;
    m.fov = c.fov;
    m.aspect = c.aspect;
    m.position.set(c.position.x, -c.position.y, c.position.z);
    const dir = c.getWorldDirection(this.tmp);
    m.up.set(0, 1, 0).applyQuaternion(c.quaternion);
    m.up.y *= -1;
    
    m.lookAt(m.position.x + dir.x, m.position.y - dir.y, m.position.z + dir.z);
    m.updateMatrixWorld();
    m.projectionMatrix.copy(c.projectionMatrix);
    const tm = this.ocean.uniforms.uReflMatrix.value;
    tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    tm.multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);

    // Tilt the near plane onto the water so nothing below it is mirrored.
    const plane = this.clipPlane.set(this.waterUp, 0.3).applyMatrix4(m.matrixWorldInverse);
    const clip = this.clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    const e = m.projectionMatrix.elements;
    const q = this.clipQ.set((Math.sign(clip.x) + e[8]!) / e[0]!, (Math.sign(clip.y) + e[9]!) / e[5]!, -1, (1 + e[10]!) / e[14]!);
    clip.multiplyScalar(2 / clip.dot(q));
    e[2] = clip.x;
    e[6] = clip.y;
    e[10] = clip.z + 1;
    e[14] = clip.w;

    m.layers.set(1);
    this.gl.shadowMap.autoUpdate = false;
    this.gl.setRenderTarget(this.reflection);
    this.gl.setClearColor(0x000000, 0);
    this.gl.clear();
    // The fog stays on the scene with no density outside this pass, so no material changes program.
    this.scene.fog = this.mirrorFog;
    this.mirrorFog.density = this.mirrorDensity;
    this.gl.render(this.scene, m);
    this.mirrorFog.density = 0;
    this.gl.shadowMap.autoUpdate = true;
  }

  render(g: Game, view: View, aimAmmo: Ammo | null, dt: number): Aim | null {
    this.clock += dt;
    const gl = this.gl;
    gl.info.reset();
    this.placeCamera(g, view, dt);
    const flash = this.fx.flash * (0.55 + 0.45 * Math.sin(this.clock * 55));
    this.sky.update(g.hour, g.weather, g.time, dt, flash);
    this.syncShips(g, dt);
    const sky = this.sky;
    const day = 1 - sky.night;
    this.scene.environment = sky.environment;
    this.scene.environmentIntensity = 1 + sky.night * 0.6;
    this.sun.color.copy(sky.lightColor);
    this.sun.intensity = sky.lightPower + flash * 5;
    // Step the shadow frustum a whole texel at a time, so shadow edges do not crawl as she sails.
    const texel = 150 / (this.quality.shadow || 512);
    const right = this.lightRight.set(0, 1, 0).cross(sky.lightDir).normalize();
    const upAxis = this.lightUp.copy(sky.lightDir).cross(right);
    const at = this.sun.target.position.set(g.player.x, 0, g.player.z);
    const sx = Math.round(at.dot(right) / texel) * texel;
    const sy = Math.round(at.dot(upAxis) / texel) * texel;
    const sz = at.dot(sky.lightDir);
    at.set(0, 0, 0).addScaledVector(right, sx).addScaledVector(upAxis, sy).addScaledVector(sky.lightDir, sz);
    this.sun.position.copy(sky.lightDir).multiplyScalar(220).add(at);
    // The sky already lights every surface through the environment map; this only lifts the
    // undersides, which see dark sea in the map but in life catch light bounced off the water.
    this.hemi.color.copy(sky.zenith).lerp(sky.horizon, 0.5);
    const bounce = this.hemi.groundColor.copy(sky.lightColor).multiplyScalar(0.08 * day);
    bounce.setRGB(bounce.r + 0.02, bounce.g + 0.05, bounce.b + 0.06);
    this.hemi.intensity = 0.22 + sky.night * 0.5 + flash * 3;
    this.mats.setNight(sky.night);
    this.islands.update(g.time, sky.night, this.camera.position);
    this.fx.update(gl, g, dt, this.camera, day, sky);

    const aim = aimAmmo ? this.aim(g, view, aimAmmo) : null;
    this.trajectory(g, aim && view.mode !== 'cinematic' ? aim : null, aimAmmo ?? 'round');

    const ou = this.ocean.uniforms;
    this.ocean.setWaves(g.waves, g.time);
    ou.uCentre.value.set(Math.round(this.camera.position.x * 0.5) * 2, Math.round(this.camera.position.z * 0.5) * 2);
    ou.uSky.value = sky.texture;
    ou.uSunDir.value.copy(sky.lightDir);
    ou.uSunColor.value.copy(sky.lightColor);
    ou.uSunPower.value = sky.lightPower;
    ou.uAmbient.value.copy(sky.zenith).lerp(sky.horizon, 0.4).multiplyScalar(0.9);
    ou.uCloud.value = g.weather.cloud;
    ou.uCloudTime.value = g.time;
    const shadow = this.sun.shadow;
    ou.uShadowOn.value = this.quality.shadow > 0 && shadow.map ? 1 : 0;
    ou.uShadowMap.value = shadow.map?.texture ?? null;
    ou.uShadowMatrix.value.copy(shadow.matrix);
    ou.uWind.value = g.weather.windSpeed;
    ou.uWindDir.value.set(Math.sin(g.weather.windHeading), Math.cos(g.weather.windHeading));
    // Ripple textures scroll along the fixed swell so they never jump when the wind veers.
    ou.uWindDir.value.set(0.644, 0.765);
    ou.uRain.value = g.weather.rain;
    ou.uFlash.value = flash;
    ou.uWake.value = this.fx.wake.target.texture;
    ou.uWakeCentre.value.copy(this.fx.wake.centre);
    ou.uWakeSize.value = this.fx.wake.size;
    ou.uNear.value = this.camera.near;
    ou.uFar.value = this.camera.far;

    this.mirrorFog.color.copy(sky.horizon);
    this.mirrorDensity = (0.00012 + Math.pow(clamp(g.weather.fog, 0, 1), 2) * 0.0036 + g.weather.rain * 0.0004) * 1.5;
    ou.uReflOn.value = this.quality.reflect > 0 ? 1 : 0;
    if (this.quality.reflect > 0) this.reflect();
    ou.uRefl.value = this.reflection.texture;

    this.camera.layers.set(0);
    this.camera.layers.enable(1);
    this.camera.layers.enable(DETAIL_LAYER);
    gl.setRenderTarget(this.solid);
    gl.setClearColor(0x000000, 1);
    gl.clear();
    gl.render(this.scene, this.camera);

    const cu = (this.copy.material as THREE.ShaderMaterial).uniforms;
    cu.uTex!.value = this.solid.texture;
    cu.uDepth!.value = this.solid.depthTexture;
    gl.setRenderTarget(this.main);
    gl.clear();
    gl.render(this.copyScene, this.copyCamera);
    gl.autoClear = false;
    gl.shadowMap.autoUpdate = false;
    ou.uScene.value = this.solid.texture;
    ou.uDepth.value = this.solid.depthTexture;
    this.camera.layers.set(3);
    gl.render(this.scene, this.camera);
    this.camera.layers.set(2);
    gl.render(this.scene, this.camera);
    gl.shadowMap.autoUpdate = true;
    gl.autoClear = true;

    const hp = g.player.hp;
    if (hp < this.lastHp - 1) this.hurt = Math.min(1, this.hurt + (this.lastHp - hp) / 120);
    this.lastHp = hp;
    this.hurt = Math.max(0, this.hurt - dt * 0.5);

    const u = this.post.material.uniforms;
    u.uInvProj!.value.copy(this.camera.projectionMatrixInverse);
    u.uCamWorld!.value.copy(this.camera.matrixWorld);
    u.uFogColor!.value.copy(sky.horizon).multiplyScalar(1 + flash);
    u.uSunColor!.value.copy(sky.lightColor).multiplyScalar(0.7 * day * (1 - g.weather.cloud * 0.8));
    u.uSunDir!.value.copy(sky.lightDir);
    u.uFogDensity!.value = 0.00012 + Math.pow(clamp(g.weather.fog, 0, 1), 2) * 0.0036 + g.weather.rain * 0.0004;
    u.uTime!.value = this.clock % 1000;
    u.uRain!.value = g.weather.rain;
    u.uUnder!.value = this.camera.position.y < seaHeight(g.waves, this.camera.position.x, this.camera.position.z, g.time) ? 1 : 0;
    u.uNight!.value = sky.night;
    u.uHurt!.value = this.hurt + (g.player.hp < g.player.maxHp * 0.25 ? 0.25 : 0);
    u.uExposure!.value = 0.74 + sky.night * 1.3 + sky.grey * 0.25 * day;
    u.uCloud!.value = g.weather.cloud;
    u.uCloudTime!.value = g.time;
    u.uShade!.value = 0.55 * day * (1 - sky.grey * 0.75);
    // Depth of field belongs to the composed shots: the title, the cinematic camera, the spyglass.
    const composed = view.orbit || view.mode === 'cinematic';
    const wantDof = !this.quality.dof ? 0 : composed ? 0.75 : view.spyglass ? 0.5 : 0;
    this.dof += (wantDof - this.dof) * clamp(dt * 3, 0, 1);
    if (!composed) this.focus = aim ? this.camera.position.distanceTo(this.tmp.set(aim.x, aim.y, aim.z)) : 300;
    u.uDof!.value = this.dof;
    u.uFocus!.value = this.focus;
    u.uSpy!.value += ((view.spyglass ? 1 : 0) - u.uSpy!.value) * clamp(dt * 9, 0, 1);
    const shaft = day * (1 - sky.grey) * clamp(sky.lightPower / 3, 0, 1) * (1 - clamp(g.weather.fog, 0, 1) * 0.6);
    this.post.render(gl, this.main, this.camera, sky.lightDir, shaft, this.quality);
    return aim;
  }

  /** Screen position of a world point, or null when behind the camera. */
  project(x: number, y: number, z: number): { x: number; y: number } | null {
    this.tmp2.set(x, y, z).project(this.camera);
    if (this.tmp2.z > 1) return null;
    return { x: (this.tmp2.x * 0.5 + 0.5) * window.innerWidth, y: (-this.tmp2.y * 0.5 + 0.5) * window.innerHeight };
  }

  dispose(): void {
    for (const v of this.ships.values()) v.dispose();
    this.sky.dispose();
    this.ocean.dispose();
    this.islands.dispose();
    this.fx.dispose();
    this.mats.dispose();
    this.post.dispose();
    for (const t of [this.solid, this.main, this.reflection]) t.dispose();
    this.gl.dispose();
  }
}
