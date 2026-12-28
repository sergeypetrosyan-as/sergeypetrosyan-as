import { useSyncExternalStore } from 'react';
import { getLang, onLangChange, scoped, setupI18n } from '../../../i18n/src';

/** MOLAR MOON's side of the shared i18n runtime (namespace `molar-moon`). */
export { formatClock, formatNumber, getLang, mountLanguageSwitcher, onLangChange } from '../../../i18n/src';
export const t = scoped('molar-moon');

export function initI18n(): Promise<void> {
  return setupI18n({ ns: 'molar-moon', files: import.meta.glob('../../../i18n/locales/molar-moon/*.json'), switcher: 'none' });
}

/** Re-renders the caller whenever the language changes. */
export const useLang = (): string => useSyncExternalStore((fn) => onLangChange(fn), getLang);

/** Text that belongs to a patient; walk-ins share a separate cast. */
export function patientText(who: string, field: 'name' | 'trade' | 'note' | 'hello' | 'bye'): string {
  if (!who.startsWith('walkin')) return t(`p.${who}.${field}`);
  return field === 'note' ? t('walkin.note') : t(`walkin.${who.slice(6)}.${field}`);
}
