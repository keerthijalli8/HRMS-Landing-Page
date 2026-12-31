import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  if (mode === 'production') {
    const hrmsAppUrl = env.VITE_HRMS_APP_URL?.trim() || '';
    if (!hrmsAppUrl) {
      throw new Error('VITE_HRMS_APP_URL is required for production builds. Set it to the actual HRMS application base URL.');
    }
    if (!/^https?:\/\/(?:[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?|\[[0-9a-fA-F:.]+\])(?::\d{1,5})?(?:\/[^\s?#]*)?$/i.test(hrmsAppUrl)) {
      throw new Error('VITE_HRMS_APP_URL must be a valid absolute HTTP(S) HRMS application base URL without credentials, query parameters, or a fragment.');
    }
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
