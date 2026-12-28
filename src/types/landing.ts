import type { LucideIcon } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

export type BillingCycle = 'monthly' | 'annual';

export type FeatureTabId = 'attendance' | 'gps' | 'leave' | 'payroll' | 'admin';

export type RolePortalId =
  | 'admin'
  | 'it-admin'
  | 'hr'
  | 'manager'
  | 'team-lead'
  | 'employee';

export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export interface NavDropdownGroup {
  label: string;
  items: NavDropdownItem[];
}

export interface NavLinkItem {
  label: string;
  href?: string;
  dropdown?: NavDropdownGroup[];
}

export interface FeatureTab {
  id: FeatureTabId;
  label: string;
  shortLabel: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
}

export interface RolePortal {
  id: RolePortalId;
  name: string;
  shortName: string;
  routeHint: string;
  tagline: string;
  description: string;
  capabilities: string[];
  accentBg: string;
  accentText: string;
  icon: LucideIcon;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
}

export interface PlatformModule {
  id: string;
  name: string;
  category: 'Core HR' | 'Workforce' | 'Finance' | 'Talent' | 'Analytics' | 'Security' | 'IT Ops';
  description: string;
  icon: LucideIcon;
}

export interface ModulePageContent {
  path: string;
  title: string;
  eyebrow: string;
  intro: string;
  description: string;
  highlights: string[];
  organizationBenefit: string;
  visualLabel: string;
  icon: LucideIcon;
  visualKind: 'people' | 'face' | 'map' | 'calendar' | 'workflow' | 'payroll' | 'documents' | 'assets' | 'access' | 'reporting' | 'self-service' | 'organization';
  features: ModulePageFeature[];
  workflow: ModulePageStep[];
  benefits: ModulePageBenefit[];
  faqs: ModulePageFaq[];
  relatedPaths: string[];
}

export interface ModulePageFeature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ModulePageStep {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ModulePageBenefit {
  audience: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ModulePageFaq {
  question: string;
  answer: string;
}

export interface ExperiencePageContent {
  path: string;
  type: 'solution' | 'resource';
  resourceKind?: 'how-it-works' | 'product-demonstration' | 'feature-overview' | 'faqs';
  title: string;
  eyebrow: string;
  intro: string;
  description: string;
  icon: LucideIcon;
  visualLabel: string;
  problems: { title: string; description: string }[];
  features: ModulePageFeature[];
  workflow: ModulePageStep[];
  benefits: ModulePageBenefit[];
  faqs: ModulePageFaq[];
  relatedItems: NavDropdownItem[];
}

export interface ComparisonRow {
  capability: string;
  legacy: string;
  technomold: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  branches: number;
  storageGb: number;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrialModalState {
  open: boolean;
  initialEmail?: string;
  initialPlan?: string;
}
