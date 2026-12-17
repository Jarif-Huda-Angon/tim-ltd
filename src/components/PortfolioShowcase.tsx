import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Search,
  Layers,
  Code2,
  X,
  Monitor,
  Cpu,
  Check,
} from 'lucide-react';
import {
  FILTER_TABS,
  FilterTab,
  PROJECTS,
  PortfolioProject,
} from '../data/projects';
import {
  countProjectsByTab,
  filterProjects,
} from '../utils/portfolioLogic';
import { BrowserMockup } from './BrowserMockup';
import { NeonCard } from './NeonCard';

interface PortfolioShowcaseProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({
  onSelectProject,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('Case Studies');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardDisplayMode, setCardDisplayMode] = useState<'preview' | 'architecture'>('preview');

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, activeTab, searchQuery),
    [activeTab, searchQuery]
  );

  return (
    <section
      id="case-studies"
      className="scroll-mt-16 border-b border-black/[0.07] bg-[#F5F5F7] py-16 md:py-24 dark:border-white/[0.08] dark:bg-[#0B0C0F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-wide text-[#C81E37] dark:text-[#FB566E]">
              01. Client Proof &amp; Verified Production Systems
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
              Featured Case Studies &amp; Deployed Platforms
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Every system below is a verified deployment or active build—complete with real
              deployment status, architectural problem-solution breakdown, and live links.
            </p>
          </div>

          {/* Search Input & Card View Toggle */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="inline-flex rounded-xl border border-black/[0.09] bg-white p-1 dark:border-white/[0.1] dark:bg-[#14151A]">
              <button
                type="button"
                onClick={() => setCardDisplayMode('preview')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  cardDisplayMode === 'preview'
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>UI Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setCardDisplayMode('architecture')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  cardDisplayMode === 'architecture'
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Architecture</span>
              </button>
            </div>

            <div className="w-full sm:w-64">
              <label htmlFor="portfolio-search" className="sr-only">
                Filter projects by keyword, industry, or tech stack
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E6E73] dark:text-[#A1A1AA]"
                  aria-hidden="true"
                />
                <input
                  id="portfolio-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stack, Cyprus, CRM..."
                  className="h-10 w-full rounded-xl border border-black/[0.09] bg-white pr-8 pl-9 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#1D1D1F] focus:outline-none dark:border-white/[0.1] dark:bg-[#14151A] dark:text-[#F5F5F7] dark:focus:border-white/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear project search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-black/[0.08] bg-white p-1.5 dark:border-white/[0.09] dark:bg-[#14151A]"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              const count = countProjectsByTab(PROJECTS, tab);
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] ${
                    isActive
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive
                        ? 'text-white/80 dark:text-[#1D1D1F]/70'
                        : 'text-[#8E8E93] dark:text-[#71717A]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-medium tabular-nums text-[#6E6E73] dark:text-[#A1A1AA]">
            Showing {filteredProjects.length} of {PROJECTS.length} verified systems
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-black/[0.08] bg-white p-10 text-center dark:border-white/[0.09] dark:bg-[#14151A]">
            <p className="text-base font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              No systems matched “{searchQuery}” in {activeTab}.
            </p>
            <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              Reset the filter to explore all verified case studies, CRMs, and SaaS platforms.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('All');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-10 items-center rounded-full bg-[#1D1D1F] px-5 py-2 text-xs font-semibold text-white hover:bg-black dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const isHeroCard =
                index === 0 && !searchQuery && filteredProjects.length % 2 === 1;
              return (
                <NeonCard
                  key={project.id}
                  as="article"
                  className={`group p-6 sm:p-7 ${isHeroCard ? 'lg:col-span-2' : ''}`}
                >
                  <div>
                    {/* Clean Unboxed Metadata Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2 text-[#6E6E73] dark:text-[#A1A1AA]">
                        <span>{project.industry}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#C81E37] dark:text-[#FB566E]">
                          {project.status}
                        </span>
                      </div>

                      {project.verticalBadge && (
                        <a
                          href={project.verticalBadge.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#1D1D1F] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#C81E37] hover:decoration-[#C81E37] dark:text-[#F5F5F7] dark:decoration-white/25 dark:hover:text-[#FB566E]"
                        >
                          <span>{project.verticalBadge.domain}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mt-3">
                      <h3 className="text-xl font-bold tracking-tight text-[#1D1D1F] sm:text-2xl dark:text-[#F5F5F7]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Dynamic Mode: UI Preview vs Architecture Layers */}
                    {cardDisplayMode === 'preview' ? (
                      <div className="mt-5">
                        <BrowserMockup
                          variant={project.mockupVariant}
                          domain={project.domainDisplay}
                        />
                      </div>
                    ) : (
                      <div className="mt-5 rounded-xl border border-black/[0.07] bg-[#FBFBFD] p-4 dark:border-white/[0.08] dark:bg-[#0E0F13]">
                        <div className="text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
                          System Architecture Blueprint
                        </div>
                        <div className="mt-3 divide-y divide-black/[0.06] dark:divide-white/[0.08]">
                          {project.architecture.map((layer) => (
                            <div
                              key={layer.layer}
                              className="flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                            >
                              <span className="font-mono text-xs font-semibold text-[#1D1D1F] shrink-0 dark:text-[#F5F5F7]">
                                {layer.layer}
                              </span>
                              <span className="text-xs text-[#52525B] sm:text-right dark:text-[#A1A1AA]">
                                {layer.spec}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Clean Scannable Summary + Top Deliverables */}
                    <div className="mt-5 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                      <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {project.summary}
                      </p>
                      <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.deliverables.slice(0, 2).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-snug text-[#1D1D1F] dark:text-[#E4E4E7]"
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
                  </div>

                  {/* Tech Stack & Action Row */}
                  <div className="mt-6 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                    <div className="font-mono text-[11px] text-[#6E6E73] dark:text-[#A1A1AA]">
                      {project.techStack.join(' · ')}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect architecture for ${project.title}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/25 hover:bg-[#EAEAEF] whitespace-nowrap shrink-0 dark:border-white/[0.12] dark:bg-[#1C1E26] dark:text-[#F5F5F7] dark:hover:border-white/30"
                      >
                        <Layers className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" aria-hidden="true" />
                        <span>Case Study &amp; Specs</span>
                      </button>

                      <div className="flex flex-wrap items-center gap-3.5">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} source repository on GitHub`}
                            className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#1D1D1F] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
                          >
                            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}

                        {project.secondaryLiveUrl && (
                          <a
                            href={project.secondaryLiveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#1D1D1F] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
                          >
                            <span>{project.secondaryLiveLabel || 'Secondary Portal'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live deployment for ${project.title}`}
                            className="inline-flex min-h-10 items-center gap-1 text-xs font-bold text-[#1D1D1F] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#C81E37] hover:decoration-[#C81E37] whitespace-nowrap shrink-0 dark:text-[#F5F5F7] dark:decoration-white/25 dark:hover:text-[#FB566E]"
                          >
                            <span>Live System</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </NeonCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
