import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  GitBranch,
  Globe,
  Database,
  Play,
} from 'lucide-react';
import { ECOSYSTEM_STRIP, OFFICIAL_CHANNELS } from '../data/projects';
import { TimLogo } from './TimLogo';
import { NeonCard } from './NeonCard';

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookCall: () => void;
}

type ConsoleTab = 'mother-agency' | 'saas-ecosystem' | 'real-estate';

const CONSOLE_FLOWS: Record<
  ConsoleTab,
  {
    headline: string;
    description: string;
    stages: { label: string; detail: string }[];
    rows: { label: string; value: string; highlight?: boolean }[];
  }
> = {
  'mother-agency': {
    headline: 'The Mother Agency (theitmechanics.com)',
    description:
      'Full-cycle software engineering for custom client web platforms, B2B food marketplaces, hospitality systems, and internal enterprise CRMs.',
    stages: [
      { label: '01. Scope & Data', detail: 'Relational data models & conversion architecture mapped to operations.' },
      { label: '02. Build & LLM', detail: 'React, Next.js, TypeScript, Express & server-side LLM orchestration.' },
      { label: '03. Production', detail: 'Deployed across Web & Google Play with zero-friction maintenance.' },
    ],
    rows: [
      { label: 'Client Deployments', value: 'Cyprus · Europe · South Asia' },
      { label: 'Core Delivery', value: 'Web · CRM · Android · AI Agents' },
      { label: 'Automation Layer', value: 'LLM APIs · WhatsApp · Sheets Sync' },
    ],
  },
  'saas-ecosystem': {
    headline: 'Proprietary SaaS & Vertical Engines',
    description:
      'TIM builds and operates its own production software—reusing battle-tested multi-tenant engines to accelerate client systems.',
    stages: [
      { label: '01. 11s Intake', detail: 'Student GPA/budget captured in 11s or IG URL ingested with zero prompts.' },
      { label: '02. AI Agents', detail: 'Automated professor outreach synthesis, macro vision, or SLA triage.' },
      { label: '03. Live Sync', detail: '7-stage Kanban state & two-way Google Sheets persistence.' },
    ],
    rows: [
      { label: 'ScholarBridge', value: 'Web + Google Play', highlight: true },
      { label: 'CounselPilot', value: '11s Triage · 7-Stage CRM' },
      { label: 'Project BaBa · AIM · D-Raw', value: 'AI Reels & Gym Floor OS' },
    ],
  },
  'real-estate': {
    headline: 'TIM Real Estate (realestate.theitmechanics.com)',
    description:
      'Dedicated industry vertical building custom property development platforms, fast unit search filters, and automated buyer inquiry pipelines.',
    stages: [
      { label: '01. Property Taxonomy', detail: 'Separates off-plan developments, penthouses, and ready residences cleanly.' },
      { label: '02. Instant Filtering', detail: 'Zero-reload filtering across Cyprus districts, bedrooms, and build phase.' },
      { label: '03. Buyer Routing', detail: 'Captures viewing requests directly beside floorplans & unit specs.' },
    ],
    rows: [
      { label: 'Flagship Proof', value: 'Nelaza Ltd (nelazaltd.com)', highlight: true },
      { label: 'Search UX', value: 'District · Beds · Build Stage' },
      { label: 'Lead Routing', value: 'Direct Viewing & CRM Capture' },
    ],
  },
};

const MARQUEE_ITEMS = [
  'Nelaza Ltd · nelazaltd.com',
  '4UEducation CRM',
  'ScholarBridge · Web & Google Play',
  'CounselPilot SaaS',
  'Project BaBa · Food Reels AI',
  'AI-Mechanics · IG-to-Web',
  'D-Raw · Gym Floor OS',
  'Gym-Flow · IronLedger CRM',
  'Sesula Kalamaki Cyprus',
  'Burger Box Cyprus',
  'ITFoodOnline · AllFoodOnline B2B',
  'Lifeline Group Portal',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onBookCall,
}) => {
  const [activeConsoleTab, setActiveConsoleTab] = useState<ConsoleTab>('mother-agency');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const currentFlow = CONSOLE_FLOWS[activeConsoleTab];

  const handleTabChange = (tab: ConsoleTab) => {
    setActiveConsoleTab(tab);
    setActiveStageIdx(0);
  };

  const handleCycleStage = () => {
    setActiveStageIdx((prev) => (prev + 1) % currentFlow.stages.length);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#F1DCE2] tim-grid-surface dark:border-[#27272A]"
    >
      <div className="pointer-events-none absolute inset-0 tim-hero-glow" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 md:pt-18 md:pb-12 lg:px-8">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Strategic Agency Positioning */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-4 flex flex-col gap-1 font-mono text-xs text-[#52525B] sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 dark:text-[#A1A1AA]">
              <span className="font-semibold text-[#D91B42] dark:text-[#EF233C]">
                {OFFICIAL_CHANNELS.motherAgencyDomain}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span>AI Automation, Custom Software & Proprietary SaaS Studio</span>
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-[#18181B] sm:text-5xl lg:text-[3.45rem] lg:leading-[1.1] dark:text-[#FAFAFA]">
              Engineering Intelligent Software & Digital Systems That Scale Businesses.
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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#FF2A55] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-4px_rgba(255,42,85,0.55)] transition-all duration-150 hover:bg-[#FF335F] hover:shadow-[0_0_32px_-2px_rgba(255,42,85,0.75)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] sm:w-auto dark:bg-[#EF233C] dark:shadow-[0_0_26px_-4px_rgba(239,35,60,0.65)] dark:hover:bg-[#DC2626] dark:focus-visible:outline-[#EF233C]"
              >
                <span>Explore Case Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#EBCFD7] bg-white px-6 py-3 text-sm font-semibold text-[#18181B] transition-colors duration-150 hover:border-[#FF2A55] hover:text-[#D91B42] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] sm:w-auto dark:border-[#EF233C]/35 dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#EF233C]"
              >
                <span>Book a Strategy Call</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Verified Architecture Footprint */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <span>Full-Stack Web & Android</span>
              <span aria-hidden="true">·</span>
              <span>Multi-Tenant AI CRMs</span>
              <span aria-hidden="true">·</span>
              <a
                href={OFFICIAL_CHANNELS.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#EBCFD7] underline-offset-4 transition-colors hover:text-[#D91B42] hover:decoration-[#FF2A55] dark:decoration-[#EF233C]/40 dark:hover:text-[#EF233C] dark:hover:decoration-[#EF233C]"
              >
                Verified GitHub Repositories
              </a>
            </div>
          </div>

          {/* Right Column: Signature Dynamic Black-Red Neon Command Matrix */}
          <div className="flex flex-col lg:col-span-5">
            <div className="tim-command-box flex h-full flex-col justify-between rounded-2xl p-6 text-[#FAFAFA] transition-all duration-200">
              {/* Subtle top-right crimson radial flare inside box */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#EF233C]/20 blur-3xl"
              />

              <div className="relative z-10">
                {/* Header with TIM Logo */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <TimLogo size="md" />
                    <div>
                      <div className="text-sm font-bold text-[#FAFAFA]">
                        TIM Architecture Matrix
                      </div>
                      <div className="font-mono text-[11px] text-[#A1A1AA]">
                        Parent Studio & Vertical Ecosystem
                      </div>
                    </div>
                  </div>
                  <a
                    href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#FF4D6D] hover:text-white hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>TIM Real Estate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Interactive Console Switcher */}
                <div
                  role="tablist"
                  aria-label="TIM Ecosystem Architecture Views"
                  className="mt-4 grid grid-cols-3 gap-1 rounded-lg border border-white/10 bg-[#050507] p-1"
                >
                  {[
                    { id: 'mother-agency' as const, label: 'Agency Core' },
                    { id: 'saas-ecosystem' as const, label: 'In-House SaaS' },
                    { id: 'real-estate' as const, label: 'Real Estate' },
                  ].map((tab) => {
                    const active = activeConsoleTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleTabChange(tab.id)}
                        className={`rounded-md px-2.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-gradient-to-r from-[#DC2626] to-[#EF233C] text-white shadow-[0_0_18px_-2px_rgba(239,35,60,0.75)]'
                            : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Headline & Description */}
                <div className="mt-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    {activeConsoleTab === 'mother-agency' && (
                      <Layers className="h-4 w-4 text-[#EF233C]" />
                    )}
                    {activeConsoleTab === 'saas-ecosystem' && (
                      <Database className="h-4 w-4 text-[#EF233C]" />
                    )}
                    {activeConsoleTab === 'real-estate' && (
                      <Globe className="h-4 w-4 text-[#EF233C]" />
                    )}
                    <span>{currentFlow.headline}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {currentFlow.description}
                  </p>

                  {/* Interactive Animated Neon Pipeline Flow */}
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#FF4D6D]">
                        Interactive Execution Flow
                      </span>
                      <button
                        type="button"
                        onClick={handleCycleStage}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#D4D4D8] transition-colors hover:text-[#FF4D6D]"
                      >
                        <Play className="h-3 w-3 text-[#EF233C]" />
                        <span>Step Stage</span>
                      </button>
                    </div>

                    {/* 3-Node Animated Neon Signal Track */}
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      {currentFlow.stages.map((stage, idx) => {
                        const isCurrent = idx === activeStageIdx;
                        return (
                          <button
                            key={stage.label}
                            type="button"
                            onClick={() => setActiveStageIdx(idx)}
                            className={`relative overflow-hidden rounded-lg border px-2.5 py-2 text-left transition-all ${
                              isCurrent
                                ? 'border-[#EF233C] bg-[#EF233C]/15 shadow-[0_0_20px_-6px_rgba(239,35,60,0.85)]'
                                : 'border-white/10 bg-[#070709] hover:border-[#EF233C]/50'
                            }`}
                          >
                            {isCurrent && (
                              <span
                                aria-hidden="true"
                                className="tim-signal-packet pointer-events-none absolute top-0 left-0 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-[#FF4D6D] to-white"
                              />
                            )}
                            <div
                              className={`font-mono text-[10px] font-semibold truncate ${
                                isCurrent ? 'text-[#FF4D6D]' : 'text-[#A1A1AA]'
                              }`}
                            >
                              {stage.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-2.5 min-h-[2.25rem] font-mono text-[11px] leading-relaxed text-[#E4E4E7]">
                      {currentFlow.stages[activeStageIdx].detail}
                    </p>
                  </div>

                  {/* Verified Specs */}
                  <dl className="mt-3 divide-y divide-white/10 border-t border-white/10 font-mono text-xs">
                    {currentFlow.rows.map((row) => (
                      <div key={row.label} className="flex items-center justify-between py-2">
                        <dt className="text-[#A1A1AA]">{row.label}</dt>
                        <dd
                          className={
                            row.highlight
                              ? 'font-semibold text-[#FF4D6D]'
                              : 'font-medium text-[#FAFAFA]'
                          }
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[11px] text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <GitBranch className="h-3.5 w-3.5 text-[#EF233C]" />
                  <span>End-to-End Architecture to Production</span>
                </span>
                <a
                  href="#crm-systems"
                  className="font-semibold text-white transition-colors hover:text-[#FF4D6D]"
                >
                  Inspect Stack →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Ecosystem Strip with Dynamic Neon Cards */}
        <div className="mt-12 border-t border-[#F1DCE2] pt-6 dark:border-[#27272A]">
          <div className="mb-3 font-mono text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
            Active TIM Verticals & Proprietary Platforms
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ECOSYSTEM_STRIP.map((node) => (
              <NeonCard key={node.name} className="rounded-xl">
                <a
                  href={node.href}
                  target={node.external ? '_blank' : undefined}
                  rel={node.external ? 'noopener noreferrer' : undefined}
                  className="group flex h-full flex-col justify-between px-4 py-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#18181B] group-hover:text-[#D91B42] dark:text-[#FAFAFA] dark:group-hover:text-[#FF4D6D]">
                      {node.name}
                    </span>
                    {node.external && (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#52525B] group-hover:text-[#D91B42] dark:text-[#A1A1AA] dark:group-hover:text-[#FF4D6D]" />
                    )}
                  </div>
                  <div className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">{node.role}</div>
                  <div className="mt-2 font-mono text-[11px] font-medium text-[#D91B42] dark:text-[#EF233C]">
                    {node.status}
                  </div>
                </a>
              </NeonCard>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Continuous Ecosystem Marquee Ribbon */}
      <div className="tim-marquee-wrapper border-t border-[#F1DCE2] bg-white/75 py-3 dark:border-[#EF233C]/20 dark:bg-[#050507]">
        <div className="tim-marquee-track items-center gap-8 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className="transition-colors hover:text-[#D91B42] dark:hover:text-[#FF4D6D]">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#FF2A55] dark:text-[#EF233C]">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
