import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Globe,
  Database,
  Check,
} from 'lucide-react';
import { ECOSYSTEM_STRIP, OFFICIAL_CHANNELS } from '../data/projects';
import { TimLogo } from './TimLogo';
import { NeonCard } from './NeonCard';

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookCall: () => void;
}

type SolutionTab = 'mother-agency' | 'saas-ecosystem' | 'real-estate';

const SOLUTION_VIEWS: Record<
  SolutionTab,
  {
    headline: string;
    description: string;
    pillars: { label: string; detail: string }[];
    rows: { label: string; value: string; highlight?: boolean }[];
  }
> = {
  'mother-agency': {
    headline: 'The Mother Agency (theitmechanics.com)',
    description:
      'Full-cycle software engineering for custom client web platforms, B2B food marketplaces, hospitality systems, and internal enterprise CRMs.',
    pillars: [
      { label: '01. Scope', detail: 'Relational data models and conversion architecture mapped directly to business operations.' },
      { label: '02. Build & AI', detail: 'React, Next.js, TypeScript, Express, and reliable server-side LLM automation.' },
      { label: '03. Launch', detail: 'Deployed across custom web domains and Google Play with clear post-launch support.' },
    ],
    rows: [
      { label: 'Client Deployments', value: 'Cyprus · Europe · South Asia' },
      { label: 'Core Delivery', value: 'Web · CRM · Android · AI Workflows' },
      { label: 'Automation Layer', value: 'LLM APIs · WhatsApp · Sheets Sync' },
    ],
  },
  'saas-ecosystem': {
    headline: 'Proprietary SaaS & Vertical Engines',
    description:
      'TIM builds and operates its own production software—reusing battle-tested multi-tenant engines to accelerate client systems.',
    pillars: [
      { label: '01. 11s Intake', detail: 'Student GPA and budget captured in 11 seconds, or IG URL ingested with zero prompts.' },
      { label: '02. Workflows', detail: 'Personalized professor outreach synthesis, meal vision tracking, or instant SLA routing.' },
      { label: '03. Live Sync', detail: '7-stage Kanban tracking and reliable two-way Google Sheets persistence.' },
    ],
    rows: [
      { label: 'ScholarBridge', value: 'Web + Google Play', highlight: true },
      { label: 'CounselPilot', value: '11s Triage · 7-Stage CRM' },
      { label: 'AIM (AI Mechanics) · D-Raw', value: 'IG-to-Web AI & Gym Floor OS' },
    ],
  },
  'real-estate': {
    headline: 'TIM Real Estate (realestate.theitmechanics.com)',
    description:
      'Dedicated industry vertical building custom property development platforms, fast unit search filters, and automated buyer inquiry pipelines.',
    pillars: [
      { label: '01. Taxonomy', detail: 'Separates off-plan developments, penthouses, and ready residences cleanly.' },
      { label: '02. Search', detail: 'Zero-reload filtering across Cyprus districts, bedrooms, and build phase.' },
      { label: '03. Routing', detail: 'Captures viewing requests directly beside floorplans and unit specifications.' },
    ],
    rows: [
      { label: 'Flagship Proof', value: 'Nelaza Ltd (nelazaltd.com)', highlight: true },
      { label: 'Search UX', value: 'District · Beds · Build Stage' },
      { label: 'Lead Routing', value: 'Direct Viewing & CRM Capture' },
    ],
  },
};

const PLATFORM_STACK = [
  'Nelaza Ltd (nelazaltd.com)',
  '4UEducation CRM',
  'ScholarBridge (Web & Google Play)',
  'CounselPilot SaaS',
  'AIM (AI Mechanics)',
  'D-Raw Floor OS',
  'Gym-Flow CRM',
  'Sesula Kalamaki Cyprus',
  'Burger Box Cyprus',
  'ITFoodOnline · AllFoodOnline B2B',
  'Lifeline Group Portal',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onBookCall,
}) => {
  const [activeTab, setActiveTab] = useState<SolutionTab>('mother-agency');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const currentView = SOLUTION_VIEWS[activeTab];

  const handleTabChange = (tab: SolutionTab) => {
    setActiveTab(tab);
    setActiveStepIdx(0);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-black/[0.08] tim-grid-surface dark:border-white/[0.08]"
    >
      <div className="pointer-events-none absolute inset-0 tim-hero-glow" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 md:pt-20 md:pb-16 lg:px-8">
        {/* 2-Column Executive Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Preserved TIM Positioning Copy with Apple/Shopify Editorial Restraint */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-4 flex flex-col gap-1 text-xs font-medium text-[#6E6E73] sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 dark:text-[#A1A1AA]">
              <span className="font-semibold text-[#C81E37] dark:text-[#FB566E]">
                {OFFICIAL_CHANNELS.motherAgencyDomain}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span>AI Automation, Custom Software &amp; Proprietary SaaS Studio</span>
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] dark:text-[#F5F5F7]">
              Engineering Intelligent Software &amp; Digital Systems That Scale Businesses.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg dark:text-[#A1A1AA]">
              From custom real estate engines and AI-powered CRMs to cross-platform mobile apps,
              TIM builds practical, high-performance digital products.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-black whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] sm:w-auto dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white dark:focus-visible:outline-[#F5F5F7]"
              >
                <span>Explore Case Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-black/[0.12] bg-white px-7 py-3 text-sm font-semibold text-[#1D1D1F] transition-colors duration-150 hover:border-black/30 hover:bg-[#F5F5F7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] sm:w-auto dark:border-white/[0.14] dark:bg-[#14151A] dark:text-[#F5F5F7] dark:hover:border-white/30 dark:hover:bg-[#1C1E26]"
              >
                <span>Book a Strategy Call</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Verified Architecture Footprint */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#6E6E73] dark:text-[#A1A1AA]">
              <span>Full-Stack Web &amp; Android</span>
              <span aria-hidden="true">·</span>
              <span>Multi-Tenant AI CRMs</span>
              <span aria-hidden="true">·</span>
              <a
                href={OFFICIAL_CHANNELS.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-black/20 underline-offset-4 transition-colors hover:text-[#1D1D1F] hover:decoration-[#1D1D1F] dark:decoration-white/25 dark:hover:text-white dark:hover:decoration-white"
              >
                Verified GitHub Repositories
              </a>
            </div>
          </div>

          {/* Right Column: Clean Apple / Shopify Executive Solution Card */}
          <div className="flex flex-col lg:col-span-5">
            <div className="tim-command-box flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-3 border-b border-black/[0.07] pb-4 dark:border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <TimLogo size="md" />
                    <div>
                      <div className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        TIM Solution Overview
                      </div>
                      <div className="text-xs text-[#6E6E73] dark:text-[#A1A1AA]">
                        Parent Agency &amp; Product Studio
                      </div>
                    </div>
                  </div>
                  <a
                    href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C81E37] hover:underline whitespace-nowrap shrink-0 dark:text-[#FB566E]"
                  >
                    <span>TIM Real Estate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Clean Apple-style Segmented Tab Bar */}
                <div
                  role="tablist"
                  aria-label="TIM Business Division Views"
                  className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-[#F5F5F7] p-1 dark:bg-[#0B0C0F]"
                >
                  {[
                    { id: 'mother-agency' as const, label: 'Agency Core' },
                    { id: 'saas-ecosystem' as const, label: 'In-House SaaS' },
                    { id: 'real-estate' as const, label: 'Real Estate' },
                  ].map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleTabChange(tab.id)}
                        className={`rounded-lg px-1.5 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap sm:px-2.5 sm:text-xs ${
                          active
                            ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#1E2028] dark:text-[#F5F5F7]'
                            : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Business Summary */}
                <div className="mt-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {activeTab === 'mother-agency' && (
                      <Layers className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" />
                    )}
                    {activeTab === 'saas-ecosystem' && (
                      <Database className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" />
                    )}
                    {activeTab === 'real-estate' && (
                      <Globe className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" />
                    )}
                    <span>{currentView.headline}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
                    {currentView.description}
                  </p>

                  {/* Clean Interactive Delivery Milestones */}
                  <div className="mt-5 border-t border-black/[0.07] pt-4 dark:border-white/[0.08]">
                    <div className="grid grid-cols-3 gap-2">
                      {currentView.pillars.map((stage, idx) => {
                        const isCurrent = idx === activeStepIdx;
                        return (
                          <button
                            key={stage.label}
                            type="button"
                            onClick={() => setActiveStepIdx(idx)}
                            className={`rounded-xl border px-2 py-2 text-center transition-colors sm:px-2.5 sm:text-left ${
                              isCurrent
                                ? 'border-[#1D1D1F] bg-[#F5F5F7] dark:border-white/30 dark:bg-[#1C1E26]'
                                : 'border-black/[0.07] bg-white hover:border-black/20 dark:border-white/[0.08] dark:bg-[#14151A] dark:hover:border-white/20'
                            }`}
                          >
                            <div
                              className={`text-[11px] font-semibold whitespace-nowrap ${
                                isCurrent
                                  ? 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                                  : 'text-[#6E6E73] dark:text-[#A1A1AA]'
                              }`}
                            >
                              {stage.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-3 flex min-h-[2.5rem] items-start gap-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C81E37] dark:text-[#FB566E]" />
                      <span>{currentView.pillars[activeStepIdx].detail}</span>
                    </p>
                  </div>

                  {/* Verified Specs */}
                  <dl className="mt-3 divide-y divide-black/[0.06] border-t border-black/[0.07] text-xs dark:divide-white/[0.07] dark:border-white/[0.08]">
                    {currentView.rows.map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
                        <dt className="text-[#6E6E73] dark:text-[#A1A1AA]">{row.label}</dt>
                        <dd
                          className={
                            row.highlight
                              ? 'text-right font-semibold text-[#C81E37] dark:text-[#FB566E]'
                              : 'text-right font-medium text-[#1D1D1F] dark:text-[#F5F5F7]'
                          }
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-black/[0.07] pt-3.5 text-xs text-[#6E6E73] dark:border-white/[0.08] dark:text-[#A1A1AA]">
                <span>Direct engineering ownership to launch</span>
                <a
                  href="#crm-systems"
                  className="font-semibold text-[#1D1D1F] transition-colors hover:text-[#C81E37] dark:text-[#F5F5F7] dark:hover:text-[#FB566E]"
                >
                  Inspect Stack →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Ecosystem Strip */}
        <div className="mt-14 border-t border-black/[0.07] pt-8 dark:border-white/[0.08]">
          <div className="mb-4 text-xs font-semibold tracking-wide text-[#6E6E73] dark:text-[#A1A1AA]">
            Active TIM Verticals &amp; Proprietary Platforms
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {ECOSYSTEM_STRIP.map((node) => (
              <NeonCard key={node.name} className="rounded-2xl">
                <a
                  href={node.href}
                  target={node.external ? '_blank' : undefined}
                  rel={node.external ? 'noopener noreferrer' : undefined}
                  className="group flex h-full flex-col justify-between p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#1D1D1F] group-hover:text-[#C81E37] dark:text-[#F5F5F7] dark:group-hover:text-[#FB566E]">
                      {node.name}
                    </span>
                    {node.external && (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#6E6E73] group-hover:text-[#C81E37] dark:text-[#A1A1AA] dark:group-hover:text-[#FB566E]" />
                    )}
                  </div>
                  <div className="mt-1.5 text-xs leading-snug text-[#52525B] dark:text-[#A1A1AA]">
                    {node.role}
                  </div>
                  <div className="mt-3 text-[11px] font-semibold text-[#C81E37] dark:text-[#FB566E]">
                    {node.status}
                  </div>
                </a>
              </NeonCard>
            ))}
          </div>
        </div>
      </div>

      {/* Calm Shopify/Xixify-Style Shipped Systems Strip (No flashy scrolling ticker) */}
      <div className="border-t border-black/[0.07] bg-white px-4 py-4 dark:border-white/[0.08] dark:bg-[#101115]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#6E6E73] sm:px-6 lg:px-8 dark:text-[#A1A1AA]">
          <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Verified Releases:
          </span>
          {PLATFORM_STACK.map((item, idx) => (
            <React.Fragment key={item}>
              <span>{item}</span>
              {idx < PLATFORM_STACK.length - 1 && (
                <span aria-hidden="true" className="text-black/20 dark:text-white/20">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
