import { CalendarCheck2, MapPin, ScanFace, ShieldCheck, Wallet } from 'lucide-react';
import type { FeatureTab } from '../types/landing';

export const INDUSTRIES = [
  'IT Services',
  'Manufacturing',
  'Logistics & Field Ops',
  'Healthcare Clinics',
  'Retail Chains',
  'FinTech Teams',
];

export const FEATURE_TABS: FeatureTab[] = [
  {
    id: 'attendance',
    label: 'Face Attendance',
    shortLabel: 'Face ID',
    badge: 'Face Attendance',
    title: 'Use face verification in employee attendance workflows.',
    description:
      'Employees can check in through supported browser, mobile, or kiosk workflows. The attendance experience includes face verification and liveness checks.',
    highlights: [
      'Face verification and liveness checks during attendance check-in',
      'Attendance history and related shift context',
      'HR review tools for attendance records',
    ],
    icon: ScanFace,
  },
  {
    id: 'gps',
    label: 'GPS & Shifts',
    shortLabel: 'GPS & Shifts',
    badge: 'Location and Shifts',
    title: 'Organize location-based attendance and shift schedules.',
    description:
      'Set location zones for branches or work sites, organize shift rosters, and review attendance context across teams.',
    highlights: [
      'Location boundaries for branches or client sites',
      'Shift rosters and company holiday calendars',
      'Attendance views for team and location context',
    ],
    icon: MapPin,
  },
  {
    id: 'leave',
    label: 'Leave & Approvals',
    shortLabel: 'Leaves',
    badge: 'Leave Workflows',
    title: 'Review leave requests in a clear workflow.',
    description:
      'Employees can view leave information and submit requests. Team Leads, Managers, and HR can review requests according to the organization’s process.',
    highlights: [
      'Leave policies and balance information',
      'Team calendar context for managers',
      'Approval steps for the relevant customer-facing roles',
    ],
    icon: CalendarCheck2,
  },
  {
    id: 'payroll',
    label: 'Payroll & Payslips',
    shortLabel: 'Payroll',
    badge: 'Payroll Workflows',
    title: 'Connect payroll workflows with workforce records.',
    description:
      'Use attendance, leave, and salary information in payroll workflows. Review payslips and related tax documents through the available employee and HR workspaces.',
    highlights: [
      'Attendance and leave details for payroll review',
      'PDF payslip downloads and tax document information',
      'Salary details organized for payroll workflows',
    ],
    icon: Wallet,
  },
  {
    id: 'admin',
    label: 'IT & Admin Control',
    shortLabel: 'IT & Admin',
    badge: 'IT and Administration',
    title: 'Manage access and IT assets in the HRMS workspace.',
    description:
      'Review organization settings, role permissions, user accounts, IT asset allocations, and available activity records.',
    highlights: [
      'Role-based permission and account management',
      'IT asset allocation and organization settings',
      'Activity records available for administrator review',
    ],
    icon: ShieldCheck,
  },
];
