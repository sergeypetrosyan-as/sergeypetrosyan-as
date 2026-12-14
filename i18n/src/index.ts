/**
 * Entry point for pages and games. Typical game boot:
 *
 *   import { setupI18n, scoped } from '../../../i18n/src';
 *   await setupI18n({ ns: 'unfall', files: import.meta.glob('../../../i18n/locales/unfall/*.json') });
 *   const t = scoped('unfall');
 *
 * `setupI18n` registers the shared `common` namespace and the page's own one, loads English
 * plus the visitor's language, sets <html lang dir>, binds every `data-i18n*` element already
 * in the page, translates the "← Arcade" link and (optionally) mounts the floating switcher.
 */
import { applyI18n, bindAttr, bindText } from './dom';
import { addNamespace, initI18n } from './runtime';
import type { NamespaceLoaders } from './runtime';
import { mountFloatingSwitcher } from './switcher';
import type { SwitcherOptions } from './switcher';
export { canvasFont } from './typography';

export * from './runtime';
export * from './dom';
export * from './switcher';

const COMMON = import.meta.glob('../locales/common/*.json');

export interface SetupOptions {
  /** The page's own namespace (e.g. 'unfall', 'hub', 'catalog'). Becomes the default for t(). */
  ns: string;
  files: NamespaceLoaders;
  /** Extra namespaces (e.g. the frontier catalog titles). */
  extra?: Record<string, NamespaceLoaders>;
  /** 'floating' (default) pins a compact switcher to the top corner; 'none' leaves placement to the page. */
  switcher?: 'floating' | 'none';
  switcherOptions?: SwitcherOptions & { top?: string; side?: 'end' | 'start' };
}

export async function setupI18n(o: SetupOptions): Promise<void> {
  addNamespace('common', COMMON);
  for (const [ns, files] of Object.entries(o.extra ?? {})) addNamespace(ns, files);
  await initI18n({ namespaces: { [o.ns]: o.files }, defaultNamespace: o.ns });
  applyI18n(document);
  const back = document.getElementById('arcade-back');
  if (back) {
    bindText(back, 'common:nav.arcadeShort');
    bindAttr(back, 'aria-label', 'common:nav.backToArcade');
  }
  if ((o.switcher ?? 'floating') === 'floating') mountFloatingSwitcher(o.switcherOptions);
}
