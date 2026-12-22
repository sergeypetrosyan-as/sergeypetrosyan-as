import { scoped, setupI18n } from '../../../i18n/src';

/** BRIMSTONE CAUCUS's side of the shared i18n runtime (namespace `brimstone-caucus`). */
export { formatNumber, mountLanguageSwitcher, onLangChange } from '../../../i18n/src';
export const t = scoped('brimstone-caucus');

export function initI18n(): Promise<void> {
  return setupI18n({ ns: 'brimstone-caucus', files: import.meta.glob('../../../i18n/locales/brimstone-caucus/*.json'), switcher: 'none' });
}
