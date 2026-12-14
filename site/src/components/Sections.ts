import type { Game } from '../types/game';
import { isPlayable } from '../types/game';
import { SITE } from '../data/site';
import { esc, extLinkAttrs, icon } from '../lib/html';
import { gameText, span, ta, ti, tr } from '../i18n';
import { GameCard, NextSlotCard, controlsList, gameAlt, genres, gk, platformBadges } from './GameCard';
import { Logo } from './Logo';

/** Moon phases mark the passage from one section to the next. */
export function MoonRule(): string {
  const phases = [0.42, 0.28, 0.14, 0, 0.14, 0.28, 0.42];
  return `<div class="moon-rule" aria-hidden="true">${phases
    .map((p, i) => `<span class="moon" style="--p:${p};--s:${i < 3 ? -1 : 1}"></span>`)
    .join('')}</div>`;
}

export function GameGrid(games: Game[]): string {
  const playable = games.filter(isPlayable).length;
  return `
<section class="section games" id="games" aria-labelledby="games-title">
  <div class="container">
    <header class="section-head">
      <p class="kicker"${ti('deck.kicker', { count: playable })}>${tr('deck.kicker', { count: playable })}</p>
      <h2 class="section-title" id="games-title"${ti('deck.title')}>${tr('deck.title')}</h2>
      <p class="section-lead"${ti('deck.lead')}>${tr('deck.lead')}</p>
    </header>
    <div class="game-grid">
      ${games.map((g, i) => GameCard(g, i)).join('')}
      ${NextSlotCard(games.length)}
    </div>
  </div>
</section>`;
}

/** One clear way into the ninety small games: a band under the deck that links to the catalog. */
export function CatalogBand(count: number, categories: Array<{ id: string; name: string }>): string {
  return `
<section class="section catalog-band" id="catalog" aria-labelledby="catalog-title">
  <div class="container">
    <div class="band-card">
      <div class="band-copy">
        <p class="kicker"${ti('catalogBand.kicker')}>${tr('catalogBand.kicker')}</p>
        <h2 class="section-title" id="catalog-title"${ti('catalogBand.title', { count })}>${tr('catalogBand.title', { count })}</h2>
        <p class="section-lead"${ti('catalogBand.lead')}>${tr('catalogBand.lead')}</p>
        <p class="band-kinds">${categories.map((c) => `<span data-i18n="frontier:categories.${c.id}.name">${esc(c.name)}</span>`).join('')}</p>
        <a class="btn btn-primary btn-lg" href="./frontier/">${icon('arrowRight', 16)} ${span('catalogBand.cta')}</a>
      </div>
    </div>
  </div>
</section>`;
}

export function FeaturedGame(game: Game | undefined): string {
  if (!game || !isPlayable(game)) return '';
  const media = game.previewGif ?? game.thumbnail;
  const title = { title: game.title };
  return `
<section class="section featured" id="featured" aria-labelledby="featured-title">
  <div class="container">
    ${MoonRule()}
    <article class="spotlight">
      <div class="spotlight-media">
        <img src="${esc(media)}" ${gameAlt(game)} class="spotlight-card" width="360" height="600" loading="lazy" decoding="async" />
      </div>
      <div class="spotlight-body">
        <p class="kicker"${ti('featured.kicker')}>${tr('featured.kicker')}</p>
        <h2 class="spotlight-title" id="featured-title">${esc(game.title)}</h2>
        <p class="spotlight-tagline">${gameText(gk(game, 'tagline'), game.tagline)}</p>
        <p class="spotlight-desc">${gameText(gk(game, 'description'), game.description)}</p>
        ${genres(game)}
        ${controlsList(game, 'controls controls-lg')}
        <div class="spotlight-meta">${platformBadges(game)}<span class="tech">${game.tech.map(esc).join(' · ')}</span></div>
        <div class="spotlight-actions">
          <a class="btn btn-primary btn-lg" href="${esc(game.playUrl)}"${extLinkAttrs(game.playUrl)}>${icon('play', 16)} ${span('featured.play', title)}</a>
          ${game.sourceUrl ? `<a class="btn btn-ghost" href="${esc(game.sourceUrl)}" target="_blank" rel="noopener noreferrer">${icon('code', 16)} ${span('featured.source')}</a>` : ''}
        </div>
      </div>
    </article>
  </div>
</section>`;
}

const STACK: Array<[string, string]> = [
  ['TypeScript', 'typescript'],
  ['Three.js / WebGL', 'three'],
  ['Canvas 2D', 'canvas'],
  ['Web Audio', 'audio'],
  ['Vite', 'vite'],
];

export function About(): string {
  return `
<section class="section about" id="about" aria-labelledby="about-title">
  <div class="container">
    ${MoonRule()}
    <div class="about-grid">
      <div class="about-copy">
        <p class="kicker"${ti('about.kicker')}>${tr('about.kicker')}</p>
        <h2 class="section-title" id="about-title"${ti('about.title')}>${tr('about.title')}</h2>
        <p class="about-lead"${ti('about.lead')}>${tr('about.lead')}</p>
        <p${ti('about.body')}>${tr('about.body')}</p>
        <div class="about-actions">
          <a class="btn btn-primary" href="${SITE.githubProfile}" target="_blank" rel="noopener noreferrer">${icon('github', 16)} ${span('about.github')}</a>
          <a class="btn btn-ghost" href="${SITE.repository}" target="_blank" rel="noopener noreferrer">${icon('code', 16)} ${span('about.source')}</a>
        </div>
      </div>
      <ol class="about-stack" aria-label="${tr('about.stackLabel')}"${ta({ 'aria-label': 'about.stackLabel' })}>
        ${STACK.map(([name, key]) => `<li><strong>${name}</strong><em${ti(`about.stack.${key}`)}>${tr(`about.stack.${key}`)}</em></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>`;
}

export function Footer(buildYear: number): string {
  return `
<footer class="footer">
  <div class="footer-horizon" aria-hidden="true"></div>
  <div class="container footer-inner">
    <div class="footer-brand">
      ${Logo(36, 'footer')}
      <div><strong>${SITE.name}</strong><p${ti('footer.tagline')}>${tr('footer.tagline')}</p></div>
    </div>
    <ul class="footer-links">
      <li><a href="${SITE.githubProfile}"${extLinkAttrs(SITE.githubProfile)}>${icon('github', 15)} ${span('footer.github')}</a></li>
      <li><a href="${SITE.repository}"${extLinkAttrs(SITE.repository)}>${icon('code', 15)} ${span('footer.repo')}</a></li>
      <li><a href="#home" class="back-top">${icon('arrowUp', 15)} ${span('footer.top')}</a></li>
    </ul>
    <p class="footer-copy">© <span data-year>${buildYear}</span> ${span('footer.copy')}</p>
  </div>
</footer>`;
}
