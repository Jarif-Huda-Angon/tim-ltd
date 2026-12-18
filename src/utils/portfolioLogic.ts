import {
  FilterTab,
  PortfolioProject,
} from '../data/projects';

export type InquiryServiceOption =
  | 'Custom Web Platform'
  | 'Custom CRM'
  | 'Mobile/Web App'
  | 'AI Automation'
  | 'Real Estate Vertical'
  | 'Real Estate Website'
  | 'Other';

export type CurrencyCode = 'EUR' | 'USD';

export interface InquiryFormInput {
  name: string;
  email: string;
  company: string;
  serviceNeeded: InquiryServiceOption;
  estimatedBudget: string;
  projectBrief: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  estimatedBudget?: string;
  projectBrief?: string;
}

export interface SubmittedInquiry extends InquiryFormInput {
  id: string;
  submittedAtIso: string;
}

export interface RoiCalculation {
  annualRecoverableEur: number;
  extraDealsPerMonth: number;
}

export const SERVICE_OPTIONS: InquiryServiceOption[] = [
  'Custom Web Platform',
  'Custom CRM',
  'Mobile/Web App',
  'AI Automation',
  'Real Estate Vertical',
  'Other',
];

export const BUDGET_OPTIONS: string[] = [
  '€299/mo (12-Mo Rent-to-Own Web Platform)',
  '$1,500 – $3,500 (Focused MVP / Web Platform)',
  '$3,500 – $7,500 (Custom CRM / Multi-Role System)',
  '$7,500 – $15,000+ (Enterprise Platform / Full SaaS)',
  'Flexible / Need Architecture Scoping',
];

export const EUR_TO_USD_RATE = 1.09;

/**
 * Formats EUR base price into EUR or USD cleanly rounded to nearest 10 when converted.
 */
export function formatOfferPrice(eurAmount: number, currency: CurrencyCode): string {
  if (currency === 'USD') {
    const converted = Math.round((eurAmount * EUR_TO_USD_RATE) / 10) * 10;
    return `$${converted.toLocaleString('en-US')}`;
  }
  return `€${Math.round(eurAmount).toLocaleString('en-US')}`;
}

/**
 * Calculates conservative annual recoverable revenue from missed/slow follow-ups
 * assuming 10% of missed inquiries close with instant AI lead capture & CRM routing.
 */
export function calculateMissedRevenueRecovery(
  avgCommissionEur: number,
  monthlyLeads: number,
  missedRatePct: number
): RoiCalculation {
  const safeCommission = Math.max(0, avgCommissionEur);
  const safeLeads = Math.max(0, monthlyLeads);
  const safeMissed = Math.max(0, Math.min(100, missedRatePct));

  const extraDealsPerMonth = safeLeads * (safeMissed / 100) * 0.1;
  const annualRecoverableEur = Math.round(extraDealsPerMonth * safeCommission * 12);

  return {
    annualRecoverableEur,
    extraDealsPerMonth: Number(extraDealsPerMonth.toFixed(1)),
  };
}

/**
 * Filters portfolio projects by category tab and optional search term.
 */
export function filterProjects(
  projects: PortfolioProject[],
  activeTab: FilterTab,
  searchQuery = ''
): PortfolioProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesTab =
      activeTab === 'All' || project.categories.includes(activeTab);

    if (!matchesTab) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle,
      project.industry,
      project.status,
      project.domainDisplay,
      project.summary,
      ...project.techStack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Counts projects matching a specific filter tab.
 */
export function countProjectsByTab(
  projects: PortfolioProject[],
  tab: FilterTab
): number {
  if (tab === 'All') {
    return projects.length;
  }
  return projects.filter((p) => p.categories.includes(tab)).length;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates project inquiry inputs without silently substituting fallback values.
 */
export function validateInquiryForm(
  input: InquiryFormInput
): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const trimmedEmail = (input.email || '').trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your work or direct email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  if (!input.estimatedBudget || !input.estimatedBudget.trim()) {
    errors.estimatedBudget = 'Please select an estimated budget range.';
  }

  if (!input.projectBrief || input.projectBrief.trim().length < 15) {
    errors.projectBrief =
      'Please share a brief overview of your goals or system requirements (at least 15 characters).';
  }

  return errors;
}

/**
 * Creates a deterministic, structured inquiry record once validation passes.
 */
export function createInquirySubmission(
  input: InquiryFormInput,
  now: Date = new Date()
): SubmittedInquiry {
  const suffix = String(now.getTime()).slice(-6);
  return {
    id: `TIM-${suffix}`,
    name: input.name.trim(),
    email: input.email.trim(),
    company: input.company.trim(),
    serviceNeeded: input.serviceNeeded,
    estimatedBudget: input.estimatedBudget.trim(),
    projectBrief: input.projectBrief.trim(),
    submittedAtIso: now.toISOString(),
  };
}
