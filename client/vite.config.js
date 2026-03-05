import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Proxy /api/* requests to the Express backend
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        // Increase timeout for long AI calls (75s max per call)
        timeout: 90000
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // The app is a single large component — increase chunk warning limit
    chunkSizeWarningLimit: 600
  }
});
