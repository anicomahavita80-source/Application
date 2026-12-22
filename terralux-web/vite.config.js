import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    isolate: false,
    include: ['src/test/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
  },
  server: {
    proxy: {
      '/v1': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/location': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/parcel': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/plants': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
});
