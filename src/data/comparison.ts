import type { ComparisonRow } from '../types/landing';

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: 'Attendance verification',
    legacy: 'Shared PINs, cards & buddy punching',
    technomold: '1:1 face liveness + GPS geofencing',
  },
  {
    capability: 'Hardware & setup cost',
    legacy: 'Expensive wall terminals & wiring',
    technomold: 'Any laptop, tablet, or mobile browser',
  },
  {
    capability: 'Payroll & LOP accuracy',
    legacy: 'Manual Excel exports & late fixes',
    technomold: 'Attendance and pay information for payroll and payslip workflows',
  },
  {
    capability: 'Leave & approval routing',
    legacy: 'Scattered emails & WhatsApp pings',
    technomold: 'Live multi-level workflow & team calendar',
  },
  {
    capability: 'Role-specific access',
    legacy: 'One cluttered admin sheet for all',
    technomold: '6 clean, permission-isolated role portals',
  },
];

/**
 * Mirrors the seeded subscription catalog in backend/app/db/seed.py
 * (Starter, Professional, Enterprise).
 */
