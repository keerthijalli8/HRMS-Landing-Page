import { ArrowRight } from 'lucide-react';
import { MODULE_PAGES } from '../../data';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const FEATURE_PATHS = [
  '/features/employee-management',
  '/features/face-attendance',
  '/features/payroll',
];

export function WorkflowsOverview() {
  const workflows = FEATURE_PATHS
    .map((path) => MODULE_PAGES.find((module) => module.path === path))
    .filter((module) => Boolean(module));

  return (
    <section className="border-t border-slate-200/70 bg-white py-20 sm:py-28 dark:border-slate-800 dark:bg-slate-950">
      <Container>
        <Reveal>
          <SectionHeading
            badge="Product workflows"
            title="A clear path through everyday HR work."
            subtitle="Explore how employee records, attendance, and payroll come together across Technomold HRMS."
          />

          <figure className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl bg-slate-100 shadow-elevated ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800">
            <div className="aspect-[16/9] w-full sm:aspect-[21/9]">
              <img
                src="/images/hr-workflows-office.jpg"
                alt="HR team members reviewing workforce schedules and records together in a bright office"
                loading="lazy"
                className="h-full w-full object-cover object-center dark:brightness-95"
              />
            </div>
          </figure>

          <div className="mt-12 grid gap-x-10 md:grid-cols-3">
            {workflows.map((module) => {
              if (!module) return null;
              const Icon = module.icon;
              return (
                <a
                  key={module.path}
                  href={module.path}
                  className="group border-t border-slate-200 py-6 transition-colors hover:border-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-800 dark:hover:border-brand-500"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {module.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {module.intro}
                  </p>
                </a>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
