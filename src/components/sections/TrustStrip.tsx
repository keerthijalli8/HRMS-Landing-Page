import { Building2, Check } from 'lucide-react';
import { INDUSTRIES } from '../../data';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

export function TrustStrip() {
  const workflowAreas = ['Employee management', 'Attendance & shifts', 'Leave & approvals', 'Payroll & payslips'];
  return (
    <section className="border-y border-slate-200/80 bg-slate-50/70 py-10 dark:border-slate-800 dark:bg-slate-900/40">
      <Container>
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            HRMS workflows for distributed and multi-branch organizations
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {INDUSTRIES.map((industry) => (
              <span
                key={industry}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300"
              >
                <Building2 className="h-4 w-4 text-brand-600/80 dark:text-brand-400/80" />
                {industry}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            {workflowAreas.map((area) => (
              <div key={area} className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <Check className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                {area}
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
