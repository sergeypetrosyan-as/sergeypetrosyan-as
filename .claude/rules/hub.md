---
paths:
  - "site/**"
---

# Hub

Vanilla TypeScript, pre-rendered at build time. `site/README.md` explains the design.

- `src/data/games.ts` is the only place game metadata lives: cards, structured data, the sitemap and `games.*` in `i18n/locales/hub/en.json` all come from it. The dev server and the build both rewrite that section of `en.json`, so change the English in `games.ts` and the other 14 languages by hand.
- Components in `src/components/` are pure functions that return HTML strings. They run in Node, so no `window` or `document`; escape text with the helpers in `src/lib/`. Behaviour goes in `src/lib/` and must be an enhancement: the page works without JavaScript.
- The build fails on a playable game without an `index.html` or with missing artwork. Build the game and its card first.
- The number of games is written out in words in `site/index.html` (three times) and `src/data/site.ts`.
- `npm run build` writes to the repository root and also copies `site/public/` over it. Edit `robots.txt`, `404.html` and the favicon in `site/public/`.
