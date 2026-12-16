import React, { useState } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { TimLogo } from './TimLogo';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'Work & Case Studies', href: '#case-studies' },
  { label: 'SaaS Products', href: '#saas-products' },
  { label: 'CRM Systems', href: '#crm-systems' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onStartProject,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F1DCE2] bg-[#FFF5F7]/90 backdrop-blur-md dark:border-[#EF233C]/20 dark:bg-[#09090B]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line Brand Wordmark with TIM Emblem */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-base font-extrabold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2A55] dark:text-[#FAFAFA] dark:focus-visible:outline-[#EF233C]"
        >
          <TimLogo size="sm" />
          <span>
            TIM <span className="font-medium text-[#52525B] dark:text-[#A1A1AA]">/ The IT Mechanics</span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 transition-colors duration-150 hover:text-[#18181B] hover:underline hover:decoration-[#FF2A55] hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2A55] dark:hover:text-[#FAFAFA] dark:hover:decoration-[#EF233C] dark:focus-visible:outline-[#EF233C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle & High-Contrast Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EBCFD7] bg-white text-[#18181B] transition-colors duration-150 hover:border-[#FF2A55] hover:text-[#FF2A55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#EF233C] dark:hover:text-[#EF233C] dark:focus-visible:outline-[#EF233C]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onStartProject}
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#FF2A55] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#FF335F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] dark:bg-[#EF233C] dark:hover:bg-[#DC2626] dark:focus-visible:outline-[#EF233C]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#EBCFD7] bg-white text-[#18181B] transition-colors duration-150 hover:border-[#FF2A55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2A55] dark:border-[#27272A] dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:border-[#EF233C]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-panel"
          className="lg:hidden border-t border-[#F1DCE2] bg-[#FFFFFF] px-4 py-4 dark:border-[#27272A] dark:bg-[#111114]"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#18181B] transition-colors hover:bg-[#FFF5F7] hover:text-[#FF2A55] dark:text-[#FAFAFA] dark:hover:bg-[#09090B] dark:hover:text-[#EF233C]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="mt-2 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#FF2A55] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF335F] dark:bg-[#EF233C] dark:hover:bg-[#DC2626]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
