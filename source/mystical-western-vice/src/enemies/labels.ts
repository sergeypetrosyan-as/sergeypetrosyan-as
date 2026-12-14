import { k, tOr } from '../i18n';
import type { EnemyDef } from './Enemy';

/** Kill-feed name of an enemy type; proper names (Silas Kane) have no key and stay as they are. */
export function enemyLabel(def: EnemyDef): string {
  return tOr(k('enemies', def.kind), def.label);
}
