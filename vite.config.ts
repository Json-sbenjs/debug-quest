import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run dev`          -> serveur local avec rechargement à chaud
// `npm run dev:test`     -> pareil, avec la « PARTIE DE TEST » au menu titre
// `npm run build`        -> dossier dist/ classique
// `npm run build:single` -> dist-single/index.html : un seul fichier, jouable hors-ligne
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [viteSingleFile()] : [],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096,
    chunkSizeWarningLimit: 2000,
  },
  server: { port: 5173 },
}));
