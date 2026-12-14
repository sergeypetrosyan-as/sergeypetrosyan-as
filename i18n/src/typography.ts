/**
 * Script-aware typography applied by language, shared by every page:
 * - The games ship Latin-only webfont subsets (Rye, Zilla Slab, Public Sans); for other scripts
 *   the browser falls back per glyph, so each script gets a good system stack appended.
 * - Letter-spacing and uppercase transforms are Latin design devices: they break Arabic joining
 *   and Devanagari conjuncts and look wrong in CJK, so they are reset for those languages.
 * - Arabic, Armenian and Devanagari need more line-height than tight display settings allow.
 */
const CSS = `
:root{--i18n-fallback:"Segoe UI",system-ui,-apple-system,"Noto Sans",sans-serif}
:root:lang(hy){--i18n-fallback:"Noto Sans Armenian","Arian AMU","Sylfaen","Segoe UI",system-ui,sans-serif}
:root:lang(zh-CN){--i18n-fallback:"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC",sans-serif}
:root:lang(ja){--i18n-fallback:"Hiragino Sans","Yu Gothic UI","Yu Gothic","Meiryo","Noto Sans JP","Noto Sans CJK JP",sans-serif}
:root:lang(ko){--i18n-fallback:"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif}
:root:lang(ar){--i18n-fallback:"Segoe UI","Noto Naskh Arabic","Noto Sans Arabic","Geeza Pro","Tahoma",sans-serif}
:root:lang(hi){--i18n-fallback:"Nirmala UI","Noto Sans Devanagari","Kohinoor Devanagari","Mangal",sans-serif}
:root:is(:lang(ar),:lang(hi),:lang(zh-CN),:lang(ja),:lang(ko)) body *:not(svg):not(svg *):not(canvas){letter-spacing:0!important}
:root:is(:lang(ar),:lang(hi)) body *:not(svg):not(svg *){text-transform:none!important}
:root:is(:lang(ar),:lang(hi),:lang(hy)) body{line-height:max(1.5,1em)}
:root:is(:lang(zh-CN),:lang(ja)) body{line-break:strict;word-break:normal;overflow-wrap:anywhere}
:root:lang(ko) body{word-break:keep-all;overflow-wrap:anywhere}
:root[dir="rtl"] .i18n-mirror{transform:scaleX(-1)}
`;

if (typeof document !== 'undefined' && !document.getElementById('i18n-typography')) {
  const s = document.createElement('style');
  s.id = 'i18n-typography';
  s.textContent = CSS;
  document.head.prepend(s);
}

/** The font stack to use for canvas text in the active language: `${weight} ${size}px ${canvasFont(base)}`. */
export function canvasFont(base: string): string {
  const fb = typeof document !== 'undefined' ? getComputedStyle(document.documentElement).getPropertyValue('--i18n-fallback').trim() : '';
  return fb ? `${base}, ${fb}` : base;
}
