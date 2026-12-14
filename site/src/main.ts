import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';
import './styles/animations.css';
import { bindMeta, bindTitle, mountLanguageSwitcher, setupI18n } from '../../i18n/src';
import { initNav } from './lib/nav';
import { initPreviews } from './lib/previews';

async function boot(): Promise<void> {
  // The page is pre-rendered in English; this swaps every data-i18n element to the visitor's language.
  await setupI18n({
    ns: 'hub',
    files: import.meta.glob('../../i18n/locales/hub/*.json'),
    extra: { frontier: import.meta.glob('../../i18n/locales/frontier/*.json') },
    switcher: 'none',
  });
  bindTitle('meta.title');
  bindMeta('description', 'meta.description');
  bindMeta('og:title', 'meta.ogTitle');
  bindMeta('og:description', 'meta.ogDescription');
  bindMeta('og:image:alt', 'meta.ogImageAlt');
  bindMeta('twitter:title', 'meta.ogTitle');
  bindMeta('twitter:description', 'meta.ogDescription');
  document.querySelectorAll<HTMLElement>('[data-lang-switcher]').forEach((host) => {
    mountLanguageSwitcher(host, { variant: host.classList.contains('nav-lang-mobile') ? 'compact' : 'pill' });
  });
}

initNav();
initPreviews(window.matchMedia('(prefers-reduced-motion: reduce)'));
void boot();

document.querySelectorAll<HTMLElement>('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));

// Decorative animations stop while nobody is looking.
document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('is-paused', document.hidden));
