import { useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

interface CtaBannerProps {
  onStartTrial: (email?: string) => void;
  onBookDemo: () => void;
  title?: string;
  description?: string;
}

export function CtaBanner({ onStartTrial, onBookDemo, title, description }: CtaBannerProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onStartTrial(email.trim() || undefined);
  };

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-900 via-brand-900 to-brand-700 px-6 py-14 text-center text-white shadow-elevated sm:px-12 sm:py-20">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-200 ring-1 ring-inset ring-white/20">
                <ShieldCheck className="h-3.5 w-3.5" />
                Launch your workspace in minutes
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
                {title ?? 'Ready to simplify attendance, leaves & payroll?'}
              </h2>
              <p className="mt-4 text-base text-teal-100/90 sm:text-lg">
                {description ?? 'Start your 14-day free trial or schedule a quick walkthrough of all 6 Technomold HRMS portals with our product team.'}
              </p>

              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-lg flex-col gap-2.5 rounded-2xl bg-white/10 p-2 backdrop-blur-md ring-1 ring-white/20 sm:flex-row"
              >
                <label htmlFor="cta-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="cta-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="flex-1 rounded-xl bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
                />
                <Button type="submit" variant="inverse" size="md" className="shrink-0">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-teal-100/90">
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="inline-flex items-center gap-1.5 underline decoration-teal-300/60 underline-offset-4 transition-colors hover:text-white"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Prefer a guided demo? Book a slot
                </button>
                <span>No credit card required · Cancel anytime</span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
