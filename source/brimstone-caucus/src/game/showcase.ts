import * as THREE from 'three';
import { createArena } from '../arenas/index.ts';
import type { Arena, ArenaId } from '../arenas/types.ts';
import { Fighter } from '../combat/fighter.ts';
import { ROSTER } from '../fighters/roster.ts';
import { FIGHTER_IDS } from '../fighters/types.ts';
import type { FighterId } from '../fighters/types.ts';
import { CameraRig } from '../render/camera.ts';
import type { Renderer } from '../render/renderer.ts';

/** The living backdrop behind menus: an arena, a slow camera and (optionally) a candidate on display. */
export class Showcase {
  private arena: Arena | null = null;
  private arenaId: ArenaId | null = null;
  private fighter: Fighter | null = null;
  private fighterId: FighterId | null = null;
  private cam: CameraRig;
  private time = 0;
  private mode: 'wide' | 'portrait' = 'wide';

  constructor(private renderer: Renderer) { this.cam = new CameraRig(renderer.camera); }

  setArena(id: ArenaId): void {
    if (this.arenaId === id) return;
    this.dropArena();
    this.arena = createArena(id); this.arenaId = id;
    const s = this.renderer.scene;
    s.add(this.arena.group); s.background = this.arena.background; s.fog = this.arena.fog;
    this.renderer.applyLook(this.arena.look);
    this.frame(true);
  }

  /** Puts a candidate on display (or clears the plinth). */
  setFighter(id: FighterId | null, pose: 'intro' | 'victory' | 'idle' = 'intro'): void {
    if (this.fighterId !== id) {
      this.fighter?.dispose(); this.fighter = null; this.fighterId = id;
      if (id) {
        this.fighter = new Fighter(ROSTER[id], 0);
        this.fighter.reset(0, 0, 0.35);
        this.renderer.scene.add(this.fighter.rig.root);
      }
    }
    this.fighter?.set(pose);
  }

  /** `wide`: slow orbit of the whole set. `portrait`: the candidate framed on the right of the screen. */
  setMode(mode: 'wide' | 'portrait'): void { if (this.mode !== mode) { this.mode = mode; this.frame(true); } }

  private frame(snap: boolean): void {
    if (this.mode === 'wide') this.cam.orbitShot(new THREE.Vector3(0, 1.5, 0), 8.6, 0.6, 0.4, 0.05, 40, snap);
    else {
      // Shift the look point left so the candidate stands in the gap between the grid and the info card.
      const a = this.renderer.camera.aspect, off = a > 1.1 ? Math.min(0.75, (a - 1) * 0.55) : 0;
      this.cam.shot(new THREE.Vector3(-off * 0.4, 1.4, 4.9), new THREE.Vector3(-off, a > 1.1 ? 1.05 : 0.7, 0), a > 1.1 ? 36 : 46, snap, 3);
    }
  }

  update(dt: number): void {
    this.time += dt;
    if (!this.arena) return;
    const focus = new THREE.Vector3(0, 1, 0);
    this.arena.update(dt, this.time, focus);
    this.arena.keyLight.target.position.set(0, 0, 0);
    this.fighter?.animate(dt, this.time);
    if (this.mode === 'portrait') this.frame(false);
    this.cam.update(dt);
    this.renderer.dof = !!this.fighter;
    if (this.fighter) this.renderer.focusDistance = this.cam.distanceTo(this.fighter.center(focus));
  }

  private dropArena(): void {
    if (!this.arena) return;
    this.renderer.scene.remove(this.arena.group);
    this.arena.dispose(); this.arena = null; this.arenaId = null;
  }

  dispose(): void {
    this.fighter?.dispose(); this.fighter = null; this.fighterId = null;
    this.dropArena();
    this.renderer.dof = false;
  }
}

/** Renders a head-and-shoulders portrait of every candidate into data URLs (done once at boot). */
export function renderPortraits(renderer: Renderer, w = 240, h = 300): Record<FighterId, string> {
  const gl = renderer.gl;
  const target = new THREE.WebGLRenderTarget(w, h, { type: THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace });
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x120506);
  const key = new THREE.DirectionalLight(0xffd9b0, 3.4); key.position.set(-2, 2.5, 3);
  const rim = new THREE.DirectionalLight(0xe30016, 4); rim.position.set(2.5, 1.5, -2.5);
  scene.add(key, rim, new THREE.HemisphereLight(0x8a7a90, 0x1a0608, 0.9));
  const cam = new THREE.PerspectiveCamera(24, w / h, 0.1, 20);
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const px = new Uint8Array(w * h * 4);
  const out = {} as Record<FighterId, string>;
  const prevTone = gl.toneMapping;
  for (const id of FIGHTER_IDS) {
    const f = new Fighter(ROSTER[id], 0);
    f.reset(0, 0, 0.3); f.set('intro');
    scene.add(f.rig.root);
    for (let i = 0; i < 40; i++) f.animate(0.05, i * 0.05);
    const head = f.rig.point('head', new THREE.Vector3());
    cam.position.set(head.x - 0.35, head.y - 0.02, head.z + 1.9); cam.lookAt(head.x, head.y - 0.07, head.z);
    gl.setRenderTarget(target); gl.render(scene, cam);
    gl.readRenderTargetPixels(target, 0, 0, w, h, px);
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) img.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
    ctx.putImageData(img, 0, 0);
    out[id] = canvas.toDataURL('image/webp', 0.9);
    scene.remove(f.rig.root); f.dispose();
  }
  gl.setRenderTarget(null); gl.toneMapping = prevTone;
  target.dispose();
  return out;
}
