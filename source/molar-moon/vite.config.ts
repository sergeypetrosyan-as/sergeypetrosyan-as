import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves this repository straight from `main`, so the production
// bundle is written to `<repo>/games/molar-moon/` and committed. A relative
// base keeps every asset URL valid under the repository subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: '../../games/molar-moon',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1400,
  },
  // The shared i18n runtime and locale files live outside this package.
  server: { port: 5260, strictPort: true, fs: { allow: ['.', '../../i18n'] } },
});
