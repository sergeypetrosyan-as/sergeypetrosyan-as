/**
 * Small, simplified flag marks (30×20) for the language switcher and the README selector.
 * A flag stands for a language here, not a country, so each mark is the flag most commonly
 * used for that language; Arabic uses a neutral emblem in the style of the Arab League flag instead of any one state's flag.
 * `node i18n/scripts/readmes.mjs` writes them to assets/flags/<code>.svg for the README selector.
 */
const star = (cx, cy, r, rot = -90) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = ((rot + i * 36) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.4 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(' ')}"/>`;
};
const h3 = (a, b, c) => `<rect width="30" height="20" fill="${a}"/><rect y="6.67" width="30" height="6.67" fill="${b}"/><rect y="13.33" width="30" height="6.67" fill="${c}"/>`;
const v3 = (a, b, c) => `<rect width="30" height="20" fill="${b}"/><rect width="10" height="20" fill="${a}"/><rect x="20" width="10" height="20" fill="${c}"/>`;

const BODY = {
  hy: h3('#D90012', '#0033A0', '#F2A800'),
  ru: h3('#FFFFFF', '#0039A6', '#D52B1E'),
  en: `<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>`,
  es: `<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>`,
  fr: v3('#002395', '#FFFFFF', '#ED2939'),
  de: h3('#000000', '#DD0000', '#FFCE00'),
  pt: `<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>`,
  it: v3('#009246', '#FFFFFF', '#CE2B37'),
  tr: `<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${star(17.6, 10, 2.4, 180)}</g>`,
  'zh-CN': `<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${star(5, 5, 3)}${star(10, 2, 1, -60)}${star(12, 4, 1, -80)}${star(12, 7, 1, -100)}${star(10, 9, 1, -120)}</g>`,
  ja: `<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>`,
  ko: `<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>`,
  ar: `<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>`,
  hi: `${h3('#FF9933', '#FFFFFF', '#138808')}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,
  uk: `<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>`,
};

/** A self-contained SVG string for the flag mark of a locale code. */
export function flagSvg(code, { width = 21, height = 14, title = '' } = {}) {
  const body = BODY[code] ?? BODY.en;
  const t = title ? `<title>${title}</title>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${width}" height="${height}" role="img" aria-hidden="${title ? 'false' : 'true'}">${t}<clipPath id="f-${code}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${code})">${body}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`;
}

export const FLAG_CODES = Object.freeze(Object.keys(BODY));
