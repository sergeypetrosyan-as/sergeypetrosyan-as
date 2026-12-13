/** "How to ring": the rules reference, plus the tutorial night and its coach. */
import { CHOIRS, CHOIR_INFO } from '../engine/cards.ts';
import { OMENS } from '../engine/omens.ts';
import type { CardId, GameState, MatchConfig } from '../engine/types.ts';
import type { CoachTrigger } from './match.ts';
import { KEYWORDS } from './cardview.ts';
import { h, modal } from './dom.ts';

export function rulesBody(): HTMLElement {
  const sec = (title: string, ...body: (HTMLElement | string)[]): HTMLElement => h('section', {}, h('h3', {}, title), ...body);
  return h(
    'div',
    { class: 'rules-doc' },
    h('p', { class: 'eyebrow' }, 'The ringer’s almanac'),
    h('h2', {}, 'How to ring'),
    h('p', { class: 'lede' }, 'Nine hundred years ago the sky over Vesperhal stopped turning, an hour before dark. It has stood at dusk ever since. On the Skyhinge, the great dial above the city, two ringers hang bells and pull the Sky between them: one toward Dawn, one toward Dusk.'),
    sec('The Dial and the Hand',
      h('p', {}, 'The Dial has twelve hours. The Hand starts on XII. At the end of every turn, whoever’s turn it was, the Hand moves one hour clockwise, and the bell hanging on that hour strikes.'),
      h('p', {}, 'A strike pulls the Sky toward its owner by the bell’s ', h('b', {}, 'Tone'), ', and costs the bell one ', h('b', {}, 'Temper'), '. At 0 Temper the bell falls silent and goes to its owner’s discard pile.'),
      h('p', {}, 'Bells strike for whoever owns them, no matter whose turn it is. Timing is everything.')),
    sec('Your turn',
      h('p', {}, 'Do exactly one thing, then the Hand moves:'),
      h('ul', {},
        h('li', {}, h('b', {}, 'Hang a bell'), ' on an empty hour at least its ', h('b', {}, 'Weight'), ' hours ahead of the Hand. Light bells can hang close and strike soon; heavy bells must hang far away and wait.'),
        h('li', {}, h('b', {}, 'Play a stroke'), ': a one-time effect, then it goes to your discard.'),
        h('li', {}, h('b', {}, 'Recast'), ' up to 3 cards: discard them and draw as many.'),
        h('li', {}, h('b', {}, 'Let the Hand move'), ' and do nothing else.')),
      h('p', {}, 'Then your rival draws a card. You hold at most 6. When your deck runs out, your discard pile is shuffled into a new one. The player who goes second starts with one more card.')),
    sec('Winning',
      h('ul', {},
        h('li', {}, h('b', {}, 'Daybreak or Nightfall'), ': pull the Sky all the way to your end (12) and the night is yours at once.'),
        h('li', {}, h('b', {}, 'The Reckoning'), ': when Midnight tolls for the third time, whoever the Sky leans toward wins. If it stands level, the ringer with more Temper still hanging wins.'))),
    sec('Omens', h('p', {}, 'Each revolution of the Hand has an omen that bends one rule. You always see the next one coming.'),
      h('ul', {}, ...Object.values(OMENS).map((o) => h('li', {}, h('b', {}, o.name), ` — ${o.text}`)))),
    sec('Words on cards', h('ul', {}, ...Object.entries(KEYWORDS).map(([k, v]) => h('li', {}, h('b', {}, k), ` — ${v}`)))),
    sec('The choirs', h('ul', {}, ...CHOIRS.map((c) => h('li', {}, h('b', {}, CHOIR_INFO[c].name), ` — ${CHOIR_INFO[c].creed}`)))),
    sec('Controls',
      h('ul', {},
        h('li', {}, 'Click a card, then click a lit hour (or drag the card onto it). Strokes with no target: press ', h('b', {}, 'Ring'), ' in the centre of the Dial.'),
        h('li', {}, 'Right-click or long-press any card or bell to inspect it. Hover a bell to see its live numbers.'),
        h('li', {}, 'Keys: 1–6 select a card, Space lets the Hand move, R recasts, Esc cancels or pauses. Space or a click during play speeds it up.'))),
  );
}

export function showRules(): void {
  modal(rulesBody(), { label: 'How to ring', wide: true });
}

/* -------------------------------------------------------------- tutorial */

const TIPS: Record<CoachTrigger, string> = {
  start: 'Welcome to the Skyhinge. The <b>Hand</b> points at XII. Every turn ends with it moving one hour, and the bell on that hour <b>strikes</b>, pulling the Sky toward its owner. You ring for <b>Dawn</b>: pull the bar at the top to the right.<br>Start by clicking the <b>Tin Vesper</b> in your hand.',
  'select-bell': 'The lit hours are where this bell may hang. A bell must hang at least its <b>Weight</b> (the number in the top corner) ahead of the Hand. The closer it hangs, the sooner it strikes. Click hour <b>I</b>: it strikes at the end of this very turn.',
  hang: 'Hung. When the Hand reaches it, it will strike for its <b>Tone</b> (∿) and lose one <b>Temper</b> (the pips). Hang more bells ahead of the Hand to keep the Sky moving your way.',
  'strike-own': 'A strike! The Sky moved toward Dawn by the bell’s Tone. Bells strike whoever’s turn it is, so a good dial keeps working while your rival plays.',
  'strike-rival': 'Your rival’s bells pull toward Dusk. You can outpace them, or break them: try the <b>Hammerfall</b> stroke on a rival bell before the Hand reaches it.',
  'select-stroke': 'Strokes are played once. Lit bells are valid targets. Some strokes have no target: those you play with the <b>Ring</b> button in the centre of the Dial.',
  crack: 'A <b>Crack</b> takes Temper away. A bell at 0 Temper falls silent before it can pull again.',
  'turn-2': 'Tip: hover any bell to see what it will pull and when the Hand reaches it. Right-click (or long-press) any card to inspect it.',
  midnight: 'Midnight! One revolution done. Each revolution brings an <b>omen</b> that bends a rule, shown on the left. When Midnight tolls for the last time, whoever the Sky leans toward wins.',
  recast: 'Recasting swaps up to 3 cards for new ones. It uses your turn, so only do it when your hand is stuck.',
};

export function tutorialCoach(t: CoachTrigger, _s: GameState): string | null {
  return TIPS[t] ?? null;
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
