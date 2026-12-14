import './styles/cover.css';
import './styles/shell.css';
import { CONCEPTS } from '../concepts.mjs';
import { runShell } from './core/shell';
import type { Factory, Meta } from './core/types';
import { setupI18n, t, tn } from '../../../i18n/src';
import type { NamespaceLoaders } from '../../../i18n/src';

const id = document.documentElement.dataset.game ?? '';
const concept = CONCEPTS.find((c: { id: string }) => c.id === id);
const games = import.meta.glob<{ default: Factory }>('./games/*.ts');
const metas = import.meta.glob<{ default: Meta }>('./meta/*.mjs');
// Shared titles/shell strings, and every game's own strings (only this game's files are fetched).
const FRONTIER = import.meta.glob('../../../i18n/locales/frontier/*.json');
const PER_GAME = import.meta.glob('../../../i18n/locales/frontier/*/*.json');
const own: NamespaceLoaders = Object.fromEntries(Object.entries(PER_GAME).filter(([p]) => p.includes(`/frontier/${id}/`)));

async function main(): Promise<void> {
  const app = document.getElementById('app')!;
  const loadGame = games[`./games/${id}.ts`];
  const loadMeta = metas[`./meta/${id}.mjs`];
  await setupI18n({ ns: `frontier/${id}`, files: own, extra: { frontier: FRONTIER }, switcher: 'none' });
  if (!concept || !loadGame || !loadMeta) {
    const a = document.createElement('a');
    a.href = '../../frontier/';
    a.append(tn('common:nav.backToCatalog'));
    const h1 = document.createElement('h1');
    h1.append(tn('frontier:shell.notDrawn'));
    const box = document.createElement('div');
    box.style.cssText = 'padding:24px;text-align:center';
    box.append(h1, a);
    app.replaceChildren(box);
    document.title = t('frontier:shell.notDrawn');
    return;
  }
  const meta = (await loadMeta()).default;
  runShell({
    id,
    title: concept.title,
    line: concept.line,
    meta,
    load: loadGame,
    catalogUrl: '../../frontier/',
    coverUrl: `../../frontier/covers/${id}.svg`,
    category: concept.category,
  });
}
void main();
