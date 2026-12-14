import type { CaseState, GameEvent, LocId } from '../story/types.ts';
import type { SaveData } from '../storage/storage.ts';
import type { Sound } from '../audio/audio.ts';

export type Tab = 'scene' | 'log' | 'board' | 'reconstruct' | 'contradictions' | 'conclude';
/** Tab labels are `ui.tabs.<id>` in the locale files. */
export const TABS: { id: Tab; key: string }[] = [
  { id: 'scene', key: '1' },
  { id: 'log', key: '2' },
  { id: 'board', key: '3' },
  { id: 'reconstruct', key: '4' },
  { id: 'contradictions', key: '5' },
  { id: 'conclude', key: '6' },
];

export interface Host {
  state: CaseState;
  data: SaveData;
  sound: Sound;
  tab: Tab;
  setTab(t: Tab): void;
  apply(ev: GameEvent[]): void;
  rerender(): void;
  persist(): void;
  go(loc: LocId): void;
  openSource(id: string): void;
  openHotspot(id: string): void;
  confirmCloseDay(): void;
  openSubmit(): void;
  newCase(): void;
  openEnding(): void;
  applySettings(): void;
  openTitle(): void;
  openHelp(): void;
  openSettings(): void;
}
