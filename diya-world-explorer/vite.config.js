import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages: if deploying to https://<user>.github.io/<repo>/ set base to '/<repo>/'.
// For a user/organization page (diyavictor.github.io) keep base '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { target: 'es2020', sourcemap: false },
});
