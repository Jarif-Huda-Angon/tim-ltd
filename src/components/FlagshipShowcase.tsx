import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  OFFICIAL_CHANNELS,
  PROJECTS,
  PortfolioProject,
} from '../data/projects';
import { BrowserMockup } from './BrowserMockup';
import { NeonCard } from './NeonCard';

interface FlagshipShowcaseProps {
  onSelectProject: (project: PortfolioProject) => void;
}

type StageViewMode = 'ui' | 'impact' | 'architecture';

export const FlagshipShowcase: React.FC<FlagshipShowcaseProps> = ({
  onSelectProject,
}) => {
  const saasProducts = useMemo(
    () => PROJECTS.filter((p) => p.featuredInSaaS),
    []
  );

  const [selectedId, setSelectedId] = useState<string>(
    saasProducts[0]?.id || 'scholarbridge'
  );
  const [stageMode, setStageMode] = useState<StageViewMode>('ui');

  const activeProduct =
    saasProducts.find((p) => p.id === selectedId) || saasProducts[0];

  if (!activeProduct) return null;

  const isMultiSurface =
    activeProduct.id === 'scholarbridge' ||
    activeProduct.id === 'd-raw' ||
    activeProduct.id === 'gym-flow-ironledger';

  return (
    <section
      id="saas-products"
      className="scroll-mt-16 border-b border-black/[0.07] bg-white py-16 md:py-24 dark:border-white/[0.08] dark:bg-[#101115]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wide text-[#C81E37] dark:text-[#FB566E]">
              02. In-House Product Ecosystem
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
              Proprietary SaaS &amp; Cross-Platform Products
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Explore TIM’s flagship SaaS platforms side by side—switch between interactive product
              views, business outcomes, and verified system architecture.
            </p>
          </div>

          <a
            href={OFFICIAL_CHANNELS.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full border border-black/[0.1] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/25 hover:bg-[#EAEAEF] whitespace-nowrap shrink-0 md:self-auto dark:border-white/[0.12] dark:bg-[#14151A] dark:text-[#F5F5F7] dark:hover:border-white/25"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
            <span>Inspect All GitHub Repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Product Tab Selector */}
        <div
          role="tablist"
          aria-label="Select a TIM proprietary SaaS product"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-black/[0.07] pb-4 dark:border-white/[0.08]"
        >
          {saasProducts.map((product, index) => {
            const isSelected = product.id === activeProduct.id;
            const shortLabel =
              product.id === 'gym-flow-ironledger'
                ? 'Gym-Flow (IronLedger)'
                : product.id === 'lifeline-group'
                  ? 'Lifeline Group'
                  : product.title;

            return (
              <button
                key={product.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(product.id)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-[border-color,background-color,color] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] ${
                  isSelected
                    ? 'border-[#1D1D1F] bg-[#1D1D1F] text-white shadow-xs dark:border-[#F5F5F7] dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                    : 'border-black/[0.09] bg-[#F5F5F7] text-[#52525B] hover:border-black/25 hover:text-[#1D1D1F] dark:border-white/[0.1] dark:bg-[#14151A] dark:text-[#A1A1AA] dark:hover:border-white/25 dark:hover:text-[#F5F5F7]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected
                      ? 'text-white/75 dark:text-[#1D1D1F]/70'
                      : 'text-[#C81E37] dark:text-[#FB566E]'
                  }`}
                >
                  0{index + 1}
                </span>
                <span>{shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Main Two-Column Executive Product Spotlight */}
        <div className="mt-8 rounded-3xl border border-black/[0.08] bg-[#FBFBFD] p-4 shadow-xs sm:p-8 lg:p-10 dark:border-white/[0.09] dark:bg-[#14151A]">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Business Outcome Breakdown */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#C81E37] dark:text-[#FB566E]">
                    {activeProduct.status}
                  </span>
                  <span aria-hidden="true" className="text-[#8E8E93]">
                    ·
                  </span>
                  <span className="text-[#6E6E73] dark:text-[#A1A1AA]">
                    {activeProduct.industry}
                  </span>
                </div>

                <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-3xl dark:text-[#F5F5F7]">
                  {activeProduct.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#52525B] dark:text-[#D4D4D8]">
                  {activeProduct.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                  {activeProduct.summary}
                </p>

                {/* Scannable Key Capabilities List */}
                <div className="mt-6 border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                  <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    What It Delivers
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {activeProduct.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E37] dark:text-[#FB566E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons & Live Surface Info */}
              <div className="mt-8 border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                <div className="font-mono text-[11px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  {activeProduct.techStack.join(' · ')}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {activeProduct.liveUrl && (
                    <a
                      href={activeProduct.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-black whitespace-nowrap shrink-0 dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
                    >
                      <span>Launch {activeProduct.domainDisplay}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProduct)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/25 hover:bg-[#F5F5F7] whitespace-nowrap shrink-0 dark:border-white/[0.12] dark:bg-[#1C1E26] dark:text-[#F5F5F7] dark:hover:border-white/25"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" aria-hidden="true" />
                    <span>Full Architecture</span>
                  </button>

                  {activeProduct.githubUrl && (
                    <a
                      href={activeProduct.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1 px-2 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#1D1D1F] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Clean Multi-Mode Product Stage (Apple Display Style) */}
            <div className="flex flex-col lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs sm:p-6 dark:border-white/[0.09] dark:bg-[#0E0F13]">
                {/* Stage Header & Segmented Mode Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.07] pb-4 dark:border-white/[0.08]">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#52525B] dark:text-[#D4D4D8]">
                    {isMultiSurface ? (
                      <Smartphone className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" aria-hidden="true" />
                    )}
                    <span>{activeProduct.domainDisplay}</span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Product stage view mode"
                    className="grid w-full grid-cols-3 rounded-xl bg-[#F5F5F7] p-1 sm:inline-flex sm:w-auto dark:bg-[#181920]"
                  >
                    {[
                      { id: 'ui' as const, label: 'Product View', icon: Monitor },
                      { id: 'impact' as const, label: 'Problem & Fix', icon: Sparkles },
                      { id: 'architecture' as const, label: 'Stack Layers', icon: Cpu },
                    ].map((mode) => {
                      const Icon = mode.icon;
                      const active = stageMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setStageMode(mode.id)}
                          className={`inline-flex min-w-0 items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap sm:gap-1.5 sm:px-2.5 ${
                            active
                              ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#262833] dark:text-[#F5F5F7]'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                          }`}
                        >
                          <Icon className="hidden h-3 w-3 shrink-0 sm:inline-block" aria-hidden="true" />
                          <span>{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stage Viewport Body */}
                <div className="my-5 flex-1">
                  {stageMode === 'ui' && (
                    <div className="space-y-4">
                      <BrowserMockup
                        variant={activeProduct.mockupVariant}
                        domain={activeProduct.domainDisplay}
                        tall
                      />
                      {activeProduct.secondaryLiveUrl && (
                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] pt-3 text-xs text-[#6E6E73] dark:border-white/[0.08] dark:text-[#A1A1AA]">
                          <span>Companion deployment available</span>
                          <a
                            href={activeProduct.secondaryLiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#C81E37] hover:underline dark:text-[#FB566E]"
                          >
                            <span>{activeProduct.secondaryLiveLabel || 'Open Companion App'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {stageMode === 'impact' && (
                    <div className="grid h-full grid-cols-1 gap-6 divide-y divide-black/[0.07] py-2 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-white/[0.08]">
                      <div className="pb-4 sm:pr-6 sm:pb-0">
                        <div className="text-xs font-semibold text-[#6E6E73] dark:text-[#A1A1AA]">
                          01. Operational Bottleneck
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8]">
                          {activeProduct.problem}
                        </p>
                      </div>
                      <div className="pt-4 sm:pt-0 sm:pl-6">
                        <div className="text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
                          02. Engineered Outcome
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {activeProduct.solution}
                        </p>
                      </div>
                    </div>
                  )}

                  {stageMode === 'architecture' && (
                    <div className="divide-y divide-black/[0.07] dark:divide-white/[0.08]">
                      {activeProduct.architecture.map((layer) => (
                        <div
                          key={layer.layer}
                          className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                        >
                          <span className="font-mono text-xs font-semibold text-[#C81E37] shrink-0 dark:text-[#FB566E]">
                            {layer.layer}
                          </span>
                          <span className="text-xs leading-relaxed text-[#52525B] sm:text-right sm:text-sm dark:text-[#D4D4D8]">
                            {layer.spec}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Stage Footer Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.07] pt-3.5 text-xs text-[#6E6E73] dark:border-white/[0.08] dark:text-[#A1A1AA]">
                  <span>
                    {isMultiSurface
                      ? 'Multi-Surface Web & Mobile Architecture'
                      : 'Production Web & Automation Architecture'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProduct)}
                    className="font-semibold text-[#1D1D1F] transition-colors hover:text-[#C81E37] dark:text-[#F5F5F7] dark:hover:text-[#FB566E]"
                  >
                    Open Full Specs →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick-Jump Ecosystem Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saasProducts
            .filter((p) => p.id !== activeProduct.id)
            .slice(0, 3)
            .map((product) => (
              <NeonCard key={product.id} className="p-5">
                <div className="flex h-full flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#C81E37] dark:text-[#FB566E]">
                        {product.status}
                      </span>
                      <span className="truncate font-mono text-[11px] text-[#6E6E73] dark:text-[#A1A1AA]">
                        {product.domainDisplay}
                      </span>
                    </div>
                    <h4 className="mt-2 text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {product.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/[0.06] pt-3 dark:border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => setSelectedId(product.id)}
                      className="text-xs font-semibold text-[#1D1D1F] hover:text-[#C81E37] dark:text-[#F5F5F7] dark:hover:text-[#FB566E]"
                    >
                      Spotlight Product →
                    </button>
                    {product.liveUrl && (
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </NeonCard>
            ))}
        </div>
      </div>
    </section>
  );
};
