import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  if (mode === 'production' && !env.VITE_HRMS_APP_URL?.trim()) {
    throw new Error('VITE_HRMS_APP_URL is required for production builds. Set it to your HRMS application origin.');
  }

  return {
    plugins: [react()],
    server: {
      port: 5175,
      proxy: {
        '/api': 'http://localhost:5176',
      },
    },
  };
});
