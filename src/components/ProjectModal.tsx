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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:p-6 dark:bg-black/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-300 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/[0.14] dark:bg-[#0D111A]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/[0.08]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{project.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#EA580C] dark:text-[#F97316]">
                {project.status}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-[#F8FAFC] text-slate-800 transition-colors hover:border-[#EA580C] hover:text-[#EA580C] dark:border-white/[0.14] dark:bg-black/40 dark:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Dedicated Vertical Link */}
        {project.verticalBadge && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {project.verticalBadge.label}
            </span>
            <a
              href={project.verticalBadge.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0284C7] hover:underline dark:text-[#38BDF8]"
            >
              <span>{project.verticalBadge.domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* UI Mockup Preview */}
        <div className="mt-6">
          <BrowserMockup variant={project.mockupVariant} domain={project.domainDisplay} />
        </div>

        {/* Problem vs Solution */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2 dark:border-white/[0.08]">
          <div>
            <div className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              01. OPERATIONAL CHALLENGE
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.problem}
            </p>
          </div>
          <div>
            <div className="font-mono text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
              02. ENGINEERED SOLUTION
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-900 dark:text-white">
              {project.solution}
            </p>
          </div>
        </div>

        {/* System Architecture Breakdown */}
        <div className="mt-6 border-t border-slate-200 pt-6 dark:border-white/[0.08]">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            System Architecture Layers
          </h3>
          <div className="mt-3 divide-y divide-slate-200 border-t border-slate-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
            {project.architecture.map((item) => (
              <div
                key={item.layer}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="shrink-0 font-mono text-xs font-semibold text-slate-900 dark:text-white">
                  {item.layer}
                </span>
                <span className="text-xs leading-relaxed text-slate-600 sm:text-right dark:text-slate-300">
                  {item.spec}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Deliverables */}
        <div className="mt-6 border-t border-slate-200 pt-6 dark:border-white/[0.08]">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Delivered Capabilities
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C] dark:text-[#F97316]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack & Actions */}
        <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
          <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Verified Stack: {project.techStack.join(' · ')}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-[#EA580C] hover:text-[#EA580C] whitespace-nowrap shrink-0 dark:border-white/[0.14] dark:bg-black/40 dark:text-white"
                >
                  <span>Visit Live Deployment</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {project.secondaryLiveUrl && (
                <a
                  href={project.secondaryLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-[#EA580C] whitespace-nowrap shrink-0 dark:border-white/[0.14] dark:bg-black/40 dark:text-white"
                >
                  <span>{project.secondaryLiveLabel || 'Companion Portal'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:text-slate-900 whitespace-nowrap shrink-0 dark:border-white/[0.14] dark:bg-black/40 dark:text-slate-300 dark:hover:text-white"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#EA580C] px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#C2410C] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:hover:bg-orange-500"
            >
              <span>Build a Similar System</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
