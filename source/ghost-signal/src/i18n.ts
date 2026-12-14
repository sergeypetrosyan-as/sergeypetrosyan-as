// Display-time translation for GHOST SIGNAL. Story data keeps stable ids and its English source
// text (the engine, the save format and scripts/check-case.ts rely on it); everything the player
// reads is looked up here by id in the active language.
import { formatNumber, getLang, onLangChange, scoped } from '../../../i18n/src';
import type { Claim, Hotspot, LocId, PersonId, Source, SourceKind } from './story/types.ts';

export const t = scoped('ghost-signal');
export { onLangChange, getLang };

const two = (n: number): string => formatNumber(n, { minimumIntegerDigits: 2, useGrouping: false });

/** Minutes-since-midnight (story time, may exceed 1440) → "HH:MM" with locale digits. Logic stays on numbers. */
export function clock(m: number): string {
  const x = ((m % 1440) + 1440) % 1440;
  return `${two(Math.floor(x / 60))}:${two(x % 60)}`;
}
/** Seconds of day → "HH:MM:SS" (camera timecode). */
export function timecode(secs: number): string {
  return [secs / 3600, (secs / 60) % 60, secs % 60].map((v) => two(Math.floor(v))).join(':');
}
export const num = (n: number): string => formatNumber(n, { useGrouping: false });

// ---------------------------------------------------------------- sources
const group = (kind: SourceKind): string => (kind === 'fragment' ? 'fragments' : kind === 'testimony' ? 'testimony' : 'evidence');
export const srcTitle = (s: Source): string => t(`${group(s.kind)}.${s.id}.${'title'}`);
export const srcText = (s: Source): string => t(`${group(s.kind)}.${s.id}.${'text'}`);
export const srcWhere = (s: Source): string => t(`${group(s.kind)}.${s.id}.${'where'}`);
export const kindLabel = (k: SourceKind): string => t(`ui.kinds.${k}`);

// ---------------------------------------------------------------- people, places, hotspots
export const personRole = (id: PersonId): string => t(`case.people.${id}.${'role'}`);
export const locName = (id: LocId | string): string => t(`case.locations.${id}.${'name'}`);
export const locFloor = (id: LocId | string): string => t(`case.locations.${id}.${'floor'}`);
export const locBlurb = (id: LocId | string): string => t(`case.locations.${id}.${'blurb'}`);
/** Talk hotspots are labelled with a character's name, which stays as it is. */
export const hsLabel = (h: Hotspot): string => (h.kind === 'talk' ? h.label : t(`case.hotspots.${h.id}.${'label'}`));
export const hsExamine = (h: Hotspot): string => t(`case.hotspots.${h.id}.${'examine'}`);
export const hsLocked = (h: Hotspot): string => (h.lockedText ? t(`case.hotspots.${h.id}.${'locked'}`) : t('ui.hotspot.cannotReach'));

// ---------------------------------------------------------------- claims (rules)
const placeName = (p: string): string => (p === 'home' ? t('rules.places.home') : p === 'building' ? t('rules.places.building') : locName(p));
const span = (a: number, b: number): string => (a === b ? clock(a) : t('rules.span', { from: clock(a), to: clock(b) }));
export function claimText(c: Claim, name: (id: PersonId) => string): string {
  switch (c.k) {
    case 'at': return t('rules.claim.at', { who: name(c.who), place: placeName(c.loc), span: span(c.from, c.to) });
    case 'holds': return t('rules.claim.holds', { who: name(c.who), item: t(`rules.items.${c.item}`), span: span(c.from, c.to) });
    case 'light': return t(c.lit ? 'rules.claim.lit' : 'rules.claim.dark', { place: placeName(c.loc), span: span(c.from, c.to) });
    case 'heard': return t('rules.claim.heard', { sound: t(c.sound === 'alarm' ? 'rules.sounds.alarm' : 'rules.sounds.voices'), place: placeName(c.loc), time: clock(c.at) });
    case 'mute': return t('rules.claim.mute', { sound: t(c.sound === 'alarm' ? 'rules.sounds.alarm' : 'rules.sounds.generic'), place: placeName(c.loc), span: span(c.from, c.to) });
    case 'event': return t('rules.claim.event', { event: t(`rules.events.${c.ev}`), time: clock(c.at) });
    case 'ref': return t('rules.claim.ref', { event: t(`rules.events.${c.ev}`) });
  }
}
export const ruleName = (r: string): string => t(`rules.${r}.${'name'}`);
export const ruleExplain = (r: string): string => t(`rules.${r}.${'explain'}`);

/** Re-runs `fn` (a renderer) whenever the language changes; returns the unsubscribe. */
export const onLang = (fn: () => void): (() => void) => onLangChange(() => fn());

/** Toast text for an engine `locked`/`note` event: its translation key if it has one, else its English text. */
export function noticeText(e: { text: string; key?: string; params?: Record<string, string> }): string {
  if (!e.key) return e.text;
  const p: Record<string, string> = { ...e.params };
  if (p.loc) p.place = locName(p.loc);
  return t(e.key, p);
}
