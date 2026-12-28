import { useState } from 'react';
import { ChevronDown, Globe, Mail, ShieldCheck } from 'lucide-react';
import { ENV } from '../../config/env';
import { FAQ_ITEMS } from '../../data';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="border-t border-slate-200/70 bg-slate-50/60 py-20 sm:py-28 dark:border-slate-800 dark:bg-slate-900/30"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial left column with clear descriptive guidance instead of filler imagery */}
            <div className="lg:col-span-5">
              <Badge className="mb-4">FAQ</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Questions teams ask before switching.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Understand how Technomold HRMS handles biometric privacy,
                multi-branch setup, regional languages, payroll automation, and
                transparent subscription pricing before rolling it out to your
                team.
              </p>

              <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      Privacy &amp; access control
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Role-isolated views across 6 customer-facing portals with encrypted sign-in flows.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      Multilingual onboarding
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Sign-in screens support English, Hindi (हिन्दी), and Telugu (తెలుగు) out of the box.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      Need a specific answer?
                    </div>
                    <a
                      href={`mailto:${ENV.supportEmail}`}
                      className="mt-0.5 inline-block text-xs font-semibold text-brand-700 hover:underline dark:text-brand-300"
                    >
                      {ENV.supportEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean open hairline accordion */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenId((prev) => (prev === item.id ? null : item.id))
                        }
                        className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-brand-700 dark:hover:text-brand-300"
                      >
                        <span className="text-base font-bold text-slate-900 dark:text-white">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-brand-600 dark:text-brand-400' : ''
                          }`}
                        />
                      </button>
                      {isOpen ? (
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.answer}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
