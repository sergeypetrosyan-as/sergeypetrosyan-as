// Localization glue for PARADOX ROOM: the scoped translator and the lookups for level data.
// Level, room and chapter texts live in i18n/locales/paradox-room/*.json under the `key` each
// definition carries in levels.ts; the English text in levels.ts stays the source of truth for tools.
import { scoped } from '../../../i18n/src';
import type { Level } from './core/types.ts';
import { CHAPTERS } from './levels/levels.ts';

export const t = scoped('paradox-room');

type LevelField = 'name' | 'objective' | 'intro';

/** A level's display text: t('levels.<key>.name' | 'objective' | 'intro'). */
export const levelText = (l: Level, field: LevelField): string => t(`levels.${l.key}.${field}`);
export const levelName = (l: Level): string => levelText(l, 'name');

/** Ilse's written hint `i` for a level (two per level), or '' when there is none. */
export function levelHint(l: Level, i: number): string {
  if (i >= l.hints.length) return '';
  return t(`levels.${l.key}.${'hints'}.${i}`);
}

/** Room names, shown on the record and as the caption when you walk through a ring. */
export const roomName = (l: Level, room: number): string => t(`rooms.${l.rooms[room].key}`);

export const chapterName = (ci: number): string => t(`chapters.${CHAPTERS[ci].key}.${'name'}`);
export const chapterBlurb = (ci: number): string => t(`chapters.${CHAPTERS[ci].key}.${'blurb'}`);
