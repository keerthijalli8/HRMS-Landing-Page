import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  PlayCircle,
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { HeroProductPreview } from './HeroProductPreview';

interface HeroProps {
  onStartTrial: (email?: string) => void;
  onBookDemo: () => void;
}

const TRUST_POINTS = [
  'Employee self-service',
  'Attendance and shifts',
  'Payroll and payslips',
];

export function Hero({ onStartTrial, onBookDemo }: HeroProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid work email address.');
      return;
    }
    setEmailError('');
    onStartTrial(trimmed || undefined);
  };

  return (
    <section
      id="top"
      className="hero-radial relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Subtle architectural grid background */}
      <div
        className="bg-grid-subtle pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline & Conversion CTA */}
          <div className="animate-fade-up lg:col-span-6">
            <Badge className="mb-5 py-1.5 pl-2.5 pr-3.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
              </span>
              1:1 Face Biometrics · GPS Attendance · Multi-Tenant HRMS
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Track attendance, run payroll, and{' '}
              <span className="relative inline-block text-brand-600 dark:text-brand-400">
                empower every team.
                <svg
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full text-brand-300/80 dark:text-brand-500/50"
                  viewBox="0 0 280 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9.5C68 2.5 186 1.5 278 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              The HRMS for employee records, attendance, leave, and payroll. Bring
              everyday workforce workflows together and give six customer-facing
              roles a focused place for their work.
            </p>

            {/* Jibble-style inline email capture CTA */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 max-w-lg"
              noValidate
            >
              <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft transition-shadow focus-within:border-brand-400 focus-within:shadow-glow sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-900">
                <label htmlFor="hero-work-email" className="sr-only">
                  Work email address
                </label>
                <input
                  id="hero-work-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="Enter your work email"
                  className="w-full flex-1 bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
                />
                <Button type="submit" size="md" className="shrink-0 whitespace-nowrap">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              {emailError ? (
                <p className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {emailError}
                </p>
              ) : null}
            </form>

            {/* Secondary action + trust badges */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {TRUST_POINTS.map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                  {point}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-slate-200/80 pt-6 dark:border-slate-800">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 transition-colors hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-300"
              >
                <PlayCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                Book a product demo
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Product Preview */}
          <div className="animate-fade-up lg:col-span-6">
            <HeroProductPreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
