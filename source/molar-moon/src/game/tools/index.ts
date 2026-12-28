import type { ToolId } from '../types';
import { Gel, Polisher, Probe, Rinse, Scaler } from './hygiene';
import { Composite, Drill, File, Lamp } from './restorative';
import { Crown, Driver, Forceps, Gauze, Laser, Syringe } from './surgical';
import type { Tool } from './types';

const MAKE: Record<ToolId, () => Tool> = {
  probe: () => new Probe(), scaler: () => new Scaler(), polisher: () => new Polisher(), rinse: () => new Rinse(), gel: () => new Gel(),
  drill: () => new Drill(), composite: () => new Composite(), lamp: () => new Lamp(), file: () => new File(),
  syringe: () => new Syringe(), forceps: () => new Forceps(), gauze: () => new Gauze(), laser: () => new Laser(), driver: () => new Driver(), crown: () => new Crown(),
};
export const createTool = (id: ToolId): Tool => MAKE[id]();
export type { Gauge, Hit, Tool, ToolContext } from './types';
