// Display-time localization for BLACKOUT PROTOCOL. The simulation (src/sim, src/missions) keeps its
// English ids, labels and capitalised event messages untouched (saves, headless checks and logic
// depend on them); everything shown to the player is translated here at the moment it is drawn.
import { formatList, formatNumber, getLang, raw, scoped } from '../../../i18n/src';
import type { MissionDef, World } from './sim/types.ts';

export const NS = 'blackout-protocol';
export const t = scoped(NS);

/** 'cold-entry' → 'coldEntry' (mission ids become resource keys). */
const camel = (id: string): string => id.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
type MissionField = 'name' | 'subtitle';

/** A mission's translated name or facility subtitle. */
export function missionText(m: MissionDef, field: MissionField): string {
  return t(`missions.${camel(m.id)}.${field}`);
}
export const missionName = (m: MissionDef): string => missionText(m, 'name');
export const missionSubtitle = (m: MissionDef): string => missionText(m, 'subtitle');
/** Stamp-style capitals (the dossier titles), locale-aware. */
export const upper = (s: string): string => s.toLocaleUpperCase(getLang());

/** Briefing paragraphs or field notes. */
export function missionList(m: MissionDef, field: 'briefing' | 'hints'): string[] {
  return raw<string[]>(`${NS}:missions.${camel(m.id)}.${field}`) ?? [];
}

/** An objective label: keys mirror the objective ids in missions.ts ('manifest', 'card_red', …). */
export function objectiveLabel(m: MissionDef, objectiveId: string): string {
  return t(`missions.${camel(m.id)}.objectives.${objectiveId}`);
}

/** Two-digit display numbers ("01") with locale digits. */
export const pad2 = (n: number): string => formatNumber(n, { minimumIntegerDigits: 2, useGrouping: false });
/** mm:ss with locale digits. */
export function fmtTime(secs: number): string {
  const s = Math.floor(secs);
  return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
}
/** One decimal place, locale separator ("3.4" / "3,4"). */
export const fmt1 = (n: number): string => formatNumber(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const num = (n: number): string => formatNumber(n);

// ---- simulation labels -----------------------------------------------------------------------
const TERMINALS: Record<string, string> = {
  'MANIFEST DOWNLOAD': 'terminals.manifestDownload',
  'WEST DOOR OVERRIDE': 'terminals.westDoorOverride',
  'AUDIT LOG COPY': 'terminals.auditLogCopy',
  'CORE PURGE': 'terminals.corePurge',
};
const ITEMS: Record<string, string> = {
  'ENERGY CELL': 'items.energyCell',
  'RED KEYCARD': 'items.keycardRed',
  'BLUE KEYCARD': 'items.keycardBlue',
  'YELLOW KEYCARD': 'items.keycardYellow',
  'SHARD ALPHA': 'items.shardAlpha',
  'SHARD BETA': 'items.shardBeta',
  'ROOT KEY': 'items.rootKey',
  DATA: 'items.data',
};
const DEVICES: Record<string, string> = { camera: 'devices.camera', door: 'devices.door', laser: 'devices.laserGrid' };
const HACKS: Record<string, string> = {
  'LOOP CAMERA': 'hacks.loopCamera',
  'UNLOCK DOOR': 'hacks.unlockDoor',
  'LOCK DOOR': 'hacks.lockDoor',
  'CUT GRID': 'hacks.cutGrid',
};
const TAGS: Record<string, string> = {
  GHOST: 'results.tags.ghost',
  HACKER: 'results.tags.hacker',
  'DECOY ARTIST': 'results.tags.decoyArtist',
  LOCKPICKER: 'results.tags.lockpicker',
  'SHADOW WALKER': 'results.tags.shadowWalker',
  LOUD: 'results.tags.loud',
  IMPROVISER: 'results.tags.improviser',
};
const DIRS = ['puzzle.dir.up', 'puzzle.dir.right', 'puzzle.dir.down', 'puzzle.dir.left'];

/** Fallback for an unknown capitalised label: "SOME LABEL" → "Some label". */
const plain = (s: string): string => s.charAt(0) + s.slice(1).toLowerCase();

export function terminalLabel(label: string): string {
  const relay = /^RELAY (R\d+)$/.exec(label);
  if (relay) return t('terminals.relay', { id: relay[1] });
  return TERMINALS[label] ? t(TERMINALS[label]) : plain(label);
}
export const itemLabel = (label: string): string => (ITEMS[label] ? t(ITEMS[label]) : plain(label));
export const deviceLabel = (kind: string, fallback: string): string => (DEVICES[kind] ? t(DEVICES[kind]) : plain(fallback));
export const hackLabel = (action: string): string => (HACKS[action] ? t(HACKS[action]) : plain(action));
export const tagLabel = (tag: string): string => (TAGS[tag] ? t(TAGS[tag]) : plain(tag));
export const dirName = (d: number): string => t(DIRS[d] ?? DIRS[0]);

// ---- simulation toasts -------------------------------------------------------------------------
type Rule = [RegExp, (m: RegExpExecArray, w: World) => string];
const n1 = (m: RegExpExecArray): number => Number(m[1]);
const CARD_KEYS: Record<string, string> = {
  RED: 'toasts.needsKeycard.red',
  BLUE: 'toasts.needsKeycard.blue',
  YELLOW: 'toasts.needsKeycard.yellow',
};

/** Missing objective labels named in an "ACCESS DENIED — …" message. */
function deniedList(rest: string, w: World): string {
  const names = w.def.objectives.filter((o) => rest.includes(o.label)).map((o) => objectiveLabel(w.def, o.id));
  return names.length ? formatList(names) : plain(rest);
}

const RULES: Rule[] = [
  [/^NOT ENOUGH ENERGY \(NEED (\d+)\)$/, (m) => t('toasts.notEnoughEnergy', { cost: n1(m) })],
  [/^NO DEVICE IN RANGE$/, () => t('toasts.noDevice')],
  [/^TARGET OUT OF RANGE$/, () => t('toasts.outOfRange')],
  [/^FEED ALREADY LOOPED$/, () => t('toasts.feedAlreadyLooped')],
  [/^CAMERA LOOPED — (\d+) SECONDS BLIND$/, (m) => t('toasts.cameraLooped', { count: n1(m) })],
  [/^DOOR OBSTRUCTED$/, () => t('toasts.doorObstructed')],
  [/^DOOR LOCKED$/, () => t('toasts.doorLocked')],
  [/^DOOR UNLOCKED$/, () => t('toasts.doorUnlocked')],
  [/^DOOR UNLOCKED BY TERMINAL$/, () => t('toasts.doorUnlockedByTerminal')],
  [/^GRID ALREADY DOWN$/, () => t('toasts.gridAlreadyDown')],
  [/^GRID CUT — (\d+) SECONDS\. ALARM ECHO SENT$/, (m) => t('toasts.gridCut', { count: n1(m) })],
  [/^DECOY ALREADY ACTIVE$/, () => t('toasts.decoyActive')],
  [/^DECOY DEPLOYED — (\d+) SECONDS$/, (m) => t('toasts.decoyDeployed', { count: n1(m) })],
  [/^HIDDEN IN LOCKER$/, () => t('toasts.hiddenInLocker')],
  [/^TERMINAL ALREADY COMPLETE$/, () => t('toasts.terminalDone')],
  [/^TERMINAL LOCKED OUT \((\d+)s\)$/, (m) => t('toasts.terminalLockedOut', { count: n1(m) })],
  [/^ACCESS DENIED — (.+)$/, (m, w) => t('toasts.accessDenied', { list: deniedList(m[1], w) })],
  [/^NOTHING TO INTERACT WITH$/, () => t('toasts.nothingHere')],
  [/^PURGE RUNNING — LIGHTS OUT\. REACH THE LIFT$/, () => t('toasts.purgeRunning')],
  [/^INTRUSION DETECTED — TERMINAL LOCKED OUT$/, () => t('toasts.intrusionLockedOut')],
  [/^LOCKED — NEEDS (\w+) KEYCARD OR A HACK$/, (m) => (CARD_KEYS[m[1]] ? t(CARD_KEYS[m[1]]) : plain(m[0]))],
  [/^LOCKED — HACK IT OR FIND ANOTHER WAY$/, () => t('toasts.lockedNoCard')],
  [/^LASER TRIPPED — ALARM$/, () => t('toasts.laserTripped')],
  [/^ENERGY CELL \+(\d+)$/, (m) => t('toasts.energyCell', { amount: n1(m) })],
  [/^CHECKPOINT SAVED$/, () => t('toasts.checkpointSaved')],
  [/^CAMERA SPOTTED YOU$/, () => t('toasts.cameraSpotted')],
  [/^(.+) — COMPLETE$/, (m) => t('toasts.terminalComplete', { label: terminalLabel(m[1]) })],
  [/^(.+) ACQUIRED$/, (m) => t('toasts.itemAcquired', { item: itemLabel(m[1]) })],
  [/^(.+) SECURED$/, (m) => t('toasts.itemSecured', { item: itemLabel(m[1]) })],
];

/** Translates a capitalised simulation toast; `fallback` handles anything not in the table. */
export function simMessage(msg: string, w: World, fallback: (s: string) => string): string {
  for (const [re, fn] of RULES) {
    const m = re.exec(msg);
    if (m) return fn(m, w);
  }
  return fallback(msg);
}
