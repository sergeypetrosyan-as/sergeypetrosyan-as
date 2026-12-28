import { gsap } from 'gsap';
import { Matrix4, Quaternion, Raycaster, Vector2, Vector3, type Intersection, type Mesh, type Object3D } from 'three';
import { audio } from '../audio/audio';
import type { CameraRig } from '../engine/camera-rig';
import type { Engine } from '../engine/engine';
import type { ParticleKind, Particles } from '../engine/particles';
import { clamp, damp } from '../core/math';
import type { Gums } from '../models/gums';
import { createInstrument, type Instrument } from '../models/instruments';
import type { Patient } from '../models/patient';
import type { Tooth } from '../models/tooth';
import { game } from '../state/store';
import type { Session } from './session';
import { createTool, type Gauge, type Hit, type Tool, type ToolContext } from './tools';
import type { ToolId } from './types';

/** Instruments that should catch the crown when the pointer is just over the gum line. */
const SNAP: ReadonlySet<ToolId> = new Set(['scaler', 'polisher', 'composite', 'gel', 'lamp']);

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

// Scratch space, so that a frame of work allocates nothing.
const A = new Vector3(), B = new Vector3(), GRIP = new Vector3(), WANT = new Vector3(), STAND = new Vector3(), ALONG = new Vector3(), UP = new Vector3(0, 1, 0);
const M = new Matrix4(), Q = new Quaternion();

/**
 * Turns pointer input into contact between an instrument and living tissue: raycasts, places the
 * tool in 3D, and hands the contact to the instrument's own behaviour sixty times a second.
 */
export class ToolController {
  /** Where the pointer is, in CSS pixels; read by the HUD for the gauge and tooltip. */
  readonly pointer = { x: 0, y: 0, inside: false };
  gauge: Gauge | null = null;
  hover: Hit | null = null;
  enabled = false;

  private session: Session | null = null;
  private patient: Patient | null = null;
  private readonly tools = new Map<ToolId, Tool>();
  private readonly models = new Map<ToolId, Instrument>();
  private current: ToolId | null = null;
  private readonly ray = new Raycaster();
  private readonly ndc = new Vector2();
  private readonly before = new Vector2();
  private readonly aim = new Vector2();
  private readonly tip = new Vector3();
  private readonly lastTip = new Vector3();
  private readonly quat = new Quaternion();
  private down = false;
  private rotating: 'none' | 'orbit' | 'pan' = 'none';
  private started = false;
  private released = false;
  private dx = 0;
  private dy = 0;
  private scolded = 0;
  private readonly touches = new Map<number, { x: number; y: number }>();
  private pinch = 0;

  constructor(private readonly engine: Engine, private readonly rig: CameraRig, private readonly particles: Particles) {
    const el = engine.canvas;
    el.addEventListener('pointerdown', (e) => this.onDown(e));
    addEventListener('pointermove', (e) => this.onMove(e));
    addEventListener('pointerup', (e) => this.onUp(e));
    addEventListener('pointercancel', (e) => this.onUp(e));
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('wheel', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.rig.zoom(clamp(e.deltaY, -160, 160) * 0.0016, this.hover ? this.toMouth(this.hover.world) : undefined);
    }, { passive: false });
    addEventListener('blur', () => { this.down = false; this.rotating = 'none'; });
  }

  attach(session: Session, patient: Patient): void {
    this.session = session; this.patient = patient; this.tools.clear(); this.select(null);
  }
  detach(): void { this.select(null); this.session = null; this.patient = null; this.enabled = false; this.gauge = null; this.hover = null; }

  model(id: ToolId): Instrument {
    let m = this.models.get(id);
    if (!m) { m = createInstrument(id); m.group.traverse((o) => { o.frustumCulled = false; }); this.models.set(id, m); }
    return m;
  }

  /** Picks up an instrument (or puts the current one down). */
  select(id: ToolId | null): void {
    if (id === this.current) return;
    audio.silence();
    if (this.current) {
      this.tools.get(this.current)?.stop?.({ patient: this.patient as Patient });
      this.model(this.current).group.removeFromParent();
    }
    this.current = id;
    this.aimed = false;
    this.down = false;
    if (!id) return;
    const g = this.model(id).group;
    this.engine.scene.add(g);
    // It rises into the hand from the tray below the view.
    const cam = this.engine.camera;
    this.tip.copy(cam.position).add(new Vector3(3, -7, -11).applyQuaternion(cam.quaternion));
    g.position.copy(this.tip);
    g.scale.setScalar(0.6);
    gsap.to(g.scale, { x: 1, y: 1, z: 1, duration: 0.25 });
  }

  // ---- input

  private place(e: PointerEvent): void {
    this.pointer.x = e.clientX; this.pointer.y = e.clientY;
    this.ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  }
  private onDown(e: PointerEvent): void {
    if (!this.enabled) return;
    this.place(e);
    this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.touches.size === 2) { this.down = false; this.rotating = 'orbit'; this.pinch = this.spread(); return; }
    try { this.engine.canvas.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ }
    if (e.button === 1 || (e.button === 0 && e.shiftKey)) { this.rotating = 'pan'; return; }
    if (e.button === 2) { this.rotating = 'orbit'; return; }
    this.hover = this.cast();
    if (this.current && this.hover) { this.down = true; this.started = true; }
    else this.rotating = 'orbit';
  }
  private onMove(e: PointerEvent): void {
    this.pointer.inside = e.target === this.engine.canvas;
    const dx = e.clientX - this.pointer.x, dy = e.clientY - this.pointer.y;
    this.place(e);
    if (!this.enabled) return;
    if (this.touches.has(e.pointerId)) this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.touches.size === 2) { const s = this.spread(); this.rig.zoom((this.pinch - s) * 0.005); this.pinch = s; this.rig.rotate(dx / 2, dy / 2); return; }
    if (this.rotating === 'orbit') this.rig.rotate(dx, dy);
    else if (this.rotating === 'pan') this.rig.pan(dx, dy);
    else { this.dx += dx; this.dy += dy; }
  }
  private onUp(e: PointerEvent): void {
    this.touches.delete(e.pointerId);
    if (this.down) this.released = true;
    this.down = false;
    this.rotating = 'none';
  }
  private spread(): number { const [a, b] = [...this.touches.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }

  /** Forces the button up, for pauses and dialogs. */
  interrupt(): void { this.down = false; this.rotating = 'none'; this.touches.clear(); audio.silence(); }

  // ---- contact

  private toMouth(world: Vector3): Vector3 { return (this.patient as Patient).head.mouth.worldToLocal(world.clone()); }

  /** The one contact record: refilled by every cast, so instruments copy what they want to keep. */
  private fill(kind: Hit['kind'], fdi: number, tooth: Tooth, gums: Gums): Hit {
    const h = this.contact ?? (this.contact = { kind, fdi, tooth, gums, local: new Vector3(), arch: new Vector3(), world: new Vector3(), normal: new Vector3() });
    h.kind = kind; h.fdi = fdi; h.tooth = tooth; h.gums = gums;
    return h;
  }
  private contact: Hit | null = null;
  private readonly targets: Object3D[] = [];
  private readonly found: Intersection[] = [];

  /** An empty gap has no surface to point at: snap to its middle instead of whatever lies behind it. */
  private castGap(p: Patient): Hit | null {
    for (const job of this.session?.jobs ?? []) {
      if (job.kind !== 'gap' || job.done || !job.charted) continue;
      const tooth = p.tooth(job.teeth[0]), { arch } = tooth.slot;
      if (tooth.present || p.fadeWant[arch] >= 0.5) continue;
      const centre = tooth.mesh.localToWorld(A.set(0, 0.25, 0)), near = this.ray.ray.closestPointToPoint(centre, B);
      if (near.distanceTo(centre) > 0.62) continue;
      const h = this.fill('gum', tooth.fdi, tooth, p.gums[arch]);
      h.world.copy(centre);
      h.arch.copy(centre); h.gums.mesh.worldToLocal(h.arch);
      h.local.copy(near); tooth.mesh.worldToLocal(h.local); h.local.y = 0.25;
      h.normal.set(0, 1, 0).transformDirection(tooth.mesh.matrixWorld);
      return h;
    }
    return null;
  }

  private cast(from = this.ndc): Hit | null {
    const p = this.patient;
    if (!p) return null;
    this.ray.setFromCamera(from, this.engine.camera);
    if (this.current === 'driver' || this.current === 'crown') { const gap = this.castGap(p); if (gap) return gap; }
    const { targets, found } = this;
    targets.length = 0; found.length = 0;
    if (p.fadeWant.upper < 0.5) targets.push(p.gums.upper.mesh);
    if (p.fadeWant.lower < 0.5) targets.push(p.gums.lower.mesh, p.tongue);
    for (const t of p.teeth.values()) if (t.present && p.fadeWant[t.slot.arch] < 0.5) targets.push(t.mesh);
    this.ray.intersectObjects(targets, false, found);
    const at = found[0];
    if (!at || !at.face) return null;
    const mesh = at.object as Mesh, tooth = mesh.userData.tooth as Tooth | undefined;
    if (tooth) {
      const h = this.fill('tooth', tooth.fdi, tooth, p.gums[tooth.slot.arch]);
      h.world.copy(at.point); h.normal.copy(at.face.normal).transformDirection(mesh.matrixWorld);
      h.local.copy(at.point); mesh.worldToLocal(h.local);
      h.arch.copy(at.point); h.gums.mesh.worldToLocal(h.arch);
      return h;
    }
    const own = mesh.userData.gums as Gums | undefined, gums = own ?? p.gums.lower;
    const owner = own ? p.tooth(own.toothAt(at.face.a)) : p.tooth(31);
    const h = this.fill(own ? 'gum' : 'tongue', own ? owner.fdi : 0, owner, gums);
    h.world.copy(at.point); h.normal.copy(at.face.normal).transformDirection(mesh.matrixWorld);
    h.arch.copy(at.point); gums.mesh.worldToLocal(h.arch);
    h.local.copy(h.arch);
    if (!own) return h;
    h.local.applyMatrix4(M.copy(owner.slot.matrix).invert());
    if (this.current && SNAP.has(this.current) && owner.present) {
      const { array } = owner.mesh.geometry.attributes.position;
      let best = 0.075, snap = -1;
      for (const i of owner.crownVerts) { const d = (array[i * 3] - h.local.x) ** 2 + (array[i * 3 + 1] - h.local.y) ** 2 + (array[i * 3 + 2] - h.local.z) ** 2; if (d < best) { best = d; snap = i; } }
      if (snap >= 0) { h.kind = 'tooth'; h.local.fromArray(array, snap * 3); h.world.copy(h.local); owner.mesh.localToWorld(h.world); }
    }
    return h;
  }

  // ---- work

  /**
   * One fixed step of the rules. `share` is the part of the pointer's travel since the last frame
   * that belongs to this step and `along` how far the pointer has come, so a slow display draws the
   * same stroke as a fast one.
   */
  step(dt: number, time: number, share: number, along: number): void {
    const { session, patient, current } = this;
    this.scolded -= dt;
    if (!session || !patient || !this.enabled) { this.started = this.released = false; this.gauge = null; return; }
    // Forceps and files keep hold of their tooth while the hand moves.
    const held = this.down && !this.started && this.hover && (current === 'forceps' || current === 'file');
    if (!held) this.hover = this.rotating === 'none' && (this.pointer.inside || this.down) ? this.cast(this.aim.lerpVectors(this.before, this.ndc, along)) : this.down ? this.hover : null;

    if (current) {
      const inst = this.model(current), hit = this.hover, c = this.context;
      let tool = this.tools.get(current);
      if (!tool) this.tools.set(current, (tool = createTool(current)));
      const travel = hit ? hit.world.distanceTo(this.lastTip) : 0;
      if (hit) this.lastTip.copy(hit.world);
      const barred = session.phase === 'exam' && current !== 'probe';
      if (barred && this.started) { game().toast('toast.examFirst'); audio.play('bad'); }
      c.dt = dt; c.time = time; c.session = session; c.patient = patient; c.instrument = inst; c.perks = session.perks; c.hit = hit;
      c.pressed = this.down && !barred; c.started = this.started && !barred; c.released = this.released;
      c.dx = this.dx * share; c.dy = this.dy * share;
      c.stroke = travel > 3 ? 0 : travel / dt;
      c.gauge = null; c.buzz = 0; c.anchor = null; c.stand = null;
      tool.update(c);
      this.gauge = c.gauge;
      // Where the instrument should be; `follow` moves it there at the display's own rate.
      this.aimed = true;
      if (c.anchor) this.anchor.copy(c.anchor);
      if (c.stand) this.stand.copy(c.stand);
    } else this.gauge = null;
    this.started = this.released = false;
  }
  private aimed = false;
  private readonly anchor = new Vector3();
  private readonly stand = new Vector3();

  /** Reused for every step: instruments read it, never keep it. */
  private readonly context = {
    audio, gauge: null, buzz: 0, anchor: null, stand: null, hit: null,
    spray: (kind: ParticleKind, n: number, at?: Vector3) => this.particles.emit(kind, at ?? this.hover?.world ?? this.tip, this.hover ? this.hover.normal : UP, n),
    say: (key: string, tone: 'good' | 'bad' | 'info' = 'info') => game().toast(key, tone),
    mistake: (kind: 'slip' | 'tool', key: string) => {
      const { session } = this;
      if (this.scolded > 0 || !session) return;
      this.scolded = 2.2;
      if (kind === 'slip') session.slips++; else session.wrongTool++;
      game().toast(key, 'bad'); audio.play('bad');
      this.rig.shake = 1;
    },
  } as unknown as Mutable<ToolContext>;

  /** Called once per drawn frame, after the steps that used up the pointer's travel. */
  follow(dt: number, time: number, spent: boolean): void {
    if (spent || !this.enabled) { this.dx = this.dy = 0; this.before.copy(this.ndc); }
    if (this.current && this.aimed && this.session && this.enabled) this.pose(this.model(this.current), this.context, dt, time);
  }

  private axis(out: Vector3, x: number, y: number, z: number): Vector3 { return out.set(x, y, z).applyQuaternion(this.engine.camera.quaternion).normalize(); }

  /** Stands the instrument on the tissue with its handle coming from the player's hand. */
  private pose(inst: Instrument, c: ToolContext, dt: number, time: number): void {
    const cam = this.engine.camera, hand = game().settings.leftHanded ? -1 : 1, hit = this.hover;
    const grip = this.axis(GRIP, 0.62 * hand, -0.66, 0.42), want = WANT, up = STAND, along = ALONG;
    const gripping = inst.id === 'forceps' && hit && hit.kind !== 'tongue';

    if (c.anchor) want.copy(this.anchor);
    else if (hit) {
      want.copy(hit.world);
      if (gripping) want.set(0, clamp(hit.local.y, 0, hit.tooth.height), 0).applyMatrix4(hit.tooth.mesh.matrixWorld);
      else if (inst.id === 'rinse' || inst.id === 'lamp') want.addScaledVector(hit.normal, inst.id === 'rinse' ? 1.1 : 0.35).addScaledVector(grip, 0.4);
      else if (!c.pressed) want.addScaledVector(hit.normal, inst.id === 'crown' ? 1 : 0.22);
    } else {
      this.ray.setFromCamera(this.ndc, cam);
      const far = clamp(cam.position.distanceTo(this.lastTip), 6, 21) - 1.5;
      want.copy(this.ray.ray.origin).addScaledVector(this.ray.ray.direction, far);
    }

    const n = hit ? A.copy(hit.normal) : this.axis(A, 0, 0.35, 0.9);
    if (inst.mode === 'axial') {
      if (c.stand) up.copy(this.stand).lerp(grip, inst.id === 'file' || inst.id === 'crown' ? 0.12 : 0.35);
      else if (gripping) up.set(0, 1, 0).transformDirection(hit.tooth.mesh.matrixWorld).lerp(this.axis(B, 0.35 * hand, -0.2, 1), 0.2);
      else up.copy(n).multiplyScalar(0.4).addScaledVector(grip, 0.8);
      if (gripping) along.set(0, 0, 1).transformDirection(hit.tooth.mesh.matrixWorld); else this.axis(along, 0, 0, 1);
    } else {
      if (c.stand) up.copy(this.stand); else up.copy(n).multiplyScalar(0.75).addScaledVector(this.axis(B, 0, 0, 1), 0.45);
      along.copy(grip);
    }
    up.normalize();
    along.addScaledVector(up, -along.dot(up));
    if (along.lengthSq() < 0.01) { this.axis(along, 1, 0, 0); along.addScaledVector(up, -along.dot(up)); }
    along.normalize();
    this.quat.slerp(Q.setFromRotationMatrix(M.makeBasis(B.crossVectors(up, along), up, along)), damp(16, dt));
    this.tip.lerp(want, damp(c.anchor ? 45 : 32, dt));
    inst.group.position.copy(this.tip);
    if (c.buzz) inst.group.position.addScaledVector(B.set(Math.sin(time * 190), Math.cos(time * 230), Math.sin(time * 170)), 0.012 * c.buzz);
    inst.group.quaternion.copy(this.quat);
    inst.group.visible = this.pointer.inside || this.down;
  }
}
