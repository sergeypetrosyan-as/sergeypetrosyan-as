import { defineConfig } from 'vite';

// GitHub Pages serves this repository straight from `main`, so the production
// bundle is written to `<repo>/games/cancer-cure-3d/` and committed. A relative
// base keeps every asset URL valid under the repository subpath.
export default defineConfig({
  base: './',
  build: {
    outDir: '../../games/cancer-cure-3d',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1400,
  },
  // The shared i18n runtime and locale files live outside this package.
  server: { port: 5250, strictPort: true, fs: { allow: ['.', '../../i18n'] } },
});
