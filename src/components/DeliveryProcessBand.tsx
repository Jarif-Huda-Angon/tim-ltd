import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Code2, Globe } from 'lucide-react';
import { OFFICIAL_CHANNELS } from '../data/projects';

interface DeliveryProcessBandProps {
  onStartProject: () => void;
}

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery & Scoping',
    summary:
      'Audit manual bottlenecks, commission leakage, or legacy spreadsheets and align on measurable scope.',
  },
  {
    number: '02',
    title: 'Data & Schema Design',
    summary:
      'Architect relational PostgreSQL / Firestore models, tenant isolation, and clean API integrations.',
  },
  {
    number: '03',
    title: 'Interface & UX',
    summary:
      'Design high-contrast, conversion-first web and mobile flows built around real buyer speed.',
  },
  {
    number: '04',
    title: 'Full-Stack Engineering',
    summary:
      'Ship React, Next.js, Node/Express, LLM agents, and Google Play Android builds in clean sprints.',
  },
  {
    number: '05',
    title: 'Launch & AI Scale',
    summary:
      'Deploy to production with monitoring, 2-way sync bridges, and ongoing technical iteration.',
  },
];

export const DeliveryProcessBand: React.FC<DeliveryProcessBandProps> = ({
  onStartProject,
}) => {
  const [activeStep, setActiveStep] = useState<string>('01');

  return (
    <section
      id="process"
      className="scroll-mt-20 border-b border-slate-300/80 bg-[#F8FAFC] py-16 lg:py-22 dark:border-white/[0.06] dark:bg-[#07090F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#F97316]">
              05. Execution &amp; Delivery Workflow
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              How Every TIM Build Ships to Production
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-slate-600 lg:text-right dark:text-slate-300">
              Direct senior engineering execution from scoping call to live production release.
            </p>
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#C2410C] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:hover:bg-orange-500"
            >
              <span>Start Project Scoping</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive 5-Column Horizontal Process Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step) => {
            const isActive = step.number === activeStep;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(step.number)}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? 'border-[#EA580C] bg-[#FFF7ED] shadow-sm dark:border-[#F97316] dark:bg-[#F97316]/12'
                    : 'border-slate-300 bg-white hover:border-[#EA580C]/50 dark:border-white/[0.1] dark:bg-[#0D111A]'
                }`}
              >
                <div
                  className={`font-mono text-xs font-bold ${
                    isActive
                      ? 'text-[#C2410C] dark:text-[#F97316]'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Step {step.number}
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Founder-Led Studio Credibility & Official Verified Channels Bar */}
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-3xl border border-slate-300 bg-white p-6 shadow-xs sm:p-8 lg:flex-row lg:items-center dark:border-white/[0.1] dark:bg-[#0D111A]">
          <div className="max-w-2xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
              The IT Mechanics · Founder-Led Studio
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Led by Jarif Huda Angon · Built for Long-Term Ownership
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every client receives clean TypeScript, React, and SQL architectures, clear technical communication, and verified repositories — no bloated layers, no generic templates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#EA580C]/40 bg-[#FFF7ED] px-4 py-2 text-xs font-semibold text-[#C2410C] transition-colors hover:bg-[#EA580C] hover:text-white whitespace-nowrap shrink-0 dark:border-[#F97316]/40 dark:bg-[#F97316]/15 dark:text-[#FB923C]"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Real Estate Vertical</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={OFFICIAL_CHANNELS.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-[#EA580C] whitespace-nowrap shrink-0 dark:border-white/[0.14] dark:bg-black/40 dark:text-white"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={OFFICIAL_CHANNELS.founderPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-900 whitespace-nowrap shrink-0 dark:border-white/[0.14] dark:bg-black/40 dark:text-slate-300 dark:hover:text-white"
            >
              <span>jaarif.com</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
