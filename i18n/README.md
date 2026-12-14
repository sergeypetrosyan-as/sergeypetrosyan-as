# i18n — localization for the MYSTICAL WESTERN ARCADE

Every page in this repository (the hub, the Observatory Catalog, the 90 frontier games and the
twelve large games) speaks fifteen languages through one small, dependency-free runtime.

| Code | Language | | Code | Language | | Code | Language |
|---|---|---|---|---|---|---|---|
| `hy` | Հայերեն (primary) | | `de` | Deutsch | | `ja` | 日本語 |
| `ru` | Русский (primary) | | `pt` | Português | | `ko` | 한국어 |
| `en` | English (primary, fallback) | | `it` | Italiano | | `ar` | العربية (RTL) |
| `es` | Español | | `tr` | Türkçe | | `hi` | हिन्दी |
| `fr` | Français | | `zh-CN` | 简体中文 | | `uk` | Українська |

## Layout

```
i18n/
  locales.mjs              the 15 locales: codes, native names, direction (single source of truth)
  flags.mjs                flag marks used by the switcher and the README selector
  src/runtime.ts           t(), plurals, interpolation, Intl formatting, detection, persistence
  src/dom.ts               live bindings: data-i18n attributes, tn(), bindText(), bindAttr()
  src/switcher.ts          the accessible language switcher (pill / compact / floating)
  src/typography.ts        per-script typography (letter-spacing, line-height, fallbacks)
  src/index.ts             setupI18n(): one call per page
  locales/<ns>/<code>.json translation resources, one folder per namespace
  glossary/                do-not-translate terms and one terminology table per game
  namespaces.json          which page owns which namespace (used by the validator)
  scripts/validate.mjs     the validator (CI)
  scripts/sync-frontier.mjs keeps frontier English in step with concepts.mjs / meta
```

Namespaces: `common` (shared buttons and navigation), `hub`, `frontier` (catalog, shell and the
90 titles), `frontier/<game-id>` (each small game), and one per large game (`unfall`, `tidewrit`, …).

## Behaviour

- **Choice order:** `?lang=xx` in the URL → `localStorage["mw:lang"]` (shared by every page, so the
  choice follows the visitor from the hub into any game) → the browser's languages → English.
- **Fallback:** English is always loaded; a key missing in the active language shows English and
  is recorded in `window.__i18n.missing`. A key missing in English shows the key and warns.
- **Switching** never reloads: files for the new language are fetched (one lazy chunk per
  namespace and language), `<html lang dir>` is updated, and every live binding re-translates.
  Game state is untouched.
- **RTL:** Arabic sets `dir="rtl"` on `<html>`. Use logical CSS (`inset-inline-start`,
  `margin-inline-end`, `text-align: start`) for layout that should mirror. Do not mirror game
  worlds, canvases, timelines or controls whose direction is physical (a left arrow key still
  moves left).
- **Typography:** the games ship Latin-only webfont subsets; other scripts fall back per glyph to
  system fonts. `typography.ts` removes letter-spacing/uppercase for Arabic, Hindi and CJK and
  raises line-height for Arabic, Armenian and Hindi. For canvas text use
  `canvasFont('700 20px "Zilla Slab"')` to append a script-appropriate fallback stack.

## Using it in a game

```ts
// main.ts — before building any UI (inside the async boot: build targets es2020, no top-level await)
import { setupI18n, scoped } from '../../../i18n/src';
const t = scoped('unfall');
async function boot() {
  await setupI18n({ ns: 'unfall', files: import.meta.glob('../../../i18n/locales/unfall/*.json') });
  // …build the game
}
```

```html
<!-- index.html: keep the English text (no-JS fallback and the source string) -->
<h2 data-i18n="pause.title">Paused</h2>
<button data-i18n="pause.resume" data-i18n-attr="aria-label:pause.resumeAria">Resume</button>
<p data-i18n-html="title.controls">Aim with the mouse… <kbd>Space</kbd> holds it.</p>
```

```ts
el.textContent = t('hud.lantern');                 // re-rendered every frame/update: plain t()
panel.append(tn('districts.title'));              // built once: a live text node
bindText(button, 'menu.continue');                // built once: live textContent
bindAttr(canvas, 'aria-label', 'a11y.view');      // live attribute
onLangChange(() => rebuildTooltips());            // anything composed from several keys
t('hud.lives', { count: 3 });                     // plural object, Intl.PluralRules
t('result.time', { time: formatClock(secs) });    // interpolation; numbers use locale digits
```

Never translate identifiers, save-game values, localStorage keys, enum values or URLs. If code
compares a displayed string to decide game logic, refactor it to compare an id first.

## Resource format

```json
{
  "pause": { "title": "Paused", "resume": "Resume" },
  "hud": { "lives": { "one": "{count} life", "other": "{count} lives" } },
  "tips": ["First tip", "Second tip"]
}
```

- Keys are stable, semantic, camelCase paths (`pause.resume`, not `button3`). Same structure in
  every language; key order follows `en.json`.
- `{name}` placeholders must appear in every translation (word order may change).
- Plural objects use the CLDR categories each language needs: `en de hy tr hi`: one/other ·
  `ru uk`: one/few/many/other · `es fr pt it`: one/many/other · `ar`: zero/one/two/few/many/other ·
  `zh-CN ja ko`: other. The validator enforces this.
- Markup only in keys used with `data-i18n-html`/`bindHtml`, and only `<b> <i> <kbd> <br> <a>`.

## Translation style

Write as a native game localizer would, not word for word: keep each game's tone (dry frontier
humour, noir, mystical), keep UI labels short, keep terminology identical across a game (see
`glossary/<ns>.md`). Game titles that are brands (UNFALL, TIDEWRIT, SKYHINGE, MYSTICAL WESTERN …) and
character/place names stay as they are; descriptive titles of the small games are translated.
Russian and Ukrainian use «» quotes, French uses « » with non-breaking spaces before `: ; ! ?`,
German „…“, Japanese 「」, Chinese “” and full-width punctuation, Arabic ، and ؟.

## Validation

```powershell
node i18n/scripts/validate.mjs            # all checks, exit 1 on errors
node i18n/scripts/validate.mjs --report   # also writes i18n/COVERAGE.md
node i18n/scripts/sync-frontier.mjs --check
```

The validator checks missing/extra/empty/duplicate keys, placeholder parity, plural categories,
unknown locale codes, strings left identical to English, unused keys, that every registered page
initializes the runtime and that every frontier game has a namespace, and that hardcoded
user-facing strings in game code do not grow past `hardcoded-baseline.json`. It runs in CI
(`.github/workflows/i18n.yml`).
