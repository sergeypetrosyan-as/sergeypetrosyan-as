/**
 * The fifteen supported languages: the single source of truth for codes, native names and
 * direction. Read by every game's runtime, the language switcher, the README generator and
 * the validation scripts. Order is the display order in every switcher (primary three first).
 */
export const LOCALES = Object.freeze([
  { code: 'hy', native: 'Հայերեն', english: 'Armenian', dir: 'ltr', primary: true },
  { code: 'ru', native: 'Русский', english: 'Russian', dir: 'ltr', primary: true },
  { code: 'en', native: 'English', english: 'English', dir: 'ltr', primary: true },
  { code: 'es', native: 'Español', english: 'Spanish', dir: 'ltr' },
  { code: 'fr', native: 'Français', english: 'French', dir: 'ltr' },
  { code: 'de', native: 'Deutsch', english: 'German', dir: 'ltr' },
  { code: 'pt', native: 'Português', english: 'Portuguese', dir: 'ltr' },
  { code: 'it', native: 'Italiano', english: 'Italian', dir: 'ltr' },
  { code: 'tr', native: 'Türkçe', english: 'Turkish', dir: 'ltr' },
  { code: 'zh-CN', native: '简体中文', english: 'Chinese (Simplified)', dir: 'ltr' },
  { code: 'ja', native: '日本語', english: 'Japanese', dir: 'ltr' },
  { code: 'ko', native: '한국어', english: 'Korean', dir: 'ltr' },
  { code: 'ar', native: 'العربية', english: 'Arabic', dir: 'rtl' },
  { code: 'hi', native: 'हिन्दी', english: 'Hindi', dir: 'ltr' },
  { code: 'uk', native: 'Українська', english: 'Ukrainian', dir: 'ltr' },
]);

/** English is the fallback for every missing key and the language of the source strings. */
export const DEFAULT_LOCALE = 'en';

export const LOCALE_CODES = Object.freeze(LOCALES.map((l) => l.code));

/** localStorage key shared by the hub, the catalog and every game, so a choice follows the visitor. */
export const STORAGE_KEY = 'mw:lang';

/** Exact code match first, then the language part ("pt-BR" → "pt", "zh-Hans-CN"/"zh" → "zh-CN"). */
export function matchLocale(tag) {
  if (!tag) return null;
  const raw = String(tag).trim();
  const exact = LOCALE_CODES.find((c) => c.toLowerCase() === raw.toLowerCase());
  if (exact) return exact;
  const base = raw.toLowerCase().split(/[-_]/)[0];
  if (base === 'zh') return /tw|hk|mo|hant/i.test(raw) ? null : 'zh-CN';
  return LOCALE_CODES.find((c) => c.toLowerCase() === base) ?? null;
}

export function localeInfo(code) {
  return LOCALES.find((l) => l.code === code) ?? LOCALES.find((l) => l.code === DEFAULT_LOCALE);
}
