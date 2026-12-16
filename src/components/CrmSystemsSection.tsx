import React, { useState } from 'react';
import { Layers, ArrowRight, Check } from 'lucide-react';
import {
  CRM_BLUEPRINTS,
  PROJECTS,
  PortfolioProject,
} from '../data/projects';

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
      className="scroll-mt-16 border-b border-[#F1DCE2] py-16 md:py-24 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-xs font-medium text-[#FF2A55] dark:text-[#EF233C]">
            03. Internal Tools & Operational Infrastructure
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#FAFAFA]">
            CRM & Custom Business Systems Architecture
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
                  className={`w-full rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] ${
                    isSelected
                      ? 'border-[#FF2A55] bg-white shadow-[0_12px_34px_-8px_rgba(255,42,85,0.22)] dark:border-[#EF233C] dark:bg-gradient-to-br dark:from-[#17171C] dark:via-[#0B0B0E] dark:to-[#22090F] dark:shadow-[0_0_32px_-8px_rgba(239,35,60,0.55)]'
                      : 'border-[#EBCFD7] bg-white/80 hover:border-[#FF2A55]/60 dark:border-[#EF233C]/20 dark:bg-[#0D0D10] dark:hover:border-[#EF233C]/65'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span
                      className={
                        isSelected
                          ? 'font-semibold text-[#D91B42] dark:text-[#FF4D6D]'
                          : 'text-[#52525B] dark:text-[#A1A1AA]'
                      }
                    >
                      {blueprint.index}. System Blueprint
                    </span>
                    <span className="text-[#52525B] dark:text-[#A1A1AA]">
                      {isSelected ? 'Active View' : 'Inspect'}
                    </span>
                  </div>
                  <div className="mt-1.5 text-base font-bold text-[#18181B] dark:text-[#FAFAFA]">
                    {blueprint.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {blueprint.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Architecture Execution Diagram */}
          <div className="lg:col-span-7">
            <div className="tim-neon-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <div className="font-mono text-xs font-semibold text-[#D91B42] dark:text-[#FF4D6D]">
                  {activeBlueprint.index}. {activeBlueprint.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                  {activeBlueprint.summary}
                </p>

                {/* Pipeline Dataflow Stages */}
                <div className="mt-6">
                  <div className="font-mono text-xs font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                    Execution Dataflow & SLA Controls
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[#F1DCE2] pt-4 sm:grid-cols-2 dark:border-white/10">
                    {activeBlueprint.pipelineStages.map((stage) => (
                      <div key={stage.stage}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#18181B] dark:text-[#FAFAFA]">
                            {stage.stage}
                          </span>
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#D91B42] dark:text-[#FF4D6D]">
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
                <div className="mt-6 border-t border-[#F1DCE2] pt-5 dark:border-white/10">
                  <div className="font-mono text-xs font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                    Engineered Capabilities
                  </div>
                  <ul className="mt-3 space-y-2">
                    {activeBlueprint.capabilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2A55] dark:text-[#EF233C]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Integrations & Reference Case Study Modal Trigger */}
              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#F1DCE2] pt-5 sm:flex-row sm:items-center dark:border-white/10">
                <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  {activeBlueprint.integrations.join(' · ')}
                </div>

                <button
                  type="button"
                  onClick={handleOpenReferenceProject}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#FF2A55] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_-4px_rgba(255,42,85,0.5)] transition-all hover:bg-[#FF335F] whitespace-nowrap shrink-0 dark:bg-[#EF233C] dark:shadow-[0_0_22px_-4px_rgba(239,35,60,0.65)] dark:hover:bg-[#DC2626]"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeBlueprint.referenceProjectLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
