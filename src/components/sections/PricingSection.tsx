import { useState } from 'react';
import { ArrowRight, Check, HardDrive, MapPin, Sparkles } from 'lucide-react';
import { PRICING_PLANS } from '../../data';
import type { BillingCycle } from '../../types/landing';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
  onBookDemo: () => void;
}

const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export function PricingSection({ onSelectPlan, onBookDemo }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('annual');

  return (
    <section
      id="pricing"
      className="border-t border-slate-200/70 bg-slate-50/70 py-20 sm:py-24 dark:border-slate-800 dark:bg-slate-900/35"
    >
      <Container>
        <Reveal>
          <SectionHeading
            badge="Simple, Transparent Pricing"
            title="Start free. Scale as every branch grows."
            subtitle="Straightforward subscription tiers with GST invoicing, instant license provisioning, and zero hidden hardware fees."
          />

          {/* Billing Toggle */}
          <div className="mt-8 flex items-center justify-center">
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-xl px-5 py-2 text-sm font-semibold transition-all ${
                  billing === 'monthly'
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-brand-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold transition-all ${
                  billing === 'annual'
                    ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Annual
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    billing === 'annual'
                      ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                      : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}
                >
                  Save 16%
                </span>
              </button>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Every tier includes browser-based attendance, role-based access, and GST
            invoicing. Upgrade smoothly as your branches, storage needs, and HR
            workflows expand — no hardware lock-in or surprise per-feature add-ons.
          </p>

          {/* Plan Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            {PRICING_PLANS.map((plan) => {
              const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
              const isEnterprise = plan.id === 'PLN-ENT';

              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-3xl border bg-white p-7 transition-all duration-200 dark:bg-slate-900 ${
                    plan.popular
                      ? 'border-brand-500 shadow-elevated ring-2 ring-brand-500/20 lg:-my-3 lg:p-8'
                      : 'border-slate-200 shadow-soft hover:border-brand-300 dark:border-slate-800 dark:hover:border-brand-700'
                  }`}
                >
                  {plan.popular ? (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-3.5 py-1 text-xs font-bold text-white shadow-sm dark:bg-brand-500 dark:text-slate-950">
                        <Sparkles className="h-3.5 w-3.5" />
                        Most Popular
                      </span>
                    </div>
                  ) : null}

                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                      {plan.tagline}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        {formatINR(price)}
                      </span>
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        / {billing === 'annual' ? 'year' : 'month'}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {billing === 'annual'
                        ? `Billed annually · Equivalent to ${formatINR(Math.round(plan.annualPrice / 12))}/mo`
                        : `Or ${formatINR(plan.annualPrice)}/year when billed annually`}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        <MapPin className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                        {plan.branches} {plan.branches === 1 ? 'Branch' : 'Branches'}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        <HardDrive className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                        {plan.storageGb} GB Storage
                      </span>
                    </div>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3 border-t border-slate-100 pt-6 dark:border-slate-800">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      fullWidth
                      size="lg"
                      variant={plan.popular ? 'primary' : 'outline'}
                      onClick={() => (isEnterprise ? onBookDemo() : onSelectPlan(plan.name))}
                    >
                      {plan.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <p className="mt-2.5 text-center text-[11px] text-slate-400">
                      14-day free trial · No credit card required
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
