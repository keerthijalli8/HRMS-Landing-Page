import type { FaqItem } from '../types/landing';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f1',
    question: 'How does 1:1 face attendance protect employee privacy?',
    answer:
      'The face attendance flow includes face verification and liveness checks, with attendance review tools for HR. Contact the Technomold team for details about biometric data handling, retention, and consent practices.',
  },
  {
    id: 'f2',
    question: 'Do we need to buy dedicated biometric hardware or wall scanners?',
    answer:
      'No. Your teams can clock in from existing laptops, tablets, or smartphones with a standard browser camera. You can also set up a shared tablet kiosk at office entrances.',
  },
  {
    id: 'f3',
    question: 'Can we manage multiple branches, shifts, and remote employees?',
    answer:
      'Yes. Starter supports 1 branch, Professional supports 5 branches, and Enterprise supports up to 25 branches. Each branch can have custom GPS geofences, shift rosters, and holiday calendars.',
  },
  {
    id: 'f4',
    question: 'How does attendance connect to payroll and payslips?',
    answer:
      'Approved attendance, overtime, leave balances, and loss-of-pay (LOP) entries sync straight into the Payroll module. Employees can view salary breakdowns, tax deductions, and download PDF payslips and Form 16 summaries anytime.',
  },
  {
    id: 'f5',
    question: 'Which languages are supported on the sign-in screen?',
    answer:
      'The login and attendance experience supports English, Hindi (हिन्दी), and Telugu (తెలుగు) out of the box, making rollout effortless for diverse on-site and field teams.',
  },
  {
    id: 'f6',
    question: 'How much do we save by choosing annual billing?',
    answer:
      'Annual billing saves around 16% across all tiers—essentially two months free every year—with transparent INR pricing (₹999/yr Starter, ₹1,999/yr Professional, and ₹3,499/yr Enterprise).',
  },
];
