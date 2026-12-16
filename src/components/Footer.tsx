import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OFFICIAL_CHANNELS } from '../data/projects';
import { TimLogo } from './TimLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#F1DCE2] bg-white py-12 dark:border-[#EF233C]/20 dark:bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="inline-flex items-center gap-2.5 text-base font-extrabold tracking-tight text-[#18181B] dark:text-[#FAFAFA]">
              <TimLogo size="sm" />
              <span>TIM / The IT Mechanics</span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
              Software engineering agency and SaaS product studio building custom web platforms,
              real estate engines, multi-tenant AI CRMs, and cross-platform mobile applications.
            </p>
            <div className="mt-4 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
              {OFFICIAL_CHANNELS.motherAgencyDomain} · {OFFICIAL_CHANNELS.realEstateVerticalDomain}
            </div>
          </div>

          {/* Navigation Mirror */}
          <div>
            <div className="font-mono text-xs font-semibold text-[#18181B] dark:text-[#FAFAFA]">
              Architecture & Work
            </div>
            <ul className="mt-3 space-y-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <li>
                <a href="#case-studies" className="hover:text-[#FF2A55] dark:hover:text-[#EF233C]">
                  Work & Case Studies
                </a>
              </li>
              <li>
                <a href="#saas-products" className="hover:text-[#FF2A55] dark:hover:text-[#EF233C]">
                  Proprietary SaaS Products
                </a>
              </li>
              <li>
                <a href="#crm-systems" className="hover:text-[#FF2A55] dark:hover:text-[#EF233C]">
                  CRM & Internal Systems
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF2A55] dark:hover:text-[#EF233C]">
                  Core Engineering Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF2A55] dark:hover:text-[#EF233C]">
                  Start a Project
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem & Profiles */}
          <div>
            <div className="font-mono text-xs font-semibold text-[#18181B] dark:text-[#FAFAFA]">
              Ecosystem & Verified Links
            </div>
            <ul className="mt-3 space-y-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <li>
                <a
                  href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF2A55] dark:hover:text-[#EF233C]"
                >
                  <span>TIM Real Estate</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholarbridge.jaarif.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF2A55] dark:hover:text-[#EF233C]"
                >
                  <span>ScholarBridge</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://counselpilot.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF2A55] dark:hover:text-[#EF233C]"
                >
                  <span>CounselPilot CRM</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_CHANNELS.githubReposUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF2A55] dark:hover:text-[#EF233C]"
                >
                  <span>GitHub Repositories</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_CHANNELS.founderPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF2A55] dark:hover:text-[#EF233C]"
                >
                  <span>Founder Research & Lab (jaarif.com)</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#F1DCE2] pt-6 text-xs text-[#52525B] sm:flex-row sm:items-center dark:border-[#27272A] dark:text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} TIM (The IT Mechanics). All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Engineered with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
