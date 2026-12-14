import './styles/cover.css';
import './styles/catalog.css';
import { CATEGORIES, CONCEPTS } from '../concepts.mjs';
import start from '../../../docs/arcade-90/starting-roster.json';
import { h } from './core/dom';
import { suitCover } from './core/suit-cover';
import { bindAttr, bindMeta, bindTitle, has, mountLanguageSwitcher, onLangChange, setupI18n, t, tn } from '../../../i18n/src';

type Entry = { id: string; title: string; line: string; cat: string; href: string; img: string; original: boolean };

void setupI18n({ ns: 'frontier', files: import.meta.glob('../../../i18n/locales/frontier/*.json'), switcher: 'none' }).then(run);

/** Builds the catalog once English and the visitor's language are loaded. */
function run(): void {

  const original: Entry[] = start.games.map((g: { id: string; title: string; tagline: string; playUrl: string; thumbnail: string }) => ({
    id: g.id, title: g.title, line: g.tagline, cat: 'original', href: `.${g.playUrl}`, img: `.${g.thumbnail}`, original: true,
  }));
  const fresh: Entry[] = CONCEPTS.map((c: { id: string; title: string; line: string; category: string }) => ({
    id: c.id, title: c.title, line: c.line, cat: c.category, href: `../games/${c.id}/`, img: `./covers/${c.id}.svg`, original: false,
  }));
  const all = [...fresh, ...original];

  /** Localized text with the English source as a safety net. Original titles are brand names and stay as they are. */
  const tr = (key: string, fallback: string): string => (has(key) ? t(key) : fallback);
  const titleOf = (e: Entry): string => (e.original ? e.title : tr(`concepts.${e.id}.title`, e.title));
  const lineOf = (e: Entry): string => tr(e.original ? `originals.${e.id}.line` : `concepts.${e.id}.line`, e.line);
  const catName = (id: string): string =>
    id === 'original' ? t('catalog.originalTen') : tr(`categories.${id}.name`, CATEGORIES.find((c: { id: string }) => c.id === id)?.name ?? id);

  const root = document.getElementById('catalog')!;
  root.replaceChildren();
  let cat = 'all';
  let q = '';
  try {
    const p = new URLSearchParams(location.hash.slice(1));
    cat = p.get('c') ?? 'all';
    q = p.get('q') ?? '';
  } catch { /* ignore */ }

  const grid = h('ul', { class: 'cat-grid', id: 'cat-grid' });
  const count = h('p', { class: 'cat-count', role: 'status', 'aria-live': 'polite' });
  const search = h('input', { class: 'cat-search', type: 'search', value: q, autocomplete: 'off' });
  bindAttr(search, 'placeholder', 'catalog.search');
  bindAttr(search, 'aria-label', 'catalog.search');
  const chips = bindAttr(h('div', { class: 'cat-chips', role: 'group' }), 'aria-label', 'catalog.filterLabel');

  function chip(id: string, label: string, n: number): HTMLElement {
    const b = h('button', { class: 'cat-chip', type: 'button', 'aria-pressed': String(cat === id), 'data-cat': id }, label, h('span', { class: 'cat-n' }, String(n)));
    b.onclick = () => { cat = id; sync(); };
    return b;
  }
  function drawChips(): void {
    chips.replaceChildren(
      chip('all', t('catalog.all'), all.length),
      ...CATEGORIES.map((c: { id: string }) => chip(c.id, catName(c.id), all.filter((e) => e.cat === c.id).length)),
      chip('original', t('catalog.originalTen'), original.length),
    );
  }
  function card(e: Entry): HTMLElement {
    return h('li', { class: 'cat-item', 'data-id': e.id },
      h('a', { class: 'cat-card', href: e.href, 'aria-label': t('catalog.playAria', { title: titleOf(e) }) },
        e.original
          ? h('img', { class: 'cat-art', src: e.img, alt: '', width: 300, height: 500, loading: 'lazy', decoding: 'async' })
          : suitCover(e.img, e.cat, { class: 'cat-art', width: 300, height: 500, loading: 'lazy', decoding: 'async' }),
        h('span', { class: 'cat-title' }, titleOf(e)),
        h('span', { class: 'cat-line' }, lineOf(e)),
        h('span', { class: 'cat-kind' }, catName(e.cat))));
  }
  function sync(): void {
    const needle = q.trim().toLocaleLowerCase();
    // Search the visitor's language and the English originals, so either finds a game.
    const haystack = (e: Entry): string => `${titleOf(e)} ${lineOf(e)} ${catName(e.cat)} ${e.title} ${e.line}`.toLocaleLowerCase();
    const shown = all.filter((e) => (cat === 'all' || e.cat === cat) && (!needle || haystack(e).includes(needle)));
    grid.replaceChildren(...shown.map(card));
    count.textContent = shown.length ? t('catalog.count', { count: shown.length }) : t('catalog.noMatch');
    drawChips();
    const p = new URLSearchParams();
    if (cat !== 'all') p.set('c', cat);
    if (needle) p.set('q', q.trim());
    history.replaceState(null, '', p.toString() ? `#${p}` : location.pathname + location.search);
  }
  search.addEventListener('input', () => { q = search.value; sync(); });

  const sky = `<svg class="cat-sky" viewBox="0 0 600 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="470" cy="40" r="20" fill="var(--mw-bone)" stroke="var(--mw-ember)" stroke-width="2"/><circle cx="478" cy="38" r="20" fill="var(--mw-dusk)"/><polyline points="60,30 120,52 180,24 250,46" fill="none" stroke="var(--mw-rose)" stroke-width="1.2" stroke-dasharray="3 6" opacity=".8"/><g fill="var(--mw-bone)"><circle cx="60" cy="30" r="2.4"/><circle cx="120" cy="52" r="2.4"/><circle cx="180" cy="24" r="2.4"/><circle cx="250" cy="46" r="2.4"/></g><path d="M0 120V92h40l8-22h90l10 22h60l8-14h40l8 20h90l12-34h110l12 28h60v28z" fill="var(--mw-mesa)"/><path d="M0 120v-12h120l20-8h140l20 8h300v12z" fill="var(--mw-night)"/></svg>`;
  const header = h('header', { class: 'cat-head' });
  header.innerHTML = sky;
  const langEl = h('div', { class: 'cat-lang' });
  header.append(
    h('div', { class: 'cat-topbar' }, h('a', { class: 'cat-back', href: '../' }, tn('catalog.backHome')), langEl),
    h('h1', { class: 'cat-h1' }, tn('catalog.title')),
    h('p', { class: 'cat-lead' }, tn('catalog.lead', { fresh: fresh.length })),
  );
  mountLanguageSwitcher(langEl);
  root.append(header, h('main', { class: 'cat-main' }, h('div', { class: 'cat-bar' }, search, chips), count, grid));
  bindTitle('page.catalogTitle');
  bindMeta('description', 'page.catalogDescription');
  sync();
  onLangChange(sync);
}
