import {
  FilterTab,
  PortfolioProject,
} from '../data/projects';

export type InquiryServiceOption =
  | 'Real Estate Website'
  | 'Custom CRM'
  | 'Mobile/Web App'
  | 'AI Automation'
  | 'Other';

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

export const SERVICE_OPTIONS: InquiryServiceOption[] = [
  'Real Estate Website',
  'Custom CRM',
  'Mobile/Web App',
  'AI Automation',
  'Other',
];

export const BUDGET_OPTIONS: string[] = [
  '$1,500 – $3,500 (Focused MVP / Web Platform)',
  '$3,500 – $7,500 (Custom CRM / Multi-Role System)',
  '$7,500 – $15,000+ (Enterprise Platform / Full SaaS)',
  'Flexible / Need Architecture Scoping',
];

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
