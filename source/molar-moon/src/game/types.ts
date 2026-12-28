import type { CavitySite } from '../models/tooth';
import type { Look } from '../models/look';

export type ToolId =
  | 'probe' | 'scaler' | 'polisher' | 'syringe' | 'drill' | 'rinse' | 'composite' | 'lamp'
  | 'forceps' | 'gauze' | 'laser' | 'file' | 'gel' | 'driver' | 'crown';

/** What can be wrong with a tooth. Also the vocabulary of the diagnosis card. */
export type Finding = 'healthy' | 'deposits' | 'cavity' | 'pulp' | 'fracture' | 'gum' | 'stain' | 'gap';

export type ProblemSpec =
  | { kind: 'deposits'; teeth: number[]; plaque: number; tartar: number; lingual?: boolean }
  | { kind: 'cavity'; tooth: number; site: CavitySite; radius: number; depth: number; numb?: boolean }
  | { kind: 'pulp'; tooth: number }
  | { kind: 'fracture'; tooth: number }
  | { kind: 'gum'; teeth: number[]; level: number }
  | { kind: 'stain'; teeth: number[]; level: number }
  | { kind: 'gap'; tooth: number };

export interface CaseSpec {
  id: string;
  /** i18n key base for name, trade and lines: `p.<who>.…` */
  who: string;
  look: Look;
  /** 1..5 */
  difficulty: number;
  /** How quickly discomfort builds; 1 = average. */
  nerves: number;
  /** Target time in seconds. */
  par: number;
  fee: number;
  /** Must the player chart the findings with the probe first? */
  exam: boolean;
  problems: ProblemSpec[];
  /** Procedures that must be unlocked for this patient to book. */
  needs: ToolId[];
}
