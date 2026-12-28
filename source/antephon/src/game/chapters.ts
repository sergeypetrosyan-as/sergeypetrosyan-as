import { audio } from '../audio/engine';
import type { Checkpoint } from '../core/save';
import { settings } from '../core/settings';
import type { V3 } from '../world/sdf';
import { SPIRAL, sp } from '../world/layout';
import type { Game } from './game';
import { T } from './story';

interface Debt { horn: string; n: number }
const CHAMBERS: { u: number; gate: string; cp: Checkpoint; debts: Debt[]; him: number }[] = [
  { u: 0.42, gate: 'g1', cp: 'coil1', debts: [{ horn: 'a1', n: 2 }], him: 0.52 },
  { u: 0.95, gate: 'g2', cp: 'coil2', debts: [{ horn: 'a2', n: 3 }, { horn: 'a3', n: 1 }], him: 1.065 },
  { u: 1.45, gate: 'g3', cp: 'coil2', debts: [{ horn: 'a4', n: 3 }, { horn: 'a5', n: 1 }, { horn: 'a6', n: 2 }], him: 1.565 },
];
const WORD = ['none', 'one knock', 'two knocks', 'three knocks'];
const COIL: [number, number][] = Array.from({ length: 30 }, (_, i) => { const q = sp(0.05 + i * 0.05); return [q.x, q.z]; });
const NAVE: [number, number][] = [[-12, -84], [12, -84], [-12.5, -101], [12.5, -99], [0, -89], [0, -113], [-11, -114], [11, -110]];

/** The shape of the night: what is waiting where, and what sets it off. */
export class Chapters {
  private trailT = 0; private fig = 0; private groups: number[] = []; private last = -9; private ch = -1; private debt = 0; private left = 0; private callT = 0; private count = 0; private countAt = -9; private slype = 0; private slT = 0; private organT = -1; private loop: ReturnType<typeof audio.play> | null = null; private loopR: ReturnType<typeof audio.play> | null = null; private hints = 0; private tollScript = 0;
  constructor(private g: Game) { g.sound.on((n) => { if (n.kind === 'return' && n.what === 'step' && g.mode === 'play' && n.loud > 1) g.once('firstReturn', () => g.after(0.6, () => g.think(T.firstReturn, 5))); }); }
  reset() { this.fig = this.slype = 0; this.groups = []; this.ch = -1; this.debt = 0; this.organT = -1; this.loop?.stop(0.3); this.loopR?.stop(0.3); this.loop = this.loopR = null; this.tollScript = 0; this.g.ui?.owed(null); }
  /** On arriving at a checkpoint, fresh or from a save. */
  enter(cp: Checkpoint) {
    const g = this.g, f = g.save.flags; g.flock.reset(cp === 'nave');
    if (cp === 'words') { if (f.tollSeen) this.releaseToll(14, -74); }
    if (cp === 'reed' && !f.d4) this.releaseToll(-14, -46);
    if (cp === 'landing') this.hints = 0;
  }
  private releaseToll(x: number, z: number) { const t = this.g.toll; t.nodes = this.g.grid; t.place(x, z, 0, 'patrol'); }

  update(dt: number) {
    const g = this.g, p = g.player.pos, f = g.save.flags, cp = g.save.cp, t = g.time;
    // ---- Landing and Listening Gallery: remember the walk, it will be needed
    if (!f.d2 && p.z < 3.2) { this.trailT -= dt; if (this.trailT < 0) { this.trailT = 0.1; const tr = g.save.trail; tr.push(Math.round(p.x * 100), Math.round(p.z * 100), Math.round(g.player.yaw * 100)); if (tr.length > 2700) tr.splice(0, 3); } }
    if (cp === 'landing') {
      if (this.hints === 0) { this.hints = 1; g.after(1.5, () => { g.think(T.start, 6.5); g.ui.hint('hintMove', 7); }); g.after(11, () => g.ui.hint('hintKnock', 7)); g.after(24, () => g.ui.hint('hintCrouch', 6)); }
      if (this.fig === 0 && p.z < -13.6) { this.fig = 1; g.later.stand(5.6, -36, Math.PI / 2); g.later.lampOn = true; }
      if (this.fig === 1 && p.z < -19) { this.fig = 2; g.think(T.figure, 4); g.after(2.4, () => this.pattern([2.55, 1.25, -35.5], 'echo', 0.7)); g.after(8.2, () => g.think(T.figure2, 5)); g.after(10.5, () => { g.later.lampOn = false; }); g.after(12, () => { g.later.hide(); this.fig = 3; }); }
      if (this.fig === 2 && p.z < -31.5) { g.later.lampOn = false; } if (this.fig >= 2 && p.z < -34.6 && !g.later.lampOn) g.once('figGone', () => { g.later.hide(); this.fig = 3; g.think(T.figureGone, 5); });
      if (p.z < -42.6) { g.later.hide(); g.think(T.words, 3.5); g.checkpoint('words'); }
    }
    // ---- The Galleries
    if (cp === 'words' && !f.tollSeen && this.tollScript === 0 && p.z < -43.4) { this.tollScript = 1; g.after(3, () => { if (f.tollSeen) return; g.toll.place(-12.5, -60, -Math.PI / 2, 'script'); g.toll.nodes = g.grid; g.toll.ring(0.8); this.tollScript = 2; g.ui.hint('hintCrouch', 8); }); }
    if (this.tollScript === 2 && g.toll.state === 'script') { const done = g.toll.stroll(12.5, -60, 1.55, dt); if (g.toll.pos.x > 0.8) g.once('tollSeen', () => g.think(T.tollSeen, 5)); if (done || g.toll.dist() < 6.5) { f.tollSeen = true; this.tollScript = 3; g.toll.state = 'patrol'; g.persist(); } }
    if (!g.level.inNave() && p.z > -78 && p.z < -44 && Math.abs(p.x) < 20 && g.player.breathLoud() === 0) g.once('booth', () => g.ui.hint('hintBooth', 5));
    // ---- The Nave
    if ((cp === 'reed' || cp === 'words') && p.z < -81.2 && Math.abs(p.x) < 14) { g.level.doors.get('d4')!.set(false); g.toll.remove(); g.flock.reset(true); g.checkpoint('nave'); g.think(T.nave, 5); audio.play('groan', { pos: [0, 6, -100], gain: 0.9, ref: 9 }); }
    if (this.organT >= 0) this.playOrgan(dt);
    if (cp === 'nave' && p.x > 21) { g.level.doors.get('n1')!.set(false); g.toll.remove(); this.organT = -1; g.sound.mask = 0; this.loop?.stop(1.5); this.loopR?.stop(1.5); f.n1 = true; g.flock.reset(false); g.checkpoint('office'); }
    // ---- Junction and Slype
    if (cp === 'office' && f.ledger && p.z > -69) { g.checkpoint('turning'); this.slT = 2; }
    if (cp === 'turning' && !f.slype) this.doSlype(dt);
    // ---- Cochlea
    if (f.slype && p.x > 28) this.coil(dt);
    if (cp === 'coil2' && f.g3 && Math.hypot(p.x - 53, p.z + 64) < 2.6 && p.y < -5) { g.checkpoint('dead'); void g.scenes.deadRoom(); } else if (cp === 'dead' && !g.scenes.finaleOn) void g.scenes.deadRoom();
    void t;
  }

  pattern(p: V3, kind: 'echo' | 'ante', gain = 0.8, snd = 'knock') { for (const t of [0, 0.42, 0.84, 1.9, 2.95, 3.37]) this.g.after(t, () => this.g.sound.emit({ what: kind === 'ante' ? 'owed' : 'later', snd, pos: p, loud: kind === 'ante' ? 14 : 5, gain, variants: kind === 'ante' ? 1 : 3, wave: 13 }, kind)); }

  // ------------------------------------------------------------ the organ and its return
  organ() { const g = this.g; if (this.organT >= 0) return; this.organT = 0; g.save.flags.organ = true; this.loop = audio.play('organ', { pos: [0, 6, -118], gain: 1.5, loop: true, ref: 14, wet: 1.2 }); g.player.shake(0.7); g.think(T.organ, 6); g.after(3.5, () => { if (g.save.cp !== 'nave') return; g.level.doors.get('d4')!.set(true); g.toll.nodes = NAVE; g.toll.place(0, -78.6, 0, 'patrol'); g.toll.ring(0.9); g.toll.summon([0, 0, -106]); }); }
  private playOrgan(dt: number) {
    const g = this.g, a = this.organT; this.organT += dt; const b = this.organT, on = (b < 12 || (b > 14 && b < 27)); g.sound.mask = on ? 1 : 0;
    if (Math.floor(a * 1.4) !== Math.floor(b * 1.4) && on) { const ret = b > 14; g.sound.emit({ what: 'organ', snd: '', quiet: true, keep: false, pos: [0, 5, -117.5], loud: 60, wave: 42 }, ret ? 'return' : 'live'); if (b < 27) g.player.shake(0.12); }
    if (a < 12 && b >= 12) { this.loop?.stop(0.25); this.loop = null; }
    if (a < 14 && b >= 14) { this.loopR = audio.play('organ', { pos: [0, 6, -118], gain: 1.35, loop: true, ref: 14, wet: 1.8, rate: 0.93, lowpass: 2600 }); g.save.flags.n1 = true; g.level.doors.get('n1')!.set(true); }
    if (a < 27 && b >= 27) { this.loopR?.stop(1.2); this.loopR = null; } if (b > 60) this.organT = 28;
  }

  ledgerRead() {
    const g = this.g; if (g.save.flags.ledger) return; g.save.flags.ledger = true; g.dim = 0.12; g.think(T.ledger, 5); g.themes('reveal', 0.4);
    g.after(1.2, () => { const y = g.player.yaw + Math.PI / 2, p = g.player.head; audio.play('whisper', { pos: [p[0] - Math.sin(y) * 0.5, p[1], p[2] - Math.cos(y) * 0.5], gain: 1.4, wet: 0.1 }); });
    g.after(3, () => { g.precentor.appear([28.9, 0, -99.6], false); }); g.after(4.4, () => { g.dim = 1; }); g.after(6.4, () => { g.dim = 0.05; }); g.after(7.1, () => { g.precentor.hide(); g.dim = 1; g.level.doors.get('o1')!.set(true); g.persist(); });
  }

  // ------------------------------------------------------------ standing where she stood
  private doSlype(dt: number) {
    const g = this.g, p = g.player.pos; this.slT -= dt; const bars: V3 = [2.6, 1.25, -35.6], inside = p.x < 11 && p.z > -39;
    if (this.slype === 0) { if (this.slT < 0) { this.slT = 10; this.pattern([p.x < 24 ? 3 : 25.6, 1.3, p.x < 24 ? -35.8 : -46], 'ante', inside ? 0.7 : 1, 'gold'); g.once('ante', () => g.after(4.2, () => g.think(T.ante, 5))); } if (inside) { this.slype = 1; this.slT = 5; g.think(T.slype, 5); const tr = g.save.trail; let from = 0; for (let i = tr.length / 3 - 1; i > 0; i--) if (tr[i * 3 + 1]! > -1250) { from = i; break; } const use = tr.length / 3 - from > 40 ? tr : fallback(); g.later.walk(use, use === tr ? from : 0); g.later.speed = 0.85; this.groups = []; g.after(6, () => g.think(T.slypeHer, 5)); g.later.onEnd = () => { if (this.slype === 1) { g.later.walk(use, use === tr ? from : 0); } }; } }
    if (this.slype === 1) { if (this.slT < 0) { this.slT = 9; this.pattern(bars, 'ante', 0.75, 'gold'); } g.ui.owed('three, then one, then two', 1); if (this.groups.length && g.sound.time - this.last > 1.15) { const s = this.groups.join(''); if (s === '312') this.slypePaid(); else if (this.groups.length >= 3 || !'312'.startsWith(s)) this.groups = []; } }
  }
  private slypePaid() { const g = this.g; this.slype = 2; g.ui.owed(null); g.save.flags.slype = true; g.later.speed = 0; audio.play('horn_hear', { gain: 0.5, wet: 1 }); g.after(3, () => g.think(T.slypeDone, 6)); g.after(6, () => { g.later.speed = 0.8; g.later.onEnd = () => g.later.hide(); }); g.after(4, () => g.level.doors.get('g0')!.set(true)); g.after(14, () => g.later.hide()); g.persist(); }

  // ------------------------------------------------------------ paying in advance
  private coil(dt: number) {
    const g = this.g, p = g.player.pos, f = g.save.flags; const c = CHAMBERS.findIndex((q) => !f[q.gate]); if (c < 0) return; const C = CHAMBERS[c]!, at = sp(C.u), near = Math.hypot(p.x - at.x, p.z - at.z) < 7.2 && Math.abs(p.y - at.y) < 1.6;
    if (this.ch !== c) { if (!near) return; this.ch = c; this.debt = 0; this.newDebt(4); const h = sp(C.him); g.precentor.appear([h.x, h.y, h.z], c > 0); if (c === 0) g.after(5, () => { if (g.precentor.show && !g.precentor.active) g.dim = 0.1; }); if (c === 0) g.after(5.6, () => { if (!g.precentor.active) g.precentor.hide(); g.dim = 1; }); if (c > 0) g.toll.nodes = COIL; }
    const d = C.debts[this.debt]!, h = g.level.horns.get(d.horn)!; this.callT -= dt; const total = this.limit;
    if (near) this.left -= dt; g.ui.owed(WORD[d.n]!, Math.max(0, this.left / total));
    if (this.callT < 0) { this.callT = 2.6 + 3.2 * Math.max(0, this.left / total); h.glow = 1; for (let i = 0; i < d.n; i++) g.after(i * 0.42, () => g.sound.emit({ what: 'owed', snd: 'gold', pos: h.pos, loud: 14, gain: 0.85, wave: 12 }, 'ante')); g.once('ante2', () => g.after(2, () => g.think(T.ante2, 5))); }
    if (this.count > 0 && g.sound.time - this.countAt > 1.05) { const ok = this.count === d.n; this.count = 0; if (ok) this.paid(C, h.pos); else this.unpaid(h.pos); } if (this.left <= 0) this.unpaid(h.pos);
  }
  private get limit() { return settings.mercy === 'merciful' ? 50 : settings.mercy === 'strict' ? 24 : 34; }
  private newDebt(delay = 1.6) { this.left = this.limit; this.callT = delay; this.count = 0; }
  private paid(C: (typeof CHAMBERS)[number], at: V3) {
    const g = this.g; audio.play('horn_hear', { pos: at, gain: 1, rate: 1.33, wet: 1 }); g.sound.wave(at, 20, 'ante', 24, 1.2); g.precentor.recoil(); this.debt++; if (this.debt < C.debts.length) { this.newDebt(2.4); return; }
    g.save.flags[C.gate] = true; g.ui.owed(null); this.ch = -1; if (C.gate === 'g3') { void g.scenes.shatter().then(() => { g.level.doors.get('g3')!.set(true); g.checkpoint('coil2'); }); } else { g.after(1.2, () => { g.precentor.hide(); g.level.doors.get(C.gate)!.set(true); g.checkpoint(C.cp); }); }
  }
  private unpaid(at: V3) {
    const g = this.g; audio.play('unpaid', { pos: at, gain: 1, wet: 1, ref: 6 }); g.player.shake(0.4); this.newDebt(5); g.think('Unpaid. It has been told where.', 4.5); const C = CHAMBERS[this.ch]!; if (!g.toll.active || g.toll.dist() > 24) { const b = sp(Math.max(0.03, C.u - 0.2)); g.toll.nodes = COIL; g.toll.place(b.x, b.z, b.yaw, 'patrol', b.y); g.toll.ring(0.9); } g.toll.summon(at);
  }

  /** Every knock she makes is checked against what is owed. */
  knocked(p: V3, coal: boolean) {
    const g = this.g, t = g.sound.time; g.scenes.knocked(coal);
    if (this.slype === 1 && g.player.pos.x < 6.5 && g.player.pos.z > -39) { if (t - this.last > 0.78 || !this.groups.length) this.groups.push(1); else this.groups[this.groups.length - 1]!++; this.last = t; }
    if (this.ch >= 0) { const d = CHAMBERS[this.ch]!.debts[this.debt]; if (d && g.level.horns.get(d.horn)!.near(p, 2.6)) { this.count++; this.countAt = t; } }
  }
  get state() { return { ch: this.ch, debt: this.debt, left: this.left, slype: this.slype, organ: this.organT, turns: SPIRAL.turns }; }
}
/** If the first walk was lost, a plausible one. */
function fallback(): number[] { const o: number[] = []; for (let i = 0; i < 160; i++) o.push(Math.round(Math.sin(i * 0.05) * 25), Math.round((-13 - i * 0.16) * 100), 0); return o; }
