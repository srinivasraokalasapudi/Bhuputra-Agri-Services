import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  // Relative paths, so the site works under any GitHub repository name
  base: './',
  plugins: [react(), tailwindcss()],
});
