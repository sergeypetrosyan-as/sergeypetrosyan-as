import { k, money, t, tOr, upper } from '../i18n';
import type { Availability, MissionDef } from './MissionSystem';

/**
 * Display text for missions. Definitions keep their English fields (and ids) as
 * the source of truth for logic; what the player reads comes from
 * `missions.<id>.*` in the active language.
 */
export function missionTitle(def: MissionDef): string {
  return t(k('missions', def.id, 'title'));
}

export function missionSummary(def: MissionDef): string {
  return t(k('missions', def.id, 'summary'), { cash: money(def.cash), ...def.params });
}

/** Reward line: a dedicated string when the job pays in more than cash, else the cash amount. */
export function missionReward(def: MissionDef): string {
  return tOr(k('missions', def.id, 'reward'), money(def.cash), { cash: money(def.cash), ...def.params });
}

/** Who offers the job: character names stay as they are; descriptive givers ("Time trial") are translated. */
export function missionGiver(def: MissionDef): string {
  return tOr(k('missions', def.id, 'giver'), def.giverName);
}

/** Banner kicker for the kind of job. */
export function missionKind(def: MissionDef): string {
  return t(k('banners', 'kind', def.kind));
}

export function bannerTitle(def: MissionDef): string {
  return upper(missionTitle(def));
}

/** Why a job cannot start right now, in words (the reason codes stay internal). */
export function availabilityText(a: Availability): string {
  if (a.ok) return '';
  if (a.reason === 'Hours') return t('journal.onlyBetween', { from: `${a.hours![0]}:00`, to: `${a.hours![1]}:00` });
  return a.reason === 'Done' ? t('journal.status.done') : t('journal.status.locked');
}
