import React from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { OFFICIAL_CHANNELS, TECH_STACK_MATRIX } from '../data/projects';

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
      className="scroll-mt-16 border-b border-[#F1DCE2] py-16 md:py-24 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Engineering Philosophy */}
          <div className="lg:col-span-6">
            <div className="font-mono text-xs font-medium text-[#FF2A55] dark:text-[#EF233C]">
              05. About TIM (The IT Mechanics)
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#FAFAFA]">
              Built for Speed, Architectural Precision & Direct Accountability.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              TIM (The IT Mechanics) operates as both a custom software engineering agency (
              <span className="font-mono text-sm text-[#18181B] dark:text-[#FAFAFA]">
                {OFFICIAL_CHANNELS.motherAgencyDomain}
              </span>
              ) and the parent product studio behind specialized SaaS platforms and industry
              verticals such as{' '}
              <a
                href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm font-semibold text-[#FF2A55] underline decoration-[#FF2A55]/40 underline-offset-4 hover:decoration-[#FF2A55] dark:text-[#EF233C] dark:decoration-[#EF233C]/40 dark:hover:decoration-[#EF233C]"
              >
                {OFFICIAL_CHANNELS.realEstateVerticalDomain}
              </a>
              .
            </p>

            <div className="mt-8 space-y-6">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border-t border-[#F1DCE2] pt-5 dark:border-[#27272A]"
                >
                  <div className="text-base font-bold text-[#18181B] dark:text-[#FAFAFA]">
                    <span className="mr-2 font-mono text-xs text-[#FF2A55] dark:text-[#EF233C]">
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
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#EBCFD7] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#FF2A55] hover:text-[#FF2A55] whitespace-nowrap shrink-0 dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#EF233C]"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub: Jarif-Huda-Angon</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#FF2A55] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#EF233C]"
              >
                <span>Explore TIM Real Estate Vertical</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Tech Stack Matrix */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#EBCFD7] bg-white p-6 shadow-[0_8px_28px_rgba(255,42,85,0.04)] sm:p-8 dark:border-[#27272A] dark:bg-[#111114] dark:shadow-none">
              <div className="border-b border-[#F1DCE2] pb-4 dark:border-[#27272A]">
                <div className="font-mono text-xs font-semibold text-[#FF2A55] dark:text-[#EF233C]">
                  Production Tech Stack Matrix
                </div>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA]">
                  Core Languages, Frameworks & Automation Infrastructure
                </h3>
              </div>

              <div className="mt-6 space-y-6">
                {TECH_STACK_MATRIX.map((group) => (
                  <div key={group.domain}>
                    <div className="text-xs font-bold text-[#18181B] dark:text-[#FAFAFA]">
                      {group.domain}
                    </div>
                    <div className="mt-2 font-mono text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {group.technologies.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-[#F1DCE2] pt-5 dark:border-[#27272A]">
                <div className="font-mono text-xs font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                  Architecture Selection Principle
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  We match stack choices to operational maintenance: Next.js/React + PostgreSQL or
                  Firebase for multi-tenant SaaS & CRMs, and custom WordPress/ACF/WooCommerce
                  engines when editorial teams manage high-volume property or B2B product catalogs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
