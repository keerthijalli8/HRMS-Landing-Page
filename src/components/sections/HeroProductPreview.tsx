import { useState } from 'react';
import {
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Download,
  LogOut,
  MapPin,
  Play,
  ScanFace,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useClockTimer } from '../../hooks/useClockTimer';

type PreviewTab = 'clockin' | 'team' | 'leaves' | 'payroll';

const PREVIEW_TABS: { id: PreviewTab; label: string; icon: typeof ScanFace }[] = [
  { id: 'clockin', label: 'Clock In', icon: ScanFace },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'leaves', label: 'Approvals', icon: CalendarCheck2 },
  { id: 'payroll', label: 'Payroll', icon: Wallet },
];

const INITIAL_TEAM = [
  { id: '1', name: 'Team member 01', role: 'Organization Admin', time: 'Example time', status: 'In Office', tone: 'emerald' },
  { id: '2', name: 'Team member 02', role: 'HR', time: 'Example time', status: 'Attendance record', tone: 'brand' },
  { id: '3', name: 'Team member 03', role: 'Field team', time: 'Example time', status: 'GPS attendance', tone: 'sky' },
  { id: '4', name: 'Team member 04', role: 'Manager', time: 'Example time', status: 'On Break', tone: 'amber' },
] as const;

const INITIAL_LEAVES = [
  { id: 'l1', name: 'Employee request 01', type: 'Casual Leave', dates: 'Example date range', balance: 'Example balance' },
  { id: 'l2', name: 'Employee request 02', type: 'Sick Leave', dates: 'Example date range', balance: 'Example balance' },
];

const TONE_DOT: Record<string, string> = {
  emerald: 'bg-emerald-500',
  brand: 'bg-brand-500',
  sky: 'bg-sky-500',
  amber: 'bg-amber-500',
};

const TONE_BADGE: Record<string, string> = {
  emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  brand: 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300',
  sky: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
};

export function HeroProductPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('clockin');
  const timer = useClockTimer();
  const [leaveDecisions, setLeaveDecisions] = useState<Record<string, 'approved' | 'rejected'>>({});

  const statusMeta = {
    clocked_in: {
      label: 'Example clock-in state',
      dot: 'bg-emerald-500',
      badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800',
    },
    on_break: {
      label: 'On Break',
      dot: 'bg-amber-500',
      badge: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800',
    },
    clocked_out: {
      label: 'Shift Completed',
      dot: 'bg-slate-400',
      badge: 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
    },
  }[timer.status];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Soft glow behind card */}
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-tr from-brand-200/50 via-teal-100/30 to-sky-100/40 blur-2xl dark:from-brand-900/40 dark:via-teal-900/20 dark:to-sky-900/20"
        aria-hidden="true"
      />

      {/* Floating Badge Top-Right */}
      <div className="animate-float absolute -right-2 -top-5 z-20 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 shadow-elevated sm:flex dark:border-slate-700 dark:bg-slate-900">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div>
          <div className="text-[11px] font-bold text-slate-900 dark:text-white">
            Face attendance
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            Illustrative concept
          </div>
        </div>
      </div>

      {/* Floating Badge Bottom-Left */}
      <div className="animate-float-delayed absolute -bottom-5 -left-3 z-20 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 shadow-elevated sm:flex dark:border-slate-700 dark:bg-slate-900">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-950/70 dark:text-brand-300">
          <MapPin className="h-4 w-4" />
        </span>
        <div>
          <div className="text-[11px] font-bold text-slate-900 dark:text-white">
            Location context
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">
            Example attendance area
          </div>
        </div>
      </div>

      {/* Main Interactive Product Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-elevated dark:border-slate-700/80 dark:bg-slate-900">
        {/* Mock Browser / App Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="rounded-md bg-white px-3 py-1 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700">
            Technomold HRMS · concept preview
          </div>
          <span className="text-[10px] font-semibold text-brand-600 dark:text-brand-400">
            Illustrative
          </span>
        </div>

        {/* Interactive Tab Switcher */}
        <div
          role="tablist"
          aria-label="Product preview views"
          className="grid grid-cols-4 gap-1 border-b border-slate-100 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
        >
          {PREVIEW_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-[11px] font-semibold transition-all sm:text-xs ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500 dark:text-slate-950'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="min-h-[340px] p-5 sm:p-6">
          {activeTab === 'clockin' ? (
            <div className="space-y-5">
              {/* Employee & Live Status */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-teal-400 text-sm font-bold text-white shadow-sm">
                    <span>SR</span>
                    <div
                      className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-white/90 shadow-[0_0_8px_#fff]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      Sample employee
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Employee record · Example shift
                    </div>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusMeta.badge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dot}`} />
                  {statusMeta.label}
                </span>
              </div>

              {/* Big Timer Display */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/90 p-5 text-center dark:border-slate-800 dark:bg-slate-800/50">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Today&apos;s tracked hours
                </div>
                <div className="mt-1.5 font-mono text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums dark:text-white sm:text-[42px]">
                  {timer.formattedTime}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                    Example start time
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                    Attendance location
                  </span>
                </div>
              </div>

              {/* Interactive Controls */}
              <div className="grid grid-cols-3 gap-2.5">
                {timer.status === 'clocked_in' ? (
                  <>
                    <button
                      type="button"
                      onClick={timer.takeBreak}
                      className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                    >
                      <Coffee className="h-4 w-4" />
                      Take Break
                    </button>
                    <button
                      type="button"
                      onClick={timer.clockOut}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3 py-3 text-xs font-bold text-white transition-colors hover:bg-rose-700"
                    >
                      <LogOut className="h-4 w-4" />
                      Out
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={timer.status === 'on_break' ? timer.clockIn : timer.reset}
                    className="col-span-3 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-xs font-bold text-white shadow-glow transition-colors hover:bg-brand-700"
                  >
                    <Play className="h-4 w-4" />
                    {timer.status === 'on_break' ? 'Resume Work Shift' : 'Start New Face Clock-In'}
                  </button>
                )}
              </div>

              {/* Micro stats row */}
              <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center dark:border-slate-800">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Attendance</div>
                  <div className="text-[10px] text-slate-500">History</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Shift</div>
                  <div className="text-[10px] text-slate-500">Details</div>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Leave</div>
                  <div className="text-[10px] text-slate-500">Information</div>
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === 'team' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Team attendance example
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sample records for this concept preview
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Example data
                </span>
              </div>

              <div className="space-y-2.5">
                {INITIAL_TEAM.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white dark:bg-slate-700">
                        {member.name
                          .split(' ')
                          .map((p) => p[0])
                          .join('')}
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-slate-900 ${TONE_DOT[member.tone]}`}
                        />
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {member.name}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {member.role} · {member.time}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${TONE_BADGE[member.tone]}`}
                    >
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeTab === 'leaves' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Leave requests example
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Interactive concept preview; changes are not saved
                  </p>
                </div>
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  {INITIAL_LEAVES.filter((l) => !leaveDecisions[l.id]).length} example requests
                </span>
              </div>

              <div className="space-y-3">
                {INITIAL_LEAVES.map((req) => {
                  const decision = leaveDecisions[req.id];
                  return (
                    <div
                      key={req.id}
                      className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white">
                            {req.name}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {req.type} · {req.dates}
                          </div>
                        </div>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700">
                          {req.balance}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        {decision ? (
                          <div className="flex w-full items-center justify-between rounded-lg bg-white px-3 py-1.5 text-xs font-semibold ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
                            <span
                              className={
                                decision === 'approved'
                                  ? 'inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400'
                                  : 'inline-flex items-center gap-1 text-rose-600 dark:text-rose-400'
                              }
                            >
                              {decision === 'approved' ? (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              ) : (
                                <X className="h-3.5 w-3.5" />
                              )}
                              {decision === 'approved' ? 'Approved' : 'Declined'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setLeaveDecisions((prev) => {
                                  const next = { ...prev };
                                  delete next[req.id];
                                  return next;
                                })
                              }
                              className="text-[11px] font-medium text-slate-500 underline hover:text-slate-800"
                            >
                              Undo
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setLeaveDecisions((prev) => ({
                                  ...prev,
                                  [req.id]: 'approved',
                                }))
                              }
                              className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                            >
                              <Check className="h-3.5 w-3.5" />
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setLeaveDecisions((prev) => ({
                                  ...prev,
                                  [req.id]: 'rejected',
                                }))
                              }
                              className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            >
                              <X className="h-3.5 w-3.5" />
                              Decline
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {activeTab === 'payroll' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Payroll summary example
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Example information for this concept preview
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Example
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Net Payroll
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                    Example amount
                  </div>
                  <div className="mt-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                    Payroll summary
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    LOP Deductions
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                    Example entry
                  </div>
                  <div className="mt-0.5 text-[10px] font-medium text-slate-500">
                    Payslip information
                  </div>
                </div>
              </div>

              <div className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Basic &amp; Allowances</span>
                  <span className="font-semibold text-slate-900 dark:text-white">Example amount</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-300">TDS &amp; PF Deductions</span>
                  <span className="font-semibold text-rose-600 dark:text-rose-400">Example deduction</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/80 pt-2 text-xs dark:border-slate-700">
                  <span className="font-bold text-slate-900 dark:text-white">Form 16 &amp; Payslips</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400">
                    <Download className="h-3.5 w-3.5" />
                    Payslip concept
                  </span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400">
        Illustrative CSS concept · sample records and values · not a live product screenshot
      </p>
    </div>
  );
}
