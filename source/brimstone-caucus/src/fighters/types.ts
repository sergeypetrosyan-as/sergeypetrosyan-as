export type FighterId = 'vane' | 'crowe' | 'rook' | 'thorne' | 'ash' | 'vega' | 'coil' | 'hollis';
export const FIGHTER_IDS: readonly FighterId[] = ['vane', 'crowe', 'rook', 'thorne', 'ash', 'vega', 'coil', 'hollis'];

export type Hair = 'bald' | 'slick' | 'long' | 'bun' | 'wild' | 'braid';
export type Beard = 'none' | 'mustache' | 'handlebar' | 'full' | 'goatee' | 'long' | 'chops';
export type Hat = 'none' | 'bicorne' | 'bowler' | 'preacher' | 'tophat' | 'stetson' | 'goggles' | 'crown' | 'bandana';
export type Coat = 'none' | 'greatcoat' | 'vest' | 'tailcoat' | 'duster' | 'robe' | 'poncho';
export type Weapon = 'saber' | 'knuckles' | 'megaphone' | 'rapier' | 'knife' | 'machete' | 'gauntlet' | 'strings';
export type Extra = 'epaulettes' | 'sash' | 'medals' | 'chain' | 'stole' | 'monocle' | 'cravat' | 'raven' | 'bandolier' | 'coilpack' | 'veil' | 'cigar' | 'shadowface' | 'gloves' | 'collar';

export interface Look {
  /** Overall height multiplier (1 ≈ 1.88 m). */
  scale: number;
  /** Shoulder half-width in metres. */
  shoulders: number;
  /** Chest depth multiplier. */
  chest: number;
  /** 0 flat … 1 barrel. */
  belly: number;
  /** Limb thickness multiplier. */
  limb: number;
  /** 0 fresh … 1 gaunt and ancient. */
  age: number;
  nose: number;
  jaw: number;
  brow: number;
  skin: number;
  hairColor: number;
  eye: number;
  /** Emissive eye colour, for the uncanny ones. */
  eyeGlow?: number;
  hair: Hair;
  beard: Beard;
  hat: Hat;
  coat: Coat;
  weapon: Weapon;
  extras: readonly Extra[];
  colors: { coat: number; shirt: number; trousers: number; boots: number; trim: number; accent: number; hat: number };
}
