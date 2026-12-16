import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Search,
  Layers,
  Code2,
  X,
  Monitor,
  Cpu,
} from 'lucide-react';
import {
  FILTER_TABS,
  FilterTab,
  PROJECTS,
  PortfolioProject,
  OFFICIAL_CHANNELS,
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
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardDisplayMode, setCardDisplayMode] = useState<'preview' | 'architecture'>('preview');

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, activeTab, searchQuery),
    [activeTab, searchQuery]
  );

  const saasProjects = useMemo(
    () => PROJECTS.filter((p) => p.featuredInSaaS),
    []
  );

  return (
    <>
      {/* SECTION B: Featured Case Studies & Unified Filterable Portfolio Explorer */}
      <section
        id="case-studies"
        className="scroll-mt-16 border-b border-[#F1DCE2] py-16 md:py-24 dark:border-[#27272A]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-medium text-[#D91B42] dark:text-[#EF233C]">
                01. Client Proof & Verified Production Systems
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#FAFAFA]">
                Featured Case Studies & Deployed Platforms
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Every system below is a verified deployment or active build—complete with real
                deployment status, architectural problem-solution breakdown, and live links.
              </p>
            </div>

            {/* Search Input & Card View Toggle */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="inline-flex rounded-lg border border-[#EBCFD7] bg-white p-1 dark:border-[#EF233C]/25 dark:bg-[#0D0D11]">
                <button
                  type="button"
                  onClick={() => setCardDisplayMode('preview')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    cardDisplayMode === 'preview'
                      ? 'bg-[#FF2A55] text-white dark:bg-[#EF233C]'
                      : 'text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>UI Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCardDisplayMode('architecture')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    cardDisplayMode === 'architecture'
                      ? 'bg-[#FF2A55] text-white dark:bg-[#EF233C]'
                      : 'text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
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
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#52525B] dark:text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                  <input
                    id="portfolio-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search stack, Cyprus, CRM..."
                    className="h-10 w-full rounded-lg border border-[#EBCFD7] bg-white pr-8 pl-9 text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#FF2A55] focus:outline-none dark:border-[#EF233C]/25 dark:bg-[#0D0D11] dark:text-[#FAFAFA] dark:focus:border-[#EF233C]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear project search"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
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
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EBCFD7] bg-white p-1.5 dark:border-[#EF233C]/25 dark:bg-[#0D0D11]"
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
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] ${
                      isActive
                        ? 'bg-[#FF2A55] text-white shadow-[0_0_16px_-2px_rgba(255,42,85,0.55)] dark:bg-[#EF233C] dark:shadow-[0_0_18px_-2px_rgba(239,35,60,0.65)]'
                        : 'text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-white/90' : 'text-[#71717A]'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-xs tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
              Showing {filteredProjects.length} of {PROJECTS.length} verified systems
            </div>
          </div>

          {/* Empty State if Search Finds Nothing */}
          {filteredProjects.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#EBCFD7] bg-white p-10 text-center dark:border-[#EF233C]/25 dark:bg-[#0D0D11]">
              <p className="text-base font-semibold text-[#18181B] dark:text-[#FAFAFA]">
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
                className="mt-4 inline-flex min-h-10 items-center rounded-lg bg-[#FF2A55] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF335F] dark:bg-[#EF233C] dark:hover:bg-[#DC2626]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredProjects.map((project) => (
                <NeonCard
                  key={project.id}
                  as="article"
                  className={`group p-6 ${
                    project.id === 'nelaza-ltd' && activeTab === 'All' && !searchQuery
                      ? 'lg:col-span-2'
                      : ''
                  }`}
                >
                  <div>
                    {/* Clean Unboxed Metadata Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <div className="flex flex-wrap items-center gap-2 text-[#52525B] dark:text-[#A1A1AA]">
                        <span>{project.industry}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#D91B42] dark:text-[#FF4D6D]">
                          {project.status}
                        </span>
                      </div>

                      {project.verticalBadge && (
                        <a
                          href={project.verticalBadge.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#D91B42] underline decoration-[#FF2A55]/40 underline-offset-4 transition-colors hover:decoration-[#FF2A55] dark:text-[#FF4D6D] dark:decoration-[#EF233C]/40 dark:hover:decoration-[#EF233C]"
                        >
                          <span>{project.verticalBadge.domain}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mt-3">
                      <h3 className="text-xl font-bold tracking-tight text-[#18181B] sm:text-2xl dark:text-[#FAFAFA]">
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
                      <div className="mt-5 rounded-xl border border-[#EBCFD7] bg-[#FFF9FA] p-4 dark:border-[#EF233C]/25 dark:bg-[#070709]">
                        <div className="font-mono text-[11px] font-semibold text-[#D91B42] dark:text-[#FF4D6D]">
                          System Architecture Blueprint
                        </div>
                        <div className="mt-3 divide-y divide-[#F1DCE2] dark:divide-white/10">
                          {project.architecture.map((layer) => (
                            <div
                              key={layer.layer}
                              className="flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                            >
                              <span className="font-mono text-xs font-semibold text-[#18181B] shrink-0 dark:text-[#FAFAFA]">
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

                    {/* Problem / Solution Breakdown */}
                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#F1DCE2] pt-4 sm:grid-cols-2 dark:border-white/10">
                      <div>
                        <div className="font-mono text-[11px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                          Bottleneck
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <div className="font-mono text-[11px] font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                          Engineered Solution
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#18181B]/90 dark:text-[#FAFAFA]/90">
                          {project.solution}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack & Action Row */}
                  <div className="mt-6 border-t border-[#F1DCE2] pt-4 dark:border-white/10">
                    <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                      {project.techStack.join(' · ')}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect architecture for ${project.title}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#EBCFD7] bg-[#FFF5F7] px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#FF2A55] hover:text-[#D91B42] whitespace-nowrap shrink-0 dark:border-[#EF233C]/35 dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#FF4D6D]"
                      >
                        <Layers className="h-3.5 w-3.5 text-[#FF2A55] dark:text-[#EF233C]" aria-hidden="true" />
                        <span>Inspect Architecture</span>
                      </button>

                      <div className="flex flex-wrap items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} source repository on GitHub`}
                            className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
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
                            className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#D91B42] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#FF4D6D]"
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
                            className="inline-flex min-h-10 items-center gap-1 text-xs font-bold text-[#D91B42] transition-colors hover:text-[#FF335F] whitespace-nowrap shrink-0 dark:text-[#FF4D6D] dark:hover:text-white"
                          >
                            <span>Live System</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </NeonCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION C: Proprietary SaaS & Niche Applications Bento Showcase */}
      <section
        id="saas-products"
        className="scroll-mt-16 border-b border-[#F1DCE2] py-16 md:py-24 dark:border-[#27272A]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-medium text-[#D91B42] dark:text-[#EF233C]">
                02. In-House Product Ecosystem
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#FAFAFA]">
                Proprietary SaaS & Verified GitHub Applications
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Beyond client engineering, TIM conceives, ships, and maintains its own vertical
                SaaS platforms across academic research, admissions automation, restaurant AI, and
                fitness floor operations.
              </p>
            </div>

            <a
              href={OFFICIAL_CHANNELS.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-lg border border-[#EBCFD7] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#FF2A55] hover:text-[#D91B42] whitespace-nowrap shrink-0 md:self-auto dark:border-[#EF233C]/35 dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#FF4D6D]"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>Inspect All GitHub Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Dynamic Asymmetric Bento Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {saasProjects.map((product, index) => {
              const isWide = index === 0 || index === 5;
              return (
                <NeonCard
                  key={product.id}
                  className={`group p-6 ${isWide ? 'lg:col-span-2' : 'lg:col-span-1'}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-semibold text-[#D91B42] dark:text-[#FF4D6D]">
                        {product.status}
                      </span>
                      <span className="text-[#52525B] dark:text-[#A1A1AA]">
                        {product.domainDisplay}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA]">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {product.summary}
                    </p>

                    <div className="mt-4">
                      <BrowserMockup
                        variant={product.mockupVariant}
                        domain={product.domainDisplay}
                        compact
                      />
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[#F1DCE2] pt-4 dark:border-white/10">
                    <div className="font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                      {product.techStack.join(' · ')}
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(product)}
                        aria-label={`Open technical specs for ${product.title}`}
                        className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[#18181B] underline decoration-[#EBCFD7] underline-offset-4 transition-colors hover:text-[#D91B42] hover:decoration-[#FF2A55] whitespace-nowrap shrink-0 dark:text-[#FAFAFA] dark:decoration-[#EF233C]/40 dark:hover:text-[#FF4D6D] dark:hover:decoration-[#EF233C]"
                      >
                        <span>System Breakdown</span>
                      </button>

                      <div className="flex items-center gap-3">
                        {product.githubUrl && (
                          <a
                            href={product.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${product.title} GitHub repository`}
                            className="inline-flex min-h-9 items-center gap-1 font-mono text-xs text-[#52525B] hover:text-[#18181B] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
                          >
                            <span>Repo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {product.liveUrl && (
                          <a
                            href={product.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Launch ${product.title}`}
                            className="inline-flex min-h-9 items-center gap-1 font-mono text-xs font-semibold text-[#D91B42] hover:text-[#FF335F] whitespace-nowrap shrink-0 dark:text-[#FF4D6D] dark:hover:text-white"
                          >
                            <span>Launch</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </NeonCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
