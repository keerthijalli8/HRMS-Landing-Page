import { BarChart3, Building2, CalendarCheck2, CheckCircle2, Clock, CreditCard, FileText, FolderKanban, Laptop, MapPin, MonitorCheck, ScanFace, Settings2, ShieldCheck, TrendingUp, UserCheck, UserPlus, Users, Wallet } from 'lucide-react';
import type { ModulePageContent, PlatformModule } from '../types/landing';

type ModulePageBase = Omit<ModulePageContent, 'visualKind' | 'features' | 'workflow' | 'benefits' | 'faqs' | 'relatedPaths'>;

const MODULE_PAGE_BASE: ModulePageBase[] = [
  {
    path: '/features/employee-management', title: 'Employee Management', eyebrow: 'Employee Management',
    intro: 'Keep employee profiles and lifecycle information together in one HRMS workspace.',
    description: 'Technomold HRMS brings employee records, designations, and organization hierarchy into a shared workspace. HR teams can maintain the information used across workforce operations and reporting.',
    highlights: ['Central employee profiles and lifecycle records', 'Designations and organization hierarchy', 'Employee information used across HRMS modules'],
    organizationBenefit: 'A consistent employee record helps HR and managers work from the same organizational information.', visualLabel: 'Employee records', icon: Users,
  },
  {
    path: '/features/face-attendance', title: 'Face Attendance', eyebrow: 'Attendance',
    intro: 'Record attendance with browser-based face verification and active liveness checks.',
    description: 'Employees can check in from a browser, mobile device, or lobby kiosk. The attendance flow uses 1:1 facial matching and liveness checks, with face audit tools for HR review.',
    highlights: ['Browser, mobile, and kiosk check-ins', '1:1 face matching with anti-spoof liveness checks', 'Attendance history and HR face audit review'],
    organizationBenefit: 'Verified attendance records give teams a shared view of shift starts and attendance reviews.', visualLabel: 'Face verification', icon: ScanFace,
  },
  {
    path: '/features/gps-attendance', title: 'GPS Attendance', eyebrow: 'Attendance',
    intro: 'Use branch geofences to review location-based clock-ins for field and office teams.',
    description: 'Technomold HRMS supports GPS geofence boundaries for branches and client sites. Attendance teams can use location records alongside shifts and live attendance information.',
    highlights: ['Geofence boundaries by branch or client site', 'Location-aware attendance for remote and field teams', 'Attendance views alongside shift information'],
    organizationBenefit: 'Location context helps distributed organizations review where attendance was recorded.', visualLabel: 'GPS geofencing', icon: MapPin,
  },
  {
    path: '/features/shift-management', title: 'Shift Management', eyebrow: 'Attendance',
    intro: 'Coordinate shift rosters, work hours, and attendance across teams and branches.',
    description: 'Set up shift timings and rotating rosters, connect them to branch calendars, and review attendance against planned working hours. Shift information is also used in attendance and payroll workflows.',
    highlights: ['Shift timings and rotating rosters', 'Company holiday calendars and shift swaps', 'Attendance tracking against planned shifts'],
    organizationBenefit: 'Shared rosters make it easier for managers and HR to coordinate team coverage.', visualLabel: 'Shift roster', icon: Clock,
  },
  {
    path: '/features/leave-management', title: 'Leave Management', eyebrow: 'Workforce Management',
    intro: 'Manage leave policies, balances, requests, and team calendars in one workflow.',
    description: 'Employees can review leave balances and submit requests while HR configures policies and quotas. Leave records connect with team calendars, approvals, and loss-of-pay calculations.',
    highlights: ['Leave policies, quotas, and balance tracking', 'Employee requests and team calendar views', 'Leave and LOP information connected to payroll'],
    organizationBenefit: 'A shared leave workflow helps teams plan absences and keep balances current.', visualLabel: 'Leave and approvals', icon: CalendarCheck2,
  },
  {
    path: '/features/shift-planning', title: 'Shift Planning', eyebrow: 'Workforce Management',
    intro: 'Plan roster patterns and coordinate shift changes across your organization.',
    description: 'Build rotating shift rosters, maintain holiday calendars, and coordinate swaps for teams and branches. Planned shifts are available alongside attendance views.',
    highlights: ['Visual shift rosters', 'Holiday calendars and shift swaps', 'Branch and team scheduling context'],
    organizationBenefit: 'Planning shifts centrally gives managers and employees a clearer view of upcoming work schedules.', visualLabel: 'Roster planning', icon: CalendarCheck2,
  },
  {
    path: '/features/employee-approvals', title: 'Employee Approvals', eyebrow: 'Workforce Management',
    intro: 'Route leave and attendance regularization requests through the right team roles.',
    description: 'Requests can move through Team Leads, Managers, and HR with notifications. Approval status is reflected in the leave and attendance workflows.',
    highlights: ['Leave request routing', 'Attendance regularization reviews', 'Multi-level approvals for team workflows'],
    organizationBenefit: 'Clear request routing helps teams review employee requests without scattered email follow-ups.', visualLabel: 'Approval workflow', icon: UserCheck,
  },
  {
    path: '/features/payroll', title: 'Payroll Processing', eyebrow: 'Payroll',
    intro: 'Connect attendance, overtime, leave, and loss-of-pay records to payroll runs.',
    description: 'Payroll workflows use verified work hours and approved attendance information. Teams can manage salary structures, tax deductions, and generate payslip documents from the payroll module.',
    highlights: ['Attendance and LOP sync for payroll cycles', 'Overtime and leave information in payroll workflows', 'Salary records, deductions, and payslip generation'],
    organizationBenefit: 'Using shared attendance and leave records reduces repeated data entry during payroll preparation.', visualLabel: 'Payroll workflow', icon: Wallet,
  },
  {
    path: '/features/payslips', title: 'Payslips & Tax Documents', eyebrow: 'Payroll',
    intro: 'Generate branded PDF payslips and give employees access to salary and tax details.',
    description: 'Payroll can produce PDF salary slips and tax summaries, including Form 16. Employees can access their payslips and related documents through self-service.',
    highlights: ['Branded PDF payslip generation', 'Salary breakdown and tax deduction views', 'Employee access to payslips and Form 16 summaries'],
    organizationBenefit: 'Self-service document access gives employees a direct way to find their payroll records.', visualLabel: 'Payslip documents', icon: FileText,
  },
  {
    path: '/features/salary-management', title: 'Salary Management', eyebrow: 'Payroll',
    intro: 'Maintain salary structures and connect payroll calculations to attendance records.',
    description: 'The payroll module supports salary structures, loss-of-pay sync, tax deductions, and Form 16 summaries. Payroll teams can use these records when preparing monthly payslips.',
    highlights: ['Salary structures for payroll runs', 'Attendance and LOP information connected to payroll', 'Tax deduction and Form 16 details'],
    organizationBenefit: 'Keeping salary and attendance inputs in the payroll workflow helps teams prepare consistent pay records.', visualLabel: 'Salary structure', icon: CreditCard,
  },
  {
    path: '/features/it-asset-management', title: 'IT Asset Management', eyebrow: 'IT & Administration',
    intro: 'Track hardware and software inventory and allocate equipment to employees.',
    description: 'IT teams can maintain asset records, assign employee laptops and software, and work with helpdesk ticket and document tools included in the HRMS workspace.',
    highlights: ['Hardware and software inventory', 'Employee laptop and asset allocation', 'IT helpdesk tickets and document storage'],
    organizationBenefit: 'A shared asset view helps IT teams connect equipment assignments with employee records.', visualLabel: 'IT asset allocation', icon: Laptop,
  },
  {
    path: '/features/access-management', title: 'Access Management & Audit Logs', eyebrow: 'IT & Administration',
    intro: 'Manage role permissions and review access activity within the HRMS workspace.',
    description: 'Technomold HRMS includes role-based permissions, user access management, and audit activity records. Organization and IT administrators can review the permission and activity information available to them.',
    highlights: ['Role-based permissions', 'User account and access management', 'Security activity and audit log review'],
    organizationBenefit: 'Role-specific access and activity records help administrators manage how teams use the workspace.', visualLabel: 'Permissions and audit activity', icon: ShieldCheck,
  },
  {
    path: '/features/reporting', title: 'Reporting & Analytics', eyebrow: 'IT & Administration',
    intro: 'Review workforce information through attendance exports and executive reports.',
    description: 'Reporting brings together workforce insights, attendance exports, and executive dashboards. Organization teams can use these views alongside employee and payroll records.',
    highlights: ['Workforce insights and attendance exports', 'Executive dashboards and reports', 'Information across HRMS modules'],
    organizationBenefit: 'Shared reporting helps teams review workforce activity without assembling separate spreadsheets.', visualLabel: 'Workforce reporting', icon: BarChart3,
  },
  {
    path: '/features/employee-self-service', title: 'Employee Self-Service', eyebrow: 'Employee Experience',
    intro: 'Give employees a direct workspace for attendance, leave, payslips, and documents.',
    description: 'Employees can mark face attendance, view shifts and holidays, apply for leave, access payslips and Form 16, track tasks, and find documents through self-service tools.',
    highlights: ['Face attendance and attendance history', 'Leave requests, balances, and shift information', 'Payslips, tax documents, tasks, and employee documents'],
    organizationBenefit: 'Self-service gives employees access to common HR tasks and records in one place.', visualLabel: 'Employee workspace', icon: MonitorCheck,
  },
  {
    path: '/features/organization-management', title: 'Organization Management', eyebrow: 'Employee Management',
    intro: 'Set up departments, hierarchy, policies, and branch information for your workspace.',
    description: 'Organization administrators can configure departments and hierarchy trees, HR policies, branding, workflows, and announcements. Branch and department information supports the wider HRMS setup.',
    highlights: ['Department and reporting hierarchy', 'HR policies and workflow configuration', 'Branch and organization setup'],
    organizationBenefit: 'A clear organizational structure helps teams apply policies and route work to the right people.', visualLabel: 'Organization hierarchy', icon: Building2,
  },
];

type ModulePageDetails = Pick<ModulePageContent, 'visualKind' | 'workflow' | 'benefits' | 'faqs' | 'relatedPaths'> & {
  featureDescriptions: [string, string, string];
};

const MODULE_PAGE_DETAILS: Record<string, ModulePageDetails> = {
  '/features/employee-management': {
    visualKind: 'people',
    featureDescriptions: ['Keep core employee information, designations, and lifecycle records together.', 'Connect employee profiles to the department and reporting hierarchy.', 'Use employee records alongside attendance, leave, and payroll workflows.'],
    workflow: [
      { title: 'Set up the organization', description: 'Create the departments and reporting structure used by your teams.', icon: Building2 },
      { title: 'Maintain employee records', description: 'Keep employee profiles and designation information organized.', icon: Users },
      { title: 'Use records across HR', description: 'Reference employee information in attendance and other HRMS workflows.', icon: FolderKanban },
    ],
    benefits: [
      { audience: 'Organization', title: 'A consistent employee directory', description: 'Keep employee and department information in a shared organizational view.', icon: Building2 },
      { audience: 'HR teams', title: 'Simpler record keeping', description: 'Maintain profiles, designations, and lifecycle records in one workspace.', icon: Users },
      { audience: 'Managers', title: 'Clear team context', description: 'Use the organization hierarchy to understand employee and team relationships.', icon: UserCheck },
    ],
    faqs: [
      { question: 'What information can employee management organize?', answer: 'The HRMS supports employee profiles, designations, lifecycle records, and organization hierarchy information.' },
      { question: 'Can employee records connect to other HR workflows?', answer: 'Employee information is used across the HRMS, including attendance, leave, and reporting workflows.' },
    ],
    relatedPaths: ['/features/organization-management', '/features/employee-self-service', '/features/reporting'],
  },
  '/features/face-attendance': {
    visualKind: 'face',
    featureDescriptions: ['Employees can check in through a browser, mobile device, or lobby kiosk.', 'Use 1:1 facial matching with active liveness checks in the attendance flow.', 'Review attendance history and flagged attempts through HR face audit tools.'],
    workflow: [
      { title: 'Enroll an employee', description: 'Complete guided face enrollment using a webcam or phone.', icon: UserCheck },
      { title: 'Check in for a shift', description: 'The employee starts attendance from a browser, mobile device, or kiosk.', icon: ScanFace },
      { title: 'Review attendance', description: 'HR can inspect attendance history and face audit records.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'Consistent attendance records', description: 'Keep face-verified check-ins alongside shift and attendance information.', icon: Building2 },
      { audience: 'HR teams', title: 'Review tools in one flow', description: 'Use attendance history and face audit tools when reviewing records.', icon: ShieldCheck },
      { audience: 'Employees', title: 'Convenient check-in options', description: 'Check in from a browser, mobile device, or lobby kiosk.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'How does face attendance work?', answer: 'The check-in flow uses 1:1 facial matching and active liveness checks through a supported browser camera.' },
      { question: 'Where can employees check in?', answer: 'Employees can use a browser, mobile device, or a shared lobby kiosk. HR can review attendance and face audit records.' },
    ],
    relatedPaths: ['/features/gps-attendance', '/features/shift-management', '/features/employee-approvals'],
  },
  '/features/gps-attendance': {
    visualKind: 'map',
    featureDescriptions: ['Define geofence boundaries for a branch or client site.', 'Review location-aware clock-ins for remote and field employees.', 'Use location records with shift rosters and live attendance views.'],
    workflow: [
      { title: 'Set approved zones', description: 'Configure a geofence for a branch or client work site.', icon: MapPin },
      { title: 'Record a location check-in', description: 'Employees clock in while attendance captures location context.', icon: UserCheck },
      { title: 'Review team attendance', description: 'Use location information alongside shifts and attendance records.', icon: BarChart3 },
    ],
    benefits: [
      { audience: 'Organization', title: 'Branch-aware attendance', description: 'Keep attendance location context connected to branch and site setup.', icon: Building2 },
      { audience: 'HR teams', title: 'Location context for reviews', description: 'Review geofence and attendance information for distributed teams.', icon: MapPin },
      { audience: 'Field teams', title: 'A mobile-friendly workflow', description: 'Use the attendance experience from supported phones and browsers.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'Can geofences be set for multiple sites?', answer: 'The HRMS supports geofence boundaries per branch or client site, alongside multi-branch setup.' },
      { question: 'Does GPS attendance replace shift information?', answer: 'No. Location records can be reviewed alongside shift rosters and attendance information.' },
    ],
    relatedPaths: ['/features/face-attendance', '/features/shift-planning', '/features/reporting'],
  },
  '/features/shift-management': {
    visualKind: 'calendar',
    featureDescriptions: ['Define working hours and rotating roster patterns for teams.', 'Keep holiday calendars and shift swaps available alongside schedules.', 'Review attendance against planned shift timings.'],
    workflow: [
      { title: 'Define shift timings', description: 'Set up the work hours used by teams and branches.', icon: Clock },
      { title: 'Build a roster', description: 'Organize rotating schedules and keep holiday calendars current.', icon: CalendarCheck2 },
      { title: 'Review attendance', description: 'Compare recorded attendance with the planned working schedule.', icon: BarChart3 },
    ],
    benefits: [
      { audience: 'Organization', title: 'Shared shift structure', description: 'Keep shift timings and roster patterns organized across branches.', icon: Building2 },
      { audience: 'Managers', title: 'A clearer team schedule', description: 'Review planned shifts, calendars, and attendance together.', icon: Users },
      { audience: 'Employees', title: 'Visible work schedules', description: 'Use shift and holiday information when planning the work week.', icon: CalendarCheck2 },
    ],
    faqs: [
      { question: 'Can teams use rotating shifts?', answer: 'Yes. The HRMS supports rotating shift rosters and shift timings for teams.' },
      { question: 'Are holidays and shift changes part of planning?', answer: 'Company holiday calendars and shift swaps are supported with roster planning.' },
    ],
    relatedPaths: ['/features/shift-planning', '/features/gps-attendance', '/features/employee-approvals'],
  },
  '/features/leave-management': {
    visualKind: 'calendar',
    featureDescriptions: ['Configure leave policies and quotas and track employee balances.', 'Let employees apply for leave and review requests with team calendar context.', 'Connect approved leave and loss-of-pay records to payroll workflows.'],
    workflow: [
      { title: 'Set leave policies', description: 'Configure leave types, quotas, and balance rules for the organization.', icon: Settings2 },
      { title: 'Submit a request', description: 'Employees check balances and apply for leave through self-service.', icon: FileText },
      { title: 'Review and sync', description: 'Route approvals and carry leave information into payroll workflows.', icon: UserCheck },
    ],
    benefits: [
      { audience: 'Organization', title: 'Consistent leave rules', description: 'Use configured policies and quotas to keep leave administration consistent.', icon: Building2 },
      { audience: 'HR teams', title: 'Less manual balance tracking', description: 'Review requests and balances in the same leave workflow.', icon: CalendarCheck2 },
      { audience: 'Employees', title: 'Self-service leave requests', description: 'Check balances and apply while seeing team calendar context.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'Can leave requests use an approval workflow?', answer: 'Yes. Requests can route through Team Leads, Managers, and HR with notifications.' },
      { question: 'Does leave information connect to payroll?', answer: 'Leave balances and loss-of-pay entries can sync into payroll workflows.' },
    ],
    relatedPaths: ['/features/employee-approvals', '/features/payroll', '/features/employee-self-service'],
  },
  '/features/shift-planning': {
    visualKind: 'calendar',
    featureDescriptions: ['Plan rotating schedules with visual team rosters.', 'Coordinate shift swaps and keep holiday calendars visible.', 'Use branch and team scheduling context alongside attendance views.'],
    workflow: [
      { title: 'Choose shift patterns', description: 'Set timings and define the rotating roster pattern for a team.', icon: Clock },
      { title: 'Fill the schedule', description: 'Arrange branch coverage and review holiday calendars or swaps.', icon: CalendarCheck2 },
      { title: 'Share the roster', description: 'Keep planned schedules available beside attendance information.', icon: Users },
    ],
    benefits: [
      { audience: 'Organization', title: 'Plan across branches', description: 'Coordinate roster patterns with branch and team setup.', icon: Building2 },
      { audience: 'Managers', title: 'More schedule clarity', description: 'See upcoming assignments and shift changes in a visual roster.', icon: CalendarCheck2 },
      { audience: 'Employees', title: 'Know upcoming shifts', description: 'Check planned timings and holidays as part of the team schedule.', icon: Clock },
    ],
    faqs: [
      { question: 'What can managers plan with shift planning?', answer: 'Managers can work with shift timings, rotating rosters, holiday calendars, and shift swaps.' },
      { question: 'Can planned shifts be reviewed with attendance?', answer: 'Yes. Planned shift information is available alongside attendance views.' },
    ],
    relatedPaths: ['/features/shift-management', '/features/gps-attendance', '/features/employee-approvals'],
  },
  '/features/employee-approvals': {
    visualKind: 'workflow',
    featureDescriptions: ['Route leave requests through Team Leads, Managers, and HR.', 'Review attendance regularization requests in the approval workflow.', 'Keep request status connected to leave and attendance records.'],
    workflow: [
      { title: 'Employee submits a request', description: 'A leave or attendance regularization request enters the workflow.', icon: FileText },
      { title: 'Reviewer takes action', description: 'The request routes through the relevant Team Lead, Manager, or HR role.', icon: UserCheck },
      { title: 'Status is recorded', description: 'Review the outcome in the corresponding leave or attendance workflow.', icon: CheckCircle2 },
    ],
    benefits: [
      { audience: 'Organization', title: 'Visible request routing', description: 'Use role-based approval stages for common employee requests.', icon: Building2 },
      { audience: 'Managers', title: 'A focused review queue', description: 'Review team leave and regularization requests in one workflow.', icon: UserCheck },
      { audience: 'Employees', title: 'A clear request path', description: 'Send requests through the relevant team roles for review.', icon: Users },
    ],
    faqs: [
      { question: 'Which requests can use employee approvals?', answer: 'The landing page supports leave approvals and attendance regularization reviews.' },
      { question: 'Which roles can review a request?', answer: 'Workflows can route through Team Leads, Managers, and HR with notifications.' },
    ],
    relatedPaths: ['/features/leave-management', '/features/shift-management', '/features/employee-self-service'],
  },
  '/features/payroll': {
    visualKind: 'payroll',
    featureDescriptions: ['Bring attendance and approved loss-of-pay information into payroll cycles.', 'Use overtime and leave data as part of payroll preparation.', 'Manage salary structures, deductions, and payslip generation in the payroll module.'],
    workflow: [
      { title: 'Review attendance inputs', description: 'Use verified attendance, overtime, leave, and LOP information.', icon: Clock },
      { title: 'Prepare the payroll run', description: 'Apply salary structures and payroll records for the cycle.', icon: CreditCard },
      { title: 'Generate employee documents', description: 'Create payslips and make relevant tax details available.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'Connected payroll inputs', description: 'Use shared attendance and leave records during payroll preparation.', icon: Building2 },
      { audience: 'HR & payroll', title: 'Fewer repeated entries', description: 'Work with attendance, overtime, and LOP information in the payroll flow.', icon: Wallet },
      { audience: 'Employees', title: 'Payroll documents in reach', description: 'Access payslips and tax details through employee self-service.', icon: FileText },
    ],
    faqs: [
      { question: 'What information can sync into payroll?', answer: 'Verified work hours, overtime, leave balances, and loss-of-pay entries can connect to payroll runs.' },
      { question: 'Can payroll produce employee payslips?', answer: 'Yes. Payroll can generate branded PDF payslips and provide salary and tax details.' },
    ],
    relatedPaths: ['/features/salary-management', '/features/payslips', '/features/leave-management'],
  },
  '/features/payslips': {
    visualKind: 'documents',
    featureDescriptions: ['Generate branded salary slips as PDF documents from payroll.', 'Give employees access to salary breakdowns and tax deduction details.', 'Make payslips and Form 16 summaries available through self-service.'],
    workflow: [
      { title: 'Complete payroll inputs', description: 'Payroll uses attendance, leave, and salary information for the cycle.', icon: Wallet },
      { title: 'Create documents', description: 'Generate branded PDF payslips and tax summaries.', icon: FileText },
      { title: 'Share through self-service', description: 'Employees can access payslips and Form 16 summaries when available.', icon: MonitorCheck },
    ],
    benefits: [
      { audience: 'Organization', title: 'Consistent employee documents', description: 'Keep payroll documents tied to the payroll cycle and employee record.', icon: Building2 },
      { audience: 'HR & payroll', title: 'Convenient document output', description: 'Generate PDF salary slips and tax summaries from payroll.', icon: FileText },
      { audience: 'Employees', title: 'Self-service access', description: 'Find payslips and tax documents without a separate manual request.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'Which payroll documents are available?', answer: 'The product content includes branded PDF payslips and Form 16 tax summaries.' },
      { question: 'Can employees access their payslips?', answer: 'Employees can use self-service to view salary details and download payslip and tax documents.' },
    ],
    relatedPaths: ['/features/payroll', '/features/salary-management', '/features/employee-self-service'],
  },
  '/features/salary-management': {
    visualKind: 'payroll',
    featureDescriptions: ['Maintain salary structures used when preparing payroll runs.', 'Connect attendance and loss-of-pay records to salary calculations.', 'Review tax deductions and Form 16 details with payroll records.'],
    workflow: [
      { title: 'Maintain salary structure', description: 'Keep the salary information used by the payroll workflow organized.', icon: CreditCard },
      { title: 'Sync attendance inputs', description: 'Bring attendance and LOP information into the payroll cycle.', icon: Clock },
      { title: 'Prepare pay documents', description: 'Use payroll records to prepare payslips and tax details.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'Structured payroll records', description: 'Keep salary structures with the payroll information they support.', icon: Building2 },
      { audience: 'Payroll teams', title: 'Connected calculations', description: 'Use attendance and LOP information alongside salary records.', icon: Wallet },
      { audience: 'Employees', title: 'Clear pay information', description: 'Access salary breakdowns and tax deduction details through payroll documents.', icon: FileText },
    ],
    faqs: [
      { question: 'Are salary structures part of the payroll module?', answer: 'Yes. Salary structures are supported as inputs to payroll runs.' },
      { question: 'Can attendance affect payroll information?', answer: 'Attendance and LOP information can sync with payroll workflows.' },
    ],
    relatedPaths: ['/features/payroll', '/features/payslips', '/features/employee-management'],
  },
  '/features/it-asset-management': {
    visualKind: 'assets',
    featureDescriptions: ['Keep hardware and software inventory information organized.', 'Record laptop and other asset allocations to employees.', 'Use IT helpdesk ticketing and document storage alongside asset records.'],
    workflow: [
      { title: 'Record the inventory', description: 'Maintain hardware and software records for the organization.', icon: Laptop },
      { title: 'Assign equipment', description: 'Allocate employee laptops and other tracked assets.', icon: UserCheck },
      { title: 'Support the assignment', description: 'Use helpdesk and document tools alongside the asset workflow.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'A shared asset view', description: 'Keep inventory and employee assignments connected.', icon: Building2 },
      { audience: 'IT teams', title: 'Clearer allocation records', description: 'Review hardware and software assignments from one workspace.', icon: Laptop },
      { audience: 'Employees', title: 'Equipment context', description: 'Keep assigned equipment information alongside employee records.', icon: Users },
    ],
    faqs: [
      { question: 'What kinds of assets can IT teams track?', answer: 'The HRMS content supports hardware and software inventory, including employee laptop allocation.' },
      { question: 'Are helpdesk tools included with asset management?', answer: 'IT helpdesk tickets and document storage are available alongside IT asset workflows.' },
    ],
    relatedPaths: ['/features/employee-management', '/features/access-management', '/features/reporting'],
  },
  '/features/access-management': {
    visualKind: 'access',
    featureDescriptions: ['Assign role-based permissions to match team responsibilities.', 'Manage user accounts and access as part of IT administration.', 'Review security activity and audit log records.'],
    workflow: [
      { title: 'Set role permissions', description: 'Configure the role-based access used by the organization.', icon: Settings2 },
      { title: 'Manage accounts', description: 'Review user account and access information with IT administration.', icon: Users },
      { title: 'Review activity', description: 'Use security activity and audit logs to inspect recorded actions.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'Roles with clear scope', description: 'Use role permissions to align workspace access with team responsibilities.', icon: Building2 },
      { audience: 'IT administrators', title: 'Access in one workspace', description: 'Manage user accounts and review access activity alongside IT tools.', icon: ShieldCheck },
      { audience: 'Team members', title: 'Role-focused workspaces', description: 'Use HRMS views tailored to the responsibilities of each role.', icon: UserCheck },
    ],
    faqs: [
      { question: 'Does access management include role permissions?', answer: 'Yes. Role-based permissions and user access management are supported in the HRMS.' },
      { question: 'Can administrators review access activity?', answer: 'The platform includes security activity and audit log records for administrator review.' },
    ],
    relatedPaths: ['/features/it-asset-management', '/features/organization-management', '/features/reporting'],
  },
  '/features/reporting': {
    visualKind: 'reporting',
    featureDescriptions: ['Review workforce insights through HRMS reporting views.', 'Export attendance information for review and follow-up.', 'Use executive dashboards with employee and payroll records.'],
    workflow: [
      { title: 'Collect operational records', description: 'Use attendance and workforce information from the HRMS.', icon: FolderKanban },
      { title: 'Review a report', description: 'Open workforce views and executive dashboards for an organization-level picture.', icon: BarChart3 },
      { title: 'Export attendance data', description: 'Use attendance exports for further review and reporting workflows.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'Workforce visibility', description: 'Review workforce information and executive reports in one place.', icon: Building2 },
      { audience: 'HR teams', title: 'Useful attendance exports', description: 'Export attendance information for operational review.', icon: Clock },
      { audience: 'Managers', title: 'Shared reporting context', description: 'Use dashboards alongside employee and payroll information.', icon: TrendingUp },
    ],
    faqs: [
      { question: 'What reporting information is available?', answer: 'The HRMS includes workforce insights, attendance exports, and executive dashboards.' },
      { question: 'Can reports include information from other modules?', answer: 'Reporting can be used alongside employee and payroll records available in the HRMS.' },
    ],
    relatedPaths: ['/features/employee-management', '/features/face-attendance', '/features/payroll'],
  },
  '/features/employee-self-service': {
    visualKind: 'self-service',
    featureDescriptions: ['Start face attendance and review attendance history from employee tools.', 'Apply for leave and view balances, shift information, and holidays.', 'Access payslips, tax documents, tasks, and employee documents.'],
    workflow: [
      { title: 'Open the employee workspace', description: 'Use the self-service view for employee tasks and records.', icon: MonitorCheck },
      { title: 'Complete an HR task', description: 'Check attendance, apply for leave, or review shift details.', icon: CalendarCheck2 },
      { title: 'Find employee documents', description: 'Access available payslips, tax summaries, and stored documents.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'Fewer routine requests', description: 'Give employees a self-service route to common HR information and tasks.', icon: Building2 },
      { audience: 'HR teams', title: 'A clear employee channel', description: 'Keep attendance, leave, and employee document access in the HRMS.', icon: Users },
      { audience: 'Employees', title: 'Everyday tasks in reach', description: 'Use one workspace for attendance, leave, payslips, and documents.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'What can employees do in self-service?', answer: 'Employees can mark face attendance, apply for leave, view shifts, and access available payroll documents and employee records.' },
      { question: 'Can employees see leave balances and payslips?', answer: 'Yes. Employee self-service includes leave balance information and access to payslips and Form 16 summaries.' },
    ],
    relatedPaths: ['/features/face-attendance', '/features/leave-management', '/features/payslips'],
  },
  '/features/organization-management': {
    visualKind: 'organization',
    featureDescriptions: ['Set up departments and reporting hierarchy for the organization.', 'Configure HR policies, announcements, and workflow rules.', 'Maintain branch and organization setup information for HRMS operations.'],
    workflow: [
      { title: 'Map the organization', description: 'Create departments, hierarchy trees, and branch structure.', icon: Building2 },
      { title: 'Set shared policies', description: 'Configure HR policies, announcements, and workflows for teams.', icon: Settings2 },
      { title: 'Connect people and processes', description: 'Use the structure across employee records and HRMS workflows.', icon: Users },
    ],
    benefits: [
      { audience: 'Organization', title: 'A clear structure', description: 'Keep departments and reporting relationships defined in the workspace.', icon: Building2 },
      { audience: 'HR teams', title: 'Policies in context', description: 'Manage HR policies and workflows alongside organizational setup.', icon: Settings2 },
      { audience: 'Managers', title: 'Clear team relationships', description: 'Use hierarchy information as context for team workflows and approvals.', icon: UserCheck },
    ],
    faqs: [
      { question: 'What can an organization administrator configure?', answer: 'Supported setup includes departments, hierarchy trees, HR policies, branding, workflows, and announcements.' },
      { question: 'Can organization setup support multiple branches?', answer: 'Yes. Technomold HRMS supports multi-branch setup with branch-related shifts and geofence zones.' },
    ],
    relatedPaths: ['/features/employee-management', '/features/employee-approvals', '/features/access-management'],
  },
};

export const MODULE_PAGES: ModulePageContent[] = MODULE_PAGE_BASE.map((page) => {
  const details = MODULE_PAGE_DETAILS[page.path];
  return {
    ...page,
    visualKind: details.visualKind,
    features: page.highlights.map((title, index) => ({
      title,
      description: details.featureDescriptions[index],
      icon: page.icon,
    })),
    workflow: details.workflow,
    benefits: details.benefits,
    faqs: details.faqs,
    relatedPaths: details.relatedPaths,
  };
});

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'MOD-1',
    name: 'Employee Management',
    category: 'Core HR',
    description: 'Centralized profiles, org hierarchy, designations, and lifecycle records.',
    icon: Users,
  },
  {
    id: 'MOD-2',
    name: 'Payroll',
    category: 'Finance',
    description: 'Salary structures, LOP sync, tax deductions, Form 16, and PDF payslips.',
    icon: CreditCard,
  },
  {
    id: 'MOD-3',
    name: 'Attendance',
    category: 'Workforce',
    description: 'Face liveness check-in, GPS geofencing, shifts, overtime, and regularization.',
    icon: Clock,
  },
  {
    id: 'MOD-4',
    name: 'Leave Management',
    category: 'Workforce',
    description: 'Quota tracking, team calendars, holiday lists, and multi-level approvals.',
    icon: CalendarCheck2,
  },
  {
    id: 'MOD-5',
    name: 'Recruitment',
    category: 'Talent',
    description: 'Branded careers page, candidate upload portal, and digital onboarding.',
    icon: UserPlus,
  },
  {
    id: 'MOD-6',
    name: 'Performance',
    category: 'Talent',
    description: 'Goal reviews, appraisals, KPI tracking, projects, and team task boards.',
    icon: TrendingUp,
  },
  {
    id: 'MOD-7',
    name: 'Reports & Analytics',
    category: 'Analytics',
    description: 'Live workforce insights, attendance exports, and executive dashboards.',
    icon: BarChart3,
  },
  {
    id: 'MOD-8',
    name: 'Document Management',
    category: 'Core HR',
    description: 'Employee document storage for offer letters and policy materials.',
    icon: FileText,
  },
  {
    id: 'MOD-9',
    name: 'Audit Logs',
    category: 'Security',
    description: 'Immutable activity logs, face audit console, and RBAC permission tracking.',
    icon: ShieldCheck,
  },
];
