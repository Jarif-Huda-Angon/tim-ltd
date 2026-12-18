import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  FILTER_TABS,
  ProjectStatus,
} from '../data/projects';
import {
  filterProjects,
  countProjectsByTab,
  validateInquiryForm,
  createInquirySubmission,
  formatOfferPrice,
  calculateMissedRevenueRecovery,
} from './portfolioLogic';

const ALLOWED_STATUSES: ProjectStatus[] = [
  'Live in Production',
  'Published on Google Play',
  'Active SaaS',
  'In Development',
];

test('all projects in src/data/projects.ts adhere to verified honesty and schema rules', () => {
  assert.ok(PROJECTS.length >= 10, 'Expected full verified portfolio dataset');

  for (const project of PROJECTS) {
    assert.ok(project.id.length > 0, 'Project id required');
    assert.ok(project.title.length > 0, 'Project title required');
    assert.ok(
      ALLOWED_STATUSES.includes(project.status),
      `Invalid status on ${project.id}: ${project.status}`
    );
    assert.ok(project.techStack.length >= 3, `${project.id} needs verified techStack`);
    assert.ok(project.architecture.length >= 2, `${project.id} needs architecture layers`);
    assert.ok(project.problem.length > 20, `${project.id} needs problem description`);
    assert.ok(project.solution.length > 20, `${project.id} needs solution description`);
  }

  const nelaza = PROJECTS.find((p) => p.id === 'nelaza-ltd');
  assert.ok(nelaza?.verticalBadge);
  assert.equal(nelaza?.verticalBadge?.domain, 'realestate.theitmechanics.com');

  const aim = PROJECTS.find((p) => p.id === 'aim-mechanics');
  assert.ok(aim, 'Expected AIM (AI Mechanics) project entry');
  assert.equal(aim?.title, 'AIM (AI Mechanics)');
  assert.equal(aim?.domainDisplay, 'ai-mechanics.net');

  const serialized = JSON.stringify(PROJECTS).toLowerCase();
  assert.equal(serialized.includes('baba'), false, 'Expected Project BaBa to be removed');
});

test('filterProjects filters accurately across all category tabs and search terms', () => {
  const all = filterProjects(PROJECTS, 'All');
  assert.equal(all.length, PROJECTS.length);

  for (const tab of FILTER_TABS) {
    const filtered = filterProjects(PROJECTS, tab);
    assert.equal(filtered.length, countProjectsByTab(PROJECTS, tab));
    assert.ok(filtered.length > 0, `Expected at least one project in tab ${tab}`);
  }

  const crms = filterProjects(PROJECTS, 'CRMs');
  assert.ok(crms.some((p) => p.id === '4ueducation-crm'));
  assert.ok(crms.some((p) => p.id === 'counselpilot'));
  assert.ok(crms.some((p) => p.id === 'gym-flow-ironledger'));

  const cyprusSearch = filterProjects(PROJECTS, 'All', 'Cyprus');
  assert.ok(cyprusSearch.some((p) => p.id === 'nelaza-ltd'));
  assert.ok(cyprusSearch.some((p) => p.id === 'sesula-kalamaki'));
  assert.ok(cyprusSearch.some((p) => p.id === 'burger-box-cyprus'));
});

test('validateInquiryForm rejects empty or invalid inputs and accepts valid briefs', () => {
  const emptyErrors = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    company: '',
    serviceNeeded: 'Custom CRM',
    estimatedBudget: '',
    projectBrief: 'Too short',
  });

  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.estimatedBudget);
  assert.ok(emptyErrors.projectBrief);

  const validErrors = validateInquiryForm({
    name: 'Elena Georgiou',
    email: 'elena@cyprusestates.com',
    company: 'Cyprus Estates Group',
    serviceNeeded: 'Real Estate Website',
    estimatedBudget: '$3,500 – $7,500 (Custom CRM / Multi-Role System)',
    projectBrief:
      'We need a custom property listing engine with off-plan development filters and direct WhatsApp lead qualification.',
  });

  assert.deepEqual(validErrors, {});
});

test('createInquirySubmission trims fields and assigns deterministic TIM reference ID', () => {
  const fixedDate = new Date('2026-12-16T08:30:00.000Z');
  const record = createInquirySubmission(
    {
      name: '  Elena Georgiou  ',
      email: ' elena@cyprusestates.com ',
      company: ' Cyprus Estates ',
      serviceNeeded: 'Real Estate Website',
      estimatedBudget: '$3,500 – $7,500 (Custom CRM / Multi-Role System)',
      projectBrief:
        'Custom property listing platform for Limassol developments with CRM lead sync.',
    },
    fixedDate
  );

  assert.ok(record.id.startsWith('TIM-'));
  assert.equal(record.name, 'Elena Georgiou');
  assert.equal(record.email, 'elena@cyprusestates.com');
  assert.equal(record.submittedAtIso, '2026-12-16T08:30:00.000Z');
});

test('formatOfferPrice and calculateMissedRevenueRecovery compute accurate business figures', () => {
  assert.equal(formatOfferPrice(299, 'EUR'), '€299');
  assert.equal(formatOfferPrice(299, 'USD'), '$330');
  assert.equal(formatOfferPrice(1200, 'EUR'), '€1,200');

  const roi = calculateMissedRevenueRecovery(12000, 45, 35);
  assert.equal(roi.extraDealsPerMonth, 1.6);
  assert.equal(roi.annualRecoverableEur, 226800);
});
