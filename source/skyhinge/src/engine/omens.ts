import type { OmenId } from './types.ts';

export interface OmenDef {
  id: OmenId;
  name: string;
  text: string;
}

/** One omen governs each revolution of the Hand. The next one is always visible. */
export const OMENS: Record<OmenId, OmenDef> = {
  still: { id: 'still', name: 'Still Air', text: 'Nothing stirs. The rules are the rules.' },
  tailwind: { id: 'tailwind', name: 'Tailwind', text: 'Every Weight is 1 lighter.' },
  heavydew: { id: 'heavydew', name: 'Heavy Dew', text: 'Every Weight is 1 heavier.' },
  hoarfrost: { id: 'hoarfrost', name: 'Hoarfrost', text: 'Bells hung this revolution gain +1 Temper.' },
  thinair: { id: 'thinair', name: 'Thin Air', text: 'Bells on even hours strike with +1 Tone.' },
  brittle: { id: 'brittle', name: 'Brittle Hour', text: 'Every Crack bites 1 deeper.' },
  longshadow: { id: 'longshadow', name: 'Long Shadow', text: 'A bell facing an enemy bell across the Dial strikes with +1 Tone.' },
  emberwind: { id: 'emberwind', name: 'Ember Wind', text: 'When a bell falls silent, its owner draws a card.' },
};

export const RANDOM_OMENS: OmenId[] = ['tailwind', 'heavydew', 'hoarfrost', 'thinair', 'brittle', 'longshadow', 'emberwind'];
