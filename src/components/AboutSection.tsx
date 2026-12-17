import React from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { OFFICIAL_CHANNELS, TECH_STACK_MATRIX } from '../data/projects';
import { NeonCard } from './NeonCard';

const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Practical Business Systems Over Vaporware',
    description:
      'Every line of code exists to remove an operational bottleneck—whether cutting student lead qualification to 11 seconds, replacing restaurant PDF menus, or structuring Cyprus property search.',
  },
  {
    index: '02',
    title: 'End-to-End Ownership to Production',
    description:
      'TIM handles relational schema design, role-based security rules, server-side LLM orchestration, responsive frontend UX, and live deployment across Web and Google Play.',
  },
  {
    index: '03',
    title: 'Product Studio + Client Engineering Synergy',
    description:
      'Because we engineer and operate proprietary SaaS platforms like ScholarBridge and CounselPilot, client systems benefit from proven multi-tenant architectures rather than experimental prototypes.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-black/[0.07] bg-white py-16 md:py-24 dark:border-white/[0.08] dark:bg-[#101115]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Engineering Philosophy */}
          <div className="lg:col-span-6">
            <div className="text-xs font-semibold tracking-wide text-[#C81E37] dark:text-[#FB566E]">
              05. About TIM (The IT Mechanics)
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
              Built for Speed, Architectural Precision &amp; Direct Accountability.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              TIM (The IT Mechanics) operates as both a custom software engineering agency (
              <span className="font-mono text-sm text-[#1D1D1F] dark:text-[#F5F5F7]">
                {OFFICIAL_CHANNELS.motherAgencyDomain}
              </span>
              ) and the parent product studio behind specialized SaaS platforms and industry
              verticals such as{' '}
              <a
                href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm font-semibold text-[#C81E37] underline decoration-[#C81E37]/30 underline-offset-4 hover:decoration-[#C81E37] dark:text-[#FB566E] dark:decoration-[#FB566E]/40 dark:hover:decoration-[#FB566E]"
              >
                {OFFICIAL_CHANNELS.realEstateVerticalDomain}
              </a>
              .
            </p>

            <div className="mt-8 space-y-6">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-t border-black/[0.07] pt-5 dark:border-white/[0.08]"
                >
                  <div className="text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <span className="mr-2 font-mono text-xs text-[#C81E37] dark:text-[#FB566E]">
                      {pillar.index}.
                    </span>
                    {pillar.title}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={OFFICIAL_CHANNELS.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/25 hover:bg-[#EAEAEF] whitespace-nowrap shrink-0 dark:border-white/[0.12] dark:bg-[#14151A] dark:text-[#F5F5F7] dark:hover:border-white/25"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub: Jarif-Huda-Angon</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#1D1D1F] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
              >
                <span>Explore TIM Real Estate Vertical</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Tech Stack Matrix */}
          <div className="lg:col-span-6">
            <NeonCard className="p-6 sm:p-8">
              <div className="border-b border-black/[0.07] pb-4 dark:border-white/[0.08]">
                <div className="text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
                  Production Tech Stack Matrix
                </div>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Core Languages, Frameworks &amp; Automation Infrastructure
                </h3>
              </div>

              <div className="mt-6 space-y-6">
                {TECH_STACK_MATRIX.map((group) => (
                  <div key={group.domain}>
                    <div className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {group.domain}
                    </div>
                    <div className="mt-2 font-mono text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {group.technologies.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Architecture Selection Principle
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  We match stack choices to operational maintenance: Next.js/React + PostgreSQL or
                  Firebase for multi-tenant SaaS &amp; CRMs, and custom WordPress/ACF/WooCommerce
                  engines when editorial teams manage high-volume property or B2B product catalogs.
                </p>
              </div>
            </NeonCard>
          </div>
        </div>
      </div>
    </section>
  );
};
