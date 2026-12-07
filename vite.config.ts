import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  worker: { format: 'es' },
  build: {
    rollupOptions: {
      input: ['./src/styles.css', './src/blocknote.css', './src/terminal.css', './src/code-editor-workers.js'].map((path) => fileURLToPath(new URL(path, import.meta.url))),
      preserveEntrySignatures: 'strict',
      output: { assetFileNames: '[name][extname]', entryFileNames: '[name].js' },
    },
  },
});
