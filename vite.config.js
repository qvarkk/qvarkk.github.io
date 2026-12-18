import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — относительные пути к ассетам, чтобы сборка работала
// и на qvarkk.github.io, и в подпапке GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
});
