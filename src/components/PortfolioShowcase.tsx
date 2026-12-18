import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  FILTER_TABS,
  FilterTab,
  PROJECTS,
  PortfolioProject,
} from '../data/projects';
import { countProjectsByTab, filterProjects } from '../utils/portfolioLogic';
import { BrowserMockup, MobileMockupFrame } from './BrowserMockup';

interface PortfolioShowcaseProps {
  selectedProjectId: string | null;
  onSelectProjectModal: (project: PortfolioProject) => void;
}

export const PortfolioShowcase: React.FC<PortfolioShowcaseProps> = ({
  selectedProjectId,
  onSelectProjectModal,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, activeTab, searchQuery),
    [activeTab, searchQuery]
  );

  // Sync external deep-link jumps from Offer "Proof" buttons
  useEffect(() => {
    if (selectedProjectId) {
      setActiveTab('All');
      setSearchQuery('');
      setActiveId(selectedProjectId);
    }
  }, [selectedProjectId]);

  const activeProject =
    filteredProjects.find((p) => p.id === activeId) ||
    filteredProjects[0] ||
    PROJECTS[0];

  return (
    <section
      id="case-studies"
      className="scroll-mt-20 border-b border-slate-300/80 bg-white py-16 lg:py-22 dark:border-white/[0.06] dark:bg-[#040507]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#F97316]">
              03. Production Portfolio &amp; SaaS Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Websites, CRMs &amp; SaaS in Live Production
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3.5 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-slate-600 lg:text-right dark:text-slate-300">
              Engineered in-house by TIM. Select any deployment below to inspect its desktop and mobile interface or launch the live product.
            </p>

            {/* Interactive Category Buttons + Search */}
            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#EDF1F6] p-1 dark:border-white/10 dark:bg-[#0D111A]"
              >
                {FILTER_TABS.map((tab) => {
                  const count = countProjectsByTab(PROJECTS, tab);
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#EA580C] text-white shadow-xs dark:bg-[#F97316]'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {tab} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter stack..."
                  aria-label="Filter TIM projects"
                  className="w-40 rounded-xl border border-slate-300 bg-[#F8FAFC] py-2 pr-7 pl-8 text-xs text-slate-900 placeholder-slate-400 focus:border-[#EA580C] focus:outline-none sm:w-44 dark:border-white/[0.12] dark:bg-[#0D111A] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#F97316]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear filter"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Empty State or Split Interactive Showcase */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-12 text-center dark:border-white/[0.15] dark:bg-[#0D111A]">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No matching TIM builds found for “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-xl bg-[#EA580C] px-5 py-2 text-xs font-semibold text-white dark:bg-[#F97316]"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[380px_1fr] lg:gap-10">
            {/* Left Rail: Interactive Project Rows + Active Summary Card */}
            <div className="flex flex-col">
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
                {filteredProjects.map((project) => {
                  const isSelected = project.id === activeProject.id;
                  const conciseIndustry = project.industry
                    .split('(')[0]
                    .split('·')[0]
                    .split(',')[0]
                    .replace(' & Property Development', '')
                    .replace(' & Admissions', '')
                    .replace(' & Academic Research SaaS', '')
                    .replace(' & Web Automation', '')
                    .replace(' & Gym Operations', '')
                    .replace(' & Multi-Role CRM', '')
                    .replace(' B2B Marketplaces', ' B2B')
                    .trim();

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveId(project.id)}
                      className={`group flex w-full items-baseline justify-between gap-3 px-2 py-3 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#FFF7ED] text-[#C2410C] dark:bg-[#F97316]/12 dark:text-[#FB923C]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.03] dark:hover:text-white'
                      }`}
                    >
                      <span
                        className={`truncate font-display text-sm font-semibold tracking-tight ${
                          isSelected
                            ? 'text-[#C2410C] dark:text-[#F97316]'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {project.title}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {conciseIndustry}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Project Summary Card */}
              <div className="mt-6 rounded-2xl border border-slate-300 bg-[#F8FAFC] p-5 dark:border-white/[0.1] dark:bg-[#0D111A]">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#EA580C] dark:text-[#F97316]">
                    {activeProject.status}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="text-slate-600 dark:text-slate-400">
                    {activeProject.domainDisplay}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeProject.summary}
                </p>

                {activeProject.verticalBadge && (
                  <a
                    href={activeProject.verticalBadge.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0284C7] hover:underline dark:text-[#38BDF8]"
                  >
                    <span>{activeProject.verticalBadge.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#C2410C] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:hover:bg-orange-500"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProjectModal(activeProject)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#EA580C] hover:text-[#EA580C] whitespace-nowrap shrink-0 dark:border-white/[0.15] dark:bg-black/40 dark:text-white dark:hover:border-[#F97316]"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Architecture Spec</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right 1fr: Dual-Device Preview Stage (Desktop Browser + Overlapping Docked Mobile Phone) */}
            <div className="relative pb-6 sm:pr-6">
              <BrowserMockup
                variant={activeProject.mockupVariant}
                domain={activeProject.domainDisplay}
                tall
              />

              {/* Overlapping Docked Smartphone Frame */}
              <div className="pointer-events-none absolute right-0 -bottom-1 hidden sm:block">
                <MobileMockupFrame
                  variant={activeProject.mockupVariant}
                  title={activeProject.title}
                />
              </div>

              {/* Clean Unboxed Stack Metadata Below Device Stage */}
              <div className="mt-5 font-mono text-xs text-slate-600 sm:pr-40 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Stack:{' '}
                </span>
                {activeProject.techStack.join(' · ')}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
