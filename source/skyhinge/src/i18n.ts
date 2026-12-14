/**
 * SKYHINGE's side of the shared i18n runtime (namespace `skyhinge`, files in
 * `i18n/locales/skyhinge/`). The engine, the campaign and the save keep their
 * stable ids and English source text; everything is translated at display
 * time, so switching the language never touches a match, a deck or a save.
 */
import { formatDate, formatNumber, getLang, has, scoped, setupI18n } from '../../../i18n/src';
import type { Params } from '../../../i18n/src';
import { CARDS } from './engine/cards.ts';
import type { CardDef, CardId, Choir, OmenId } from './engine/types.ts';
import { NIGHTS } from './meta/campaign.ts';
import { RANKS } from './meta/progression.ts';

export { bindAttr, bindText, mountLanguageSwitcher, onLangChange } from '../../../i18n/src';
export type { Params };

export const NS = 'skyhinge';
export const t = scoped(NS);

/** Loads English plus the visitor's language. The switcher is mounted by the menu, settings and pause screens. */
export function initI18n(): Promise<void> {
  return setupI18n({ ns: NS, files: import.meta.glob('../../../i18n/locales/skyhinge/*.json'), switcher: 'none' });
}

/** Text that is evaluated when it is shown, so it can follow a language switch. */
export type Txt = string | (() => string);
export const txt = (x: Txt): string => (typeof x === 'function' ? x() : x);

/* ------------------------------------------------------------- numbers */

/** A whole number in locale digits (grouping from 10 000, as the runtime does for params). */
export const num = (n: number): string => formatNumber(n, Math.abs(n) >= 10000 ? {} : { useGrouping: false });
/** A Sky reading with its sign: "+3", "-2", "0". */
export const signed = (n: number): string => (n > 0 ? `+${num(n)}` : n < 0 ? `-${num(-n)}` : num(0));
export const percent = (ratio: number): string => formatNumber(ratio, { style: 'percent', maximumFractionDigits: 0 });
/** A daily key ("2026-12-14") as a date in the active language. */
export function dayText(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return y && m && d ? formatDate(new Date(y, m - 1, d), { dateStyle: 'long' }) : key;
}

/* ------------------------------------------------------------- content */

export const cardName = (id: CardId): string => (has(`${NS}:cards.${id}.name`) ? t(`cards.${id}.name`) : CARDS[id]?.name ?? id);
/** Rules text with keywords in <b> (trusted markup from the locale files), or '' for a plain bell. */
export const cardText = (def: CardDef): string => (def.text ? t(`cards.${def.id}.text`) : '');
export const cardTextPlain = (def: CardDef): string => cardText(def).replace(/<[^>]*>/g, '');
export const cardLore = (def: CardDef): string => t(`cards.${def.id}.lore`);
export const choirName = (c: Choir): string => t(`choirs.${c}.name`);
export const choirCreed = (c: Choir): string => t(`choirs.${c}.creed`);
export const omenName = (o: OmenId): string => t(`omens.${o}.name`);
export const omenText = (o: OmenId): string => t(`omens.${o}.text`);
export const levelName = (l: string): string => t(`levels.${l}`);
export const kindLabel = (def: CardDef): string => t(`kindLabel.${def.kind}.${def.rarity}`);
export const rarityName = (r: string): string => t(`rarity.${r}`);

export const nightRival = (id: string): string => t(`nights.${id}.rival`);
export const nightTitle = (id: string): string => t(`nights.${id}.title`);
export const nightIntro = (id: string): string => t(`nights.${id}.intro`);
export const nightRule = (id: string): string => t(`nights.${id}.rule`);

/** Rank keys, in the order of `RANKS`. */
const RANK_KEYS = ['ropeNovice', 'ringer', 'changeRinger', 'tollkeeper', 'hourwright', 'dialWarden', 'keeper'];
export const rankName = (index: number): string => (RANK_KEYS[index] ? t(`ranks.${RANK_KEYS[index]}`) : RANKS[index]?.name ?? '');
/** A rank the save code reports by its English name. */
export const rankByName = (english: string): string => {
  const i = RANKS.findIndex((r) => r.name === english);
  return i >= 0 ? rankName(i) : english;
};

export const finishName = (id: string): string => t(`finishes.${id}.name`);
export const finishNote = (id: string): string => t(`finishes.${id}.note`);
export const achName = (id: string): string => t(`achievements.${id}.name`);
export const achText = (id: string): string => t(`achievements.${id}.text`);
export const keywordName = (id: string): string => t(`keywords.${id}.name`);
export const keywordText = (id: string): string => t(`keywords.${id}.text`);

/** The four foundry decks are translated; decks the player named keep their name. */
const STARTER_IDS = new Set(['ember', 'lumen', 'ballast', 'quick']);
export const deckName = (d: { id: string; name: string }): string => (STARTER_IDS.has(d.id) ? t(`decks.${d.id}.name`) : d.name);
export const deckBlurb = (id: string): string => t(`decks.${id}.blurb`);

/* ------------------------------------------------------------- messages */

/** English card name → id, for messages the engine writes in English. */
let byName: Map<string, CardId> | null = null;
const cardByEnglish = (english: string): string => {
  if (!byName) byName = new Map(Object.values(CARDS).map((c) => [c.name, c.id]));
  const id = byName.get(english) ?? (CARDS[english] ? english : undefined);
  return id ? cardName(id) : english;
};
const rivalByEnglish = (english: string): string => {
  const n = NIGHTS.find((x) => x.rival === english);
  return n ? nightRival(n.id) : english;
};

const EXACT: Record<string, string> = {
  'The night is over.': 'problems.nightOver',
  'Those cards are not in your hand.': 'problems.cardsNotInHand',
  'That card is not in your hand.': 'problems.cardNotInHand',
  'Only bells can be hung.': 'problems.onlyBells',
  'There is no such hour.': 'problems.noSuchHour',
  'That hour already holds a bell.': 'problems.hourTaken',
  'The Hand is on that hour.': 'problems.handOnHour',
  'That card is a bell: hang it on an hour.': 'problems.isBell',
  'Unknown action.': 'problems.unknownAction',
  'A deck needs at least one bell.': 'problems.needBell',
  'That is not a card.': 'problems.notCard',
  'You already own every copy you can use.': 'problems.ownAll',
  'No such finish.': 'problems.noFinish',
  'Foundry decks cannot be overwritten.': 'problems.starterLocked',
  'You can keep eight decks of your own.': 'problems.deckLimit',
  'First lesson finished': 'notes.lessonDone',
  'Daily Toll answered': 'notes.dailyAnswered',
};

const PATTERNS: [RegExp, (m: RegExpExecArray) => string][] = [
  [/^Recast 1 to (\d+) cards\.$/, (m) => t('problems.recastRange', { max: Number(m[1]) })],
  [/^(.+) must hang at least (\d+) hours ahead of the Hand\.$/, (m) => t('problems.tooClose', { card: cardByEnglish(m[1]), count: Number(m[2]) })],
  [/^(.+) cannot be played right now\.$/, (m) => t('problems.notNow', { card: cardByEnglish(m[1]) })],
  [/^(.+) takes no target\.$/, (m) => t('problems.noTarget', { card: cardByEnglish(m[1]) })],
  [/^(.+) cannot target that\.$/, (m) => t('problems.badTarget', { card: cardByEnglish(m[1]) })],
  [/^A deck holds exactly (\d+) cards \(this has (\d+)\)\.$/, (m) => t('problems.deckSize', { size: Number(m[1]), count: Number(m[2]) })],
  [/^(.+) is not a card you can put in a deck\.$/, (m) => t('problems.notDeckable', { card: cardByEnglish(m[1]) })],
  [/^Too many copies of (.+)\.$/, (m) => t('problems.tooMany', { card: cardByEnglish(m[1]) })],
  [/^You do not own enough copies of (.+)\.$/, (m) => t('problems.notOwned', { card: cardByEnglish(m[1]) })],
  [/^You need (\d+) more filings\.$/, (m) => t('problems.needFilings', { count: Number(m[1]) })],
  [/^(.+) bested$/, (m) => t('notes.bested', { rival: rivalByEnglish(m[1]) })],
];

/**
 * Translates a message the engine or the save code returned in English
 * (validation problems, reward notes). Unknown text passes through unchanged.
 */
export function messageText(english: string): string {
  if (EXACT[english]) return t(EXACT[english]);
  for (const [re, fn] of PATTERNS) {
    const m = re.exec(english);
    if (m) return fn(m);
  }
  return english;
}

/** Upper-cases for display in the active language (Armenian and Cyrillic have cases too). */
export const upper = (s: string): string => s.toLocaleUpperCase(getLang());
