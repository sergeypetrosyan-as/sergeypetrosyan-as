import { SITE } from '../data/site';
import { icon } from '../lib/html';
import { span, ta, ti, tr } from '../i18n';
import { Logo } from './Logo';

const LINKS = [
  { href: '#home', key: 'nav.home' },
  { href: '#games', key: 'nav.games' },
  { href: './frontier/', key: 'nav.catalog' },
  { href: '#about', key: 'nav.about' },
];

export function Navbar(playHref: string): string {
  return `
<header class="nav" data-nav>
  <a class="skip-link" href="#games"${ti('nav.skip')}>${tr('nav.skip')}</a>
  <nav class="nav-inner container" aria-label="${tr('nav.primary')}"${ta({ 'aria-label': 'nav.primary' })}>
    <a class="brand" href="#home" aria-label="${tr('nav.brandHome')}"${ta({ 'aria-label': 'nav.brandHome' })}>
      ${Logo()}
      <span class="brand-word">${SITE.name}</span>
    </a>
    <div class="nav-lang nav-lang-mobile" data-lang-switcher></div>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" data-nav-toggle>
      <span class="nav-toggle-open">${icon('menu', 22)}</span>
      <span class="nav-toggle-close">${icon('close', 22)}</span>
      <span class="sr-only">${tr('nav.menu')}</span>
    </button>
    <div class="nav-menu" id="nav-menu" data-nav-menu>
      <ul class="nav-links">
        ${LINKS.map((l) => `<li><a class="nav-link" href="${l.href}" data-nav-link${ti(l.key)}>${tr(l.key)}</a></li>`).join('')}
        <li><a class="nav-link" href="${SITE.githubProfile}" target="_blank" rel="noopener noreferrer">${span('nav.github')} ${icon('external', 13)}</a></li>
      </ul>
      <div class="nav-lang nav-lang-desktop" data-lang-switcher></div>
      <a class="btn btn-primary btn-sm nav-cta" href="${playHref}">${icon('play', 14)} ${span('nav.playNow')}</a>
    </div>
  </nav>
</header>`;
}
