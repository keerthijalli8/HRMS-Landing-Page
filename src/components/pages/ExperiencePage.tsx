import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Play,
} from 'lucide-react';
import { CtaBanner } from '../sections/CtaBanner';
import { FAQ_ITEMS, MODULE_PAGES } from '../../data';
import type { ExperiencePageContent } from '../../types/landing';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { getExclusivePageHero } from '../ui/ContentVisual';
import { Reveal } from '../ui/Reveal';

interface ExperiencePageProps {
  page: ExperiencePageContent;
  onBookDemo: () => void;
  onStartTrial: (email?: string) => void;
}

function ResourceFaqGroups() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const categories = [
    {
      title: 'Attendance and privacy',
      items: FAQ_ITEMS.filter((item) => ['f1', 'f2', 'f5'].includes(item.id)),
    },
    {
      title: 'Branches and workforce operations',
      items: FAQ_ITEMS.filter((item) => item.id === 'f3'),
    },
    {
      title: 'Payroll and plans',
      items: FAQ_ITEMS.filter((item) => ['f4', 'f6'].includes(item.id)),
    },
  ];

  return (
    <div className="space-y-10">
      {categories.map((category) => (
        <div key={category.title}>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {category.title}
          </h3>
          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {category.items.map((item) => {
              const isOpen = openQuestion === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenQuestion((current) => (current === item.id ? null : item.id))
                    }
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="flex items-start gap-3">
                      <CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <p className="pb-5 pl-7 pr-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function FeatureModuleGroups() {
  const categories = [
    {
      title: 'Employee & organization management',
      paths: [
        '/features/employee-management',
        '/features/organization-management',
        '/features/employee-self-service',
      ],
    },
    {
      title: 'Attendance & workforce',
      paths: [
        '/features/face-attendance',
        '/features/gps-attendance',
        '/features/shift-management',
        '/features/shift-planning',
        '/features/leave-management',
        '/features/employee-approvals',
      ],
    },
    {
      title: 'Payroll & administration',
      paths: [
        '/features/payroll',
        '/features/payslips',
        '/features/salary-management',
        '/features/it-asset-management',
        '/features/access-management',
        '/features/reporting',
      ],
    },
  ];

  return (
    <div className="space-y-12">
      {categories.map((category) => (
        <div key={category.title}>
          <h3 className="border-b border-slate-200 pb-3 text-xl font-extrabold tracking-tight text-slate-900 dark:border-slate-800 dark:text-white">
            {category.title}
          </h3>
          <div className="mt-2 grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
            {category.paths.map((path) => {
              const module = MODULE_PAGES.find((item) => item.path === path);
              if (!module) return null;
              const Icon = module.icon;
              return (
                <a
                  key={path}
                  href={path}
                  className="group border-b border-slate-200 py-5 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                  </div>
                  <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {module.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {module.intro}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {module.highlights.slice(0, 2).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </a>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function RelatedCards({ page }: { page: ExperiencePageContent }) {
  return (
    <div className="grid gap-x-8 md:grid-cols-3">
      {page.relatedItems.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={`${item.label}-${item.href}`}
            href={item.href}
            className="group border-t border-slate-200 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-800"
          >
            <div className="flex items-center justify-between gap-4">
              <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
              <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
              {item.label}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {item.description}
            </p>
          </a>
        );
      })}
    </div>
  );
}

export function ExperiencePage({ page, onBookDemo, onStartTrial }: ExperiencePageProps) {
  const isResource = page.type === 'resource';
  const isDemo = page.resourceKind === 'product-demonstration';
  const isFeatureOverview = page.resourceKind === 'feature-overview';
  const isFaqResource = page.resourceKind === 'faqs';
  const heroAsset = getExclusivePageHero(page.path);
  const Icon = page.icon;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${page.title} | Technomold HRMS`;
    return () => {
      document.title = previousTitle;
    };
  }, [page.title]);

  return (
    <main className="overflow-hidden">
      {/* Hero — exclusive image only on assigned key pages; crisp editorial summary on others */}
      <section className="hero-radial border-b border-slate-200/70 py-12 dark:border-slate-800 sm:py-16 lg:py-20">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 sm:text-sm"
          >
            <a href="/" className="hover:text-brand-700 dark:hover:text-brand-300">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={isResource ? '/resources/how-it-works' : '/solutions/platform-modules'}
              className="hover:text-brand-700 dark:hover:text-brand-300"
            >
              {isResource ? 'Resources' : 'Solutions'}
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="truncate text-slate-800 dark:text-slate-200">
              {page.title}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className={heroAsset ? 'lg:col-span-7' : 'lg:col-span-8'}>
              <Badge className="mb-4">{page.eyebrow}</Badge>
              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                {page.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">
                {page.intro}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {page.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => onStartTrial()}>
                  Start Free Trial <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={onBookDemo}>
                  Book a Demo
                </Button>
              </div>
            </div>

            {heroAsset ? (
              <div className="lg:col-span-5">
                <figure className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-elevated ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800">
                  <div className="aspect-[4/3] w-full">
                    <img
                      src={heroAsset.src}
                      alt={heroAsset.alt}
                      className="h-full w-full object-cover object-top dark:brightness-95"
                    />
                  </div>
                  <figcaption className="absolute bottom-4 left-4 right-4 inline-flex max-w-max items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-soft backdrop-blur-md dark:bg-slate-950/90 dark:text-white dark:ring-1 dark:ring-white/10">
                    <Icon className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                    <span className="truncate">{page.visualLabel}</span>
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div className="border-l-2 border-brand-600 pl-6 lg:col-span-4 dark:border-brand-500">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  {isResource ? 'Included in this guide' : 'Primary focus areas'}
                </p>
                <ul className="mt-4 space-y-3">
                  {page.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature.title}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span>{feature.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      {isDemo ? (
        <section className="py-14 sm:py-20">
          <Container>
            <Reveal>
              <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <Badge className="mb-4">Product overview</Badge>
                  <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    See how the HRMS areas connect.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    The demonstration follows a practical path through organization
                    setup, attendance, leave approvals, payroll, and employee
                    self-service. Book a guided walkthrough to discuss the workflows
                    relevant to your organization.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {page.features.map((feature) => (
                      <Badge key={feature.title} variant="neutral">
                        {feature.title}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 p-6 text-center text-white shadow-elevated ring-1 ring-slate-200/80 dark:ring-slate-700 sm:p-10">
                    <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-15" />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-white shadow-glow ring-4 ring-white/20">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                    <h3 className="relative mt-5 text-xl font-extrabold sm:text-2xl">
                      Guided product walkthrough
                    </h3>
                    <p className="relative mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                      Schedule a live walkthrough with the Technomold team to explore
                      the workflows relevant to your organization.
                    </p>
                    <Button className="relative mt-5" variant="inverse" onClick={onBookDemo}>
                      Book a Demo <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {isFeatureOverview ? (
        <section className="border-y border-slate-200/70 bg-slate-50/60 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-20">
          <Container>
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <Badge className="mb-4">Feature directory</Badge>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  Explore capabilities by category.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Browse every employee, attendance, shift, payroll, and administration
                  capability inside Technomold HRMS.
                </p>
              </div>
            </Reveal>
            <FeatureModuleGroups />
          </Container>
        </section>
      ) : null}

      {isFaqResource ? (
        <section className="py-16 sm:py-20">
          <Container>
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <Badge className="mb-4">Help and answers</Badge>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  Browse common product questions.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Answers are grouped by attendance, privacy, multi-branch operations,
                  payroll, and subscription plans.
                </p>
              </div>
            </Reveal>
            <ResourceFaqGroups />
            <div className="mt-12">
              <h3 className="mb-4 text-lg font-extrabold text-slate-900 dark:text-white">
                Explore next
              </h3>
              <RelatedCards page={page} />
            </div>
          </Container>
        </section>
      ) : null}

      {/* Challenges / Topics */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <Badge className="mb-4">
                  {isResource ? 'What you will learn' : 'Challenges addressed'}
                </Badge>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  {isResource
                    ? 'A guided way to explore Technomold HRMS.'
                    : `A better way to support ${page.title.replace(/^HRMS for /, '').toLowerCase()}.`}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  {isResource
                    ? 'Use the resource sections below to understand product areas and their relationship to everyday HR work.'
                    : 'Bring the people, requests, and operational records relevant to this team into a clear, connected workflow.'}
                </p>
              </div>
              <div className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
                {page.problems.map((problem, index) => (
                  <article
                    key={problem.title}
                    className="border-t border-slate-200 py-5 dark:border-slate-800"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {isResource ? 'Topic' : `Challenge 0${index + 1}`}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                      {problem.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {problem.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Capabilities / Product areas */}
      <section className="border-y border-slate-200/70 bg-slate-50/60 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <Badge className="mb-4">
                {isResource ? 'Product areas' : 'Relevant HRMS features'}
              </Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {isResource
                  ? 'The capabilities behind the workflow.'
                  : 'Tools for the work this team handles.'}
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
            {page.features.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <Reveal key={feature.title} delayMs={index * 60}>
                  <article className="h-full border-t border-slate-200 pt-5 dark:border-slate-800">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                      <FeatureIcon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {feature.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Step-by-step workflow */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <Badge className="mb-4">{isResource ? 'A simple path' : 'How it works'}</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {isResource
                  ? 'Follow the product story step by step.'
                  : 'A clear workflow from setup to daily work.'}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {page.description}
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {page.workflow.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.title} delayMs={index * 60}>
                  <article className="h-full border-t-2 border-brand-600 pt-5 dark:border-brand-500">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-extrabold text-brand-600 dark:text-brand-400">
                        0{index + 1}
                      </span>
                      <StepIcon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="border-y border-slate-200/70 bg-slate-50/60 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <Badge className="mb-4">Business benefits</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Relevant value for the people involved.
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-8 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800">
            {page.benefits.map((benefit, index) => {
              const BenefitIcon = benefit.icon;
              return (
                <Reveal key={benefit.audience} delayMs={index * 60}>
                  <article className="h-full pt-5 first:pt-0 md:px-6 md:pt-0 md:first:pl-0">
                    <div className="flex items-center justify-between">
                      <Badge variant="neutral">{benefit.audience}</Badge>
                      <BenefitIcon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {benefit.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {!isFaqResource ? (
        <section className="py-16 sm:py-20">
          <Container>
            <Reveal>
              <div className="mb-8">
                <Badge className="mb-4">Related content</Badge>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  Keep exploring Technomold HRMS.
                </h2>
              </div>
              <RelatedCards page={page} />
            </Reveal>
          </Container>
        </section>
      ) : null}

      {!isFaqResource && page.faqs.length > 0 ? (
        <section className="border-t border-slate-200/70 bg-slate-50/60 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-20">
          <Container>
            <Reveal>
              <div className="mx-auto mb-8 max-w-2xl text-center">
                <Badge className="mb-4">FAQs</Badge>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  Questions about {page.title.toLowerCase()}.
                </h2>
              </div>
              <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {page.faqs.map((faq, index) => (
                  <details key={faq.question} className="group" open={index === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-bold text-slate-900 marker:content-none sm:text-base dark:text-white">
                      <span className="flex items-start gap-3">
                        <CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                        {faq.question}
                      </span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="pb-5 pl-7 pr-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      <CtaBanner onStartTrial={onStartTrial} onBookDemo={onBookDemo} />
    </main>
  );
}
