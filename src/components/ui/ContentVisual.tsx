export interface VisualAsset {
  src: string;
  alt: string;
}

/**
 * Strict 1-to-1 global image ownership for dedicated sub-page heroes.
 * None of these 9 assets are used on the homepage or on any other route,
 * guaranteeing zero repeated images across the entire site.
 */
const EXCLUSIVE_PAGE_HERO_IMAGES: Readonly<Record<string, VisualAsset>> = {
  '/features/employee-self-service': {
    src: '/images/employee-mobile-app.jpg',
    alt: 'Smiling employee using a smartphone for self-service HR tasks at a desk',
  },
  '/features/employee-management': {
    src: '/images/employee-office-checkin.jpg',
    alt: 'Employee reviewing attendance and profile updates inside a modern office',
  },
  '/features/payslips': {
    src: '/images/payroll-calculations.jpg',
    alt: 'HR specialist reviewing payslip calculations with a calculator and notebook',
  },
  '/features/shift-management': {
    src: '/images/office-workspace-sunlit.jpg',
    alt: 'Sunlit modern office workstations organized for team shifts',
  },
  '/features/reporting': {
    src: '/images/analytics-dashboard.jpg',
    alt: 'High-contrast analytics dashboard displaying workforce metrics and trends',
  },
  '/solutions/managers': {
    src: '/images/financial-charts-screen.jpg',
    alt: 'Laptop screen displaying team utilization and workforce trend charts',
  },
  '/solutions/hr-teams': {
    src: '/images/support-headset-faq.jpg',
    alt: 'HR and employee support team assisting staff in the workplace',
  },
  '/resources/how-it-works': {
    src: '/images/team-rollout-meeting.jpg',
    alt: 'Team collaborating with laptops around a table during HRMS onboarding',
  },
  '/resources/faqs': {
    src: '/images/support-helpdesk-team.jpg',
    alt: 'Friendly support specialist wearing a headset ready to assist HRMS users',
  },
};

export function getExclusivePageHero(routePath: string): VisualAsset | null {
  return EXCLUSIVE_PAGE_HERO_IMAGES[routePath] ?? null;
}
