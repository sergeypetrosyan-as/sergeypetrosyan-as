import { h } from '../core/dom';
import { makeRng } from '../core/rng';
import type { Ctx, I18nParams, Instance, Result } from '../core/types';

/** Noon Draw: five duels. A bell rings at a random moment; draw before the gunslinger or lose the duel. */
const DUELS = 5;
const NEED = 3;

export default function noonDraw(ctx: Ctx): Instance {
  type Phase = 'wait' | 'bell' | 'result';
  let phase: Phase = 'wait';
  let rand = makeRng(1);
  let t = 0, delay = 2, duel = 1, wins = 0, score = 0, lastMs = 0;
  let rival = 330;

  const bell = h('div', { class: 'nd-bell', 'aria-hidden': 'true' }, ctx.text('game.bell'));
  const say = h('p', { class: 'mw-big nd-say', role: 'status' });
  const sub = h('p', { class: 'mw-note' });
  const draw = h('button', { class: 'mw-btn primary nd-draw', type: 'button', 'data-draw': '' }, ctx.text('game.draw'));
  const style = h('style', null, `
    .nd-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;width:100%;height:100%;text-align:center}
    .nd-bell{width:96px;height:96px;display:grid;place-items:center;border-radius:50% 50% 12px 12px;border:3px solid var(--mw-ember);color:var(--mw-smoke);font:700 .9rem var(--mw-font-slab);background:var(--mw-night)}
    .nd-wrap[data-phase=bell] .nd-bell{background:var(--mw-red);color:var(--mw-white);border-color:var(--mw-bone);transform:rotate(-8deg) scale(1.12);box-shadow:0 0 0 6px color-mix(in srgb,var(--mw-red) 35%,transparent)}
    .nd-draw{min-width:60%;min-height:84px;font-size:1.6rem}
  `);
  const wrap = h('div', { class: 'nd-wrap', 'data-phase': 'wait' }, bell, say, sub, draw);
  ctx.root.append(style, wrap);

  /** Both lines are translation keys, so they re-translate live if the language changes mid-duel. */
  function show(text: string, note: string, params?: I18nParams): void { ctx.bind(say, text, params); ctx.bind(sub, note, params); wrap.dataset.phase = phase; }
  function hud(): void { ctx.hud('hud.duel', `${duel}/${DUELS}`); ctx.hud('hud.won', wins); ctx.hud('common:score', score); }

  function beginDuel(): void {
    phase = 'wait'; t = 0; delay = 1.2 + rand() * 2.4; rival = Math.max(240, 360 - duel * 18 + rand() * 40);
    show('game.wait', 'game.waitNote');
  }
  function endDuel(won: boolean, note: string, params?: I18nParams): void {
    phase = 'result'; t = 0;
    if (won) { wins++; ctx.sfx('good'); } else ctx.sfx('bad');
    show(won ? 'game.duelWon' : 'game.duelLost', note, params);
    hud();
  }
  /** The one player action: tap, click or Space. */
  function press(): void {
    if (ctx.finished) return;
    if (phase === 'wait') { endDuel(false, 'game.falseStart'); return; }
    if (phase === 'bell') {
      lastMs = Math.round(t * 1000);
      const won = lastMs < rival;
      if (won) score += Math.max(50, Math.round(1000 - lastMs));
      endDuel(won, 'game.times', { you: lastMs, rival: Math.round(rival) });
    }
  }
  function update(dt: number): void {
    t += dt;
    if (phase === 'wait' && t >= delay) { phase = 'bell'; t = 0; ctx.sfx('tap'); show('game.now', 'game.drawNow'); }
    else if (phase === 'bell' && t > 1.2) endDuel(false, 'game.tooSlow');
    else if (phase === 'result' && t > 1.4) {
      if (duel >= DUELS || wins >= NEED || duel - wins > DUELS - NEED) {
        const result: Result = wins >= NEED ? 'win' : 'lose';
        ctx.finish({ result, score, title: result === 'win' ? 'game.winTitle' : 'game.loseTitle', detail: 'game.summary', params: { count: duel, wins } });
      } else { duel++; hud(); beginDuel(); }
    }
  }

  draw.addEventListener('pointerdown', (e) => { e.preventDefault(); press(); });
  draw.addEventListener('click', (e) => { if (e.detail === 0) press(); });
  ctx.keys({ ' ': (d) => d && press(), Enter: (d) => d && press() });
  ctx.loop(update, () => {});

  return {
    destroy() { /* listeners and loop are released by the shell */ },
    reset(seed) { rand = makeRng(seed); duel = 1; wins = 0; score = 0; lastMs = 0; hud(); beginDuel(); },
    probe: () => ({ duel, phase, wins, score, lastMs }),
    play(kind) {
      for (let guard = 0; guard < 4000 && !ctx.finished; guard++) {
        if (phase === 'wait') { if (kind === 'lose') press(); else update(1 / 60); }
        else if (phase === 'bell') { if (t > 0.18) press(); else update(1 / 60); }
        else update(1 / 60);
      }
    },
  };
}
