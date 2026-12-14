export type LocaleCode = 'hy' | 'ru' | 'en' | 'es' | 'fr' | 'de' | 'pt' | 'it' | 'tr' | 'zh-CN' | 'ja' | 'ko' | 'ar' | 'hi' | 'uk';

export interface LocaleInfo {
  readonly code: LocaleCode;
  readonly native: string;
  readonly english: string;
  readonly dir: 'ltr' | 'rtl';
  readonly primary?: boolean;
}

export const LOCALES: readonly LocaleInfo[];
export const DEFAULT_LOCALE: 'en';
export const LOCALE_CODES: readonly LocaleCode[];
export const STORAGE_KEY: string;
export function matchLocale(tag: string | null | undefined): LocaleCode | null;
export function localeInfo(code: string): LocaleInfo;
