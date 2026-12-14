/**
 * Localization glue for MYSTICAL WESTERN TANKS: OVERDRIVE.
 *
 * Game data (content.ts, arenas.ts) keeps its English names and ids for logic and saves;
 * everything shown to the player goes through these helpers so it follows the active language.
 * Hull names (HORNET, VANGUARD, BASTION), arena names, bot callsigns and the KAIRO FREIGHT sign
 * are proper names and stay as written.
 */
import { formatClock, formatNumber, scoped } from '../../../../i18n/src';
import { ARENA_INFO } from '../sim/arenas.ts';
import { HULLS } from '../sim/content.ts';
import type { AbilityId, ArenaId, DifficultyId, HullId, ModeId, WeaponId } from '../sim/types.ts';
import type { UpgradeStat } from '../sim/content.ts';

export const t = scoped('mystical-western-tanks');

export const modeName = (id: ModeId): string => t(`modeNames.${id}`);
export const modeBlurb = (id: ModeId): string => t(`modeBlurbs.${id}`);
export const arenaName = (id: ArenaId): string => ARENA_INFO[id].name;
export const arenaSubtitle = (id: ArenaId): string => t(`arenaSubtitles.${id}`);
export const difficultyName = (id: DifficultyId): string => t(`difficultyNames.${id}`);
export const hullName = (id: HullId): string => HULLS[id].name;
export const hullRole = (id: HullId): string => t(`hullRoles.${id}`);
export const hullBlurb = (id: HullId): string => t(`hullBlurbs.${id}`);
export const weaponName = (id: WeaponId): string => t(`weaponNames.${id}`);
export const weaponRole = (id: WeaponId): string => t(`weaponRoles.${id}`);
export const weaponBlurb = (id: WeaponId): string => t(`weaponBlurbs.${id}`);
export const abilityName = (id: AbilityId): string => t(`abilityNames.${id}`);
export const abilityBlurb = (id: AbilityId): string => t(`abilityBlurbs.${id}`);
export const paintName = (id: string): string => t(`paintNames.${id}`);
export const upgradeName = (id: UpgradeStat): string => t(`upgradeNames.${id}`);
export const upgradeEffect = (id: UpgradeStat): string => t(`upgradeEffects.${id}`);

/** "TEAM DEATHMATCH · MYSTICAL WESTERN DOCKS · VETERAN" */
export const matchLine = (mode: ModeId, arena: ArenaId, difficulty: DifficultyId): string =>
  `${modeName(mode)} · ${arenaName(arena)} · ${difficultyName(difficulty)}`;

/** The default save callsign is a word ("PILOT"), so it is shown translated; custom callsigns stay. */
export const DEFAULT_CALLSIGN = 'PILOT';
export const callsign = (name: string): string => (name === DEFAULT_CALLSIGN ? t('profile.defaultCallsign') : name);

/** m:ss with locale digits; rounds up like the original HUD clock. */
export const clock = (sec: number): string => formatClock(Math.max(0, Math.ceil(sec)));

/** Integer with locale digits and grouping (credits, damage). */
export const num = (n: number, digits = 0): string =>
  formatNumber(n, { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** World-art sign lettering. DOCK/LAB numbers and the VOID tag stay; descriptive words translate. */
export function signText(text: string): string {
  if (text === 'CONTAINMENT') return t('signs.containment');
  let m = /^DOCK (\d+)$/.exec(text);
  if (m) return t('signs.dock', { number: m[1] });
  m = /^LAB (\d+) · VOID$/.exec(text);
  if (m) return t('signs.lab', { number: m[1] });
  return text;
}
