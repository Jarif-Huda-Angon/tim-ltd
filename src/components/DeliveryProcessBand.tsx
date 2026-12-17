import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NeonCard } from './NeonCard';

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discovery & Audit',
    detail: 'Map workflow bottlenecks, buyer intent, and required system integrations clearly before coding.',
  },
  {
    step: '02',
    title: 'Data & Schema Design',
    detail: 'Architect multi-tenant PostgreSQL/Firebase tables, API contracts, and UI wireframes.',
  },
  {
    step: '03',
    title: 'Full-Stack & AI Build',
    detail: 'Ship clean React, Next.js, TypeScript, and server-side LLM automation in rapid iterations.',
  },
  {
    step: '04',
    title: 'QA & Production Launch',
    detail: 'Deploy verified builds across custom domains, Google Play, and live team workflows.',
  },
  {
    step: '05',
    title: 'Scaling & Support',
    detail: 'Tune query speed, expand automation triggers, and roll out post-launch feature sprints.',
  },
];

interface DeliveryProcessBandProps {
  onStartProject: () => void;
}

export const DeliveryProcessBand: React.FC<DeliveryProcessBandProps> = ({
  onStartProject,
}) => {
  return (
    <section className="border-b border-black/[0.07] bg-[#F5F5F7] py-16 md:py-20 dark:border-white/[0.08] dark:bg-[#0B0C0F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wide text-[#C81E37] dark:text-[#FB566E]">
              How TIM Delivers
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
              A Transparent 5-Step Engineering Process
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
              From architecture scoping to production release—direct collaboration with the
              engineers building your system.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full bg-[#1D1D1F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-black whitespace-nowrap shrink-0 md:self-auto dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
          >
            <span>Start Discovery Call</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {DELIVERY_STEPS.map((item) => (
            <NeonCard key={item.step} className="p-5">
              <div className="font-mono text-2xl font-extrabold tabular-nums text-[#C81E37] dark:text-[#FB566E]">
                {item.step}
              </div>
              <h3 className="mt-2.5 text-base font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {item.detail}
              </p>
            </NeonCard>
          ))}
        </div>
      </div>
    </section>
  );
};
