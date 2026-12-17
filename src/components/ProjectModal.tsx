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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-black/[0.1] bg-white p-6 shadow-2xl sm:p-8 dark:border-white/[0.1] dark:bg-[#14151A]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-black/[0.07] pb-5 dark:border-white/[0.08]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73] dark:text-[#A1A1AA]">
              <span>{project.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#C81E37] dark:text-[#FB566E]">
                {project.status}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-3xl dark:text-[#F5F5F7]"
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.1] bg-[#F5F5F7] text-[#1D1D1F] transition-colors hover:border-black/25 dark:border-white/[0.12] dark:bg-[#1C1E26] dark:text-[#F5F5F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dedicated Vertical Link if Applicable */}
        {project.verticalBadge && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.07] pb-4 dark:border-white/[0.08]">
            <span className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
              {project.verticalBadge.label}
            </span>
            <a
              href={project.verticalBadge.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#C81E37] hover:underline dark:text-[#FB566E]"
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

        {/* Problem vs Solution */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-black/[0.07] pt-6 sm:grid-cols-2 dark:border-white/[0.08]">
          <div>
            <div className="text-xs font-semibold text-[#6E6E73] dark:text-[#A1A1AA]">
              01. Operational Challenge
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {project.problem}
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
              02. Engineered Solution
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
              {project.solution}
            </p>
          </div>
        </div>

        {/* System Architecture Breakdown */}
        <div className="mt-6 border-t border-black/[0.07] pt-6 dark:border-white/[0.08]">
          <h3 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
            System Architecture Layers
          </h3>
          <div className="mt-3 divide-y divide-black/[0.07] border-t border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
            {project.architecture.map((item) => (
              <div
                key={item.layer}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-mono text-xs font-semibold text-[#1D1D1F] shrink-0 dark:text-[#F5F5F7]">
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
        <div className="mt-6 border-t border-black/[0.07] pt-6 dark:border-white/[0.08]">
          <h3 className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Delivered Capabilities
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]"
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

        {/* Stack & Actions */}
        <div className="mt-6 border-t border-black/[0.07] pt-5 dark:border-white/[0.08]">
          <div className="font-mono text-xs text-[#6E6E73] dark:text-[#A1A1AA]">
            Verified Stack: {project.techStack.join(' · ')}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/25 whitespace-nowrap shrink-0 dark:border-white/[0.12] dark:bg-[#1C1E26] dark:text-[#F5F5F7]"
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
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/25 whitespace-nowrap shrink-0 dark:border-white/[0.12] dark:bg-[#1C1E26] dark:text-[#F5F5F7]"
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
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#52525B] transition-colors hover:text-[#1D1D1F] whitespace-nowrap shrink-0 dark:border-white/[0.12] dark:bg-[#1C1E26] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-black whitespace-nowrap shrink-0 dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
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
