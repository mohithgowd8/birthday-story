import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: 'localhost',
    port: 5000,
    strictPort: true,
  },
  preview: {
    host: 'localhost',
    port: 5000,
  }
});
