import { ArrowRight, Building2, CalendarCheck2, CircleHelp, Clock, FolderKanban, MonitorCheck, ScanFace, Search, Settings2, Sparkles, BookOpen, UserCheck, UserPlus, Users, Wallet } from 'lucide-react';
import type { ExperiencePageContent } from '../types/landing';

export const RESOURCE_PAGES: ExperiencePageContent[] = [
  {
    path: '/resources/how-it-works', type: 'resource', resourceKind: 'how-it-works', title: 'How Technomold HRMS Works', eyebrow: 'Getting started', icon: BookOpen, visualLabel: 'From setup to payroll',
    intro: 'Follow a practical path from organization setup to attendance, workforce operations, and payroll.',
    description: 'Start by configuring the workspace, then invite employees and enroll faces. Teams can use the resulting attendance and workforce workflows before approved information flows into payroll.',
    problems: [
      { title: 'Setup has many moving parts', description: 'Follow a clear sequence for organization details, policies, branches, and shifts.' },
      { title: 'Employees need a simple start', description: 'Invite teams and guide them through employee enrollment and self-service.' },
      { title: 'Operations feed payroll', description: 'Connect attendance, leave, and LOP information with payroll preparation.' },
    ],
    features: [
      { title: 'Organization setup', description: 'Configure branches, departments, shift timings, geofence zones, quotas, and branding.', icon: Building2 },
      { title: 'Employee enrollment', description: 'Invite teams and complete guided 1:1 face enrollment with supported devices.', icon: UserPlus },
      { title: 'Connected operations', description: 'Use attendance and approval workflows with payroll records.', icon: Wallet },
    ],
    workflow: [
      { title: 'Configure the workspace', description: 'Add branches, departments, shifts, geofences, leave quotas, and branding.', icon: Settings2 },
      { title: 'Invite and enroll employees', description: 'Import employees and complete guided face enrollment where used.', icon: UserPlus },
      { title: 'Run attendance and workforce operations', description: 'Use check-ins, leave requests, schedules, and approvals in daily work.', icon: Clock },
      { title: 'Prepare payroll', description: 'Use attendance, overtime, leave, and LOP information in payroll workflows.', icon: Wallet },
    ],
    benefits: [
      { audience: 'Organization', title: 'A guided rollout sequence', description: 'Move from workspace configuration into employee and branch operations.', icon: Building2 },
      { audience: 'HR teams', title: 'Connected everyday processes', description: 'Use attendance and workforce records as inputs to payroll preparation.', icon: UserCheck },
      { audience: 'Employees', title: 'A clear self-service start', description: 'Access attendance, leave, shifts, and payroll records in the employee workspace.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'What should be set up first?', answer: 'Start with branches, departments, shift timings, geofence zones, leave quotas, and organization branding.' },
      { question: 'How does payroll fit into the workflow?', answer: 'Attendance, overtime, leave, and loss-of-pay information can be used in payroll preparation.' },
    ],
    relatedItems: [
      { label: 'Organization Management', description: 'Configure departments and workspace policies.', href: '/features/organization-management', icon: Building2 },
      { label: 'Employee Self-Service', description: 'Employee tasks and records after enrollment.', href: '/features/employee-self-service', icon: MonitorCheck },
      { label: 'Payroll Processing', description: 'Use approved workforce data in payroll.', href: '/features/payroll', icon: Wallet },
    ],
  },
  {
    path: '/resources/product-demonstration', type: 'resource', resourceKind: 'product-demonstration', title: 'Technomold HRMS Product Demonstration', eyebrow: 'Product demonstration', icon: MonitorCheck, visualLabel: 'A guided product tour',
    intro: 'Explore how attendance, leave, payroll, and role-focused workspaces connect in Technomold HRMS.',
    description: 'Use this guided overview to understand the main product areas and how teams move between employee, manager, HR, and administration workflows. A live walkthrough can be booked with the product team.',
    problems: [
      { title: 'It is difficult to compare workflows from a feature list', description: 'See how the major HRMS modules fit together in a guided product tour.' },
      { title: 'Teams need to understand their own workspace', description: 'Preview role-focused experiences for the six customer-facing roles.' },
      { title: 'Rollout questions need context', description: 'Use a guided discussion to connect product areas to your organization.' },
    ],
    features: [
      { title: 'Attendance preview', description: 'Explore face attendance, GPS geofencing, and shift information.', icon: ScanFace },
      { title: 'Workforce workflow preview', description: 'See leave requests, team approvals, and employee self-service.', icon: CalendarCheck2 },
      { title: 'Payroll preview', description: 'Review payroll inputs, payslips, and employee document access.', icon: Wallet },
    ],
    workflow: [
      { title: 'Start with the workspace', description: 'Review the organization setup and role-focused portal structure.', icon: Building2 },
      { title: 'Walk through daily work', description: 'Explore attendance, leave, approvals, and team workflows.', icon: Users },
      { title: 'See connected payroll', description: 'Follow workforce information into payslips and payroll views.', icon: Wallet },
    ],
    benefits: [
      { audience: 'Organization', title: 'See the complete product flow', description: 'Understand how HRMS modules and role portals fit together.', icon: FolderKanban },
      { audience: 'HR and IT', title: 'Explore relevant workflows', description: 'Focus the walkthrough on people operations or administration needs.', icon: UserCheck },
      { audience: 'Managers and employees', title: 'Preview role-based work', description: 'See the relevant daily workflows for employees and team roles.', icon: Users },
    ],
    faqs: [
      { question: 'Can I book a guided product demonstration?', answer: 'Yes. Use the Book a Demo button to request a walkthrough with the Technomold HRMS team.' },
      { question: 'Is a demonstration video available here?', answer: 'This page currently provides a video placeholder and product walkthrough overview. A video source has not been configured.' },
    ],
    relatedItems: [
      { label: 'Feature Overview', description: 'Browse modules and their supported capabilities.', href: '/resources/feature-overview', icon: Sparkles },
      { label: 'How It Works', description: 'Follow setup and workforce operations.', href: '/resources/how-it-works', icon: BookOpen },
      { label: 'Platform Modules', description: 'Explore the connected product areas.', href: '/solutions/platform-modules', icon: FolderKanban },
    ],
  },
  {
    path: '/resources/feature-overview', type: 'resource', resourceKind: 'feature-overview', title: 'Technomold HRMS Feature Overview', eyebrow: 'Features and modules', icon: Sparkles, visualLabel: 'HRMS module library',
    intro: 'Browse the HRMS capabilities by employee management, workforce operations, payroll, IT, and reporting.',
    description: 'This overview groups supported Technomold HRMS modules and links to a dedicated page for each feature area. Explore the modules that match your organization’s day-to-day work.',
    problems: [
      { title: 'It is hard to find the right feature', description: 'Browse modules by the kind of work they support.' },
      { title: 'Module names need context', description: 'Review a concise description before opening a dedicated feature page.' },
      { title: 'Workflows span categories', description: 'Use related module links to see how HRMS capabilities connect.' },
    ],
    features: [
      { title: 'Employee and organization management', description: 'Explore profiles, hierarchy, organization setup, and employee self-service.', icon: Users },
      { title: 'Attendance and workforce', description: 'Review face and GPS attendance, shifts, leave, and approvals.', icon: Clock },
      { title: 'Payroll and administration', description: 'Browse payroll, payslips, assets, permissions, and reporting.', icon: Wallet },
    ],
    workflow: [
      { title: 'Choose a work category', description: 'Start with employee management, workforce, payroll, or administration.', icon: FolderKanban },
      { title: 'Review a module', description: 'Open its dedicated page for supported details and workflows.', icon: BookOpen },
      { title: 'Follow related modules', description: 'Continue through linked features that connect to the same process.', icon: ArrowRight },
    ],
    benefits: [
      { audience: 'Organization', title: 'A clearer product map', description: 'Understand how modules are grouped across the HRMS.', icon: Building2 },
      { audience: 'HR and IT', title: 'Find relevant capabilities', description: 'Move directly to the feature pages most relevant to your team.', icon: Search },
      { audience: 'Managers and employees', title: 'Explore connected workflows', description: 'See which modules support daily attendance, leave, and team tasks.', icon: Users },
    ],
    faqs: [
      { question: 'How are modules grouped on this page?', answer: 'Modules are organized around employee management, attendance and workforce, payroll, and IT administration and reporting.' },
      { question: 'Can I open a detailed module page?', answer: 'Yes. Each module card links to its dedicated feature page with supported capabilities and related modules.' },
    ],
    relatedItems: [
      { label: 'Platform Modules', description: 'Understand the shared HRMS platform.', href: '/solutions/platform-modules', icon: FolderKanban },
      { label: 'How It Works', description: 'See how workflows connect.', href: '/resources/how-it-works', icon: BookOpen },
      { label: 'Product Demonstration', description: 'Request a guided product walkthrough.', href: '/resources/product-demonstration', icon: MonitorCheck },
    ],
  },
  {
    path: '/resources/faqs', type: 'resource', resourceKind: 'faqs', title: 'Technomold HRMS FAQs', eyebrow: 'Help and answers', icon: CircleHelp, visualLabel: 'Frequently asked questions',
    intro: 'Find answers about attendance, privacy, branches, payroll, languages, and subscription plans.',
    description: 'Use the categorized answers below to learn about the existing Technomold HRMS product content. Continue to related feature and solution pages for more detail.',
    problems: [
      { title: 'Product details are spread across topics', description: 'Browse commonly asked questions in one place.' },
      { title: 'Teams need practical answers', description: 'Find information about attendance, payroll, and multi-branch operations.' },
      { title: 'Next steps should be clear', description: 'Continue to relevant module and solution pages from each category.' },
    ],
    features: [
      { title: 'Attendance and privacy', description: 'Learn about face attendance, verification, and available sign-in devices.', icon: ScanFace },
      { title: 'Workforce operations', description: 'Find information about branches, shifts, leave, and employee workflows.', icon: CalendarCheck2 },
      { title: 'Payroll and plans', description: 'Review payroll and billing information from the existing FAQ content.', icon: Wallet },
    ],
    workflow: [
      { title: 'Choose a question category', description: 'Start with attendance, operations, or payroll and plans.', icon: CircleHelp },
      { title: 'Open an answer', description: 'Expand the question to read the available product information.', icon: BookOpen },
      { title: 'Explore a related page', description: 'Use product and solution links for more detail.', icon: ArrowRight },
    ],
    benefits: [
      { audience: 'Organization', title: 'Answers in one place', description: 'Share the same product information across teams.', icon: Building2 },
      { audience: 'HR and IT', title: 'Find operational details', description: 'Review topics that commonly affect rollout and administration.', icon: Settings2 },
      { audience: 'Employees and managers', title: 'Understand common workflows', description: 'Find answers about employee attendance, leave, and payroll documents.', icon: Users },
    ],
    faqs: [],
    relatedItems: [
      { label: 'Feature Overview', description: 'Browse the supported module pages.', href: '/resources/feature-overview', icon: Sparkles },
      { label: 'HR for HR Teams', description: 'Explore people operations workflows.', href: '/solutions/hr-teams', icon: UserPlus },
      { label: 'Product Demonstration', description: 'Request a guided walkthrough.', href: '/resources/product-demonstration', icon: MonitorCheck },
    ],
  },
];
