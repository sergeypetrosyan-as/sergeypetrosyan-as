import type { RoomId } from '../models/rooms';
import type { ToolId } from './types';

export type UpgradeId = 'sonic' | 'turbine' | 'foam' | 'needle' | 'led';
export type KitId = 'restorative' | 'anaesthetic' | 'laser' | 'surgical' | 'whitening' | 'endo' | 'implant';

export const STARTER_TOOLS: readonly ToolId[] = ['probe', 'scaler', 'polisher', 'rinse'];
/** Order on the instrument tray; the number keys follow it. */
export const TRAY: readonly ToolId[] = ['probe', 'scaler', 'polisher', 'rinse', 'syringe', 'drill', 'composite', 'lamp', 'laser', 'forceps', 'gauze', 'gel', 'file', 'driver', 'crown'];

export interface ShopItem { id: KitId | UpgradeId | RoomId; group: 'kit' | 'upgrade' | 'room'; price: number; level: number; tools?: ToolId[]; icon: ToolId | null }

export const SHOP: readonly ShopItem[] = [
  { id: 'restorative', group: 'kit', price: 250, level: 1, tools: ['drill', 'composite', 'lamp'], icon: 'drill' },
  { id: 'anaesthetic', group: 'kit', price: 200, level: 1, tools: ['syringe'], icon: 'syringe' },
  { id: 'laser', group: 'kit', price: 340, level: 2, tools: ['laser'], icon: 'laser' },
  { id: 'surgical', group: 'kit', price: 360, level: 2, tools: ['forceps', 'gauze'], icon: 'forceps' },
  { id: 'whitening', group: 'kit', price: 400, level: 3, tools: ['gel', 'lamp'], icon: 'gel' },
  { id: 'endo', group: 'kit', price: 520, level: 3, tools: ['file', 'crown'], icon: 'file' },
  { id: 'implant', group: 'kit', price: 620, level: 4, tools: ['driver', 'crown'], icon: 'driver' },
  { id: 'sonic', group: 'upgrade', price: 280, level: 1, icon: 'scaler' },
  { id: 'foam', group: 'upgrade', price: 320, level: 2, icon: null },
  { id: 'needle', group: 'upgrade', price: 260, level: 2, icon: 'syringe' },
  { id: 'turbine', group: 'upgrade', price: 480, level: 3, icon: 'drill' },
  { id: 'led', group: 'upgrade', price: 380, level: 3, icon: 'lamp' },
  { id: 'lounge', group: 'room', price: 550, level: 2, icon: null },
  { id: 'imaging', group: 'room', price: 850, level: 3, icon: null },
  { id: 'surgery', group: 'room', price: 1200, level: 4, icon: null },
];

export const toolsFrom = (owned: readonly string[]): Set<ToolId> =>
  new Set([...STARTER_TOOLS, ...SHOP.filter((i) => owned.includes(i.id)).flatMap((i) => i.tools ?? [])]);

/** Total experience needed to reach a level (level 1 = 0). */
export const xpFor = (level: number): number => Math.round(120 * (level - 1) ** 1.55);
export const levelOf = (xp: number): number => { let l = 1; while (xp >= xpFor(l + 1)) l++; return l; };
export const RANKS = 6;
export const rankOf = (level: number): number => Math.min(RANKS - 1, Math.floor((level - 1) / 2));

export const ACHIEVEMENTS = ['first', 'perfect', 'painless', 'swift', 'eye', 'filler', 'puller', 'gardener', 'bright', 'roots', 'titan', 'landlord', 'streak', 'finale'] as const;
export type AchievementId = (typeof ACHIEVEMENTS)[number];
