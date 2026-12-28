export type Checkpoint = 'landing' | 'words' | 'reed' | 'nave' | 'office' | 'turning' | 'coil1' | 'coil2' | 'dead';
export interface Stats { knocks: number; steps: number; returns: number; deaths: number; time: number }
export interface Save {
  v: 1; cp: Checkpoint; flags: Record<string, boolean>; stats: Stats; papers: string[]; niches: string[]; fooled: number;
  /** Where you have died. The salt keeps those too. */
  echoes: { x: number; y: number; z: number; kind: string }[];
  /** The walk you took on arrival, ten samples a second: x, z, yaw (centi-units). It is needed later. */
  trail: number[]; trailKnocks: number[];
}
const KEY = 'antephon.save', META = 'antephon.meta';
export const fresh = (): Save => ({ v: 1, cp: 'landing', flags: {}, stats: { knocks: 0, steps: 0, returns: 0, deaths: 0, time: 0 }, papers: ['letter'], niches: [], fooled: 0, echoes: [], trail: [], trailKnocks: [] });
export function store(s: Save): boolean { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } }
export function recall(): Save | null { try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Save | null; return s && s.v === 1 && s.stats && Array.isArray(s.trail) ? { ...fresh(), ...s } : null; } catch { return null; } }
export function forget() { try { localStorage.removeItem(KEY); } catch { /* nothing kept */ } }
export type Ending = 'paid' | 'arrears' | 'unsaid';
export function endings(): Ending[] { try { return JSON.parse(localStorage.getItem(META) ?? '[]') as Ending[]; } catch { return []; } }
export function addEnding(e: Ending) { const s = new Set(endings()); s.add(e); try { localStorage.setItem(META, JSON.stringify([...s])); } catch { /* nothing kept */ } }
