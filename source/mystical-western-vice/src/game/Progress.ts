import { DEFAULT_OUTFIT, type SaveGame } from './Storage';
import type { Outfit } from './Types';

export interface Perk {
  shards: number;
  name: string;
  blurb: string;
}

/** Rewards for moon shards, in the order they unlock. Shown as `perks.<index>.name/blurb`. */
export const PERKS: readonly Perk[] = [
  { shards: 5, name: 'Second Wind', blurb: 'Stamina +25%' },
  { shards: 10, name: 'Thick Hide', blurb: 'Max health +25' },
  { shards: 15, name: 'Moonsight', blurb: 'Remaining shards show on the map' },
  { shards: 20, name: 'Carved Moon', blurb: 'Revolver damage +30%' },
];

/**
 * Everything the player has earned: money, standing, story flags, discoveries
 * and counters. Pure state with small rules; systems read it, the save file
 * mirrors it.
 */
export class Progress {
  cash = 0;
  /** -100 (outlaw) .. 100 (folk hero). Shifts prices and how people greet you. */
  honor = 0;
  tonics = 0;
  outfit: Outfit = { ...DEFAULT_OUTFIT };
  readonly flags = new Set<string>();
  readonly missionsDone = new Set<string>();
  readonly discovered = new Set<string>();
  readonly shards = new Set<number>();
  stats: Record<string, number> = {};

  reset(): void {
    this.cash = 60;
    this.honor = 0;
    this.tonics = 1;
    this.outfit = { ...DEFAULT_OUTFIT };
    this.flags.clear();
    this.missionsDone.clear();
    this.discovered.clear();
    this.shards.clear();
    this.stats = {};
  }

  load(s: SaveGame): void {
    this.cash = s.cash;
    this.honor = s.honor;
    this.tonics = s.tonics;
    this.outfit = { ...s.outfit };
    this.flags.clear();
    s.flags.forEach((f) => this.flags.add(f));
    this.missionsDone.clear();
    s.missionsDone.forEach((m) => this.missionsDone.add(m));
    this.discovered.clear();
    s.discovered.forEach((d) => this.discovered.add(d));
    this.shards.clear();
    s.shards.forEach((i) => this.shards.add(i));
    this.stats = { ...s.stats };
  }

  addHonor(n: number): void {
    this.honor = Math.max(-100, Math.min(100, this.honor + n));
  }

  count(stat: string, n = 1): void {
    this.stats[stat] = (this.stats[stat] ?? 0) + n;
  }

  /** Keeps the best (lowest when `lower`) value seen for a stat. */
  best(stat: string, value: number, lower = false): boolean {
    const old = this.stats[stat];
    if (old !== undefined && (lower ? value >= old : value <= old)) return false;
    this.stats[stat] = value;
    return true;
  }

  hasPerk(index: number): boolean {
    return this.shards.size >= PERKS[index].shards;
  }

  /** Shopkeepers reward a good name and gouge a bad one. */
  get priceFactor(): number {
    return this.honor >= 40 ? 0.9 : this.honor <= -40 ? 1.15 : 1;
  }

  price(base: number): number {
    return Math.max(1, Math.round(base * this.priceFactor));
  }

  /** Standing id (`standing.<id>` in the translations). */
  get standing(): string {
    const h = this.honor;
    return h >= 60 ? 'folkHero' : h >= 25 ? 'wellRegarded' : h > -25 ? 'drifter' : h > -60 ? 'troublemaker' : 'outlaw';
  }
}
