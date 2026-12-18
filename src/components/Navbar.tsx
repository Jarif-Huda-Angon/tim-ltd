import React, { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { TimLogo } from './TimLogo';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#case-studies' },
  { label: 'AI Studio', href: '#ai-demo' },
  { label: 'Offers', href: '#offers' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onStartProject,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/75 bg-white/90 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#040507]/88">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6 lg:px-8">
        {/* Left: Crisp Single Brand Lockup */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
        >
          <TimLogo size="sm" />
          <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
            The IT Mechanics
          </span>
        </a>

        {/* Center: Floating Pill Navigation matching reference screenshot */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-300/90 bg-white/95 px-2.5 py-1.5 text-sm font-medium text-slate-700 shadow-xs lg:flex dark:border-white/[0.14] dark:bg-[#0D111A]/95 dark:text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors hover:bg-[#FFF7ED] hover:text-[#EA580C] dark:hover:bg-white/[0.08] dark:hover:text-[#F97316]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle + Rounded-Full Pill CTA with Inner Circular Arrow Badge */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'
            }
            title={
              theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'
            }
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-slate-100 text-slate-700 transition-colors hover:border-[#EA580C] hover:bg-slate-200 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/12"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onStartProject}
            className="hidden shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#EA580C] py-1.5 pr-1.5 pl-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#C2410C] sm:inline-flex sm:text-sm dark:bg-[#F97316] dark:hover:bg-orange-500"
          >
            <span>Start a Project</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-950 text-white dark:bg-[#040507]">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 lg:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-white/[0.08] dark:bg-[#0D111A]">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-white/[0.06]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartProject();
              }}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#EA580C] py-2.5 pr-2 pl-4 text-sm font-semibold text-white dark:bg-[#F97316]"
            >
              <span>Start a Project</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-950 text-white">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
