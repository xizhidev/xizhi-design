import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: ['./src/styles.css', './src/blocknote.css', './src/terminal.css'].map((path) => fileURLToPath(new URL(path, import.meta.url))),
      output: { assetFileNames: '[name][extname]' },
    },
  },
});
