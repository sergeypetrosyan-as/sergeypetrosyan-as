import { gsap } from 'gsap';
import { Vector3 } from 'three';
import type { Director } from '../game/director';
import { PATIENTS } from '../game/patients';
import type { CaseSpec, ToolId } from '../game/types';
import type { Job } from '../game/session';
import { slotOf } from '../models/anatomy';
import { game } from '../state/store';

/**
 * Development only: a robot dentist that plays through real pointer events, stepping the game
 * faster than real time. It answers one question: can a player finish this case?
 */
export class Bot {
  log: string[] = [];
  private x = 0;
  private y = 0;
  private readonly el: HTMLCanvasElement;
  constructor(private readonly d: Director) { this.el = d.stage.engine.canvas; }

  private event(type: string): void { this.el.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: this.x, clientY: this.y, pointerId: 1, pointerType: 'mouse', button: 0, buttons: 1 })); }
  move(x: number, y: number): void { this.x = x; this.y = y; this.event('pointermove'); }
  down(): void { this.event('pointerdown'); }
  up(): void { this.event('pointerup'); }
  /** Advances the game without drawing. */
  run(seconds: number, each?: () => void): void {
    const e = this.d.stage.engine as unknown as { time: number };
    for (let i = 0; i < seconds * 60; i++) { each?.(); e.time += 1 / 60; this.d.stage.engine.onFrame(1 / 60, e.time); this.d.stage.engine.scene.updateMatrixWorld(); }
  }
  screen(world: Vector3): [number, number] { const v = world.clone().project(this.d.stage.engine.camera); return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight]; }

  /** Screen positions on a tooth where `need` holds and nothing is in the way. */
  targets(fdi: number, need: (i: number) => boolean, max = 60): [number, number][] {
    const t = this.d.stage.patient!.tooth(fdi), out: [number, number][] = [], vs = t.crownVerts.filter(need), step = Math.max(1, Math.floor(vs.length / max));
    for (let k = 0; k < vs.length; k += step) {
      const at = new Vector3().fromArray(t.mesh.geometry.attributes.position.array, vs[k] * 3), [x, y] = this.screen(t.mesh.localToWorld(at.clone()));
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
      this.move(x, y); this.run(1 / 60);
      const h = this.d.tools.hover;
      if (h?.kind === 'tooth' && h.fdi === fdi && h.local.distanceTo(at) < 0.16) out.push([x, y]);
    }
    return out;
  }
  gum(fdi: number, on: (r: number) => boolean = () => true): [number, number][] {
    const p = this.d.stage.patient!, slot = slotOf(fdi), out: [number, number][] = [];
    const c = slot.neck.clone();
    for (let a = -3; a <= 3; a++) for (let b = -5; b <= 5; b++) {
      const q = new Vector3(c.x + (a / 3) * 0.5, c.y + (b / 5) * 0.8, c.z).addScaledVector(slot.out, 0.35);
      const [x, y] = this.screen(p.gums[slot.arch].mesh.localToWorld(q));
      this.move(x, y); this.run(1 / 60);
      const h = this.d.tools.hover;
      if (h?.kind === 'gum' && h.fdi === fdi && on(0)) out.push([x, y]);
    }
    return out;
  }
  /** Holds the button and visits the points like a careful hand. */
  sweep(points: [number, number][], seconds: number, stop: () => boolean, jitter = 5): void {
    if (!points.length) return;
    this.move(...points[0]); this.run(0.03); this.down();
    let t = 0, i = 0;
    while (t < seconds && !stop()) {
      const p = points[i++ % points.length];
      this.move(p[0], p[1]); this.run(0.034);
      this.move(p[0] + jitter, p[1] + jitter * 0.4); this.run(0.034);
      t += 0.068;
    }
    this.up(); this.run(0.03);
  }

  exam(): void {
    const s = this.d.session!;
    let guard = 0;
    while (s.phase === 'exam' && guard++ < 12) {
      this.d.hint(); this.run(1.2);
      const job = s.jobs.find((j) => !j.charted)!;
      let spots = this.targets(job.teeth[0], () => true, 30);
      if (!spots.length) spots = this.gum(job.teeth[0]);
      if (!spots.length) { this.log.push(`EXAM: cannot reach ${job.kind} ${job.teeth[0]}`); this.shotView(job.teeth[0]); continue; }
      this.move(...spots[spots.length >> 1]); this.down(); this.run(0.8); this.up(); this.run(0.05);
      if (!s.diagnosis) { this.log.push(`EXAM: no diagnosis for ${job.kind}`); continue; }
      this.d.answer(job.kind); this.run(0.05);
    }
    this.log.push(`exam ${s.phase === 'exam' ? 'FAILED' : 'ok'} @${s.time.toFixed(0)}s`);
  }
  private shotView(fdi: number): void { this.d.focusTooth(fdi, guardSide = !guardSide); this.run(1); }

  /** Tries the game's own view first, then the views a player would turn to. */
  private views(job: Job): (() => void)[] {
    const rig = this.d.stage.rig;
    return [() => this.d.focusJob(job.id), () => this.d.focusTooth(job.teeth[0], true), () => this.d.focusTooth(job.teeth[0], false), () => rig.rotate(130, 0), () => rig.rotate(-260, 0), () => rig.rotate(130, 90), () => rig.rotate(0, -190)];
  }

  async work(job: Job, tool: ToolId): Promise<void> {
    const s = this.d.session!, p = this.d.stage.patient!, step = s.current(job)!, done = () => step.done || !this.d.session || s.phase === 'done';
    const from = s.time, t = p.tooth(job.teeth[0]), g = p.gums[t.slot.arch];
    game().set({ tool }); this.run(0.2);
    const need: Partial<Record<ToolId, (q: typeof t) => (i: number) => boolean>> = {
      scaler: (q) => (i) => q.tartar[i] > 0.04, polisher: (q) => (job.kind === 'deposits' ? (i) => q.plaque[i] > 0.03 : (i) => q.fill[i] > 0.01), drill: (q) => (i) => q.decay[i] - q.depth[i] > 0.004,
      rinse: (q) => (i) => q.debris[i] > 0.02 || q.gel[i] > 0.02, composite: (q) => (i) => q.depth[i] > 0.012 && q.fill[i] < q.depth[i], lamp: (q) => (i) => q.uncured[i] > 0.05 || (q.gel[i] > 0.05 && s.of(q.fdi).light < 0.99), gel: (q) => (i) => q.at(i)[2] > 0 && q.gel[i] < 0.42,
    };
    let used = 0;
    for (const view of this.views(job)) {
      if (done()) break;
      view(); this.run(1.1); used++;
      for (const f of job.teeth) {
        if (done()) break;
        await breathe();
        const q = p.tooth(f);
        if (need[tool] && !(tool === 'rinse' && job.kind === 'gum')) {
          for (let k = 0; k < 6 && !done(); k++) {
            await breathe();
            const pts = this.targets(f, need[tool]!(q), 26);
            if (!pts.length) break;
            this.sweep(pts, tool === 'drill' ? 1.1 : tool === 'lamp' ? 2.4 : 1.8, done, tool === 'lamp' || tool === 'composite' ? 1 : 6);
            if (tool === 'drill') this.run(1.5);
          }
        } else if (tool === 'laser' || tool === 'gauze' || tool === 'rinse') {
          for (let k = 0; k < 4 && !done(); k++) this.sweep(this.gum(f), tool === 'gauze' ? 3 : 2, done, 2);
        } else if (tool === 'syringe') {
          const pts = this.gum(f);
          if (!pts.length) continue;
          this.move(...pts[pts.length >> 1]); this.down();
          let on = true;
          this.run(9, () => { const v = this.d.tools.gauge?.value ?? 0; if (on && v > 0.58) { this.up(); on = false; } else if (!on && v < 0.42) { this.down(); on = true; } });
          this.up(); this.run(0.2);
        } else if (tool === 'forceps') {
          const pts = this.targets(f, (i) => q.at(i)[1] < q.height * 0.5, 30);
          if (!pts.length) continue;
          const [x, y] = pts[pts.length >> 1];
          this.move(x, y); this.down(); this.run(0.05);
          for (let k = 0; k < 900 && !s.of(f).extracted; k++) {
            const pull = this.d.tools.gauge?.label === 'pull';
            this.move(pull ? this.x : x + Math.sin(k / 14) * 90, pull ? this.y + (t.slot.arch === 'upper' ? 6 : -6) : y); this.run(1 / 60);
          }
          this.up(); this.run(1);
        } else if (tool === 'file') {
          const pts = this.targets(f, (i) => q.depth[i] > 0.02 || q.at(i)[1] > q.height * 0.7, 20);
          if (!pts.length) continue;
          const [x, y] = pts[pts.length >> 1];
          this.move(x, y); this.down(); this.run(0.05);
          let dir = 1;
          for (let k = 0; k < 1500 && s.of(f).canal < 0.99; k++) { const v = this.d.tools.gauge?.value ?? 0; if (v > 0.78) dir = -1; if (v < 0.25) dir = 1; this.move(x, this.y + dir * 4); this.run(1 / 60); }
          this.up(); this.run(0.3);
        } else if (tool === 'driver' || tool === 'crown') {
          const c = this.screen(q.mesh.localToWorld(new Vector3(0, tool === 'crown' && job.kind === 'pulp' ? q.height * 0.9 : 0.1, 0)));
          this.move(...c); this.run(0.05);
          if (this.d.tools.hover?.fdi !== f) { this.log.push(`   ${tool}: pointer over ${this.d.tools.hover?.kind} ${this.d.tools.hover?.fdi}`); continue; }
          this.down();
          this.run(8, () => { const v = this.d.tools.gauge; if (tool === 'driver' && v && v.value > 0.82) this.up(); });
          this.up(); this.run(0.2);
        }
        this.run(0.2);
      }
    }
    this.log.push(`  ${job.kind} ${job.teeth[0]} ${tool}: ${step.done ? 'ok' : `STUCK at ${step.value.toFixed(2)}`} in ${(s.time - from).toFixed(0)}s, ${used} view(s), comfort ${s.comfort.toFixed(0)}${step.done ? '' : ` bleeding ${g.bleeding(t.fdi).toFixed(2)}`}`);
  }

  async treat(): Promise<void> {
    const s = this.d.session!;
    let guard = 0;
    while (s.phase === 'treat' && guard++ < 60) {
      const job = s.activeJob!, step = s.current(job);
      if (!step) { this.run(0.2); continue; }
      await this.work(job, step.tool);
      if (!step.done && s.phase === 'treat') { this.log.push('  giving up on this step'); step.done = true; }
      this.run(0.3);
    }
    this.log.push(`treated: ${s.phase}, time ${s.time.toFixed(0)}/${s.spec.par}s, slips ${s.slips}, wrong ${s.wrongTool}, damage ${s.damage.toFixed(2)}, report ${JSON.stringify(s.report())}`);
  }

  /** Opens an appointment and skips the camera flight. */
  async open(which: string | CaseSpec): Promise<void> {
    const spec = typeof which === 'string' ? PATIENTS.find((p) => p.id === which)! : which;
    gsap.ticker.lagSmoothing(0);
    const until = async (ok: () => boolean) => { for (let i = 0; i < 300 && !ok(); i++) { await new Promise((r) => setTimeout(r, 50)); gsap.ticker.tick(); } };
    await until(() => !(this.d as unknown as { busy: boolean }).busy);
    if (this.d.session) this.d.abandon();
    void this.d.begin(spec);
    await until(() => this.d.tools.enabled && this.d.session?.spec.id === spec.id);
    this.run(1.5);
  }
  async play(which: string | CaseSpec): Promise<string> { this.log = []; await this.open(which); this.exam(); await this.treat(); return this.log.join('\n'); }
}
let guardSide = false;
const breathe = () => new Promise<void>((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
