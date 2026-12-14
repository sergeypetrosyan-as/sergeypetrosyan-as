import type { Game, GameControl } from '../types/game';
import { isPlayable } from '../types/game';
import { esc, extLinkAttrs, icon, join } from '../lib/html';
import { gameText, span, ta, tr } from '../i18n';

/** Keys of a game's registry text in the hub namespace (generated into en.json by the build). */
export const gk = (game: Game, path: string): string => `games.${game.id}.${path}`;

export function controlsList(game: Game, cls = 'controls'): string {
  const controls: GameControl[] | undefined = game.controls;
  if (!controls?.length) return '';
  return `<ul class="${cls}" aria-label="${tr('card.controls')}"${ta({ 'aria-label': 'card.controls' })}>${controls
    .map((c, i) => `<li>${c.keys.map((k, j) => `<kbd>${gameText(gk(game, `controls.${i}.keys.${j}`), k)}</kbd>`).join('')}${gameText(gk(game, `controls.${i}.action`), c.action)}</li>`)
    .join('')}</ul>`;
}

export function platformBadges(game: Game): string {
  return `<span class="platforms">${game.platforms
    .map((p) => {
      const key = p === 'desktop' ? 'card.desktop' : 'card.mobile';
      return `<span class="platform" title="${tr(key)}"${ta({ title: key })}>${icon(p === 'desktop' ? 'monitor' : 'phone', 14)}${span(key)}</span>`;
    })
    .join('')}</span>`;
}

export const genres = (game: Game): string =>
  `<p class="card-genres">${game.genre.map((g, i) => gameText(gk(game, `genre.${i}`), g)).join('')}</p>`;

export const gameAlt = (game: Game): string => `alt="${esc(game.thumbnailAlt)}"${ta({ alt: gk(game, 'alt') })}`;

/**
 * A game as a tarot card: the illustrated card (still; its animated loop plays
 * on hover or focus) beside the title, description, controls and actions.
 */
export function GameCard(game: Game, index: number): string {
  const playable = isPlayable(game);
  const titleId = `game-${game.id}-title`;
  const title = { title: game.title };
  const art = `<img class="card-art" src="${esc(game.thumbnail)}" ${gameAlt(game)} width="360" height="600" loading="lazy" decoding="async"${
    game.previewGif ? ` data-preview="${esc(game.previewGif)}"` : ''
  } />`;

  return `
<article class="game-card${playable ? '' : ' is-soon'}" aria-labelledby="${titleId}" style="--i:${index}">
  ${
    playable
      ? `<a class="card-media" href="${esc(game.playUrl)}"${extLinkAttrs(game.playUrl)} tabindex="-1" aria-hidden="true">${art}</a>`
      : `<div class="card-media">${art}</div>`
  }
  <div class="card-body">
    ${genres(game)}
    <h3 class="card-title" id="${titleId}">${esc(game.title)}</h3>
    <p class="card-tagline">${gameText(gk(game, 'tagline'), game.tagline)}</p>
    <p class="card-desc">${gameText(gk(game, 'description'), game.description)}</p>
    ${controlsList(game)}
    <div class="card-footer">
      ${platformBadges(game)}
      <div class="card-actions">
        ${join(
          game.sourceUrl &&
            `<a class="btn btn-icon" href="${esc(game.sourceUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${tr('card.sourceAria', title)}"${ta({ 'aria-label': 'card.sourceAria' }, title)}>${icon('code', 18)}</a>`,
          playable
            ? `<a class="btn btn-primary btn-play" href="${esc(game.playUrl)}"${extLinkAttrs(game.playUrl)} aria-label="${tr('card.playAria', title)}"${ta({ 'aria-label': 'card.playAria' }, title)}>${icon('play', 14)} ${span('card.play')}</a>`
            : `<span class="btn btn-disabled" aria-disabled="true">${span('card.soon')}</span>`,
        )}
      </div>
    </div>
  </div>
</article>`;
}

/** The back of an undrawn card: where the next game will go — not a game. */
export function NextSlotCard(index: number): string {
  return `
<article class="game-card next-slot" aria-labelledby="next-slot-title" style="--i:${index}">
  <div class="card-back" aria-hidden="true"><span></span></div>
  <div class="card-body">
    <h3 class="card-title" id="next-slot-title">${span('card.nextTitle')}</h3>
    <p class="card-desc">${span('card.nextDesc')}</p>
  </div>
</article>`;
}
