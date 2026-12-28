import { CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS } from '../../data';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const STEP_CHECKLISTS: readonly string[][] = [
  [
    'Define branches, departments, and reporting hierarchy',
    'Set shift timings, holiday calendars, and leave quotas',
    'Upload company logos and assign role permissions',
  ],
  [
    'Add employees across all 6 customer-facing roles',
    'Run guided browser-based face enrollment per employee',
    'Assign laptops, software, and branch geofence zones',
  ],
  [
    'Track live attendance, late marks, and shift swaps',
    'Route leave and regularization approvals automatically',
    'Sync verified hours straight into monthly payroll and payslips',
  ],
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-28 dark:border-slate-800 dark:bg-slate-950"
    >
      <Container>
        <Reveal>
          <SectionHeading
            badge="Fast Rollout"
            title="Set up your HRMS in three clear steps."
            subtitle="Configure your organization structure, onboard teams across branches, and move straight into daily attendance, leave, and payroll workflows — no lengthy ERP consulting required."
          />

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon;
              const checklist = STEP_CHECKLISTS[idx] ?? [];
              return (
                <div
                  key={item.step}
                  className="border-t-2 border-brand-600 pt-6 dark:border-brand-500"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-3xl font-extrabold tracking-tight text-brand-600/90 dark:text-brand-400">
                      {item.step}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                      {item.detail}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {checklist.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
