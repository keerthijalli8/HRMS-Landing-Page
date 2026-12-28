import { Building2, Laptop, MonitorCheck, UserCheck, UserPlus, Users } from 'lucide-react';
import type { RolePortal } from '../types/landing';

export const ROLE_PORTALS: RolePortal[] = [
  {
    id: 'admin',
    name: 'Organization Admin',
    shortName: 'Org Admin',
    routeHint: '/admin',
    tagline: 'Head office governance & branding',
    description:
      'Configure departments, hierarchy trees, HR policies, company branding, license keys, announcements, workflows, and executive reports.',
    capabilities: [
      'Department hierarchy & workflow rules',
      'Company branding & logo customization',
      'License management & invoice history',
      'Role permissions & org-wide KPIs',
    ],
    accentBg: 'bg-sky-50 dark:bg-sky-950/50',
    accentText: 'text-sky-700 dark:text-sky-300',
    icon: Building2,
  },
  {
    id: 'it-admin',
    name: 'IT Admin',
    shortName: 'IT Admin',
    routeHint: '/it-admin',
    tagline: 'Assets, access & system health',
    description:
      'Track hardware and software inventory, allocate employee laptops, run IT helpdesk queues, monitor database status, and audit access logs.',
    capabilities: [
      'Hardware & software asset allocation',
      'User accounts & access management',
      'Helpdesk ticketing & network status',
      'Document storage & security activity',
    ],
    accentBg: 'bg-indigo-50 dark:bg-indigo-950/50',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    icon: Laptop,
  },
  {
    id: 'hr',
    name: 'HR',
    shortName: 'HR',
    routeHint: '/hr',
    tagline: 'People ops from hire to payroll',
    description:
      'Run onboarding, candidate upload portals, shifts & rosters, attendance audits, leave approvals, LOP reviews, benefits, and monthly payroll.',
    capabilities: [
      'Onboarding & candidate document portal',
      'Face audit console & shift rosters',
      'Leave, LOP, benefits & payroll runs',
      'Employee records & compliance reports',
    ],
    accentBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    icon: UserPlus,
  },
  {
    id: 'manager',
    name: 'Manager',
    shortName: 'Manager',
    routeHint: '/manager',
    tagline: 'Team delivery & approvals at a glance',
    description:
      'Oversee team attendance, approve leaves, assign projects and tasks, run meetings, review performance appraisals, and track department payroll.',
    capabilities: [
      'Team attendance & shift supervision',
      'One-click leave & regularization queue',
      'Project, task & meeting management',
      'Performance reviews & team reports',
    ],
    accentBg: 'bg-amber-50 dark:bg-amber-950/50',
    accentText: 'text-amber-700 dark:text-amber-300',
    icon: Users,
  },
  {
    id: 'team-lead',
    name: 'Team Lead',
    shortName: 'Team Lead',
    routeHint: '/team-lead',
    tagline: 'Day-to-day execution & squad timesheets',
    description:
      'Coordinate squad tasks, inspect employee timesheets, manage regularization requests, check the team calendar, and keep projects on schedule.',
    capabilities: [
      'Squad attendance & timesheet tracking',
      'Attendance regularization reviews',
      'Task allocation & shared team calendar',
      'Personal payslips & leave self-service',
    ],
    accentBg: 'bg-violet-50 dark:bg-violet-950/50',
    accentText: 'text-violet-700 dark:text-violet-300',
    icon: UserCheck,
  },
  {
    id: 'employee',
    name: 'Employee',
    shortName: 'Employee',
    routeHint: '/employee',
    tagline: 'Simple, mobile-friendly self-service',
    description:
      'Mark face attendance, view shifts and holiday calendars, apply for leave, download payslips & Form 16, track tasks, and access documents anytime.',
    capabilities: [
      'Contactless face clock-in & history',
      'Leave applications & balance tracker',
      'Payslip, tax & Form 16 downloads',
      'Tasks, holidays, documents & support',
    ],
    accentBg: 'bg-rose-50 dark:bg-rose-950/50',
    accentText: 'text-rose-700 dark:text-rose-300',
    icon: MonitorCheck,
  },
];
