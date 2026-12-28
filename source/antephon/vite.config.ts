import { defineConfig } from 'vite';

// GitHub Pages serves this repository straight from `main`, so the production
// bundle is written to `<repo>/games/antephon/`. A relative base keeps every
// asset URL valid under the repository subpath.
export default defineConfig({
  base: './',
  build: {
    outDir: '../../games/antephon',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1400,
  },
  worker: { format: 'es' },
  server: { port: 5270, strictPort: true },
});
