export { NAV_LINKS } from './navigation';
export { INDUSTRIES, FEATURE_TABS } from './marketing';
export { MODULE_PAGES } from './modules';
export { ROLE_PORTALS } from './portals';

import type { ExperiencePageContent } from '../types/landing';
import { SOLUTION_PAGES } from './solutions';
import { RESOURCE_PAGES } from './resources';

export const EXPERIENCE_PAGES: ExperiencePageContent[] = [
  ...SOLUTION_PAGES,
  ...RESOURCE_PAGES,
];

export { HOW_IT_WORKS } from './howItWorks';
export { PLATFORM_MODULES } from './modules';
export { COMPARISON_ROWS } from './comparison';
export { PRICING_PLANS } from './pricing';
export { FAQ_ITEMS } from './faqs';
