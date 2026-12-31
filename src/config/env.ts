export const ENV = {
  /** Optional public API origin; leave empty to use the same-origin /api proxy. */
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '',
  /** Base URL of the main Technomold HRMS application (configure via VITE_HRMS_APP_URL). */
  hrmsAppUrl: (import.meta.env.VITE_HRMS_APP_URL as string | undefined)?.trim() || '',
  /** Optional product demo video URL (configure via VITE_DEMO_VIDEO_URL) */
  demoVideoUrl: (import.meta.env.VITE_DEMO_VIDEO_URL as string | undefined)?.trim() || '',
  /** Optional custom poster/thumbnail image URL for the demo video */
  demoVideoPosterUrl:
    (import.meta.env.VITE_DEMO_VIDEO_POSTER_URL as string | undefined)?.trim() || '',
  supportEmail: 'support@technomold.in',
  salesEmail: 'sales@technomold.in',
  companyName: 'Technomold IT Solutions Pvt Ltd',
  productName: 'Technomold HRMS',
} as const;

export const getLoginUrl = (): string | null => {
  if (!ENV.hrmsAppUrl) return null;
  try {
    const url = new URL(ENV.hrmsAppUrl);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) return null;
    url.pathname = `${url.pathname.replace(/\/+$/, '')}/login`;
    return url.toString();
  } catch {
    return null;
  }
};
