import React from 'react';
import { OFFICIAL_CHANNELS } from '../data/projects';
import { TimLogo } from './TimLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-300 bg-[#E2E8F0] py-12 dark:border-white/[0.08] dark:bg-[#040507]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 pb-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <TimLogo size="sm" />
              <div>
                <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  The IT Mechanics T.I.M.
                </div>
                <div className="font-mono text-[11px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                  Think || Innovate || Make Impact
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Engineering custom web platforms, B2B marketplaces, AI automation workflows, multi-tenant CRMs, and proprietary SaaS products.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-xs">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Navigate
              </span>
              <a href="#ai-demo" className="text-slate-600 hover:text-[#EA580C] dark:text-slate-400 dark:hover:text-[#F97316]">
                AI Media Studio
              </a>
              <a href="#offers" className="text-slate-600 hover:text-[#EA580C] dark:text-slate-400 dark:hover:text-[#F97316]">
                Offers &amp; ROI
              </a>
              <a href="#case-studies" className="text-slate-600 hover:text-[#EA580C] dark:text-slate-400 dark:hover:text-[#F97316]">
                Work &amp; Case Studies
              </a>
              <a href="#services" className="text-slate-600 hover:text-[#EA580C] dark:text-slate-400 dark:hover:text-[#F97316]">
                Services
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Ecosystem
              </span>
              <a
                href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#EA580C] hover:underline dark:text-[#F97316]"
              >
                TIM Real Estate Vertical
              </a>
              <a
                href="https://www.ai-mechanics.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                AIM (AI Mechanics)
              </a>
              <a
                href="https://counselpilot.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                CounselPilot CRM
              </a>
              <a
                href="https://scholarbridge.jaarif.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                ScholarBridge
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Official
              </span>
              <a
                href={OFFICIAL_CHANNELS.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                GitHub
              </a>
              <a
                href={OFFICIAL_CHANNELS.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={OFFICIAL_CHANNELS.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                jaarif.com
              </a>
              <a
                href={`mailto:${OFFICIAL_CHANNELS.contactEmail}`}
                className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                {OFFICIAL_CHANNELS.contactEmail}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/80 pt-6 text-xs text-slate-600 dark:border-white/[0.08] dark:text-slate-400">
          <span>
            © {new Date().getFullYear()} TIM — The IT Mechanics ({OFFICIAL_CHANNELS.motherAgencyDomain})
          </span>
          <span className="font-mono">
            Engineered in-house · Custom Web, SaaS, AI &amp; CRMs
          </span>
        </div>
      </div>
    </footer>
  );
};
