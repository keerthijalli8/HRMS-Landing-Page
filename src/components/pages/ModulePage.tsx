import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
} from 'lucide-react';
import { CtaBanner } from '../sections/CtaBanner';
import { MODULE_PAGES } from '../../data';
import type { ModulePageContent } from '../../types/landing';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { getExclusivePageHero } from '../ui/ContentVisual';
import { Reveal } from '../ui/Reveal';

interface ModulePageProps {
  module: ModulePageContent;
  onBookDemo: () => void;
  onStartTrial: (email?: string) => void;
}

export function ModulePage({ module, onBookDemo, onStartTrial }: ModulePageProps) {
  const Icon = module.icon;
  const heroAsset = getExclusivePageHero(module.path);
  const [openFaq, setOpenFaq] = useState(0);
  const relatedModules = module.relatedPaths
    .map((path) => MODULE_PAGES.find((item) => item.path === path))
    .filter((item): item is ModulePageContent => Boolean(item));

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${module.title} | Technomold HRMS`;
    return () => {
      document.title = previousTitle;
    };
  }, [module.title]);

  return (
    <main className="overflow-hidden">
      {/* Hero — shows exclusive 1-of-1 image where assigned, otherwise crisp editorial summary */}
      <section className="hero-radial border-b border-slate-200/70 py-12 dark:border-slate-800 sm:py-16 lg:py-20">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 sm:text-sm"
          >
            <a href="/" className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/#features" className="transition-colors hover:text-brand-700 dark:hover:text-brand-300">
              Features
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="truncate text-slate-800 dark:text-slate-200">
              {module.title}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className={heroAsset ? 'lg:col-span-7' : 'lg:col-span-8'}>
              <a
                href="/#features"
                className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 transition-colors hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All features
              </a>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-300">
                {module.eyebrow}
              </p>
              <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                {module.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">
                {module.intro}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {module.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" onClick={() => onStartTrial()}>
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" onClick={onBookDemo}>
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
                      className="h-full w-full object-cover dark:brightness-95"
                    />
                  </div>
                  <figcaption className="absolute bottom-4 left-4 right-4 inline-flex max-w-max items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-soft backdrop-blur-md dark:bg-slate-950/90 dark:text-white dark:ring-1 dark:ring-white/10">
                    <Icon className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                    <span className="truncate">{module.visualLabel}</span>
                  </figcaption>
                </figure>
              </div>
            ) : (
              <div className="border-l-2 border-brand-600 pl-6 lg:col-span-4 dark:border-brand-500">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  Key highlights
                </p>
                <ul className="mt-4 space-y-3">
                  {module.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Module Overview — rich description instead of repeated stock photos */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <Badge className="mb-4">Module overview</Badge>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  A clearer way to manage {module.title.toLowerCase()}.
                </h2>
              </div>
              <div className="space-y-5 lg:col-span-7">
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {module.description}
                </p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Within Technomold HRMS, {module.title.toLowerCase()} works directly
                  alongside employee profiles, role-based workspaces, approvals, and
                  workforce reporting so teams operate from consistent information.
                </p>
                <div className="border-l-2 border-brand-500 pl-5">
                  <div className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700 dark:text-brand-300" />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Why organizations use it
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {module.organizationBenefit}
                      </p>
                    </div>
                  </div>
                </div>
                <ul className="grid gap-3 pt-2 sm:grid-cols-2">
                  {module.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 border-t border-slate-200 pt-3 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="border-y border-slate-200/70 bg-slate-50/60 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <Badge className="mb-4">What you can do</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Useful tools for the work that matters.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Explore the supported capabilities included with{' '}
                {module.title.toLowerCase()} and how each supports everyday HR operations.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2 xl:grid-cols-3">
            {module.features.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <Reveal key={feature.title} delayMs={index * 60}>
                  <article className="h-full border-t border-slate-200 pt-5 dark:border-slate-800">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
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

      {/* Workflow — rich step-by-step explanation */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <Badge className="mb-4">How it works</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                A practical workflow for {module.title.toLowerCase()}.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Follow the supported steps from initial setup through daily team execution and ongoing review.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {module.workflow.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.title} delayMs={index * 70}>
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
                Practical value for every team involved.
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-8 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800">
            {module.benefits.map((benefit, index) => {
              const BenefitIcon = benefit.icon;
              return (
                <Reveal key={benefit.audience} delayMs={index * 60}>
                  <article className="h-full pt-5 first:pt-0 md:px-6 md:pt-0 md:first:pl-0">
                    <div className="flex items-center justify-between gap-3">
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

      {/* Related modules */}
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Badge className="mb-4">Continue exploring</Badge>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  Related HRMS modules.
                </h2>
              </div>
              <a
                href="/#features"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
              >
                All features <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-x-8 gap-y-7 md:grid-cols-3">
            {relatedModules.map((related) => {
              const RelatedIcon = related.icon;
              return (
                <a
                  key={related.path}
                  href={related.path}
                  className="group border-t border-slate-200 pt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-4">
                    <RelatedIcon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {related.intro}
                  </p>
                </a>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-200/70 bg-slate-50/60 py-16 dark:border-slate-800 dark:bg-slate-900/30 sm:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <Badge className="mb-4">FAQs</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Questions about {module.title.toLowerCase()}.
              </h2>
            </div>
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {module.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const panelId = `module-faq-${index}`;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq((current) => (current === index ? -1 : index))}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="flex items-start gap-3">
                      <CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={panelId}
                      className="pb-5 pl-7 pr-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      {faq.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBanner
        onStartTrial={onStartTrial}
        onBookDemo={onBookDemo}
      />
    </main>
  );
}
