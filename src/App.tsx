import { useEffect, useRef, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ModulePage } from './components/pages/ModulePage';
import { ExperiencePage } from './components/pages/ExperiencePage';
import { DemoModal } from './components/modals/DemoModal';
import { AuthEntryModal, type AuthEntryMode } from './components/modals/AuthEntryModal';
import { TrialModal } from './components/modals/TrialModal';
import { ComparisonAndModules } from './components/sections/ComparisonAndModules';
import { CtaBanner } from './components/sections/CtaBanner';
import { FaqSection } from './components/sections/FaqSection';
import { FeatureDeepDives } from './components/sections/FeatureDeepDives';
import { FeatureShowcase } from './components/sections/FeatureShowcase';
import { Hero } from './components/sections/Hero';
import { HowItWorks } from './components/sections/HowItWorks';
import { PricingSection } from './components/sections/PricingSection';
import { RolePortals } from './components/sections/RolePortals';
import { WorkflowsOverview } from './components/sections/WorkflowsOverview';
import { TrustStrip } from './components/sections/TrustStrip';
import { useTheme } from './hooks/useTheme';
import { EXPERIENCE_PAGES, MODULE_PAGES } from './data';
import type { TrialModalState } from './types/landing';
import { submitDemoRequest } from './services/api';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [trialModal, setTrialModal] = useState<TrialModalState>({ open: false });
  const [demoOpen, setDemoOpen] = useState(false);
  const [authEntryMode, setAuthEntryMode] = useState<AuthEntryMode | null>(null);
  const [pathname, setPathname] = useState(() => window.location.pathname.replace(/\/+$/, '') || '/');
  const [hash, setHash] = useState(() => window.location.hash);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const syncLocation = () => {
      setPathname(window.location.pathname.replace(/\/+$/, '') || '/');
      setHash(window.location.hash);
    };
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  useEffect(() => {
    if (!hash) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        const id = decodeURIComponent(hash.slice(1));
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [hash, pathname]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>('main h1');
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    });
  }, [pathname]);

  const modulePage = MODULE_PAGES.find((module) => module.path === pathname);
  const experiencePage = EXPERIENCE_PAGES.find((page) => page.path === pathname);

  const openTrial = (email?: string, plan?: string) => {
    setTrialModal({
      open: true,
      initialEmail: email ?? '',
      initialPlan: plan ?? 'Professional',
    });
  };

  const closeTrial = () => {
    setTrialModal((prev) => ({ ...prev, open: false }));
  };
  const openAuthEntry = (mode: AuthEntryMode) => setAuthEntryMode(mode);
  const closeAuthEntry = () => setAuthEntryMode(null);

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onStartTrial={() => openTrial()}
        onBookDemo={() => setDemoOpen(true)}
        onOpenAuth={openAuthEntry}
      />

      {modulePage ? (
        <ModulePage
          module={modulePage}
          onStartTrial={(email) => openTrial(email)}
          onBookDemo={() => setDemoOpen(true)}
        />
      ) : experiencePage ? (
        <ExperiencePage
          page={experiencePage}
          onStartTrial={(email) => openTrial(email)}
          onBookDemo={() => setDemoOpen(true)}
        />
      ) : pathname === '/' ? (
        <main>
          <Hero
            onStartTrial={(email) => openTrial(email)}
            onBookDemo={() => setDemoOpen(true)}
          />
          <TrustStrip />
          <FeatureShowcase onStartTrial={() => openTrial()} />
          <FeatureDeepDives />
          <RolePortals onBookDemo={() => setDemoOpen(true)} />
          <HowItWorks />
          <ComparisonAndModules />
          <PricingSection
            onSelectPlan={(planName) => openTrial(undefined, planName)}
            onBookDemo={() => setDemoOpen(true)}
          />
          <WorkflowsOverview />
          <FaqSection />
          <CtaBanner
            onStartTrial={(email) => openTrial(email)}
            onBookDemo={() => setDemoOpen(true)}
          />
        </main>
      ) : (
        <main className="flex min-h-[60vh] items-center justify-center px-6 py-24 text-center">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-400">404 · Page not found</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">This page isn’t here.</h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">The link may be outdated, or the address may have been typed incorrectly.</p>
            <a href="/" className="mt-8 inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700">Back to home</a>
          </div>
        </main>
      )}

      <Footer
        onStartTrial={() => openTrial()}
        onBookDemo={() => setDemoOpen(true)}
        onOpenAuth={openAuthEntry}
      />

      <TrialModal
        open={trialModal.open}
        initialEmail={trialModal.initialEmail}
        initialPlan={trialModal.initialPlan}
        onClose={closeTrial}
        onOpenAuth={openAuthEntry}
      />

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} onSubmitRequest={async (payload) => { await submitDemoRequest(payload); }} />
      <AuthEntryModal open={authEntryMode !== null} initialMode={authEntryMode ?? 'sign-in'} onClose={closeAuthEntry} />
    </div>
  );
}

export default App;
