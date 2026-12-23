import { scoped, setupI18n } from '../../../i18n/src';

/** CANCER CURE 3D's side of the shared i18n runtime (namespace `cancer-cure-3d`). */
export { formatNumber, mountLanguageSwitcher, onLangChange } from '../../../i18n/src';
export const t = scoped('cancer-cure-3d');

export function initI18n(): Promise<void> {
  return setupI18n({ ns: 'cancer-cure-3d', files: import.meta.glob('../../../i18n/locales/cancer-cure-3d/*.json'), switcher: 'none' });
}
