import { defineConfig } from 'vite';

// GitHub Pages serves this repository straight from `main`, so the production
// bundle is written to `<repo>/games/brimstone-caucus/` and committed. A relative
// base keeps every asset URL valid under the repository subpath.
export default defineConfig({
  base: './',
  build: {
    outDir: '../../games/brimstone-caucus',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1400,
  },
  // The shared i18n runtime and locale files live outside this package.
  server: { port: 5240, strictPort: true, fs: { allow: ['.', '../../i18n'] } },
});
