import { scoped, setupI18n } from '../../../i18n/src';

/** SALTCROWN's side of the shared i18n runtime (namespace `saltcrown`). */
export { formatNumber, mountLanguageSwitcher, onLangChange } from '../../../i18n/src';
export const t = scoped('saltcrown');

export function initI18n(): Promise<void> {
  return setupI18n({ ns: 'saltcrown', files: import.meta.glob('../../../i18n/locales/saltcrown/*.json'), switcher: 'none' });
}
