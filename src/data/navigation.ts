import { BarChart3, Building2, CalendarCheck2, CircleHelp, Clock, CreditCard, FileText, FolderKanban, Laptop, MapPin, MonitorCheck, ScanFace, ShieldCheck, Sparkles, BookOpen, UserCheck, Users, Wallet } from 'lucide-react';
import type { NavLinkItem } from '../types/landing';

export const NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Features',
    dropdown: [
      {
        label: 'Employee Management',
        items: [
          { label: 'Employee Records', description: 'Profiles, designations, and lifecycle records.', href: '/features/employee-management', icon: Users },
          { label: 'Organization Management', description: 'Departments and organization hierarchy.', href: '/features/organization-management', icon: Building2 },
          { label: 'Employee Self-Service', description: 'Attendance, leave, payslips, and documents.', href: '/features/employee-self-service', icon: MonitorCheck },
        ],
      },
      {
        label: 'Attendance',
        items: [
          { label: 'Face Attendance', description: '1:1 face verification with active liveness checks.', href: '/features/face-attendance', icon: ScanFace },
          { label: 'GPS Attendance', description: 'Geofenced check-ins for branches and field teams.', href: '/features/gps-attendance', icon: MapPin },
          { label: 'Shift Management', description: 'Shift rosters, calendars, and attendance tracking.', href: '/features/shift-management', icon: Clock },
        ],
      },
      {
        label: 'Workforce Management',
        items: [
          { label: 'Leave Management', description: 'Leave balances, policies, and team calendars.', href: '/features/leave-management', icon: CalendarCheck2 },
          { label: 'Shift Planning', description: 'Plan rosters and coordinate shift changes.', href: '/features/shift-planning', icon: Clock },
          { label: 'Employee Approvals', description: 'Route leave and regularization requests.', href: '/features/employee-approvals', icon: UserCheck },
        ],
      },
      {
        label: 'Payroll',
        items: [
          { label: 'Payroll Processing', description: 'Sync attendance and LOP into payroll runs.', href: '/features/payroll', icon: Wallet },
          { label: 'Payslips', description: 'Generate and access PDF payslips and tax details.', href: '/features/payslips', icon: FileText },
          { label: 'Salary Management', description: 'Manage salary structures and payroll records.', href: '/features/salary-management', icon: CreditCard },
        ],
      },
      {
        label: 'IT & Administration',
        items: [
          { label: 'IT Asset Management', description: 'Allocate hardware and software to employees.', href: '/features/it-asset-management', icon: Laptop },
          { label: 'Access Management', description: 'Role permissions and access activity tracking.', href: '/features/access-management', icon: ShieldCheck },
          { label: 'Reporting', description: 'Workforce insights and attendance exports.', href: '/features/reporting', icon: BarChart3 },
        ],
      },
    ],
  },
  {
    label: 'Solutions',
    dropdown: [
      {
        label: 'By Role',
        items: [],
      },
      {
        label: 'By Team & Need',
        items: [
          { label: 'Platform Modules', description: 'Explore the HRMS modules in one workspace.', href: '/solutions/platform-modules', icon: FolderKanban },
          { label: 'Multi-Branch Teams', description: 'Set up offices, plants, and distributed teams.', href: '/solutions/multi-branch-teams', icon: Building2 },
          { label: 'Security & Audit Logs', description: 'Review access controls and activity tracking.', href: '/solutions/security-audit', icon: ShieldCheck },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    dropdown: [
      {
        label: 'Explore Technomold',
        items: [
          { label: 'How It Works', description: 'See the setup and everyday HRMS workflow.', href: '/resources/how-it-works', icon: BookOpen },
          { label: 'Product Demonstration', description: 'Explore a guided overview of the HRMS.', href: '/resources/product-demonstration', icon: MonitorCheck },
          { label: 'Feature Overview', description: 'Browse modules and their supported capabilities.', href: '/resources/feature-overview', icon: Sparkles },
          { label: 'FAQs', description: 'Find answers about attendance, payroll, and more.', href: '/resources/faqs', icon: CircleHelp },
        ],
      },
    ],
  },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];
