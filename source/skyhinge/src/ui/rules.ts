/** "How to ring": the rules reference, plus the tutorial night and its coach. */
import { CHOIRS } from '../engine/cards.ts';
import { OMENS } from '../engine/omens.ts';
import type { CardId, GameState, MatchConfig, OmenId } from '../engine/types.ts';
import { choirCreed, choirName, keywordName, keywordText, omenName, omenText, t } from '../i18n.ts';
import type { CoachTrigger } from './match.ts';
import { KEYWORDS } from './cardview.ts';
import { h, modal } from './dom.ts';

export function rulesBody(): HTMLElement {
  const sec = (title: string, ...body: (HTMLElement | string)[]): HTMLElement => h('section', {}, h('h3', {}, title), ...body);
  const p = (key: string): HTMLElement => h('p', { html: t(key) });
  const li = (key: string): HTMLElement => h('li', { html: t(key) });
  return h(
    'div',
    { class: 'rules-doc' },
    h('p', { class: 'eyebrow' }, t('rules.eyebrow')),
    h('h2', {}, t('rules.title')),
    h('p', { class: 'lede' }, t('rules.lede')),
    sec(t('rules.dial.title'), p('rules.dial.p1'), p('rules.dial.p2'), p('rules.dial.p3')),
    sec(t('rules.turn.title'),
      p('rules.turn.intro'),
      h('ul', {}, li('rules.turn.hang'), li('rules.turn.stroke'), li('rules.turn.recast'), li('rules.turn.pass')),
      p('rules.turn.after')),
    sec(t('rules.winning.title'), h('ul', {}, li('rules.winning.daybreak'), li('rules.winning.reckoning'))),
    sec(t('rules.omens.title'), p('rules.omens.intro'),
      h('ul', {}, ...(Object.keys(OMENS) as OmenId[]).map((o) => h('li', {}, h('b', {}, omenName(o)), ` — ${omenText(o)}`)))),
    sec(t('rules.words.title'), h('ul', {}, ...Object.values(KEYWORDS).map((k) => h('li', {}, h('b', {}, keywordName(k)), ` — ${keywordText(k)}`)))),
    sec(t('rules.choirs.title'), h('ul', {}, ...CHOIRS.map((c) => h('li', {}, h('b', {}, choirName(c)), ` — ${choirCreed(c)}`)))),
    sec(t('rules.controls.title'), h('ul', {}, li('rules.controls.play'), li('rules.controls.inspect'), li('rules.controls.keys'))),
  );
}

export function showRules(): void {
  modal(rulesBody(), { label: t('rules.title'), wide: true });
}

/* -------------------------------------------------------------- tutorial */

/** Bellmaster Ione's tips, one per trigger (`coach.<trigger>`, trusted markup). */
const TIPS: Record<CoachTrigger, string> = {
  start: 'coach.start',
  'select-bell': 'coach.selectBell',
  hang: 'coach.hang',
  'strike-own': 'coach.strikeOwn',
  'strike-rival': 'coach.strikeRival',
  'select-stroke': 'coach.selectStroke',
  crack: 'coach.crack',
  'turn-2': 'coach.turn2',
  midnight: 'coach.midnight',
  recast: 'coach.recast',
};

/** Returns the key of the tip for a trigger; the match view translates it when shown. */
export function tutorialCoach(trigger: CoachTrigger, _s: GameState): string | null {
  return TIPS[trigger] ?? null;
}

export function tutorialConfig(): { config: MatchConfig; prepare: (s: GameState) => void } {
  const mine: CardId[] = ['tin', 'bronze', 'wren', 'hammerfall', 'quickchime', 'bronze', 'tin', 'mooring', 'cinder', 'wren', 'damp', 'tocsin', 'bourdon', 'tin', 'handbell', 'cinder'];
  const theirs: CardId[] = ['tin', 'bronze', 'tin', 'bronze', 'tin', 'mooring', 'bronze', 'tin', 'scrap', 'tin', 'bronze', 'mooring', 'tin', 'bronze', 'scrap', 'tin'];
  return {
    config: { seed: 4242, decks: [mine, theirs], first: 0, omens: ['still', 'thinair'], revolutions: 2 },
    prepare: (s) => {
      // A stacked hand so the lesson can name the cards it talks about.
      s.players[0].hand = ['tin', 'bronze', 'hammerfall', 'wren'];
      s.players[0].deck = mine.slice(4).reverse();
      s.players[1].hand = ['tin', 'bronze', 'tin', 'bronze', 'mooring'];
      s.players[1].deck = [theirs[4], ...theirs.slice(6)].reverse();
    },
  };
}
