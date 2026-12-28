import { clamp, rng, shuffled, type Rng } from '../core/math';
import type { Patient } from '../models/patient';
import type { Tooth } from '../models/tooth';
import type { Diagnosis, HudState } from '../state/store';
import type { CaseSpec, Finding, ProblemSpec, ToolId } from './types';

/** Work on a tooth that is not stored in its surface field. */
export interface ToothState { numb: number; canal: number; extracted: boolean; implant: number; crowned: boolean; light: number }

export interface Step { tool: ToolId; measure: () => number; goal: number; done: boolean; value: number }

export interface Job {
  id: number;
  kind: Finding;
  teeth: number[];
  charted: boolean;
  done: boolean;
  steps: Step[];
  problem: ProblemSpec;
  /** How well the work was finished, 0..1; sampled on completion. */
  quality: () => number;
  score: number;
}

export type SessionEvent = 'charted' | 'misread' | 'examDone' | 'step' | 'job' | 'allDone' | 'hurt' | 'walkout';

const WEIGHT: Record<Finding, number> = { healthy: 0, deposits: 9, cavity: 14, pulp: 22, fracture: 20, gum: 12, stain: 8, gap: 16 };
const KINDS: Finding[] = ['deposits', 'cavity', 'pulp', 'fracture', 'gum', 'stain', 'gap'];

/** One appointment: seeds the mouth, measures the work and keeps the patient's nerves. */
export class Session {
  readonly jobs: Job[];
  readonly state = new Map<number, ToothState>();
  phase: HudState['phase'] = 'exam';
  active = 0;
  comfort = 100;
  time = 0;
  running = false;
  diagnosis: Diagnosis | null = null;

  // Report card
  readonly seen = new Set<number>();
  misreads = 0;
  slips = 0;
  wrongTool = 0;
  hints = 0;
  damage = 0;
  private comfortSum = 0;
  private comfortTime = 0;
  private lowest = 100;
  private tick = 0;
  private readonly r: Rng;

  constructor(readonly spec: CaseSpec, readonly patient: Patient, readonly perks: ReadonlySet<string>, private readonly emit: (e: SessionEvent, job?: Job) => void) {
    this.r = rng(spec.look.seed * 13 + 1);
    this.comfort = perks.has('lounge') ? 100 : 92;
    this.seed();
    this.jobs = spec.problems.map((p, i) => this.job(p, i));
  }

  of(fdi: number): ToothState {
    let s = this.state.get(fdi);
    if (!s) this.state.set(fdi, (s = { numb: 0, canal: 0, extracted: false, implant: 0, crowned: false, light: 0 }));
    return s;
  }
  private tooth(f: number): Tooth { return this.patient.tooth(f); }
  private gums(f: number) { return this.patient.gums[f < 30 ? 'upper' : 'lower']; }

  private seed(): void {
    const { r } = this;
    for (const t of this.patient.teeth.values()) {
      t.uniforms.uShade.value = 0.22 + this.spec.look.age * 0.28;
      if (t.present) { t.seedPlaque(0.1 + r() * 0.08, r); }
    }
    for (const p of this.spec.problems) switch (p.kind) {
      case 'deposits': for (const f of p.teeth) { const t = this.tooth(f); t.seedPlaque(p.plaque, r); if (p.tartar) t.seedTartar(p.tartar, r, p.lingual); } break;
      case 'cavity': this.tooth(p.tooth).seedCavity(p.site, p.radius, p.depth, r); break;
      case 'pulp': this.tooth(p.tooth).seedCavity('occlusal', 0.38, 0.42, r); this.gums(p.tooth).inflame(p.tooth, 0.75); break;
      case 'fracture': this.tooth(p.tooth).seedFracture(r); this.gums(p.tooth).inflame(p.tooth, 0.6); break;
      case 'gum': for (const f of p.teeth) this.gums(f).inflame(f, p.level); break;
      case 'stain': for (const f of p.teeth) { const t = this.tooth(f); t.seedStain(p.level, r); t.uniforms.uShade.value = 0.85; } break;
      case 'gap': break;
    }
    // Settle the start values before anything is measured.
    for (const t of this.patient.teeth.values()) t.commit();
  }

  private job(p: ProblemSpec, id: number): Job {
    const teeth = 'teeth' in p ? p.teeth : [p.tooth];
    const mean = (f: (t: Tooth) => number) => teeth.reduce((a, q) => a + f(this.tooth(q)), 0) / teeth.length;
    const one = teeth[0], t = this.tooth(one), s = this.of(one);
    const step = (tool: ToolId, measure: () => number, goal = 0.94): Step => ({ tool, measure, goal, done: false, value: 0 });
    const numb = () => step('syringe', () => s.numb, 0.98);
    const wash = () => step('rinse', () => 1 - clamp(t.stats.debris / 0.05), 0.85);
    const restore = () => [
      step('composite', () => t.stats.filled, 0.9),
      step('lamp', () => t.stats.cured, 0.96),
      step('polisher', () => clamp((1 - t.stats.overfill) * 0.5 + t.stats.fillGloss * 0.5), 0.86),
    ];
    const flush = () => clamp(1 - t.stats.overfill * 0.8) * clamp(t.stats.filled);
    let steps: Step[] = [], quality: () => number = () => 1;
    switch (p.kind) {
      case 'deposits':
        if (p.tartar) steps.push(step('scaler', () => 1 - mean((q) => q.stats.tartar), 0.92));
        steps.push(step('polisher', () => 1 - mean((q) => q.stats.plaque), 0.86));
        break;
      case 'cavity':
        steps = [...(p.numb ? [numb()] : []), step('drill', () => t.stats.excavated, 0.9), wash(), ...restore()];
        quality = flush;
        break;
      case 'pulp':
        steps = [numb(), step('drill', () => t.stats.excavated, 0.9), step('file', () => s.canal, 0.99), wash(), step('composite', () => t.stats.filled, 0.88), step('lamp', () => t.stats.cured, 0.96), step('crown', () => (s.crowned ? 1 : 0), 1)];
        break;
      case 'fracture':
        steps = [numb(), step('forceps', () => (s.extracted ? 1 : 0), 1), step('gauze', () => 1 - this.gums(one).bleeding(one), 0.93)];
        break;
      case 'gum':
        steps = [step('laser', () => 1 - teeth.reduce((a, q) => a + this.gums(q).inflammation(q), 0) / teeth.length, 0.9), step('rinse', () => 1 - teeth.reduce((a, q) => a + this.gums(q).bleeding(q), 0) / teeth.length, 0.93)];
        break;
      case 'stain':
        steps = [step('gel', () => mean((q) => clamp(q.stats.gel / 0.4)), 0.95), step('lamp', () => mean((q) => this.of(q.fdi).light), 0.98), step('rinse', () => 1 - clamp(mean((q) => q.stats.gel) / 0.4), 0.93)];
        break;
      case 'gap':
        steps = [numb(), step('driver', () => s.implant, 1), step('crown', () => (s.crowned ? 1 : 0), 1)];
        break;
    }
    return { id, kind: p.kind, teeth, charted: !this.spec.exam, done: false, steps, problem: p, quality, score: 1 };
  }

  /** The first unfinished step of a job. Later steps only count once earlier ones are done. */
  current(job: Job | undefined): Step | null { return job?.steps.find((s) => !s.done) ?? null; }
  get activeJob(): Job | undefined { return this.jobs[this.active]; }
  get wanted(): ToolId | null { return this.phase === 'exam' ? 'probe' : this.phase === 'treat' ? this.current(this.activeJob)?.tool ?? null : null; }
  jobsOn(fdi: number): Job[] { return this.jobs.filter((j) => j.teeth.includes(fdi)); }

  // ---- examination

  /** The probe has read a tooth. Opens the diagnosis card or confirms that it is healthy. */
  examine(fdi: number): 'healthy' | 'known' | 'open' {
    const job = this.jobsOn(fdi).find((j) => !j.charted);
    if (!job) { if (this.jobsOn(fdi).length) return 'known'; this.seen.add(fdi); return 'healthy'; }
    const others = shuffled(this.r, KINDS.filter((k) => k !== job.kind && !this.jobsOn(fdi).some((q) => q.kind === k))).slice(0, 3);
    this.diagnosis = { fdi, options: shuffled(this.r, [job.kind, ...others]), wrong: [] };
    return 'open';
  }

  answer(f: Finding): void {
    const d = this.diagnosis;
    if (!d) return;
    const job = this.jobsOn(d.fdi).find((j) => !j.charted);
    if (job?.kind === f) {
      job.charted = true;
      this.diagnosis = null;
      this.emit('charted', job);
      if (this.jobs.every((j) => j.charted)) { this.phase = 'treat'; this.active = 0; this.emit('examDone'); }
    } else if (!d.wrong.includes(f)) {
      this.diagnosis = { ...d, wrong: [...d.wrong, f] };
      this.misreads++;
      this.emit('misread');
    }
  }

  // ---- feelings and mistakes

  /** Pain at a tooth, softened by anaesthetic, a padded chair and calm nerves. */
  hurt(amount: number, fdi?: number): void {
    const numb = fdi ? this.of(fdi).numb : 0;
    const felt = amount * this.spec.nerves * (1 - numb * 0.93) * (this.perks.has('foam') ? 0.72 : 1);
    if (felt < 0.05) return;
    this.comfort = Math.max(0, this.comfort - felt);
    this.lowest = Math.min(this.lowest, this.comfort);
    this.patient.hurt(clamp(felt * 0.09, 0, 0.8));
    if (felt > 1.2) this.emit('hurt');
    if (this.comfort <= 0 && this.phase !== 'done') { this.phase = 'done'; this.running = false; this.emit('walkout'); }
  }

  update(dt: number): void {
    if (!this.running || this.phase === 'done') return;
    this.time += dt;
    if (this.patient.pain < 0.05) this.comfort = Math.min(100, this.comfort + dt * (this.perks.has('foam') ? 0.75 : 0.5));
    this.comfortSum += this.comfort * dt; this.comfortTime += dt;
    this.tick -= dt;
    if (this.tick > 0 || this.phase !== 'treat') return;
    this.tick = 0.12;
    for (const job of this.jobs) {
      if (job.done) continue;
      const step = this.current(job);
      if (!step) continue;
      step.value = clamp(step.measure() / step.goal);
      if (step.value < 1) continue;
      step.done = true;
      this.finishStep(job, step);
      if (this.current(job)) this.emit('step', job);
      else {
        job.done = true;
        job.score = job.quality();
        this.emit('job', job);
        const next = this.jobs.findIndex((j) => !j.done);
        if (next >= 0) { if (this.jobs[this.active].done) this.active = next; }
        else { this.phase = 'done'; this.running = false; this.emit('allDone'); }
      }
    }
  }

  /** Clears the last specks once a step is accepted, so nothing is left looking half-done. */
  private finishStep(job: Job, step: Step): void {
    for (const f of job.teeth) {
      const t = this.tooth(f);
      if (step.tool === 'composite') t.each((i) => { if (t.depth[i] > 0.012 && t.fill[i] < t.depth[i]) { t.fill[i] = t.depth[i]; t.uncured[i] = 1; } });
      if (step.tool === 'drill') t.each((i) => { if (t.depth[i] < t.decay[i]) t.depth[i] = t.decay[i]; });
      if (step.tool === 'scaler') t.each((i) => { t.tartar[i] = 0; });
      if (step.tool === 'polisher' && job.kind === 'deposits') t.each((i) => { t.plaque[i] = 0; t.gloss[i] = Math.max(t.gloss[i], 0.75); });
      if (step.tool === 'rinse') { t.each((i) => { t.debris[i] = 0; t.gel[i] = 0; }); if (job.kind === 'gum') { const g = this.gums(f); g.brush(t.slot.neck, 1.6, (i) => { g.blood[i] = 0; }); } }
      if (step.tool === 'laser') { const g = this.gums(f); g.brush(t.slot.neck, 1.6, (i) => { g.inflamed[i] = 0; }); }
    }
  }

  // ---- report

  health(after: boolean): number {
    let lost = 0;
    for (const j of this.jobs) lost += WEIGHT[j.kind] * (1 + j.teeth.length * 0.12) * (after ? (j.done ? 0.06 + (1 - j.score) * 0.3 : 1) : 1);
    return Math.round(clamp(97 - lost - (after ? this.damage * 6 : 0), 5, 100));
  }

  report(): { accuracy: number; speed: number; technique: number; quality: number; comfort: number; overall: number; stars: number } {
    const pct = (v: number) => Math.round(clamp(v, 0, 100));
    const accuracy = pct(100 - this.misreads * 9 - this.hints * 4 - this.damage * 22);
    const speed = pct(100 * clamp(this.spec.par / Math.max(1, this.time), 0.2, 1));
    const technique = pct(100 - this.wrongTool * 6 - this.slips * 7);
    const quality = pct((this.jobs.reduce((a, j) => a + (j.done ? j.score : 0), 0) / this.jobs.length) * 100 - this.damage * 10);
    const mean = this.comfortTime ? this.comfortSum / this.comfortTime : 100;
    const comfort = pct(mean * 0.6 + this.lowest * 0.4 + 4);
    const overall = pct(accuracy * 0.22 + speed * 0.13 + technique * 0.2 + quality * 0.23 + comfort * 0.22);
    return { accuracy, speed, technique, quality, comfort, overall, stars: overall >= 92 ? 5 : overall >= 82 ? 4 : overall >= 68 ? 3 : overall >= 50 ? 2 : 1 };
  }

  view(): HudState {
    return {
      phase: this.phase, comfort: Math.round(this.comfort), time: Math.floor(this.time), active: this.active, want: this.wanted, seen: [...this.seen],
      jobs: this.jobs.map((j) => {
        const step = this.current(j);
        return { id: j.id, kind: j.kind, teeth: j.teeth, charted: j.charted, done: j.done, step: step ? j.steps.indexOf(step) : j.steps.length, steps: j.steps.map((s) => ({ tool: s.tool, done: s.done, progress: Math.round((s === step ? s.value : s.done ? 1 : 0) * 50) / 50 })) };
      }),
    };
  }
}
