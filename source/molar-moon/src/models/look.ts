/** Everything that makes a patient's body unique. Plain data so it can be authored or generated. */
export type HairStyle = 'bald' | 'crop' | 'short' | 'quiff' | 'bob' | 'long' | 'bun' | 'curls' | 'mohawk' | 'beanie' | 'captain';
export type BeardStyle = 'none' | 'moustache' | 'full' | 'goatee';

export interface Look {
  seed: number;
  skin: string;
  lips: string;
  hair: string;
  hairStyle: HairStyle;
  beard: BeardStyle;
  hat?: string;
  eyes: string;
  /** Proportions around 1. */
  width: number;
  jaw: number;
  chin: number;
  nose: number;
  noseWidth: number;
  cheeks: number;
  brow: number;
  ears: number;
  /** 0 = child-smooth, 1 = deeply lined. */
  age: number;
  freckles: number;
  glasses?: string;
  top: string;
  trousers: string;
  girth: number;
  /** Voice pitch in Hz, used by the synthesiser. */
  voice: number;
}
