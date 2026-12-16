import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, GitBranch, Globe, Database } from 'lucide-react';
import { ECOSYSTEM_STRIP, OFFICIAL_CHANNELS } from '../data/projects';

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookCall: () => void;
}

type ConsoleTab = 'mother-agency' | 'saas-ecosystem' | 'real-estate';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onBookCall,
}) => {
  const [activeConsoleTab, setActiveConsoleTab] = useState<ConsoleTab>('mother-agency');

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#F1DCE2] tim-grid-surface dark:border-[#27272A]"
    >
      <div className="pointer-events-none absolute inset-0 tim-hero-glow" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 md:pt-20 md:pb-16 lg:px-8">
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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#FF2A55] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#FF335F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] sm:w-auto dark:bg-[#EF233C] dark:hover:bg-[#DC2626] dark:focus-visible:outline-[#EF233C]"
              >
                <span>Explore Case Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-[#EBCFD7] bg-white px-6 py-3 text-sm font-semibold text-[#18181B] transition-colors duration-150 hover:border-[#FF2A55] hover:text-[#D91B42] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] sm:w-auto dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#EF233C]"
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
                className="underline decoration-[#EBCFD7] underline-offset-4 transition-colors hover:text-[#D91B42] hover:decoration-[#FF2A55] dark:decoration-[#3F3F46] dark:hover:text-[#EF233C] dark:hover:decoration-[#EF233C]"
              >
                Verified GitHub Repositories
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Agency + Ecosystem Architecture Frame */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#EBCFD7] bg-white p-6 shadow-[0_12px_36px_rgba(255,42,85,0.06)] dark:border-[#27272A] dark:bg-[#111114] dark:shadow-none">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#F1DCE2] pb-4 dark:border-[#27272A]">
                  <div>
                    <div className="text-sm font-bold text-[#18181B] dark:text-[#FAFAFA]">
                      TIM Architecture Matrix
                    </div>
                    <div className="font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                      Parent Studio & Vertical Ecosystem
                    </div>
                  </div>
                  <a
                    href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#D91B42] hover:underline whitespace-nowrap shrink-0 dark:text-[#EF233C]"
                  >
                    <span>TIM Real Estate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Interactive Console Switcher */}
                <div
                  role="tablist"
                  aria-label="TIM Ecosystem Architecture Views"
                  className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-[#FFF5F7] p-1 dark:bg-[#09090B]"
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
                        onClick={() => setActiveConsoleTab(tab.id)}
                        className={`rounded-md px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#FF2A55] text-white dark:bg-[#EF233C]'
                            : 'text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panel Content separated with whitespace & hairlines (no nested bordered box) */}
                <div className="mt-5">
                  {activeConsoleTab === 'mother-agency' && (
                    <div>
                      <div className="flex items-center gap-2 text-sm font-bold text-[#18181B] dark:text-[#FAFAFA]">
                        <Layers className="h-4 w-4 text-[#FF2A55] dark:text-[#EF233C]" />
                        <span>The Mother Agency (theitmechanics.com)</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
                        Full-cycle software engineering for custom client web platforms, B2B food
                        marketplaces, hospitality systems, and internal enterprise CRMs.
                      </p>
                      <dl className="mt-5 divide-y divide-[#F1DCE2] border-t border-[#F1DCE2] font-mono text-xs dark:divide-[#27272A] dark:border-[#27272A]">
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Client Deployments</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            Cyprus · Europe · South Asia
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Core Delivery</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            Web · CRM · Android · AI Agents
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Automation Layer</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            LLM APIs · WhatsApp · Sheets Sync
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Data Infrastructure</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            PostgreSQL · Firebase · ACF Pro
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}

                  {activeConsoleTab === 'saas-ecosystem' && (
                    <div>
                      <div className="flex items-center gap-2 text-sm font-bold text-[#18181B] dark:text-[#FAFAFA]">
                        <Database className="h-4 w-4 text-[#FF2A55] dark:text-[#EF233C]" />
                        <span>Proprietary SaaS & Vertical Engines</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
                        TIM builds and operates its own production software—reusing battle-tested
                        multi-tenant engines to accelerate client systems.
                      </p>
                      <dl className="mt-5 divide-y divide-[#F1DCE2] border-t border-[#F1DCE2] font-mono text-xs dark:divide-[#27272A] dark:border-[#27272A]">
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#18181B] dark:text-[#FAFAFA]">ScholarBridge</dt>
                          <dd className="font-semibold text-[#D91B42] dark:text-[#EF233C]">
                            Web + Google Play
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#18181B] dark:text-[#FAFAFA]">CounselPilot</dt>
                          <dd className="text-[#52525B] dark:text-[#A1A1AA]">
                            11s Triage · 7-Stage CRM
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#18181B] dark:text-[#FAFAFA]">Project BaBa & AIM</dt>
                          <dd className="text-[#52525B] dark:text-[#A1A1AA]">
                            IG-to-Website & Food Reels
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#18181B] dark:text-[#FAFAFA]">D-Raw & IronLedger</dt>
                          <dd className="text-[#52525B] dark:text-[#A1A1AA]">
                            Gym Floor & AI Macro CRM
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}

                  {activeConsoleTab === 'real-estate' && (
                    <div>
                      <div className="flex items-center gap-2 text-sm font-bold text-[#18181B] dark:text-[#FAFAFA]">
                        <Globe className="h-4 w-4 text-[#FF2A55] dark:text-[#EF233C]" />
                        <span>TIM Real Estate (realestate.theitmechanics.com)</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
                        Dedicated industry vertical building custom property development platforms,
                        fast unit search filters, and automated buyer inquiry pipelines.
                      </p>
                      <dl className="mt-5 divide-y divide-[#F1DCE2] border-t border-[#F1DCE2] font-mono text-xs dark:divide-[#27272A] dark:border-[#27272A]">
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Flagship Proof</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            Nelaza Ltd (nelazaltd.com)
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Listing Schema</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            Off-Plan & Ready Inventory
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Search UX</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            District · Beds · Build Stage
                          </dd>
                        </div>
                        <div className="flex items-center justify-between py-2.5">
                          <dt className="text-[#52525B] dark:text-[#A1A1AA]">Lead Routing</dt>
                          <dd className="font-medium text-[#18181B] dark:text-[#FAFAFA]">
                            Direct Viewing & CRM Capture
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#F1DCE2] pt-3.5 font-mono text-[11px] text-[#52525B] dark:border-[#27272A] dark:text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <GitBranch className="h-3.5 w-3.5 text-[#FF2A55] dark:text-[#EF233C]" />
                  <span>End-to-End Architecture to Production</span>
                </span>
                <a
                  href="#crm-systems"
                  className="font-semibold text-[#18181B] hover:text-[#D91B42] dark:text-[#FAFAFA] dark:hover:text-[#EF233C]"
                >
                  Inspect Stack →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Ecosystem Strip Below Hero Split */}
        <div className="mt-12 border-t border-[#F1DCE2] pt-6 dark:border-[#27272A]">
          <div className="mb-3 font-mono text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
            Active TIM Verticals & Proprietary Platforms
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ECOSYSTEM_STRIP.map((node) => (
              <a
                key={node.name}
                href={node.href}
                target={node.external ? '_blank' : undefined}
                rel={node.external ? 'noopener noreferrer' : undefined}
                className="group flex flex-col justify-between rounded-xl border border-[#EBCFD7] bg-white px-4 py-3 transition-colors duration-150 hover:border-[#FF2A55] dark:border-[#27272A] dark:bg-[#111114] dark:hover:border-[#EF233C]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#18181B] group-hover:text-[#D91B42] dark:text-[#FAFAFA] dark:group-hover:text-[#EF233C]">
                    {node.name}
                  </span>
                  {node.external && (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#52525B] group-hover:text-[#D91B42] dark:text-[#A1A1AA] dark:group-hover:text-[#EF233C]" />
                  )}
                </div>
                <div className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">{node.role}</div>
                <div className="mt-2 font-mono text-[11px] font-medium text-[#D91B42] dark:text-[#EF233C]">
                  {node.status}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
