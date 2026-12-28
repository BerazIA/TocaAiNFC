import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// A base relativa permite publicar a prévia em subpasta, como no GitHub Pages,
// sem quebrar os arquivos do site.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    open: false,
  },
});
