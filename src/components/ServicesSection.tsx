import React, { useState } from 'react';
import { ArrowRight, Check, Cpu, Database, Globe, Smartphone } from 'lucide-react';
import { CORE_SERVICES } from '../data/projects';
import { InquiryServiceOption } from '../utils/portfolioLogic';
import { NeonCard } from './NeonCard';

interface ServicesSectionProps {
  onSelectService: (service: InquiryServiceOption, serviceTitle: string) => void;
}

const CAPABILITY_PILLARS = [
  {
    id: 'web-realestate',
    number: '01',
    label: 'Web & Real Estate',
    headline: 'Custom Web Platforms & Real Estate Engines',
    summary:
      'Bespoke property discovery sites, B2B vendor marketplaces, and conversion-focused UI/UX built for instant buyer decisions.',
    icon: Globe,
    serviceIndices: ['01', '06'],
  },
  {
    id: 'ai-automation',
    number: '02',
    label: 'AI & Automation',
    headline: 'AI Automation, LLM Agents & Zero-Prompt Pipelines',
    summary:
      'Server-side Gemini and LLM workflows connecting Make.com, WhatsApp Cloud API, and social signals directly to operations.',
    icon: Cpu,
    serviceIndices: ['02', '07'],
  },
  {
    id: 'crm-dashboards',
    number: '03',
    label: 'CRMs & Internal Ops',
    headline: 'Custom CRMs, Pipelines & Scaling Support',
    summary:
      'Tailored Kanban workflows, SLA timers, bi-directional Google Sheets bridges, and ongoing technical infrastructure scaling.',
    icon: Database,
    serviceIndices: ['03', '08'],
  },
  {
    id: 'mobile-saas',
    number: '04',
    label: 'Mobile & SaaS',
    headline: 'Cross-Platform Mobile Apps & SaaS MVPs',
    summary:
      'Multi-tenant product engineering from database design and auth to published Google Play Store Android and web releases.',
    icon: Smartphone,
    serviceIndices: ['04', '05'],
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [activePillarId, setActivePillarId] = useState<string>(CAPABILITY_PILLARS[0].id);

  const activePillar =
    CAPABILITY_PILLARS.find((p) => p.id === activePillarId) || CAPABILITY_PILLARS[0];
  const matchedServices = CORE_SERVICES.filter((s) =>
    activePillar.serviceIndices.includes(s.index)
  );
  const ActiveIcon = activePillar.icon;

  return (
    <section
      id="services"
      className="scroll-mt-16 border-b border-black/[0.07] bg-white py-16 md:py-24 dark:border-white/[0.08] dark:bg-[#101115]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-wide text-[#C81E37] dark:text-[#FB566E]">
            04. Engineering Capabilities
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
            Core Software &amp; AI Services
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Four focused capability pillars covering custom web platforms, internal business CRMs,
            LLM automation pipelines, and cross-platform product releases.
          </p>
        </div>

        {/* Interactive 4-Pillar Capability Selector */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Rail: 4 Scannable Capability Pillars */}
          <div
            role="tablist"
            aria-label="Service Capability Pillars"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {CAPABILITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-[border-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] sm:p-5 ${
                    isSelected
                      ? 'border-[#1D1D1F] bg-[#FBFBFD] shadow-sm dark:border-white/30 dark:bg-[#14151A]'
                      : 'border-black/[0.08] bg-white hover:border-black/20 dark:border-white/[0.08] dark:bg-[#14151A]/60 dark:hover:border-white/20'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                      isSelected
                        ? 'border-[#1D1D1F] bg-[#1D1D1F] text-white dark:border-[#F5F5F7] dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                        : 'border-black/[0.08] bg-[#F5F5F7] text-[#1D1D1F] dark:border-white/[0.1] dark:bg-[#1C1E26] dark:text-[#F5F5F7]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold tabular-nums text-[#C81E37] dark:text-[#FB566E]">
                      {pillar.number}. {pillar.label}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#1D1D1F] sm:text-base dark:text-[#F5F5F7]">
                      {pillar.headline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Detailed Paired Services & Instant Scoping */}
          <div className="lg:col-span-7">
            <NeonCard className="p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-3 border-b border-black/[0.07] pb-5 dark:border-white/[0.08]">
                  <ActiveIcon
                    className="h-5 w-5 text-[#C81E37] dark:text-[#FB566E]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
                      {activePillar.number}. {activePillar.label}
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {activePillar.headline}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                  {activePillar.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 divide-y divide-black/[0.07] border-t border-black/[0.07] pt-6 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-white/[0.08] dark:border-white/[0.08]">
                  {matchedServices.map((service, idx) => (
                    <div
                      key={service.index}
                      className={`flex flex-col justify-between ${
                        idx === 0 ? 'pb-5 sm:pr-5 sm:pb-0' : 'pt-5 sm:pt-0 sm:pl-5'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold tabular-nums text-[#C81E37] dark:text-[#FB566E]">
                          {service.index}. Capability
                        </div>
                        <h4 className="mt-1.5 text-lg font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {service.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
                          {service.outcome}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-black/[0.06] pt-3.5 dark:border-white/[0.08]">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#1D1D1F] dark:text-[#E4E4E7]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C81E37] dark:text-[#FB566E]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectService(
                              service.targetAnchor as InquiryServiceOption,
                              service.title
                            )
                          }
                          aria-label={`Scope project for ${service.title}`}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-black whitespace-nowrap shrink-0 dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
                        >
                          <span>Scope This Service</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </NeonCard>
          </div>
        </div>
      </div>
    </section>
  );
};
