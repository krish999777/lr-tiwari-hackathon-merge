import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/auth': 'http://localhost:5005',
      '/patient': 'http://localhost:5005',
      '/doctor': 'http://localhost:5005',
      '/hospitals': 'http://localhost:5005',
      '/predict': 'http://localhost:5005',
      '/chat': 'http://localhost:5005',
      '/sync': 'http://localhost:5005',
    },
  },
});
