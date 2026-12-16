import React, { useEffect } from 'react';
import { X, ArrowUpRight, Code2, Check, ArrowRight } from 'lucide-react';
import { PortfolioProject } from '../data/projects';
import { BrowserMockup } from './BrowserMockup';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquireSimilar: (project: PortfolioProject) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquireSimilar,
}) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#EBCFD7] bg-[#FFFFFF] p-6 shadow-2xl sm:p-8 dark:border-[#27272A] dark:bg-[#111114]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#F1DCE2] pb-5 dark:border-[#27272A]">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <span>{project.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#FF2A55] dark:text-[#EF233C]">
                {project.status}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl dark:text-[#FAFAFA]"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EBCFD7] bg-[#FFF5F7] text-[#18181B] transition-colors hover:border-[#FF2A55] hover:text-[#FF2A55] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#EF233C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dedicated Vertical Link if Applicable (e.g. Nelaza -> TIM Real Estate) */}
        {project.verticalBadge && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F1DCE2] pb-4 dark:border-[#27272A]">
            <span className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
              {project.verticalBadge.label}
            </span>
            <a
              href={project.verticalBadge.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#D91B42] hover:underline dark:text-[#EF233C]"
            >
              <span>{project.verticalBadge.domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* UI Mockup Preview */}
        <div className="mt-6">
          <BrowserMockup variant={project.mockupVariant} domain={project.domainDisplay} />
        </div>

        {/* Problem vs Solution separated by whitespace and hairlines */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#F1DCE2] pt-6 sm:grid-cols-2 dark:border-[#27272A]">
          <div>
            <div className="font-mono text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
              01. Operational Challenge
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {project.problem}
            </p>
          </div>
          <div>
            <div className="font-mono text-xs font-semibold text-[#D91B42] dark:text-[#EF233C]">
              02. Engineered Solution
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#18181B] dark:text-[#FAFAFA]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* System Architecture Breakdown */}
        <div className="mt-6 border-t border-[#F1DCE2] pt-6 dark:border-[#27272A]">
          <h3 className="text-sm font-bold text-[#18181B] dark:text-[#FAFAFA]">
            System Architecture Layers
          </h3>
          <div className="mt-3 divide-y divide-[#F1DCE2] border-t border-[#F1DCE2] dark:divide-[#27272A] dark:border-[#27272A]">
            {project.architecture.map((item) => (
              <div
                key={item.layer}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-mono text-xs font-semibold text-[#18181B] shrink-0 dark:text-[#FAFAFA]">
                  {item.layer}
                </span>
                <span className="text-xs leading-relaxed text-[#52525B] sm:text-right dark:text-[#A1A1AA]">
                  {item.spec}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Deliverables */}
        <div className="mt-6 border-t border-[#F1DCE2] pt-6 dark:border-[#27272A]">
          <h3 className="text-sm font-bold text-[#18181B] dark:text-[#FAFAFA]">
            Delivered Capabilities
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF2A55] dark:text-[#EF233C]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack & Actions */}
        <div className="mt-6 border-t border-[#F1DCE2] pt-5 dark:border-[#27272A]">
          <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
            Verified Stack: {project.techStack.join(' · ')}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#EBCFD7] bg-[#FFF5F7] px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#FF2A55] hover:text-[#FF2A55] whitespace-nowrap shrink-0 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#EF233C]"
                >
                  <span>Visit Live Deployment</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {project.secondaryLiveUrl && (
                <a
                  href={project.secondaryLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#EBCFD7] bg-[#FFF5F7] px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#FF2A55] hover:text-[#FF2A55] whitespace-nowrap shrink-0 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#EF233C]"
                >
                  <span>{project.secondaryLiveLabel || 'Companion Portal'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#EBCFD7] bg-[#FFF5F7] px-4 py-2 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#18181B] whitespace-nowrap shrink-0 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#FF2A55] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF335F] whitespace-nowrap shrink-0 dark:bg-[#EF233C] dark:hover:bg-[#DC2626]"
            >
              <span>Build a Similar System</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
