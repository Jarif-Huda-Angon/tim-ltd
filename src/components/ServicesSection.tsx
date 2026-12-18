import React from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CORE_SERVICES, OFFICIAL_CHANNELS, TECH_STACK_MATRIX } from '../data/projects';
import { InquiryServiceOption } from '../utils/portfolioLogic';

interface ServicesSectionProps {
  onSelectService: (service: InquiryServiceOption, title: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-b border-slate-300/80 bg-[#EDF1F6] py-16 lg:py-22 dark:border-white/[0.06] dark:bg-[#0A0D14]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#F97316]">
              04. Engineering Capabilities &amp; Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Custom Software, CRMs &amp; AI Systems Built Under One Roof
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Select any engineering discipline below to pre-configure a custom architecture scope with TIM.
            </p>
          </div>

          <a
            href={OFFICIAL_CHANNELS.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-xs transition-colors hover:border-[#EA580C] hover:text-[#EA580C] whitespace-nowrap lg:self-auto dark:border-white/15 dark:bg-[#0D111A] dark:text-white"
          >
            <span>Inspect Public Codebases</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* 8 Verified Engineering Capabilities in Clean White & TIM Orange Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.index}
              className="tim-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-white/[0.08]">
                  <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#F97316]">
                    {service.index}. Capability
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {service.targetAnchor}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.outcome}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700 dark:border-white/[0.08] dark:text-slate-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C] dark:text-[#F97316]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectService(
                    service.targetAnchor as InquiryServiceOption,
                    service.title
                  )
                }
                className="mt-6 inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:border-[#EA580C] hover:bg-[#FFF7ED] hover:text-[#C2410C] dark:border-white/10 dark:bg-black/40 dark:text-white dark:hover:border-[#F97316] dark:hover:bg-[#F97316]/15"
              >
                <span>Scope This Capability</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Clean 4-Column Verified Production Stack Card */}
        <div className="mt-10 rounded-3xl border border-slate-300 bg-white p-6 shadow-xs sm:p-8 dark:border-white/[0.1] dark:bg-[#0D111A]">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end dark:border-white/[0.08]">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                Verified Production Stack
              </div>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Modern Infrastructure Across Every Deployment
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Full-stack source ownership · Zero proprietary lock-in
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK_MATRIX.map((group) => (
              <div key={group.domain}>
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {group.domain}
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {group.technologies.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
