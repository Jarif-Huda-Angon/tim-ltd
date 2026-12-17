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
    <header className="sticky top-0 z-40 border-b border-black/[0.07] bg-[#FBFBFD]/85 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0B0C0F]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Clean single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#1D1D1F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F] dark:text-[#F5F5F7] dark:focus-visible:outline-[#F5F5F7]"
        >
          <TimLogo size="sm" />
          <span>
            TIM{' '}
            <span className="font-normal text-[#6E6E73] dark:text-[#A1A1AA]">
              · The IT Mechanics
            </span>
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
              className="py-1 transition-colors duration-150 hover:text-[#1D1D1F] hover:underline hover:decoration-[#1D1D1F]/40 hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F] dark:hover:text-[#F5F5F7] dark:hover:decoration-white/40 dark:focus-visible:outline-[#F5F5F7]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle & High-Contrast Executive CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.09] bg-white text-[#1D1D1F] transition-colors duration-150 hover:border-black/25 hover:bg-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] dark:border-white/[0.12] dark:bg-[#14151A] dark:text-[#F5F5F7] dark:hover:border-white/30 dark:hover:bg-[#1C1E26] dark:focus-visible:outline-[#F5F5F7]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onStartProject}
            className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-black whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white dark:focus-visible:outline-[#F5F5F7]"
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
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-black/[0.09] bg-white text-[#1D1D1F] transition-colors duration-150 hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] dark:border-white/[0.12] dark:bg-[#14151A] dark:text-[#F5F5F7]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-panel"
          className="lg:hidden border-t border-black/[0.07] bg-white px-4 py-4 dark:border-white/[0.08] dark:bg-[#14151A]"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] dark:text-[#F5F5F7] dark:hover:bg-[#1C1E26]"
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
              className="mt-2 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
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
