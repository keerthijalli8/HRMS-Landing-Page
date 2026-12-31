import { Globe, Mail } from 'lucide-react';
import { ENV } from '../../config/env';
import { Container } from '../ui/Container';
import type { AuthEntryMode } from '../modals/AuthEntryModal';

interface FooterProps {
  onStartTrial: () => void;
  onBookDemo: () => void;
  onOpenAuth: (mode: AuthEntryMode) => void;
}

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Face Attendance', href: '/features/face-attendance' },
      { label: 'GPS & Shift Rosters', href: '/features/gps-attendance' },
      { label: 'Leave & Approvals', href: '/features/leave-management' },
      { label: 'Payroll & Form 16', href: '/features/payroll' },
      { label: 'All 9 Platform Modules', href: '#modules' },
    ],
  },
  {
    title: 'Portals',
    links: [
      { label: 'Organization Admin', href: '#portals' },
      { label: 'IT Admin & Assets', href: '#portals' },
      { label: 'HR Manager', href: '#portals' },
      { label: 'Manager, Lead & Employee', href: '#portals' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Why Technomold', href: '#comparison' },
      { label: 'Pricing Plans', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
];

export function Footer({ onStartTrial, onBookDemo, onOpenAuth }: FooterProps) {
  const resolveHref = (href: string) =>
    href.startsWith('#') && window.location.pathname !== '/' ? `/${href}` : href;

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/technomold-logo-dark.png"
                alt="Technomold IT Solutions"
                className="h-8 w-auto"
              />
              <span className="rounded bg-brand-900/70 px-2 py-0.5 text-[11px] font-bold tracking-wider text-brand-300 ring-1 ring-inset ring-brand-700/60">
                HRMS
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              All-in-one multi-tenant HRMS featuring contactless 1:1 face verification,
              GPS attendance, payroll workflows, and six role-based workspaces for modern
              teams.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={`mailto:${ENV.supportEmail}`}
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-brand-300"
              >
                <Mail className="h-4 w-4 text-brand-400" />
                {ENV.supportEmail}
              </a>
              <div className="flex items-center gap-1.5 pt-1 text-xs text-slate-400">
                <Globe className="h-3.5 w-3.5 text-brand-400" />
                English · हिन्दी · తెలుగు
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={resolveHref(link.href)}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Action Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Get Started
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={onStartTrial}
                  className="text-sm font-medium text-brand-300 transition-colors hover:text-brand-200"
                >
                  Start Free Trial
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  Book a Live Demo
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenAuth('sign-in')} className="text-sm text-slate-400 transition-colors hover:text-white">
                  Workspace Sign In →
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenAuth('sign-up')} className="text-sm text-brand-300 transition-colors hover:text-brand-200">
                  Sign Up
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/90 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {ENV.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2 text-slate-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              All systems operational
            </span>
            <a href={resolveHref('#faq')} className="hover:text-slate-300">
              Privacy &amp; Security
            </a>
            <a href={`mailto:${ENV.salesEmail}`} className="hover:text-slate-300">
              Contact Sales
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
