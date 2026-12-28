import { ScanFace, Settings2, Sparkles } from 'lucide-react';
import type { HowItWorksStep } from '../types/landing';

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Configure your workspace',
    description:
      'Configure branches, departments, shift timings, location zones, leave information, and organization branding.',
    detail: 'Workspace setup',
    icon: Settings2,
  },
  {
    step: '02',
    title: 'Invite teams and complete employee setup',
    description:
      'Add employees and configure the customer-facing role workspaces used by your organization.',
    detail: 'Employee enrollment',
    icon: ScanFace,
  },
  {
    step: '03',
    title: 'Track attendance, review requests, and run payroll',
    description:
      'Review attendance, process leave decisions, and use relevant workforce information in payroll workflows.',
    detail: 'Workforce workflows',
    icon: Sparkles,
  },
];
