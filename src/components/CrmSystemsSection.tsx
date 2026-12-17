import React, { useState } from 'react';
import { Layers, ArrowRight, Check } from 'lucide-react';
import {
  CRM_BLUEPRINTS,
  PROJECTS,
  PortfolioProject,
} from '../data/projects';
import { NeonCard } from './NeonCard';

interface CrmSystemsSectionProps {
  onInspectProject: (project: PortfolioProject) => void;
}

export const CrmSystemsSection: React.FC<CrmSystemsSectionProps> = ({
  onInspectProject,
}) => {
  const [selectedBlueprintId, setSelectedBlueprintId] = useState<string>(
    CRM_BLUEPRINTS[0].id
  );

  const activeBlueprint =
    CRM_BLUEPRINTS.find((b) => b.id === selectedBlueprintId) || CRM_BLUEPRINTS[0];

  const handleOpenReferenceProject = () => {
    const found = PROJECTS.find((p) => p.id === activeBlueprint.referenceProjectId);
    if (found) {
      onInspectProject(found);
    }
  };

  return (
    <section
      id="crm-systems"
      className="scroll-mt-16 border-b border-black/[0.07] bg-[#F5F5F7] py-16 md:py-24 dark:border-white/[0.08] dark:bg-[#0B0C0F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-wide text-[#C81E37] dark:text-[#FB566E]">
            03. Internal Tools &amp; Operational Infrastructure
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
            CRM &amp; Custom Business Systems Architecture
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Off-the-shelf CRMs force growing teams into bloated workflows. TIM engineers clean,
            domain-specific operational systems—combining instant lead scoring, multi-tenant role
            views, and bi-directional API automation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Architecture Blueprint Selector */}
          <div
            role="tablist"
            aria-label="CRM Architecture Blueprints"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {CRM_BLUEPRINTS.map((blueprint) => {
              const isSelected = blueprint.id === activeBlueprint.id;
              return (
                <button
                  key={blueprint.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedBlueprintId(blueprint.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-[border-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] ${
                    isSelected
                      ? 'border-[#1D1D1F] bg-white shadow-sm dark:border-white/30 dark:bg-[#14151A]'
                      : 'border-black/[0.08] bg-white/75 hover:border-black/20 hover:bg-white dark:border-white/[0.08] dark:bg-[#14151A]/60 dark:hover:border-white/20 dark:hover:bg-[#14151A]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={
                        isSelected
                          ? 'font-semibold text-[#C81E37] dark:text-[#FB566E]'
                          : 'font-medium text-[#6E6E73] dark:text-[#A1A1AA]'
                      }
                    >
                      {blueprint.index}. System Blueprint
                    </span>
                    <span className="text-[#6E6E73] dark:text-[#A1A1AA]">
                      {isSelected ? 'Selected' : 'Inspect'}
                    </span>
                  </div>
                  <div className="mt-1.5 text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {blueprint.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {blueprint.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Clean Architecture Execution Card */}
          <div className="lg:col-span-7">
            <NeonCard className="p-6 sm:p-8">
              <div>
                <div className="text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
                  {activeBlueprint.index}. {activeBlueprint.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                  {activeBlueprint.summary}
                </p>

                {/* Pipeline Dataflow Stages */}
                <div className="mt-6">
                  <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Execution Dataflow &amp; SLA Controls
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-black/[0.07] pt-4 sm:grid-cols-2 dark:border-white/[0.08]">
                    {activeBlueprint.pipelineStages.map((stage) => (
                      <div key={stage.stage}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                            {stage.stage}
                          </span>
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#C81E37] dark:text-[#FB566E]">
                            {stage.slaOrTrigger}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {stage.automation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Capabilities Checklist */}
                <div className="mt-6 border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
                  <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Engineered Capabilities
                  </div>
                  <ul className="mt-3 space-y-2">
                    {activeBlueprint.capabilities.map((item) => (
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

              {/* Integrations & Reference Case Study Modal Trigger */}
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-black/[0.07] pt-5 sm:flex-row sm:items-center dark:border-white/[0.08]">
                <div className="font-mono text-xs text-[#6E6E73] dark:text-[#A1A1AA]">
                  {activeBlueprint.integrations.join(' · ')}
                </div>

                <button
                  type="button"
                  onClick={handleOpenReferenceProject}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#1D1D1F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-black whitespace-nowrap shrink-0 dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeBlueprint.referenceProjectLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </NeonCard>
          </div>
        </div>
      </div>
    </section>
  );
};
