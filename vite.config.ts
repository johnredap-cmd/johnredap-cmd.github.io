import { defineConfig } from 'vite';

export default defineConfig({
  // User site on github.io, served from the domain root.
  base: '/',
  build: {
    target: 'es2022',
    assetsDir: 'assets',
    cssMinify: true,
  },
});
