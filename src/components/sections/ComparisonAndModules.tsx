import { Check, X } from 'lucide-react';
import { COMPARISON_ROWS, PLATFORM_MODULES } from '../../data';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ComparisonAndModules() {
  return (
    <section
      id="modules"
      className="border-t border-slate-200/70 bg-slate-50/50 py-20 sm:py-28 dark:border-slate-800 dark:bg-slate-900/30"
    >
      <Container>
        {/* Modular Architecture — editorial image + open hairline module index */}
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Badge className="mb-4">Modular Architecture</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                HRMS modules for connected workforce tasks.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Employee records, attendance, leave, payroll, IT administration,
                and reporting all connect inside one clean workspace.
              </p>
            </div>
            <div className="lg:col-span-7">
              <figure className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800">
                <div className="aspect-[16/9] w-full">
                  <img
                    src="/images/connected-hr-modules.jpg"
                    alt="Central HRMS hub connected to surrounding modular capabilities"
                    loading="lazy"
                    className="h-full w-full object-cover dark:brightness-95"
                  />
                </div>
              </figure>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="group border-t border-slate-200 py-6 transition-colors hover:border-brand-400 dark:border-slate-800 dark:hover:border-brand-600"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {mod.name}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {mod.category}
                    </span>
                  </div>
                  <p className="mt-2.5 pl-8 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {mod.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Clean open hairline comparison table */}
        <Reveal>
          <div id="comparison" className="mt-28">
            <SectionHeading
              badge="Why Switch"
              title="Leave legacy punch machines & spreadsheets behind."
              subtitle="See how Technomold HRMS compares to manual HR workflows and aging biometric terminals."
            />

            <div className="mx-auto mt-12 max-w-4xl overflow-x-auto">
              <table className="w-full min-w-[580px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-slate-200 text-xs font-bold uppercase tracking-wider dark:border-slate-800">
                    <th className="py-4 pr-6 text-slate-500 dark:text-slate-400">
                      Workflow
                    </th>
                    <th className="px-6 py-4 text-slate-500 dark:text-slate-400">
                      Spreadsheets / Legacy
                    </th>
                    <th className="rounded-t-2xl bg-brand-50/70 px-6 py-4 text-brand-800 dark:bg-brand-950/40 dark:text-brand-300">
                      Technomold HRMS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-sm dark:divide-slate-800">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.capability}>
                      <td className="py-4 pr-6 font-semibold text-slate-900 dark:text-white">
                        {row.capability}
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-start gap-2">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                          <span>{row.legacy}</span>
                        </span>
                      </td>
                      <td className="bg-brand-50/50 px-6 py-4 font-medium text-slate-900 dark:bg-brand-950/25 dark:text-slate-100">
                        <span className="inline-flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                          <span>{row.technomold}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
