import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CORE_SERVICES } from '../data/projects';
import { InquiryServiceOption } from '../utils/portfolioLogic';

interface ServicesSectionProps {
  onSelectService: (service: InquiryServiceOption, serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="services"
      className="scroll-mt-16 border-b border-[#F1DCE2] py-16 md:py-24 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-medium text-[#FF2A55] dark:text-[#EF233C]">
            04. Engineering Capabilities
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#FAFAFA]">
            Core Software & AI Services
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Outcome-focused engineering across custom web platforms, internal business CRMs, LLM
            automation pipelines, and cross-platform product releases.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.index}
              className="flex flex-col justify-between rounded-2xl border border-[#EBCFD7] bg-white p-6 shadow-[0_8px_28px_rgba(255,42,85,0.04)] transition-colors duration-150 hover:border-[#FF2A55]/70 dark:border-[#27272A] dark:bg-[#111114] dark:shadow-none dark:hover:border-[#EF233C]/70"
            >
              <div>
                <div className="font-mono text-xs font-semibold tabular-nums text-[#FF2A55] dark:text-[#EF233C]">
                  {service.index}.
                </div>
                <h3 className="mt-2 text-lg font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
                  {service.outcome}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#F1DCE2] pt-3.5 font-mono text-[11px] text-[#52525B] dark:border-[#27272A] dark:text-[#A1A1AA]">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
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
                  className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[#18181B] transition-colors hover:text-[#FF2A55] whitespace-nowrap shrink-0 dark:text-[#FAFAFA] dark:hover:text-[#EF233C]"
                >
                  <span>Scope This Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
