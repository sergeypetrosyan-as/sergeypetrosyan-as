import '@fontsource-variable/fraunces';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '../styles/ui.css';

import type { GameApi } from '../game/api.ts';
import { createBook } from './book.ts';
import { createContext } from './context.ts';
import { createDialogue } from './dialogue.ts';
import { bindSfx, isTyping } from './dom.ts';
import { createHud } from './hud.ts';
import { createMenus } from './menus.ts';

/**
 * Builds the whole interface under `#ui` and wires it to the game facade.
 * The UI owns Tab / M / J / L / Esc, digits inside a conversation, and held Space during cinematics.
 */
export function createUi(api: GameApi): void {
  const root = document.getElementById('ui');
  if (!root) throw new Error('#ui root is missing from index.html');
  root.classList.add('tw-ui');
  root.dataset.mode = api.mode;
  bindSfx((name) => api.audio.sfx(name));

  // One place decides whether "a panel is open", so the game is told exactly once per change.
  let uiOpen = false;
  let queued = false;
  const syncOpen = (): void => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      const now = book.open || context.open || dialogue.open;
      root.classList.toggle('has-panel', now);
      if (now === uiOpen) return;
      uiOpen = now;
      api.setUiOpen(now);
    });
  };

  createHud(api, root);
  const dialogue = createDialogue(api, root, syncOpen);
  const context = createContext(api, root, syncOpen);
  const book = createBook(api, root, syncOpen);
  const menus = createMenus(api, root);

  api.events.on('mode', ({ mode }) => {
    root.dataset.mode = mode;
    if (mode !== 'playing') {
      book.close();
      context.close();
    }
  });
  // A conversation that leads to a counter: the book never sits on top of either.
  api.events.on('context', ({ panel }) => {
    if (panel) book.close();
  });
  api.events.on('dialogue', ({ view }) => {
    if (view) book.close();
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const mode = api.mode;
    if (e.key === 'Escape') {
      if (isTyping()) (document.activeElement as HTMLElement).blur();
      else if (dialogue.key(e)) e.preventDefault();
      else if (context.open) context.close();
      else if (book.open) book.close();
      else if (menus.escape()) e.preventDefault();
      else if (mode === 'playing') api.pause(true);
      return;
    }
    if (mode !== 'playing' && mode !== 'paused') return;
    if (isTyping()) return;
    if (dialogue.open) {
      if (dialogue.key(e)) e.preventDefault();
      if (e.key === 'Tab') e.preventDefault();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (mode === 'playing' && !context.open && !e.repeat) book.toggle();
      return;
    }
    if (mode !== 'playing' || context.open || e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === 'm') book.toggle('map');
    else if (k === 'j') book.toggle('journal');
    else if (k === 'l') book.toggle('ledger');
  });
}
