/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_HRMS_APP_URL?: string;
  readonly VITE_DEMO_VIDEO_URL?: string;
  readonly VITE_DEMO_VIDEO_POSTER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
