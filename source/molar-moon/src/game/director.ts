import { audio } from '../audio/audio';
import { Stage, FINDING_COLORS } from '../engine/stage';
import { rng } from '../core/math';
import { slotOf } from '../models/anatomy';
import { toothGeometry } from '../models/tooth-geometry';
import { patientText, t } from '../i18n';
import { game, ownedTools, useGame, type ArchFocus, type Result, type Screen } from '../state/store';
import { levelOf, TRAY, type AchievementId } from './catalog';
import { dailyGoal, dayKey, daySeed, generateCase } from './generator';
import { PATIENTS } from './patients';
import { Session, type Job, type SessionEvent } from './session';
import { ToolController } from './tool-controller';
import type { CaseSpec, Finding, ToolId } from './types';

const STEP = 1 / 60, MAX_STEPS = 4;

const nextFrame = () => new Promise<void>((r) => { let done = false; const go = () => { if (!done) { done = true; r(); } }; requestAnimationFrame(() => setTimeout(go, 0)); setTimeout(go, 120); });
const wait = (ms: number) => new Promise<void>((r) => { setTimeout(r, ms); });

/** Runs the game: screens, appointments, rewards. The only place where rules, 3D and state meet. */
export class Director {
  stage!: Stage;
  tools!: ToolController;
  session: Session | null = null;
  private seated = '';
  private pushed = 0;
  private busy = false;
  private flying = 0;

  async boot(canvas: HTMLCanvasElement): Promise<void> {
    const report = async (v: number) => { game().set({ loading: v }); await nextFrame(); };
    await report(0.05);
    this.stage = new Stage(canvas);
    await report(0.3);
    for (const arch of ['upper', 'lower'] as const) for (let i = 1; i <= 8; i++) { toothGeometry(arch, i); toothGeometry(arch, i, true); if (i % 2 === 0) await report(0.3 + (arch === 'upper' ? 0 : 0.15) + i * 0.018); }
    const thumbs: Partial<Record<string, string>> = {};
    for (const id of TRAY) thumbs[id] = this.stage.thumbnail(id);
    game().set({ thumbs });
    await report(0.68);
    this.tools = new ToolController(this.stage.engine, this.stage.rig, this.stage.particles);
    const { save } = game();
    this.stage.setRooms(save.owned, true);
    this.applySettings();
    this.seat(this.nextCase());
    await report(0.85);
    this.stage.engine.renderer.compile(this.stage.engine.scene, this.stage.engine.camera);
    await report(0.95);
    this.stage.engine.onFrame = (dt, time) => this.frame(dt, time);
    this.stage.engine.onContextLost = () => game().set({ fatal: 'error.context' });
    this.stage.engine.start();
    await report(1);
    game().go('menu');

    useGame.subscribe((s) => s.settings, () => this.applySettings());
    useGame.subscribe((s) => s.tool, (tool) => { this.tools.select(tool); if (tool) audio.play('pickup'); });
    useGame.subscribe((s) => s.focus, (f) => this.setFocus(f));
    useGame.subscribe((s) => s.xray, (on) => { if (this.stage.patient) this.stage.patient.xrayWant = on ? 0.85 : 0; });
    useGame.subscribe((s) => s.paused, (p) => { this.tools.interrupt(); if (this.session) this.session.running = !p && this.session.phase !== 'done'; this.tools.enabled = !p && game().screen === 'treatment'; });
    useGame.subscribe((s) => s.screen, (s) => this.onScreen(s));
    addEventListener('pointermove', (e) => { this.stage.rig.lean.x = (e.clientX / innerWidth) * 2 - 1; this.stage.rig.lean.y = (e.clientY / innerHeight) * 2 - 1; });
    document.addEventListener('visibilitychange', () => { if (document.hidden && game().screen === 'treatment' && this.session?.running) game().set({ paused: true }); });
  }

  private applySettings(): void {
    const s = game().settings, { engine, rig } = this.stage;
    audio.setLevels(s);
    rig.sensitivity = s.sensitivity; rig.invertY = s.invertY; rig.calm = s.calm;
    this.stage.hints = s.hints;
    if (this.quality !== s.quality) { this.quality = s.quality; engine.setQuality(s.quality); }
  }
  private quality = '';

  /** First campaign patient without a record, or the last one. */
  nextCase(): CaseSpec { const { records } = game().save; return PATIENTS.find((p) => !records[p.id]) ?? PATIENTS[PATIENTS.length - 1]; }

  private seat(spec: CaseSpec): void {
    if (this.seated === spec.id && this.stage.patient) return;
    this.seated = spec.id;
    const missing = new Set(spec.problems.filter((p) => p.kind === 'gap').map((p) => p.tooth));
    // Some neighbours never grew their wisdom teeth.
    const r = rng(spec.look.seed);
    for (const w of [18, 28, 38, 48]) if (r() < 0.35 && !spec.problems.some((p) => ('teeth' in p ? p.teeth.includes(w) : p.tooth === w))) missing.add(w);
    this.stage.seat(spec.look, missing);
  }

  private onScreen(s: Screen): void {
    const { rig, patient } = this.stage;
    if (s === 'menu') { void rig.go('menu', 2.2); if (patient) { patient.mood = 'calm'; } }
    else if (s === 'patients') void rig.go('portrait', 1.7);
    else if (s === 'clinic') void rig.go('overview', 1.9);
    else if (s === 'awards') void rig.go('desk', 1.7);
    audio.setDuck(s === 'treatment' ? 0.55 : 1);
  }

  /** Shows a patient in the chair behind the appointment book. */
  async preview(spec: CaseSpec): Promise<void> {
    if (game().previewCase?.id === spec.id && this.seated === spec.id) return;
    game().set({ previewCase: spec });
    await nextFrame();
    if (game().previewCase?.id !== spec.id) return;
    this.seat(spec);
    const p = this.stage.patient;
    if (p) { p.mood = spec.difficulty > 3 ? 'worried' : 'calm'; p.talking = 1.1; audio.say('talk', spec.look.voice); }
  }

  /** Curtain down, seed the mouth, curtain up inside it. */
  async begin(spec: CaseSpec): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    game().set({ activeCase: spec, result: null, tool: null, diagnosis: null, speech: null, xray: false, focus: 'both', paused: false, hud: null });
    audio.play('doorbell');
    // A mouth that has been worked on must be rebuilt.
    if (this.dirty || this.seated !== spec.id) { this.seated = ''; await nextFrame(); this.seat(spec); }
    this.dirty = true;
    const p = this.stage.patient;
    if (!p) { this.busy = false; return; }
    const mine = (this.session = new Session(spec, p, new Set(game().save.owned), (e, job) => this.onEvent(e, job)));
    this.tools.enabled = false;
    this.tools.attach(this.session, p);
    this.stage.clinic.drawScreen(null);
    game().set({ hud: this.session.view() });
    game().go('treatment');
    p.mood = 'calm';
    p.talking = 1.6;
    this.speak(patientText(spec.who, 'hello'));
    audio.say('talk', spec.look.voice);
    await this.stage.rig.go('portrait', 1.2);
    await wait(1900);
    if (this.session !== mine) return; // left during the greeting
    p.openTarget = 1;
    p.cutWant = 1;
    audio.say('ah', spec.look.voice);
    this.stage.rig.focusArch('both');
    await this.stage.rig.go('mouth', 1.9);
    if (this.session !== mine) return;
    this.busy = false;
    this.session.running = !game().paused;
    this.tools.enabled = !game().paused;
    game().set({ tool: 'probe' });
  }
  private dirty = false;

  private speak(text: string): void { game().set({ speech: { text, at: performance.now() } }); }

  private onEvent(e: SessionEvent, job?: Job): void {
    const s = this.session, p = this.stage.patient;
    if (!s || !p) return;
    const voice = s.spec.look.voice;
    this.push();
    switch (e) {
      case 'charted':
        audio.play('stamp'); audio.play('good'); game().toast('toast.charted', 'good');
        this.stage.clinic.drawScreen(s.jobs.filter((j) => j.charted).flatMap((j) => j.teeth.map((fdi) => ({ fdi, color: FINDING_COLORS[j.kind] }))));
        break;
      case 'misread': audio.play('bad'); game().toast('toast.misread', 'bad'); break;
      case 'examDone': void wait(500).then(() => { audio.play('fanfare'); game().toast('toast.examDone', 'good'); if (this.session === s) this.focusJob(s.active); }); break;
      case 'step': audio.play('good'); audio.play('coin'); break;
      case 'job':
        audio.play('fanfare'); audio.say('hm', voice); game().toast('toast.jobDone', 'good');
        if (job) for (const f of job.teeth) { const m = p.tooth(f).mesh; this.stage.particles.emit('spark', m.localToWorld(p.tooth(f).cavity?.center.clone() ?? m.position.clone().setY(p.tooth(f).height * 0.6)), new (m.position.constructor as new (x: number, y: number, z: number) => typeof m.position)(0, 1, 0), 12); }
        if (s.jobs.some((j) => !j.done)) void wait(900).then(() => { if (this.session === s && s.phase === 'treat') this.focusJob(s.active); });
        break;
      case 'hurt':
        if (performance.now() - this.lastCry > 1100) { this.lastCry = performance.now(); audio.say('ow', voice); this.speak(t(`react.ow${1 + Math.floor(Math.random() * 4)}`)); }
        break;
      case 'walkout': void this.finish(true); break;
      case 'allDone': void this.finish(false); break;
    }
  }
  private lastCry = 0;

  // ---- player commands used by the interface

  answer(f: Finding): void { this.session?.answer(f); this.push(); }
  dismissDiagnosis(): void { if (this.session) this.session.diagnosis = null; this.push(); }

  setFocus(f: ArchFocus): void {
    const p = this.stage.patient;
    if (!p || game().screen !== 'treatment') return;
    p.fadeWant.upper = f === 'lower' ? 1 : 0;
    p.fadeWant.lower = f === 'upper' ? 1 : 0;
    if (performance.now() - this.flying > 60) this.stage.rig.focusArch(f);
  }

  /** Brings a tooth into view, switching arch if needed. */
  focusTooth(fdi: number, side = false, dist?: number): void {
    if (!this.session) return;
    const slot = slotOf(fdi);
    this.flying = performance.now();
    game().set({ focus: slot.arch });
    this.stage.rig.focusTooth(slot, side ? 'side' : 'top', dist);
  }

  focusJob(i: number): void {
    const s = this.session, job = s?.jobs[i];
    if (!s || !job || !job.charted) return;
    if (!job.done) s.active = i;
    const p = job.problem, side = p.kind === 'deposits' || p.kind === 'gum' || p.kind === 'stain' || (p.kind === 'cavity' && p.site !== 'occlusal') || (p.kind === 'fracture' && slotOf(p.tooth).place <= 5);
    const mid = job.teeth.length > 1 ? job.teeth.reduce((a, f) => (slotOf(f).place < slotOf(a).place ? f : a)) : job.teeth[0];
    this.focusTooth(mid, side, job.teeth.length > 1 ? 10.5 : 7.8);
    this.push();
  }

  /** Points at the next thing to do. Costs a little accuracy during the examination. */
  hint(): void {
    const s = this.session;
    if (!s) return;
    if (s.phase === 'exam') {
      const job = s.jobs.find((j) => !j.charted);
      if (!job) return;
      if (!s.perks.has('imaging')) s.hints++;
      const p = job.problem;
      this.focusTooth(job.teeth[0], p.kind !== 'pulp' && p.kind !== 'gap' && !(p.kind === 'cavity' && p.site === 'occlusal'), 8);
      game().set({ tool: 'probe' });
      game().toast('toast.lookHere');
    } else if (s.phase === 'treat') { this.focusJob(s.active); if (s.wanted) game().set({ tool: s.wanted }); }
  }

  pick(id: ToolId): void { game().set({ tool: game().tool === id ? null : id }); }

  private async finish(failed: boolean): Promise<void> {
    const s = this.session, p = this.stage.patient;
    if (!s || !p) return;
    this.tools.enabled = false;
    this.busy = true;
    game().set({ tool: null, diagnosis: null, xray: false });
    await wait(failed ? 500 : 900);
    p.fadeWant.upper = p.fadeWant.lower = 0;
    p.xrayWant = 0;
    const travel = this.stage.rig.go('smile', 2);
    await wait(700);
    p.cutWant = 0;
    // A finished smile is worth showing: lips part, teeth together.
    p.openTarget = failed ? 0 : 0.09;
    p.mood = failed ? 'worried' : 'happy';
    await travel;
    if (this.session !== s) return;
    this.busy = false;
    const report = s.report(), stars = failed ? 0 : report.stars;
    const result = this.reward(s, { ...report, stars, overall: failed ? Math.min(report.overall, 40) : report.overall }, failed);
    this.speak(failed ? t('react.walkout') : stars >= 4 ? patientText(s.spec.who, 'bye') : t('react.soso'));
    p.talking = 1.4;
    audio.say(failed ? 'ow' : 'thanks', s.spec.look.voice);
    if (!failed) audio.play('fanfare');
    this.tools.detach();
    this.session = null;
    game().set({ result, hud: null });
    game().go('results');
  }

  private reward(s: Session, r: ReturnType<Session['report']>, failed: boolean): Result {
    const { save } = game(), { spec } = s;
    const daily = spec.id.startsWith('daily-'), walkin = spec.id.startsWith('walkin-');
    const old = save.records[spec.id];
    const pay = failed ? 0 : Math.round(spec.fee * (0.55 + 0.45 * (r.overall / 100)) * (old ? 0.6 : 1));
    const tip = failed ? 0 : Math.round(spec.fee * Math.max(0, (r.comfort - 60) / 100) * (save.owned.includes('lounge') ? 0.75 : 0.5));
    const goal = dailyGoal();
    const dailyMet = daily && !failed && (goal === 'swift' ? s.time <= spec.par : goal === 'gentle' ? r.comfort >= 85 : r.accuracy >= 92);
    const firstToday = daily && save.daily.last !== dayKey();
    const streak = firstToday && !failed ? (save.daily.last === dayKey(new Date(Date.now() - 864e5)) ? save.daily.streak + 1 : 1) : save.daily.streak;
    const bonus = dailyMet && firstToday ? 120 + Math.min(5, streak) * 30 : 0;
    const xp = failed ? 10 : Math.round((40 + spec.difficulty * 26) * (0.5 + r.overall / 100) * (old ? 0.6 : 1) + (dailyMet && firstToday ? 50 : 0));
    const levelBefore = levelOf(save.xp), count = (k: string) => (failed ? 0 : s.jobs.filter((j) => j.kind === k && j.done).length);
    const tally = { ...save.tally };
    if (!failed) tally.treated++;
    tally.cavities += count('cavity'); tally.extractions += count('fracture'); tally.gums += count('gum');
    tally.whitenings += count('stain'); tally.canals += count('pulp'); tally.implants += count('gap');
    const best = !failed && (!old || r.overall > old.score);
    const records = failed || daily || walkin ? save.records : { ...save.records, [spec.id]: best ? { stars: r.stars, score: r.overall, time: Math.round(s.time) } : (old ?? { stars: r.stars, score: r.overall, time: Math.round(s.time) }) };
    game().updateSave({
      started: true, money: save.money + pay + tip + bonus, xp: save.xp + xp, tally, records, walkins: save.walkins + (walkin && !failed ? 1 : 0),
      daily: firstToday && !failed ? { last: dayKey(), streak } : save.daily,
    });
    const won: AchievementId[] = [];
    if (!failed) {
      won.push('first');
      if (r.stars === 5) won.push('perfect');
      if (r.comfort >= 96) won.push('painless');
      if (s.time <= spec.par * 0.6) won.push('swift');
      if (spec.problems.length >= 3 && s.misreads === 0 && s.hints === 0) won.push('eye');
      if (tally.cavities >= 5) won.push('filler');
      if (tally.extractions >= 3) won.push('puller');
      if (tally.gums >= 3) won.push('gardener');
      if (tally.whitenings >= 1) won.push('bright');
      if (tally.canals >= 1) won.push('roots');
      if (tally.implants >= 1) won.push('titan');
      if (streak >= 3) won.push('streak');
      if (spec.id === 'augusta') won.push('finale');
    }
    return {
      caseId: spec.id, who: spec.who, ...r, before: s.health(false), after: failed ? s.health(false) : s.health(true), time: Math.round(s.time), pay, tip, bonus, xp,
      levelBefore, levelAfter: levelOf(game().save.xp), achievements: game().award(won), best, failed, daily, dailyMet,
    };
  }

  /** Leaves an appointment without a result. */
  abandon(to: Screen = 'patients'): void {
    this.tools.detach();
    this.session = null;
    this.busy = false;
    const p = this.stage.patient;
    if (p) { p.openTarget = 0; p.cutWant = 0; p.xrayWant = 0; p.fadeWant.upper = p.fadeWant.lower = 0; }
    game().set({ paused: false, hud: null, diagnosis: null, tool: null, speech: null, xray: false, focus: 'both' });
    game().go(to);
  }
  restart(): void { const c = game().activeCase; this.busy = false; this.tools.detach(); this.session = null; if (c) void this.begin(c); }

  daily(): CaseSpec { return generateCase(daySeed(), ownedTools(), Math.min(5, 1 + Math.floor(levelOf(game().save.xp) / 2)), true); }
  walkin(): CaseSpec { const { save } = game(); return generateCase(7001 + save.walkins * 97 + save.tally.treated * 13, ownedTools(), Math.min(5, 1 + Math.floor(levelOf(save.xp) / 2))); }

  private push(): void {
    this.pushed = 0;
    if (this.session) game().set({ hud: this.session.view(), diagnosis: this.session.diagnosis });
  }

  /** The rules advance in fixed steps; drawing follows at whatever rate the display allows. */
  private frame(dt: number, time: number): void {
    this.owed = Math.min(this.owed + dt, STEP * MAX_STEPS);
    // The small allowance keeps a 60 Hz display at one step per frame despite rounding.
    const steps = Math.floor(this.owed / STEP + 0.01);
    this.owed = Math.max(0, this.owed - steps * STEP);
    for (let i = 0; i < steps && this.session; i++) {
      this.session.update(STEP);
      if (this.session) this.tools.step(STEP, time + (i - steps + 1) * STEP, 1 / steps, (i + 1) / steps);
    }
    this.tools.follow(dt, time, steps > 0);
    this.stage.hover = !this.session || this.tools.hover?.kind === 'tongue' ? 0 : this.tools.hover?.fdi ?? 0;
    this.pushed += dt;
    if (this.session && this.pushed > 0.15) this.push();
    this.stage.update(dt, time, this.session);
  }
  private owed = 0;
}

export const director = new Director();
