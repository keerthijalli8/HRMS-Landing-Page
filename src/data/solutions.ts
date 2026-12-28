import { BarChart3, Building2, CalendarCheck2, CheckCircle2, Clock, FileText, FolderKanban, Laptop, MapPin, MonitorCheck, ScanFace, Settings2, ShieldCheck, Sparkles, BookOpen, UserCheck, UserPlus, Users, Wallet } from 'lucide-react';
import type { ExperiencePageContent } from '../types/landing';

export const SOLUTION_PAGES: ExperiencePageContent[] = [
  {
    path: '/solutions/organization-admin', type: 'solution', title: 'HRMS for Organization Admins', eyebrow: 'Organization Admin solution', icon: Building2, visualLabel: 'Organization workspace',
    intro: 'Bring departments, policies, branches, and workforce workflows into one organization workspace.',
    description: 'Organization Admins configure the company structure and shared HRMS settings, including departments, hierarchy, HR policies, branding, workflows, and organization-wide reports.',
    problems: [
      { title: 'Scattered organization setup', description: 'Keep departments, policies, and workflow rules from drifting across separate records.' },
      { title: 'Limited workforce context', description: 'Give organization administrators a way to review workforce and attendance information.' },
      { title: 'Inconsistent team access', description: 'Coordinate role permissions and shared workspace settings as the organization grows.' },
    ],
    features: [
      { title: 'Department hierarchy', description: 'Configure departments and reporting relationships used throughout the organization.', icon: Building2 },
      { title: 'Policies and workflows', description: 'Manage HR policies, announcements, and workflow rules in the workspace.', icon: Settings2 },
      { title: 'Organization reporting', description: 'Review workforce insights and executive reports alongside HRMS records.', icon: BarChart3 },
    ],
    workflow: [
      { title: 'Set up the organization', description: 'Add departments, branches, reporting structure, and company branding.', icon: Building2 },
      { title: 'Configure shared rules', description: 'Set HR policies, permissions, and approval workflows for teams.', icon: Settings2 },
      { title: 'Review workforce activity', description: 'Use available workforce reports and attendance information.', icon: BarChart3 },
    ],
    benefits: [
      { audience: 'Organization', title: 'Shared company structure', description: 'Keep departments and hierarchy available as a common reference.', icon: Building2 },
      { audience: 'Administrators', title: 'Settings in one place', description: 'Manage organization policies, workflows, and branding through the admin workspace.', icon: Settings2 },
      { audience: 'Teams', title: 'Clearer access and routing', description: 'Use role permissions and configured workflows to organize day-to-day HR work.', icon: UserCheck },
    ],
    faqs: [
      { question: 'What can an Organization Admin configure?', answer: 'Supported organization settings include departments, hierarchy trees, HR policies, company branding, announcements, and workflows.' },
      { question: 'Can organization admins review reports?', answer: 'Organization-wide KPIs and executive reports are included in the Organization Admin experience.' },
    ],
    relatedItems: [
      { label: 'Organization Management', description: 'Departments, hierarchy, and workspace policies.', href: '/features/organization-management', icon: Building2 },
      { label: 'Reporting & Analytics', description: 'Workforce insights and attendance exports.', href: '/features/reporting', icon: BarChart3 },
      { label: 'Access Management', description: 'Role permissions and access activity.', href: '/features/access-management', icon: ShieldCheck },
    ],
  },
  {
    path: '/solutions/it-admin', type: 'solution', title: 'HRMS for IT Admins', eyebrow: 'IT Admin solution', icon: Laptop, visualLabel: 'IT administration workspace',
    intro: 'Connect employee equipment assignments, user access, helpdesk work, and IT records.',
    description: 'IT Admins can track hardware and software inventory, allocate employee laptops, manage user accounts, work through helpdesk tickets, and review security activity from the HRMS workspace.',
    problems: [
      { title: 'Asset records in separate places', description: 'Keep hardware, software, and employee assignments together for easier review.' },
      { title: 'Unclear equipment ownership', description: 'Maintain an association between employee records and allocated equipment.' },
      { title: 'Disconnected IT requests', description: 'Keep helpdesk tickets and supporting documents close to IT administration work.' },
    ],
    features: [
      { title: 'Hardware and software inventory', description: 'Keep available IT asset information organized for administrators.', icon: Laptop },
      { title: 'Employee asset allocation', description: 'Record laptop and equipment assignments alongside employee information.', icon: Users },
      { title: 'Helpdesk and documents', description: 'Use ticket queues and document storage as part of IT operations.', icon: FileText },
    ],
    workflow: [
      { title: 'Record IT inventory', description: 'Maintain hardware and software asset records in the workspace.', icon: Laptop },
      { title: 'Allocate equipment', description: 'Assign employee laptops or other tracked assets to team members.', icon: UserCheck },
      { title: 'Review IT activity', description: 'Work through helpdesk tickets and available access activity.', icon: ShieldCheck },
    ],
    benefits: [
      { audience: 'Organization', title: 'Visible IT assignments', description: 'Connect equipment allocation to employee records.', icon: Building2 },
      { audience: 'IT teams', title: 'A more organized inventory', description: 'Review hardware, software, and helpdesk information from one workspace.', icon: Laptop },
      { audience: 'Employees', title: 'Clearer equipment context', description: 'Keep assigned equipment information with employee records.', icon: Users },
    ],
    faqs: [
      { question: 'Which IT assets can be managed?', answer: 'The HRMS supports hardware and software inventory, including employee laptop allocation.' },
      { question: 'Are helpdesk tickets part of the IT Admin tools?', answer: 'Yes. IT helpdesk ticket queues and document storage are included in the IT Admin experience.' },
    ],
    relatedItems: [
      { label: 'IT Asset Management', description: 'Inventory and employee equipment assignments.', href: '/features/it-asset-management', icon: Laptop },
      { label: 'Access Management', description: 'User accounts, role permissions, and activity.', href: '/features/access-management', icon: ShieldCheck },
      { label: 'Employee Management', description: 'Profiles and organization records.', href: '/features/employee-management', icon: Users },
    ],
  },
  {
    path: '/solutions/hr-teams', type: 'solution', title: 'HRMS for HR Teams', eyebrow: 'HR team solution', icon: UserPlus, visualLabel: 'People operations workspace',
    intro: 'Coordinate employee records, attendance, leave, approvals, and payroll from one HR workspace.',
    description: 'HR teams can support employee onboarding, attendance reviews, leave approvals, policy administration, payroll preparation, and compliance reporting with connected HRMS workflows.',
    problems: [
      { title: 'Repeated manual coordination', description: 'Bring employee requests and HR records into shared workflows.' },
      { title: 'Month-end attendance follow-up', description: 'Use verified attendance, leave, and overtime information in payroll preparation.' },
      { title: 'Records spread across tools', description: 'Keep employee, policy, and payroll details together in the HRMS workspace.' },
    ],
    features: [
      { title: 'Employee records and onboarding', description: 'Maintain employee details and use the candidate and onboarding tools.', icon: Users },
      { title: 'Attendance and leave reviews', description: 'Review face attendance, rosters, leave requests, and regularizations.', icon: CalendarCheck2 },
      { title: 'Payroll preparation', description: 'Use attendance and LOP data with payroll records and payslip generation.', icon: Wallet },
    ],
    workflow: [
      { title: 'Set up people and policies', description: 'Organize employee records, HR policies, branches, and shifts.', icon: Users },
      { title: 'Review daily requests', description: 'Manage attendance audits, leave requests, and approval workflows.', icon: UserCheck },
      { title: 'Prepare payroll records', description: 'Use approved attendance, leave, and LOP information in payroll.', icon: Wallet },
    ],
    benefits: [
      { audience: 'Organization', title: 'Connected people operations', description: 'Use common employee, attendance, leave, and payroll information.', icon: Building2 },
      { audience: 'HR teams', title: 'One place for recurring work', description: 'Coordinate records, requests, policies, and payroll tasks in the HRMS.', icon: UserPlus },
      { audience: 'Employees', title: 'Self-service for common tasks', description: 'Give employees access to leave, attendance, payslips, and documents.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'Can HR teams manage leave and attendance together?', answer: 'Yes. Leave, attendance, shifts, and regularization workflows are available alongside employee records.' },
      { question: 'Does the HR workflow connect to payroll?', answer: 'Approved attendance, overtime, leave balances, and LOP entries can sync with payroll.' },
    ],
    relatedItems: [
      { label: 'Leave Management', description: 'Policies, balances, requests, and calendars.', href: '/features/leave-management', icon: CalendarCheck2 },
      { label: 'Payroll Processing', description: 'Attendance and leave inputs for payroll runs.', href: '/features/payroll', icon: Wallet },
      { label: 'Employee Approvals', description: 'Leave and regularization request routing.', href: '/features/employee-approvals', icon: UserCheck },
    ],
  },
  {
    path: '/solutions/managers', type: 'solution', title: 'HRMS for Managers', eyebrow: 'Manager solution', icon: Users, visualLabel: 'Team management workspace',
    intro: 'Give managers a focused view of team attendance, approvals, schedules, and work.',
    description: 'Managers can review team attendance, approve leave and regularization requests, coordinate projects and tasks, and use team reports and performance review workflows.',
    problems: [
      { title: 'Team updates in many channels', description: 'Bring attendance and request information into a shared manager view.' },
      { title: 'Approval requests get missed', description: 'Route leave and regularization requests through defined team roles.' },
      { title: 'Schedules and work are disconnected', description: 'Use shifts, calendars, tasks, and team information together.' },
    ],
    features: [
      { title: 'Team attendance view', description: 'Review attendance and shift information for the team.', icon: Clock },
      { title: 'Leave and regularization queue', description: 'Review requests routed to the manager in the approval workflow.', icon: CheckCircle2 },
      { title: 'Projects and team tasks', description: 'Use project, task, meeting, and performance review tools.', icon: FolderKanban },
    ],
    workflow: [
      { title: 'Review team coverage', description: 'Check attendance and shift information for your team.', icon: Clock },
      { title: 'Handle employee requests', description: 'Review leave and regularization requests routed to you.', icon: UserCheck },
      { title: 'Coordinate team work', description: 'Use projects, tasks, meetings, and team reports.', icon: FolderKanban },
    ],
    benefits: [
      { audience: 'Organization', title: 'Consistent manager workflows', description: 'Use the same request and team information across departments.', icon: Building2 },
      { audience: 'Managers', title: 'Team work in context', description: 'Review schedules, attendance, approvals, and tasks from a focused workspace.', icon: Users },
      { audience: 'Employees', title: 'Clearer request handling', description: 'Send leave and regularization requests through a defined team process.', icon: CalendarCheck2 },
    ],
    faqs: [
      { question: 'What requests can a manager review?', answer: 'Managers can review leave and attendance regularization requests routed through the approval workflow.' },
      { question: 'Can managers coordinate tasks and attendance together?', answer: 'The Manager workspace includes team attendance and shift supervision alongside project, task, and meeting tools.' },
    ],
    relatedItems: [
      { label: 'Employee Approvals', description: 'Request queues for leave and attendance updates.', href: '/features/employee-approvals', icon: UserCheck },
      { label: 'Shift Management', description: 'Team rosters and attendance context.', href: '/features/shift-management', icon: Clock },
      { label: 'Employee Self-Service', description: 'The employee workspace and common tasks.', href: '/features/employee-self-service', icon: MonitorCheck },
    ],
  },
  {
    path: '/solutions/team-leads', type: 'solution', title: 'HRMS for Team Leads', eyebrow: 'Team Lead solution', icon: UserCheck, visualLabel: 'Team lead workspace',
    intro: 'Help Team Leads coordinate squad schedules, timesheets, attendance requests, and tasks.',
    description: 'Team Leads can inspect timesheets, review attendance regularizations, coordinate squad tasks, and use shared team calendar information to keep day-to-day work organized.',
    problems: [
      { title: 'Squad activity is hard to scan', description: 'Use a shared view of timesheets and team attendance information.' },
      { title: 'Regularizations need review', description: 'Give attendance corrections a defined path for Team Lead review.' },
      { title: 'Tasks and schedules drift apart', description: 'Keep team tasks and calendar context available together.' },
    ],
    features: [
      { title: 'Squad timesheets', description: 'Inspect employee timesheets and squad attendance information.', icon: Clock },
      { title: 'Regularization reviews', description: 'Review attendance regularization requests as part of the approval workflow.', icon: UserCheck },
      { title: 'Tasks and team calendar', description: 'Coordinate task allocation with shared calendar information.', icon: CalendarCheck2 },
    ],
    workflow: [
      { title: 'Check the squad schedule', description: 'Review the team calendar and roster context.', icon: CalendarCheck2 },
      { title: 'Inspect attendance', description: 'Review squad timesheets and regularization requests.', icon: Clock },
      { title: 'Coordinate execution', description: 'Allocate and track shared team tasks.', icon: FolderKanban },
    ],
    benefits: [
      { audience: 'Organization', title: 'Structured frontline coordination', description: 'Keep squad attendance and task workflows visible to the right team role.', icon: Building2 },
      { audience: 'Team Leads', title: 'Daily work in one view', description: 'Review timesheets, requests, schedules, and squad tasks together.', icon: UserCheck },
      { audience: 'Employees', title: 'More direct team support', description: 'Use a clear team path for attendance updates and day-to-day questions.', icon: Users },
    ],
    faqs: [
      { question: 'Can Team Leads review attendance regularizations?', answer: 'Yes. Attendance regularization reviews are included in the Team Lead workflow.' },
      { question: 'What team planning tools are available?', answer: 'Team Leads can use task allocation and a shared team calendar alongside squad timesheet tracking.' },
    ],
    relatedItems: [
      { label: 'Shift Planning', description: 'Rosters, calendars, and shift coordination.', href: '/features/shift-planning', icon: CalendarCheck2 },
      { label: 'Employee Approvals', description: 'Attendance regularization review workflows.', href: '/features/employee-approvals', icon: UserCheck },
      { label: 'Employee Management', description: 'Team employee records and hierarchy.', href: '/features/employee-management', icon: Users },
    ],
  },
  {
    path: '/solutions/employees', type: 'solution', title: 'HRMS for Employees', eyebrow: 'Employee solution', icon: MonitorCheck, visualLabel: 'Employee self-service workspace',
    intro: 'Give employees one place for face attendance, leave, shifts, payslips, and documents.',
    description: 'Employee self-service brings common HR tasks into a mobile-friendly workspace. Employees can review attendance, apply for leave, access payroll documents, track tasks, and find employee information.',
    problems: [
      { title: 'Routine requests depend on handoffs', description: 'Give employees direct access to common HR tasks and records.' },
      { title: 'Personal records are difficult to find', description: 'Keep leave balances, shifts, payslips, and documents in one workspace.' },
      { title: 'Attendance is inconvenient', description: 'Support face check-ins through available browser, mobile, or kiosk flows.' },
    ],
    features: [
      { title: 'Attendance and shift details', description: 'Mark face attendance and review attendance history, shifts, and holidays.', icon: ScanFace },
      { title: 'Leave self-service', description: 'Check leave balances and submit requests through the employee workspace.', icon: CalendarCheck2 },
      { title: 'Payslips and documents', description: 'Access PDF payslips, Form 16, tasks, and stored employee documents.', icon: FileText },
    ],
    workflow: [
      { title: 'Open your workspace', description: 'Use the employee self-service experience from a supported device.', icon: MonitorCheck },
      { title: 'Complete an HR task', description: 'Check attendance, view shifts, or apply for leave.', icon: CalendarCheck2 },
      { title: 'Access your records', description: 'Find available payslips, tax summaries, and employee documents.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'A consistent employee channel', description: 'Make common HR actions available through a shared self-service workspace.', icon: Building2 },
      { audience: 'HR teams', title: 'Fewer routine lookups', description: 'Give employees direct access to available attendance, leave, and payroll records.', icon: UserPlus },
      { audience: 'Employees', title: 'Useful information in reach', description: 'Use one workspace for shifts, leave, payslips, and documents.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'Can employees apply for leave through self-service?', answer: 'Yes. Employees can review balances and submit leave requests from the self-service workspace.' },
      { question: 'Can employees download payslips and Form 16?', answer: 'Self-service includes access to PDF payslips and Form 16 summaries when they are available.' },
    ],
    relatedItems: [
      { label: 'Employee Self-Service', description: 'Attendance, leave, payslips, and documents.', href: '/features/employee-self-service', icon: MonitorCheck },
      { label: 'Leave Management', description: 'Balances, requests, and team calendars.', href: '/features/leave-management', icon: CalendarCheck2 },
      { label: 'Payslips', description: 'Employee payroll and tax documents.', href: '/features/payslips', icon: FileText },
    ],
  },
  {
    path: '/solutions/platform-modules', type: 'solution', title: 'One Platform, Connected HRMS Modules', eyebrow: 'Platform modules', icon: FolderKanban, visualLabel: 'Connected HRMS modules',
    intro: 'Bring core people, workforce, payroll, IT, and reporting workflows into a shared platform.',
    description: 'Technomold HRMS includes modules for employee management, attendance, leave, recruitment, performance, payroll, documents, reporting, and audit logs. Each module shares the HRMS workspace and its available organization data.',
    problems: [
      { title: 'Tools don’t share context', description: 'Reduce repeated handoffs by keeping connected HR workflows in one workspace.' },
      { title: 'Workforce processes are fragmented', description: 'Bring attendance, leave, and payroll tasks closer together.' },
      { title: 'Teams need different views', description: 'Use focused role portals to give teams access to relevant workflows.' },
    ],
    features: [
      { title: 'Core HR and employee records', description: 'Manage employee profiles, hierarchy, recruitment, and documents.', icon: Users },
      { title: 'Workforce operations', description: 'Connect face attendance, GPS, shifts, leave, and approvals.', icon: Clock },
      { title: 'Payroll and administration', description: 'Work with payroll, reporting, IT operations, and audit logs.', icon: Wallet },
    ],
    workflow: [
      { title: 'Configure shared organization data', description: 'Set up departments, branches, roles, and policies.', icon: Building2 },
      { title: 'Run everyday HR workflows', description: 'Use attendance, leave, employee records, and team tools.', icon: Users },
      { title: 'Connect payroll and reporting', description: 'Use approved workforce information in payroll and reports.', icon: BarChart3 },
    ],
    benefits: [
      { audience: 'Organization', title: 'Workflows in one platform', description: 'Use related HRMS modules with shared organizational context.', icon: Building2 },
      { audience: 'HR and IT', title: 'A clearer operating view', description: 'Access role-focused modules for people operations and IT administration.', icon: Settings2 },
      { audience: 'Employees and managers', title: 'Focused workspaces', description: 'Use portals shaped around the work each customer-facing role handles.', icon: Users },
    ],
    faqs: [
      { question: 'Which HRMS modules are available?', answer: 'The platform includes employee management, payroll, attendance, leave, recruitment, performance, reporting, document management, and audit logs, plus IT operations.' },
      { question: 'Do all roles use the same workspace?', answer: 'Technomold HRMS provides six role-focused customer-facing portals with permission-isolated views.' },
    ],
    relatedItems: [
      { label: 'Feature Overview', description: 'Browse module categories and dedicated pages.', href: '/resources/feature-overview', icon: Sparkles },
      { label: 'How It Works', description: 'See how setup and operations connect.', href: '/resources/how-it-works', icon: BookOpen },
      { label: 'Payroll Processing', description: 'Attendance and leave inputs for payroll.', href: '/features/payroll', icon: Wallet },
    ],
  },
  {
    path: '/solutions/multi-branch-teams', type: 'solution', title: 'HRMS for Multi-Branch Teams', eyebrow: 'Distributed teams', icon: MapPin, visualLabel: 'Multi-branch operations',
    intro: 'Coordinate employees, schedules, geofences, and attendance across branches and field sites.',
    description: 'Technomold HRMS supports multi-branch organizations with branch geofences, shift rosters, holiday calendars, and workforce views that can be used by office and field teams.',
    problems: [
      { title: 'Attendance spans multiple locations', description: 'Keep branch and client-site location context available with check-ins.' },
      { title: 'Schedules vary by team', description: 'Coordinate shift timings and rosters across branches.' },
      { title: 'Remote and office work is hard to compare', description: 'Use shared attendance and workforce views across distributed teams.' },
    ],
    features: [
      { title: 'Branch geofences', description: 'Configure location boundaries for branches or client sites.', icon: MapPin },
      { title: 'Shift and holiday calendars', description: 'Maintain rosters and holidays for teams working different schedules.', icon: CalendarCheck2 },
      { title: 'Attendance visibility', description: 'Review location-aware check-ins alongside live attendance information.', icon: BarChart3 },
    ],
    workflow: [
      { title: 'Add branches and sites', description: 'Set up organization locations and approved geofence zones.', icon: Building2 },
      { title: 'Plan local schedules', description: 'Configure shift timings, rosters, and holiday calendars.', icon: Clock },
      { title: 'Review distributed attendance', description: 'Use location and attendance context across branches and field teams.', icon: MapPin },
    ],
    benefits: [
      { audience: 'Organization', title: 'A shared multi-branch structure', description: 'Keep branches, teams, and local schedules in the same HRMS.', icon: Building2 },
      { audience: 'HR and managers', title: 'Location-aware coordination', description: 'Review attendance with branch, site, and shift context.', icon: MapPin },
      { audience: 'Field employees', title: 'Flexible attendance options', description: 'Use supported mobile and browser attendance flows at work sites.', icon: MonitorCheck },
    ],
    faqs: [
      { question: 'Can each branch use its own geofence?', answer: 'Geofence boundaries can be defined per branch or client site.' },
      { question: 'Can branches use different shifts and calendars?', answer: 'The HRMS supports branch shift rosters and holiday calendars for distributed teams.' },
    ],
    relatedItems: [
      { label: 'GPS Attendance', description: 'Geofenced check-ins across branches and sites.', href: '/features/gps-attendance', icon: MapPin },
      { label: 'Shift Planning', description: 'Coordinate roster patterns and calendars.', href: '/features/shift-planning', icon: CalendarCheck2 },
      { label: 'Reporting & Analytics', description: 'Workforce insights and attendance exports.', href: '/features/reporting', icon: BarChart3 },
    ],
  },
  {
    path: '/solutions/security-audit', type: 'solution', title: 'Security, Permissions & Audit Logs', eyebrow: 'Security and audit solution', icon: ShieldCheck, visualLabel: 'Permissions and activity',
    intro: 'Give organization and IT administrators role permissions and activity records to review.',
    description: 'The HRMS includes role-based access controls, account and access management, face audit tools, and security activity logs. Administrators can use the available records as part of their organization workflows.',
    problems: [
      { title: 'Access needs differ by role', description: 'Give teams role-focused workspaces and permission settings.' },
      { title: 'Activity is difficult to review', description: 'Keep security and face audit records available for administrator review.' },
      { title: 'IT records lack organization context', description: 'Connect user access and activity review to the HRMS workspace.' },
    ],
    features: [
      { title: 'Role-based permissions', description: 'Manage access according to the customer-facing role and its responsibilities.', icon: Users },
      { title: 'Account and access management', description: 'Maintain user access information through IT administration tools.', icon: Settings2 },
      { title: 'Audit activity', description: 'Review available security activity and face audit records.', icon: ShieldCheck },
    ],
    workflow: [
      { title: 'Assign role permissions', description: 'Configure the access associated with customer-facing roles.', icon: Users },
      { title: 'Maintain account access', description: 'Review user access information as teams join or change roles.', icon: Settings2 },
      { title: 'Review activity records', description: 'Use the available security and face audit logs for review.', icon: FileText },
    ],
    benefits: [
      { audience: 'Organization', title: 'Role-aligned workspace access', description: 'Use permission-isolated views for the six customer-facing portals.', icon: Building2 },
      { audience: 'IT administrators', title: 'Access records together', description: 'Keep account management and activity review in the IT workspace.', icon: ShieldCheck },
      { audience: 'HR teams', title: 'Attendance audit context', description: 'Use face audit records alongside attendance reviews.', icon: ScanFace },
    ],
    faqs: [
      { question: 'Does Technomold HRMS include role-based permissions?', answer: 'Yes. The platform includes role-based access controls and permission dashboards.' },
      { question: 'Which activity can administrators review?', answer: 'Available records include security activity and face audit logs for administrator review.' },
    ],
    relatedItems: [
      { label: 'Access Management', description: 'Role permissions and account access.', href: '/features/access-management', icon: ShieldCheck },
      { label: 'Face Attendance', description: 'Attendance checks and HR face audit tools.', href: '/features/face-attendance', icon: ScanFace },
      { label: 'IT Admin', description: 'Assets, accounts, and IT administration.', href: '/solutions/it-admin', icon: Laptop },
    ],
  },
];
