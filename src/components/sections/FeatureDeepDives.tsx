import { CheckCircle2, FileText, MapPin, ScanFace } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

const FACE_DETAILS = [
  {
    title: 'Browser & kiosk ready',
    description:
      'Employees check in using existing laptops, tablets, or office entrance kiosks — eliminating expensive proprietary biometric wall hardware.',
  },
  {
    title: 'Dedicated HR audit review',
    description:
      'Every check-in event records shift context and review status so HR teams can quickly resolve missed punches or flagged entries.',
  },
  {
    title: 'Privacy-first handling',
    description:
      'Verification relies on encrypted matching workflows and explicit user consent notices rather than keeping unnecessary raw camera frames.',
  },
];

const CONNECTED_DETAILS = [
  {
    icon: ScanFace,
    title: 'Face & shift attendance',
    description:
      'Daily check-ins, breaks, late marks, and regularization requests stay tied to each employee’s assigned shift and branch.',
  },
  {
    icon: MapPin,
    title: 'GPS & field tracking',
    description:
      'Distributed and field teams record attendance with location verification against approved branch or client site geofences.',
  },
  {
    icon: FileText,
    title: 'Payroll & Form 16 readiness',
    description:
      'Approved attendance, leave balances, and loss-of-pay adjustments flow directly into monthly salary statements and Form 16 summaries.',
  },
];

export function FeatureDeepDives() {
  return (
    <section
      id="deep-dives"
      className="border-t border-slate-200/70 bg-white py-20 sm:py-28 dark:border-slate-800 dark:bg-slate-950"
    >
      <Container className="space-y-24 sm:space-y-28">
        {/* Band 1: Face Attendance — rich editorial text without redundant duplicate imagery */}
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Badge className="mb-4">Face Attendance</Badge>
              <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Review face attendance alongside everyday check-ins.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Technomold HRMS pairs browser-based contactless face attendance
                with structured check-in records. HR and managers review daily
                presence, exceptions, and shift alignment from one clean
                timeline without relying on manual registers or wall scanners.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
                {[
                  'Multilingual sign-in options in English, Hindi, and Telugu',
                  'Works alongside leave requests and shift regularization',
                  'Built-in audit trail for transparent HR review',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7 dark:divide-slate-800 dark:border-slate-800">
              {FACE_DETAILS.map((item, idx) => (
                <div key={item.title} className="flex gap-5 py-6">
                  <span className="font-mono text-sm font-bold text-brand-600 dark:text-brand-400">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Band 2: Connected Operations — structured descriptive breakdown */}
        <Reveal>
          <div className="grid grid-cols-1 gap-10 border-t border-slate-200/80 pt-20 lg:grid-cols-12 lg:gap-16 dark:border-slate-800">
            <div className="lg:col-span-5">
              <Badge className="mb-4">Connected Operations</Badge>
              <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Keep attendance, leave, and payroll information close.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                When attendance logs, shift calendars, leave quotas, and salary
                records live inside the same platform, HR stops exporting CSV
                sheets or reconciling mismatched dates at month-end. Teams gain
                consistent figures from check-in all the way to downloadable
                payslips.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
              {CONNECTED_DETAILS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border-t-2 border-brand-600/80 pt-5 dark:border-brand-500/70"
                  >
                    <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                    <h4 className="mt-3.5 text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
