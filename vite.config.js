import editorial from './pages.js';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), editorial()],
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js' },
});
