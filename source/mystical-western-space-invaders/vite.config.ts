import { defineConfig } from 'vite';

// GitHub Pages serves this repository from `main` / root, so the production
// bundle is written to `<repo>/games/mystical-western-space-invaders/` and committed
// (same model as every game). The self-hosted OFL fonts live in `public/fonts/` and are
// copied verbatim to `fonts/` next to the built index.html. The page imports the shared
// i18n runtime and resources from `<repo>/i18n/`, so the dev server may read that folder too.
export default defineConfig({
  base: './',
  build: { outDir: '../../games/mystical-western-space-invaders', emptyOutDir: true, target: 'es2020', assetsInlineLimit: 0 },
  server: { port: 5511, strictPort: true, fs: { allow: ['.', '../../i18n'] } },
});
