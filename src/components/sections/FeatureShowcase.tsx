import { useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  LayoutDashboard,
  MapPin,
  Maximize2,
  MonitorCheck,
  Play,
  ScanFace,
  Users,
  VideoOff,
  Wallet,
} from 'lucide-react';
import { ENV } from '../../config/env';
import { FEATURE_TABS } from '../../data';
import type { FeatureTabId } from '../../types/landing';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface FeatureShowcaseProps {
  onStartTrial: () => void;
}

const FEATURE_VISUALS: Record<
  FeatureTabId,
  { src: string; alt: string; caption: string; sublabel: string }
> = {
  attendance: {
    src: '/images/face-attendance-checkin.jpg',
    alt: 'Office professional completing contactless face attendance at a sleek kiosk',
    caption: 'Contactless check-in',
    sublabel: 'Browser, tablet & lobby kiosk ready',
  },
  gps: {
    src: '/images/gps-geofencing-branches.jpg',
    alt: 'Three connected branch offices with geofence boundaries and location pins',
    caption: 'Multi-branch geofencing',
    sublabel: 'Verified location & shift context',
  },
  leave: {
    src: '/images/leave-calendar-planner.jpg',
    alt: 'Printed calendar and planner spread for employee leave and shift scheduling',
    caption: 'Leave & approval calendars',
    sublabel: 'Clear quotas, team overlap & routing',
  },
  payroll: {
    src: '/images/payroll-finance-desk.jpg',
    alt: 'Clean finance desk with calculator, reports, and laptop stand for payroll review',
    caption: 'Attendance to payroll',
    sublabel: 'Connected records & salary statements',
  },
  admin: {
    src: '/images/it-security-governance.jpg',
    alt: 'Frosted teal security shield linking enterprise devices and access tokens',
    caption: 'Assets & role governance',
    sublabel: 'Devices, accounts & audit visibility',
  },
};

const DEMO_HIGHLIGHTS = [
  { id: 'overview', label: 'HRMS Dashboard Overview', desc: 'Live KPIs, alerts, and org-wide status at a glance.', icon: LayoutDashboard },
  { id: 'employees', label: 'Employee Management', desc: 'Profiles, departments, hierarchy, and onboarding.', icon: Users },
  { id: 'face', label: 'Face Attendance', desc: 'Contactless 1:1 biometric check-in with anti-spoof checks.', icon: ScanFace },
  { id: 'gps', label: 'GPS Attendance', desc: 'Geofenced site verification for branch and field teams.', icon: MapPin },
  { id: 'leave', label: 'Leave Management', desc: 'Balance quotas, calendars, and multi-level approvals.', icon: CalendarDays },
  { id: 'payroll', label: 'Payroll', desc: 'Automated LOP sync, tax deductions, and PDF payslips.', icon: Wallet },
  { id: 'ess', label: 'Employee Self-Service', desc: 'Shifts, payslips, Form 16, tasks, and documents.', icon: MonitorCheck },
  { id: 'org', label: 'Organization Management', desc: 'Branches, policies, branding, and role permissions.', icon: Building2 },
] as const;

function ProductDemoVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isActivated, setIsActivated] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [selectedHighlightId, setSelectedHighlightId] = useState<string>(DEMO_HIGHLIGHTS[0].id);

  const videoUrl = ENV.demoVideoUrl;
  const posterUrl = ENV.demoVideoPosterUrl || '/images/business-reports-laptop.jpg';
  const hasVideoSource = Boolean(videoUrl) && !hasLoadError;
  const selectedHighlight =
    DEMO_HIGHLIGHTS.find((item) => item.id === selectedHighlightId) ?? DEMO_HIGHLIGHTS[0];

  const handlePlayClick = () => {
    setIsActivated(true);
    if (hasVideoSource) {
      window.requestAnimationFrame(() => {
        const el = videoRef.current;
        if (el) {
          el.play().catch(() => {
            // Browser playback policies or user pause leave native controls available.
          });
        }
      });
    }
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (typeof el.requestFullscreen === 'function') {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="product-demo"
      aria-label="Technomold HRMS product demonstration video"
      className="border-t border-slate-200/70 bg-slate-50/60 py-20 sm:py-28 dark:border-slate-800 dark:bg-slate-900/35"
    >
      <Container>
        <Reveal>
          <SectionHeading
            badge="Product Walkthrough"
            title="See Technomold HRMS in action."
            subtitle="Take a guided tour across attendance, GPS verification, leave approvals, payroll automation, and organization-wide HR controls."
          />

          <div className="mx-auto mt-12 max-w-5xl">
            {/* Responsive 16:9 Video Frame */}
            <div className="overflow-hidden rounded-3xl bg-slate-950 shadow-elevated ring-1 ring-slate-200/80 dark:ring-slate-800">
              <div className="relative aspect-video w-full bg-slate-950">
                {isActivated && hasVideoSource ? (
                  <>
                    <video
                      ref={videoRef}
                      src={videoUrl}
                      poster={posterUrl}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label="Technomold HRMS product demonstration video"
                      onError={() => setHasLoadError(true)}
                      className="h-full w-full bg-slate-950 object-contain"
                    >
                      Your browser does not support embedded HTML5 video playback.
                    </video>
                    <button
                      type="button"
                      onClick={handleFullscreen}
                      aria-label="Enter fullscreen playback"
                      title="Fullscreen"
                      className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/75 px-2.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-slate-900"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Fullscreen</span>
                    </button>
                  </>
                ) : isActivated && !hasVideoSource ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-brand-950 px-6 text-center text-white">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-300 ring-1 ring-white/15">
                      <VideoOff className="h-7 w-7" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold sm:text-xl">
                      {hasLoadError
                        ? 'Unable to load the demo video'
                        : 'Demo video source not configured yet'}
                    </h3>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {hasLoadError
                        ? 'The configured video stream could not be played. Verify the media URL and format, or check back shortly.'
                        : 'Set VITE_DEMO_VIDEO_URL in your environment configuration to enable inline product demo playback with native controls and fullscreen support.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsActivated(false);
                        setHasLoadError(false);
                      }}
                      className="mt-5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20"
                    >
                      Back to preview
                    </button>
                  </div>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
                    <img
                      src={posterUrl}
                      alt="Laptop displaying Technomold HRMS teal analytics and workforce trends"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-slate-950/35"
                      aria-hidden="true"
                    />

                    {/* Top Bar inside Poster */}
                    <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2 sm:inset-x-6 sm:top-5">
                      <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/65 px-3 py-1 text-[11px] font-semibold text-teal-200 ring-1 ring-white/15 backdrop-blur-md">
                        <img
                          src="/technomold-icon.png"
                          alt=""
                          className="h-4 w-4 rounded-sm"
                        />
                        Technomold HRMS · Walkthrough
                      </span>
                      <span className="rounded-full bg-slate-950/65 px-3 py-1 text-[11px] font-semibold text-slate-200 ring-1 ring-white/15 backdrop-blur-md">
                        {hasVideoSource ? 'HD · Controls included' : 'Guided preview'}
                      </span>
                    </div>

                    {/* Center Accessible Play Button */}
                    <button
                      type="button"
                      onClick={handlePlayClick}
                      aria-label={
                        hasVideoSource
                          ? 'Play Technomold HRMS product demonstration video'
                          : 'Open Technomold HRMS product demo video notice'
                      }
                      className="group relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-white shadow-glow ring-4 ring-white/30 transition-all duration-200 hover:scale-105 hover:bg-brand-500 focus-visible:outline-white sm:h-20 sm:w-20"
                    >
                      <Play className="ml-1 h-7 w-7 fill-current transition-transform duration-200 group-hover:scale-110 sm:h-8 sm:w-8" />
                    </button>

                    <div className="relative z-10 mt-5 max-w-lg">
                      <h3 className="text-lg font-extrabold tracking-tight text-white drop-shadow-sm sm:text-2xl">
                        {selectedHighlight.label}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-100/90 drop-shadow-sm sm:text-sm">
                        {selectedHighlight.desc}
                      </p>
                    </div>

                    <div className="absolute inset-x-4 bottom-4 z-10 hidden items-center justify-between text-[11px] text-slate-200/90 sm:inset-x-6 sm:flex">
                      <span>8 core workflows · Desktop &amp; mobile ready</span>
                      <span>Audio starts only when you press play</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Open hairline-ruled chapter strip (no heavy box grid) */}
            <div
              className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-slate-200 pt-2 sm:grid-cols-4 dark:border-slate-800"
              aria-label="Product demo chapters"
            >
              {DEMO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                const isSelected = item.id === selectedHighlightId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedHighlightId(item.id)}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-2.5 border-b-2 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-brand-600 text-brand-700 dark:border-brand-400 dark:text-brand-300'
                        : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="text-xs font-semibold leading-snug">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function FeatureShowcase({ onStartTrial }: FeatureShowcaseProps) {
  const [activeId, setActiveId] = useState<FeatureTabId>('attendance');
  const activeTab = FEATURE_TABS.find((tab) => tab.id === activeId) ?? FEATURE_TABS[0];
  const visual = FEATURE_VISUALS[activeTab.id];

  return (
    <>
      <section id="features" className="bg-white py-20 sm:py-28 dark:bg-slate-950">
        <Container>
          <Reveal>
            <SectionHeading
              badge="Core Capabilities"
              title="Everything you need to run HR from clock-in to payday."
              subtitle="Explore how Technomold HRMS replaces disconnected spreadsheets, wall scanners, and email threads with one unified workspace."
            />

            {/* Clean editorial underline tab navigation */}
            <div
              role="tablist"
              aria-label="HRMS feature categories"
              className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-x-2 gap-y-2 border-b border-slate-200 dark:border-slate-800"
            >
              {FEATURE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveId(tab.id)}
                    className={`relative -mb-px inline-flex items-center gap-2 border-b-2 px-4 py-3.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-brand-600 text-brand-700 dark:border-brand-400 dark:text-brand-300'
                        : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Open editorial split — no nested box-in-box borders */}
            <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Badge className="mb-4">{activeTab.badge}</Badge>
                <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {activeTab.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeTab.description}
                </p>

                <ul className="mt-6 divide-y divide-slate-100 border-y border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                  {activeTab.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 py-3 text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Button onClick={onStartTrial}>
                    Try {activeTab.shortLabel} Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <a
                    href="#pricing"
                    className="text-sm font-semibold text-slate-600 transition-colors hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-300"
                  >
                    Compare plans →
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-elevated ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800">
                  <div className="aspect-[4/3] w-full">
                    <img
                      key={visual.src}
                      src={visual.src}
                      alt={visual.alt}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02] dark:brightness-95"
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-soft backdrop-blur-md sm:right-auto dark:bg-slate-950/90 dark:ring-1 dark:ring-white/10">
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {visual.caption}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {visual.sublabel}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
      <ProductDemoVideo />
    </>
  );
}
