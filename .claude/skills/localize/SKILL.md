---
name: localize
description: Add, change or translate user-visible text in any game, the hub, the catalog or the README across all 15 languages. Use when adding UI text or a language key, fixing a translation, or when the i18n validator reports missing keys, placeholders, plurals or hardcoded strings.
argument-hint: "[namespace]"
---

# Localize text

Languages: hy, ru, en (source), es, fr, de, pt, it, tr, zh-CN, ja, ko, ar, hi, uk. The API, JSON format, plural categories and punctuation rules per language are in `i18n/README.md`; read its "Using it in a game", "Resource format" and "Translation style" sections.

## Steps

1. **Read the context** for the namespace: `i18n/glossary/<ns>.md`, `i18n/locales/<ns>/_context.md` if present, and the neighbouring keys. They fix terms, form of address and length limits.
2. **Find where English comes from.** For most namespaces it is `en.json`. Exceptions, where `en.json` is overwritten:
   - `hub` → `games.*`: `site/src/data/games.ts`
   - `frontier` → `concepts`, `categories`: `source/frontier-games/concepts.mjs`; `originals`: `docs/arcade-90/starting-roster.json`
   - `frontier/<id>` → `how`, `controls`: `source/frontier-games/src/meta/<id>.mjs`

   For the frontier ones, run `node i18n/scripts/sync-frontier.mjs` after the change.
3. **Wire it up** with a semantic camelCase key: `t()` for text redrawn every frame, `bindText`, `tn` or `data-i18n` for text built once. Never compare displayed text in game logic.
4. **Write all 15 files**, with keys in the order of `en.json`. Translate from the meaning and the place it appears in, not word by word. With one or two keys, edit the files directly. With many, write a script outside the repository that inserts your translations and keeps 2-space indentation and a final newline.
5. **Validate**: `node i18n/scripts/validate.mjs --ns <ns>`. Zero errors. Look at new warnings too: "identical to English" usually means a missed translation, "unused key" a leftover or a missing `dynamic` prefix.
6. **Look at it** in German or Russian (length), Arabic (direction) and Japanese or Hindi (glyphs), at 390 px wide if it is interface text.

For a large batch, have the `localization-reviewer` agent check the languages afterwards. State plainly that translations were not checked by native speakers.

If the text ships in a bundle, the bundle now needs `/rebuild`.
