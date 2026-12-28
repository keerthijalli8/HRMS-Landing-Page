import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { ROLE_PORTALS } from '../../data';
import type { RolePortalId } from '../../types/landing';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface RolePortalsProps {
  onBookDemo: () => void;
}

interface RoleEditorialDetails {
  audience: string;
  dailyFocus: string;
  keyOutcome: string;
  connectedWith: string;
}

const ROLE_DETAILS: Record<RolePortalId, RoleEditorialDetails> = {
  admin: {
    audience: 'Founders, Directors & Operations Heads',
    dailyFocus:
      'Set up departments, approval hierarchies, branch policies, company branding, and organization-wide reporting without juggling multiple spreadsheets.',
    keyOutcome: 'Clear structural governance across every branch, department, and policy change.',
    connectedWith: 'HR policies, Role permissions, Licensing & Organization reports',
  },
  'it-admin': {
    audience: 'IT Administrators & Systems Leads',
    dailyFocus:
      'Track company laptops and software allocations, review account access, handle internal helpdesk tickets, and monitor operational security activity from one dedicated console.',
    keyOutcome: 'Full visibility over employee hardware, account lifecycle, and internal IT requests.',
    connectedWith: 'User accounts, Document storage, Asset inventory & Activity records',
  },
  hr: {
    audience: 'HR Managers & People Operations Teams',
    dailyFocus:
      'Coordinate candidate onboarding, employee records, attendance audits, shift rosters, leave quotas, LOP adjustments, benefits, and monthly payroll cycles.',
    keyOutcome: 'End-to-end people operations kept connected around one accurate employee record.',
    connectedWith: 'Onboarding, Attendance, Leaves, Shifts, Payroll & Compliance records',
  },
  manager: {
    audience: 'Department & Functional Managers',
    dailyFocus:
      'Monitor team attendance trends, approve leave and regularization requests promptly, assign projects and tasks, conduct appraisals, and review department reports.',
    keyOutcome: 'Faster approvals and better visibility into team workload and attendance coverage.',
    connectedWith: 'Team attendance, Leave queue, Projects, Performance & Department reports',
  },
  'team-lead': {
    audience: 'Squad Leads & Project Coordinators',
    dailyFocus:
      'Keep daily shift coordination smooth by reviewing squad timesheets, handling attendance regularization checks, assigning tasks, and tracking shared team calendars.',
    keyOutcome: 'Reliable day-to-day execution without chasing status updates over chat or email.',
    connectedWith: 'Timesheets, Regularization, Team calendar & Personal self-service',
  },
  employee: {
    audience: 'Office, Hybrid & Field Employees',
    dailyFocus:
      'Complete contactless face attendance, view shift schedules and holiday lists, submit leave requests, check balances, download payslips and Form 16, and access company documents.',
    keyOutcome: 'Simple, mobile-friendly self-service with zero waiting on HR for routine requests.',
    connectedWith: 'Attendance, Leave balance, Payslips, Holidays, Tasks & Support',
  },
};

export function RolePortals({ onBookDemo }: RolePortalsProps) {
  const [selectedId, setSelectedId] = useState<RolePortalId>('hr');
  const activeRole =
    ROLE_PORTALS.find((role) => role.id === selectedId) ?? ROLE_PORTALS[0];
  const details = ROLE_DETAILS[activeRole.id];
  const ActiveIcon = activeRole.icon;
  const showOverviewImage = activeRole.id === 'hr';

  return (
    <section
      id="portals"
      className="border-t border-slate-200/70 bg-slate-50/50 py-20 sm:py-28 dark:border-slate-800 dark:bg-slate-900/30"
    >
      <Container>
        <Reveal>
          <SectionHeading
            badge="6 Role-Based Portals"
            title="One platform. Six focused workspaces."
            subtitle="Unlike cluttered one-size-fits-all dashboards, Technomold HRMS gives every role a clean, permission-isolated portal tailored to their daily responsibilities."
          />

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial left-rail selector */}
            <div
              role="tablist"
              aria-label="HRMS role portals"
              className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:divide-y lg:divide-slate-200/80 lg:border-y lg:border-slate-200/80 dark:lg:divide-slate-800 dark:lg:border-slate-800"
            >
              {ROLE_PORTALS.map((role) => {
                const Icon = role.icon;
                const active = role.id === selectedId;
                return (
                  <button
                    key={role.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedId(role.id)}
                    className={`flex items-center gap-3 border-l-2 px-4 py-3.5 text-left transition-colors ${
                      active
                        ? 'border-brand-600 bg-white text-brand-700 dark:border-brand-400 dark:bg-slate-900/80 dark:text-brand-300'
                        : 'border-transparent text-slate-600 hover:border-slate-300 hover:bg-white/60 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:bg-slate-900/40 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold">
                        {role.shortName}
                      </div>
                      <div className="hidden truncate text-[11px] font-normal text-slate-500 sm:block dark:text-slate-400">
                        {role.tagline}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active portal rich editorial brief — zero overlapping images on tab switch */}
            <div className="lg:col-span-8">
              <div
                className={`grid grid-cols-1 gap-8 ${
                  showOverviewImage ? 'md:grid-cols-12 md:items-start' : ''
                }`}
              >
                <div className={showOverviewImage ? 'md:col-span-7' : 'max-w-3xl'}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${activeRole.accentBg} ${activeRole.accentText}`}
                      >
                        <ActiveIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                          {activeRole.name}
                        </h3>
                        <p className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                          {activeRole.tagline}
                        </p>
                      </div>
                    </div>
                    <Badge variant="neutral">
                      <code className="font-mono text-[11px]">{activeRole.routeHint}</code>
                    </Badge>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {activeRole.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {details.dailyFocus}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                    {activeRole.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-2.5 border-t border-slate-200/80 py-3 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  {!showOverviewImage ? (
                    <dl className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-6 sm:grid-cols-3 dark:border-slate-800">
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Designed for
                        </dt>
                        <dd className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {details.audience}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Key outcome
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {details.keyOutcome}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Connected areas
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {details.connectedWith}
                        </dd>
                      </div>
                    </dl>
                  ) : null}

                  <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-6 dark:border-slate-800">
                    <Button variant="outline" size="sm" onClick={onBookDemo}>
                      Discuss {activeRole.shortName} workflows
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Compass className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                      Role-isolated permissions across all 6 portals
                    </span>
                  </div>
                </div>

                {showOverviewImage ? (
                  <div className="md:col-span-5">
                    <figure className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800">
                      <div className="aspect-[4/3] w-full">
                        <img
                          src="/images/six-role-workspaces.jpg"
                          alt="Six connected minimalist workspace zones representing Technomold HRMS customer-facing role portals"
                          loading="lazy"
                          className="h-full w-full object-cover dark:brightness-95"
                        />
                      </div>
                      <figcaption className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        Six role-specific views sharing one connected HRMS database — select any role tab to read its responsibilities and connected workflows.
                      </figcaption>
                    </figure>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
