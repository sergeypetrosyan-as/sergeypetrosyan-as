import { formatDate, formatList, formatNumber, getLang, has, scoped } from '../../../i18n/src';
import type { Params } from '../../../i18n/src';
import type { Good, Result } from './sim/types.ts';

/**
 * TIDEWRIT's side of the shared i18n runtime: the scoped translator, locale number formatting,
 * and display names for things the simulation stores by id or as English text (save data is
 * never rewritten; everything is translated at display time).
 */

export { bindAttr, bindText, canvasFont, mountLanguageSwitcher, onLangChange } from '../../../i18n/src';
export const t = scoped('tidewrit');

// English resources, for turning stored English text (news, old saves) back into keys.
const EN_FILES = import.meta.glob('../../../i18n/locales/tidewrit/en.json', { eager: true, import: 'default' });
type Tree = { [k: string]: string | Tree };
const EN = (Object.values(EN_FILES)[0] ?? {}) as Tree;
const enSection = (name: string): Tree => (EN[name] && typeof EN[name] === 'object' ? (EN[name] as Tree) : {});

// ───────────────────────── numbers ─────────────────────────

/** A number with a fixed count of decimals, in locale digits. */
export const num = (v: number, digits = 0): string =>
  formatNumber(v, { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Marks: grouped from 1,000, whole from 100, one decimal below (same rule as before, locale digits). */
export const money = (v: number): string => {
  if (!Number.isFinite(v)) return '—';
  const a = Math.abs(v);
  const d = a >= 100 ? 0 : 1;
  return (v < 0 ? '−' : '') + formatNumber(a, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: a >= 1000 });
};

export const percent = (ratio: number, digits = 0): string =>
  Number.isFinite(ratio) ? formatNumber(ratio, { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }) : '—';

/** "+1.2 m" with a real minus sign. */
export const signedMetres = (v: number): string => (v >= 0 ? '+' : '−') + t('units.metres', { n: num(Math.abs(v), 1) });
/** "1.2 m" (unsigned). */
export const metresPlain = (v: number): string => t('units.metres', { n: num(v, 1) });

const two = (n: number): string => formatNumber(n, { minimumIntegerDigits: 2, useGrouping: false });
/** HH:MM for game hours, in locale digits. */
export const clockOf = (hours: number): string => {
  const h = ((hours % 24) + 24) % 24;
  const hh = Math.floor(h);
  return `${two(hh)}:${two(Math.floor((h - hh) * 60))}`;
};
/** A stored "HH:MM" string re-rendered in locale digits. */
export const clockText = (s: string): string => {
  const m = /^(\d+):(\d+)$/.exec(s);
  return m ? `${two(Number(m[1]))}:${two(Number(m[2]))}` : s;
};

// ───────────────────────── goods ─────────────────────────

export const goodName = (g: Good): string => t(`goods.${g}.name`);
export const goodUnit = (g: Good): string => t(`goods.${g}.unit`);
export const goodBlurb = (g: Good): string => t(`goods.${g}.blurb`);
/** "3 sacks of brine salt", inflected for the count. */
export const goodAmount = (g: Good, count: number): string => t(`goods.${g}.amount`, { count });
/** "3 sacks", inflected for the count. */
export const goodUnits = (g: Good, count: number): string => t(`goods.${g}.units`, { count });

// ───────────────────────── names ─────────────────────────

/** Place, firm and market names stored in the simulation in English, keyed back to resources. */
let nameIndex: Map<string, string> | null = null;
function names(): Map<string, string> {
  if (nameIndex) return nameIndex;
  nameIndex = new Map();
  for (const [id, v] of Object.entries(enSection('places'))) if (typeof v === 'string') nameIndex.set(v, `places.${id}`);
  for (const [id, v] of Object.entries(enSection('firms'))) if (typeof v === 'object' && typeof v.name === 'string') nameIndex.set(v.name, `firms.${id}.name`);
  return nameIndex;
}
/** Translates a place / firm / market name the simulation stored in English. Unknown names pass through. */
export function placeName(english: string): string {
  const empty = / \(empty\)$/.test(english);
  const base = empty ? english.replace(/ \(empty\)$/, '') : english;
  const key = names().get(base);
  const out = key ? t(key) : base;
  return empty ? `${out} ${t('places.emptySuffix')}` : out;
}
export const firmName = (f: { id: string; name: string }): string => (has(`tidewrit:firms.${f.id}.name`) ? t(`firms.${f.id}.name`) : f.name);
export const firmBlurb = (f: { id: string; blurb: string }): string => (has(`tidewrit:firms.${f.id}.blurb`) ? t(`firms.${f.id}.blurb`) : f.blurb);
export const siteName = (id: string, fallback: string): string => (has(`tidewrit:places.${id}`) ? t(`places.${id}`) : fallback);

/** Who holds a share, a note or a deed: 'player', 'bank', 'reeve', 'public', a market id, or 'a<agentId>'. */
export function ownerName(sim: { ownerName(key: string): string }, key: string): string {
  if (key === 'player' || key === 'bank' || key === 'reeve' || key === 'public') return t(`owners.${key}`);
  return placeName(sim.ownerName(key));
}

const ROLE_KEYS: Record<string, string> = {
  'Combine foreman': 'combineForeman', Raker: 'raker', 'Pan-boiler': 'panBoiler', 'Pan overseer': 'panOverseer', 'Kelp-master': 'kelpMaster',
  Cutter: 'cutter', 'Fleet skipper': 'fleetSkipper', Netter: 'netter', Deckhand: 'deckhand', 'Boat owner': 'boatOwner', Mate: 'mate',
  Glassmaster: 'glassmaster', Blower: 'blower', 'Kiln-hand': 'kilnHand', 'Ash-burner': 'ashBurner', Baker: 'baker', 'Oven-hand': 'ovenHand',
  'Delivery boy': 'deliveryBoy', Chandler: 'chandler', Renderer: 'renderer', 'Head carrier': 'headCarrier', Carrier: 'carrier',
  'Tavern-keeper': 'tavernKeeper', 'Pot-girl': 'potGirl', 'Governor of the Bank': 'governor', 'Ledger clerk': 'ledgerClerk', Teller: 'teller',
  'Tide-Reeve': 'tideReeve', Lightkeeper: 'lightkeeper', 'Broker of the Hulk': 'broker', Lookout: 'lookout',
};
export const roleName = (role: string): string => (ROLE_KEYS[role] ? t(`roles.${ROLE_KEYS[role]}`) : role);

/** The goals people are created with (stored in English in the save), in the order of `GOALS` in sim/data.ts. */
const GOAL_KEYS = ['buyHouse', 'keelBoat', 'daughter', 'oweNobody', 'stall', 'dryFloor', 'leave', 'outEarn', 'quietWinter', 'payBoat', 'brother'];
export const goalText = (goals: readonly string[], goal: string): string => {
  const i = goals.indexOf(goal);
  return i >= 0 ? t(`goals.${GOAL_KEYS[i]}`) : goal;
};

const MEMORY_KEYS: Record<string, string> = {
  'honoured old note': 'honouredOldNote', honoured: 'honoured', dishonoured: 'dishonoured', delivered: 'delivered', 'let down': 'letDown',
  'lent money': 'lentMoney', repaid: 'repaid', gift: 'gift', 'raised rent': 'raisedRent', 'eased rent': 'easedRent', 'mended roof': 'mendedRoof',
  damp: 'damp', 'raised wages': 'raisedWages', 'cut wages': 'cutWages', 'gave work': 'gaveWork', 'heard well of you': 'heardWell', 'bought deed': 'boughtDeed',
};
/** The key fragment for a memory kind (memories are stored by their English kind). */
export const memoryKey = (kind: string): string | undefined => MEMORY_KEYS[kind];
export const memoryName = (kind: string): string => (MEMORY_KEYS[kind] ? t(`memory.${MEMORY_KEYS[kind]}`) : kind);

// ───────────────────────── results ─────────────────────────

/** Resolves id-valued params ({good}, {qty}…) into display text, then translates a result. */
export function resultText(r: Result): string {
  if (!r.key) return r.msg;
  return t(`results.${r.key}`, resolveParams(r.params));
}

function resolveParams(params?: Params): Params {
  const out: Params = {};
  if (!params) return out;
  const good = params.good as Good | undefined;
  for (const [k, v] of Object.entries(params)) {
    if (k === 'good') {
      out.good = goodName(v as Good);
      out.goodLower = out.good.toLocaleLowerCase(getLang());
    }
    else if (k === 'place') out.place = placeName(String(v));
    else if (typeof v === 'number' && k !== 'count') out[k] = Number.isInteger(v) ? num(v) : num(v, 1);
    else out[k] = v;
  }
  if (good && typeof params.qty === 'number') {
    out.amount = goodAmount(good, params.qty);
    out.units = goodUnits(good, params.qty);
  }
  return out;
}

// ───────────────────────── news ─────────────────────────

/**
 * The simulation writes its news in English, and saves keep it that way. To show it in the
 * player's language, each line is matched against the English templates under `news` and
 * re-rendered from the matching key with its values (names translated, numbers re-formatted).
 */
type Template = { key: string; re: RegExp; vars: string[] };
let templates: Template[] | null = null;
const escape = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function newsTemplates(): Template[] {
  if (templates) return templates;
  templates = [];
  for (const [id, v] of Object.entries(enSection('news'))) {
    if (typeof v !== 'string') continue;
    const vars: string[] = [];
    const src = v.split(/(\{\w+\})/).map((part) => {
      const m = /^\{(\w+)\}$/.exec(part);
      if (!m) return escape(part);
      vars.push(m[1]);
      return '(.+?)';
    }).join('');
    templates.push({ key: `news.${id}`, re: new RegExp(`^${src}$`), vars });
  }
  return templates;
}

function newsValue(name: string, raw: string): string {
  if (/^-?\d+(\.\d+)?$/.test(raw)) return num(Number(raw), raw.includes('.') ? raw.split('.')[1].length : 0);
  if (name === 'names') return formatList(raw.split(' and ').map(placeName));
  return placeName(raw);
}

const newsCache = new Map<string, string>();
/** A stored English news line in the active language (unknown lines pass through unchanged). */
export function newsText(text: string): string {
  const cacheKey = `${getLang()}|${text}`;
  const hit = newsCache.get(cacheKey);
  if (hit !== undefined) return hit;
  let out = text;
  for (const tpl of newsTemplates()) {
    const m = tpl.re.exec(text);
    if (!m) continue;
    const params: Params = {};
    tpl.vars.forEach((name, i) => (params[name] = newsValue(name, m[i + 1])));
    out = t(tpl.key, params);
    break;
  }
  if (newsCache.size > 400) newsCache.clear();
  newsCache.set(cacheKey, out);
  return out;
}

// ───────────────────────── time ─────────────────────────

/** A real-world timestamp (save slots), in the active locale. */
export const formatDateTime = (ms: number): string => formatDate(ms, { dateStyle: 'medium', timeStyle: 'short' });

/** "day 3, 14:20" for an absolute game time in hours. */
export const when = (hours: number): string => t('time.when', { day: Math.floor(hours / 24) + 1, clock: clockOf(hours) });

/** "1 h 20" / "40 min" for a span in hours. */
export function span(hours: number): string {
  if (!Number.isFinite(hours)) return t('time.notSoon');
  const total = Math.max(0, Math.round(hours * 60));
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return hh ? t('time.spanHours', { h: num(hh), m: two(mm) }) : t('time.spanMinutes', { m: num(mm) });
}

// ───────────────────────── lazy text ─────────────────────────

/** A value for a lazy translation: plain, or computed when the text is shown (e.g. a number in locale digits). */
export type Lazy = string | number | (() => string);
/** Text that re-translates itself whenever it is read: for dialogue that stays on screen across a language switch. */
export type Txt = string | (() => string);
export const txt = (x: Txt): string => (typeof x === 'function' ? x() : x);
/** A translation evaluated when read. */
export const T = (key: string, params?: Record<string, Lazy>): (() => string) => () => {
  if (!params) return t(key);
  const out: Params = {};
  for (const [k, v] of Object.entries(params)) out[k] = typeof v === 'function' ? v() : v;
  return t(key, out);
};
/** A number formatted when read. */
export const N = (v: number, digits = 0): (() => string) => () => num(v, digits);
/** Several lazy texts joined with spaces. */
export const join = (...parts: Txt[]): (() => string) => () => parts.map(txt).join(' ');
