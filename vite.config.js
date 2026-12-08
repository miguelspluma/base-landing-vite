import { defineConfig } from 'vite';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

export default defineConfig({
  build: {
    outDir: 'dist',
    manifest: true,
    rollupOptions: {
      input: 'src/main.js',
    },
  },
  css: {

    devSourcemap: true,

    preprocessorOptions: {
      scss: {
        loadPaths: ['./src/sass']
      }
    }
  },
  plugins: [
    ViteImageOptimizer({
      jpg: { quality: 75, mozjpeg: true },
      jpeg: { quality: 75, mozjpeg: true },
      png: { quality: 75 },
      webp: { quality: 75 },
      avif: { quality: 55 },
    }),
  ],
});
