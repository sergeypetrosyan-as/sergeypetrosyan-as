// Upgrade definitions (pure data). All numbers here mirror docs/game-prompts/05-void-survivor.md.
export type UpgradeId =
  | 'pulse'
  | 'orbit'
  | 'homing'
  | 'pierce'
  | 'chain'
  | 'vitality'
  | 'regen'
  | 'swift'
  | 'magnet'
  | 'overclock'
  | 'fortune'
  | 'plating'
  | 'siphon'
  | 'bulwark'
  | 'detonation'
  | 'overcharge'
  | 'repair'
  | 'cache';

export type Levels = Record<UpgradeId, number>;

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  kind: 'weapon' | 'passive' | 'signature' | 'filler';
  maxLevel: number;
  weight: number;
  rare?: boolean;
  defensive?: boolean;
  requires?: Partial<Record<UpgradeId, number>>;
  tags: string[];
  icon: string;
  color: string;
  /** The numbers for this card's text at `level`; the wording lives in i18n/locales/void-survivor (`upgrades.<id>.<form>`). */
  desc: (level: number) => UpgradeText;
}

/** `form` selects an alternative wording key (default 'desc'); `vars` fill its placeholders (`count` drives plurals). */
export interface UpgradeText {
  form?: 'desc' | 'descTwin';
  vars: Record<string, number>;
}

const round1 = (n: number): number => Math.round(n * 10) / 10;

export const UPGRADES: UpgradeDef[] = [
  {
    id: 'pulse', name: 'Pulse Amp', kind: 'weapon', maxLevel: 5, weight: 7, tags: ['weapon', 'auto-aim'], icon: 'P', color: '#F1EDE7',
    desc: (l) => ({ vars: { dmg: 8 + 2.5 * (l - 1), count: l >= 5 ? 3 : l >= 3 ? 2 : 1 } }),
  },
  {
    id: 'orbit', name: 'Orbit Blades', kind: 'weapon', maxLevel: 5, weight: 10, tags: ['weapon', 'melee'], icon: 'O', color: '#D3B9B7',
    desc: (l) => ({ vars: { count: l + 1, dmg: 6 + 2.5 * l } }),
  },
  {
    id: 'homing', name: 'Seeker Swarm', kind: 'weapon', maxLevel: 5, weight: 9, rare: true, tags: ['weapon', 'homing'], icon: 'H', color: '#E96B74',
    desc: (l) => ({ vars: { count: 1 + Math.floor((l - 1) / 2), dmg: 11 + 3 * l } }),
  },
  {
    id: 'pierce', name: 'Lance Beam', kind: 'weapon', maxLevel: 5, weight: 9, rare: true, tags: ['weapon', 'piercing'], icon: 'L', color: '#FFFFFF',
    desc: (l) => ({ form: l >= 4 ? 'descTwin' : 'desc', vars: { dmg: 16 + 6 * l } }),
  },
  {
    id: 'chain', name: 'Chain Arc', kind: 'weapon', maxLevel: 5, weight: 9, rare: true, tags: ['weapon', 'lightning'], icon: 'C', color: '#EEB9B9',
    desc: (l) => ({ vars: { count: 2 + l, dmg: 10 + 3.5 * l } }),
  },
  {
    id: 'vitality', name: 'Vitality', kind: 'passive', maxLevel: 5, weight: 8, defensive: true, tags: ['defense'], icon: '+', color: '#E30016',
    desc: () => ({ vars: { hp: 20, heal: 20 } }),
  },
  {
    id: 'regen', name: 'Regeneration', kind: 'passive', maxLevel: 5, weight: 7, defensive: true, tags: ['defense'], icon: 'R', color: '#D3B9B7',
    desc: (l) => ({ vars: { hp: round1(0.7 * l) } }),
  },
  {
    id: 'swift', name: 'Swift Thrusters', kind: 'passive', maxLevel: 5, weight: 7, tags: ['mobility'], icon: 'S', color: '#F1EDE7',
    desc: (l) => ({ vars: { pct: 7 * l } }),
  },
  {
    id: 'magnet', name: 'Magnet Core', kind: 'passive', maxLevel: 5, weight: 6, tags: ['economy'], icon: 'M', color: '#E96B74',
    desc: (l) => ({ vars: { pct: 30 * l } }),
  },
  {
    id: 'overclock', name: 'Overclock', kind: 'passive', maxLevel: 5, weight: 8, tags: ['cooldown'], icon: 'X', color: '#E30016',
    desc: (l) => ({ vars: { pct: Math.round((1 - Math.pow(0.93, l)) * 100) } }),
  },
  {
    id: 'fortune', name: 'Fortune', kind: 'passive', maxLevel: 5, weight: 5, tags: ['luck'], icon: '$', color: '#E96B74',
    desc: (l) => ({ vars: { luck: round1(0.1 * l) } }),
  },
  {
    id: 'plating', name: 'Plating', kind: 'passive', maxLevel: 4, weight: 6, defensive: true, tags: ['defense'], icon: 'A', color: '#D3B9B7',
    desc: (l) => ({ vars: { pct: Math.round((1 - Math.pow(0.94, l)) * 100) } }),
  },
  {
    id: 'siphon', name: 'Siphon', kind: 'signature', maxLevel: 3, weight: 9, rare: true, tags: ['essence', 'signature'], icon: 'V', color: '#D3B9B7',
    desc: (l) => ({ vars: { mul: [1, 1.5, 2][l - 1], cap: [60, 100, 150][l - 1] } }),
  },
  {
    id: 'bulwark', name: 'Bulwark Field', kind: 'signature', maxLevel: 3, weight: 9, rare: true, requires: { siphon: 1 }, tags: ['essence', 'shield', 'signature'], icon: 'B', color: '#F1EDE7',
    desc: (l) => ({ vars: { pct: 25 * (l - 1) } }),
  },
  {
    id: 'detonation', name: 'Detonation', kind: 'signature', maxLevel: 3, weight: 9, rare: true, requires: { bulwark: 1 }, tags: ['essence', 'burst', 'signature'], icon: 'D', color: '#E30016',
    desc: (l) => ({ vars: { pct: 30 * (l - 1) } }),
  },
  {
    id: 'overcharge', name: 'Overcharge', kind: 'filler', maxLevel: 999, weight: 1, tags: ['damage'], icon: '^', color: '#E96B74',
    desc: () => ({ vars: { pct: 4 } }),
  },
  {
    id: 'repair', name: 'Repair Kit', kind: 'filler', maxLevel: 999, weight: 1, defensive: true, tags: ['heal'], icon: 'K', color: '#E30016',
    desc: () => ({ vars: { pct: 35 } }),
  },
  {
    id: 'cache', name: 'Shard Cache', kind: 'filler', maxLevel: 999, weight: 1, tags: ['shards'], icon: '*', color: '#E96B74',
    desc: () => ({ vars: { count: 8 } }),
  },
];

export const UPGRADE_BY_ID: Record<string, UpgradeDef> = Object.fromEntries(UPGRADES.map((u) => [u.id, u]));

export function newLevels(): Levels {
  const l = {} as Levels;
  for (const u of UPGRADES) l[u.id] = 0;
  l.pulse = 1;
  return l;
}

export interface SynergyDef {
  id: string;
  name: string;
  needs: UpgradeId[];
  desc: string;
}

export const SYNERGIES: SynergyDef[] = [
  { id: 'seekerLance', name: 'Seeker Lance', needs: ['homing', 'pierce'], desc: 'Missiles pierce 2 extra enemies; beam damage x1.25.' },
  { id: 'leechArc', name: 'Leech Arc', needs: ['siphon', 'chain'], desc: 'Arc +2 jumps; every arc hit adds 1 Reserve.' },
  { id: 'bladedField', name: 'Bladed Field', needs: ['bulwark', 'orbit'], desc: 'Blades ride the field edge for x1.6 damage; field burns x1.5.' },
  { id: 'clusterBurst', name: 'Cluster Burst', needs: ['detonation', 'homing'], desc: 'Detonations also launch homing shards.' },
  { id: 'voidReactor', name: 'Void Reactor', needs: ['siphon', 'bulwark', 'detonation'], desc: 'Detonations refund 25% of the Reserve spent.' },
];
