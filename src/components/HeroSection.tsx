import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Cpu,
  Building2,
} from 'lucide-react';
import { OFFICIAL_CHANNELS } from '../data/projects';
import { TimLogo } from './TimLogo';
import { HeroEmberCanvas } from './HeroEmberCanvas';

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookCall: () => void;
  onInspectStack: () => void;
}

type OverviewTab = 'agency' | 'saas' | 'realestate';
type OverviewStep = '01' | '02' | '03';

const OVERVIEW_DATA: Record<
  OverviewTab,
  {
    badge: string;
    heading: string;
    description: string;
    steps: Record<OverviewStep, string>;
    rows: { label: string; value: string }[];
  }
> = {
  agency: {
    badge: 'The Mother Agency (theitmechanics.com)',
    heading: 'The Mother Agency (theitmechanics.com)',
    description:
      'Full-cycle software engineering for custom client web platforms, B2B food marketplaces, hospitality systems, and internal enterprise CRMs.',
    steps: {
      '01': 'Relational data models and conversion architecture mapped directly to business operations.',
      '02': 'React, Next.js, Node/Express & PostgreSQL pipelines built with clean source ownership.',
      '03': 'Direct production deployment across Cyprus, Europe, and global cloud infrastructure.',
    },
    rows: [
      { label: 'Client Deployments', value: 'Cyprus · Europe · South Asia' },
      { label: 'Core Delivery', value: 'Web · CRM · Android · AI Workflows' },
      { label: 'Automation Layer', value: 'LLM APIs · WhatsApp · Sheets Sync' },
    ],
  },
  saas: {
    badge: 'Proprietary Software & Google Play Apps',
    heading: 'In-House SaaS Ecosystem',
    description:
      'Productized software platforms engineered and operated by TIM—from ScholarBridge on Google Play to AIM and CounselPilot.',
    steps: {
      '01': 'Multi-tenant isolation across agencies, academic outreach users, and fitness facilities.',
      '02': 'Server-side Gemini/LLM orchestration, IG-to-Web automation, and vision logging.',
      '03': 'Live across Web & Google Play Store with continuous telemetry and feature sprints.',
    },
    rows: [
      { label: 'Live Flagships', value: 'ScholarBridge · CounselPilot · AIM' },
      { label: 'Distribution', value: 'Web Cloud + Google Play Android' },
      { label: 'AI Capabilities', value: 'Zero-Prompt Web · 11s Triage · Vision' },
    ],
  },
  realestate: {
    badge: 'Dedicated Industry Divisions',
    heading: 'Industry Verticals & Growth Engines',
    description:
      'Specialized vertical platforms across Real Estate (realestate.theitmechanics.com), Hospitality & F&B (AIM, Sesula), EdTech, and Fitness operations.',
    steps: {
      '01': 'Custom B2B & consumer architectures tailored for property portals, hospitality menus, and fitness floors.',
      '02': '4K AI Motion Reels generated from flat photos + 24/7 WhatsApp & CRM qualification pipelines.',
      '03': 'Predictable launch at €299/mo on a 12-month Rent-to-Own track or fixed enterprise delivery.',
    },
    rows: [
      { label: 'Real Estate Arm', value: 'realestate.theitmechanics.com' },
      { label: 'Hospitality & B2B', value: 'AIM · Sesula · ITFoodOnline' },
      { label: 'Ownership Track', value: '€299/mo · 12-Mo Rent-to-Own' },
    ],
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onBookCall,
  onInspectStack,
}) => {
  const [activeTab, setActiveTab] = useState<OverviewTab>('agency');
  const [activeStep, setActiveStep] = useState<OverviewStep>('01');
  const [ytPlaying, setYtPlaying] = useState(false);
  const ytIframeRef = useRef<HTMLIFrameElement | null>(null);

  const currentOverview = OVERVIEW_DATA[activeTab];

  const ytOrigin =
    typeof window !== 'undefined' && window.location.origin
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';

  const ytEmbedSrc = `https://www.youtube.com/embed/LcF6ut-1M94?autoplay=1&mute=1&loop=1&playlist=LcF6ut-1M94&controls=0&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1${ytOrigin}`;

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        typeof event.origin !== 'string' ||
        (!event.origin.includes('youtube.com') && !event.origin.includes('youtube-nocookie.com'))
      ) {
        return;
      }
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (
          data?.event === 'infoDelivery' &&
          data?.info &&
          typeof data.info.playerState === 'number'
        ) {
          if (data.info.playerState === 1) {
            setYtPlaying(true);
          }
        } else if (data?.event === 'onStateChange' && data?.info === 1) {
          setYtPlaying(true);
        }
      } catch {
        // Ignore unrelated postMessage payloads
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleYtLoad = () => {
    try {
      ytIframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'listening', id: 'tim-hero-yt' }),
        '*',
      );
    } catch {
      // Ignore cross-origin postMessage restrictions
    }
  };

  return (
    <section
      id="top"
      className="tim-grid-surface relative overflow-x-clip border-b border-slate-300/80 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 dark:border-white/[0.06]"
    >
      {/* Subtle Orange & Sky Radial Glow */}
      <div aria-hidden="true" className="tim-hero-ambient pointer-events-none absolute inset-0" />

      {/* Full-Bleed Animated Ember Backdrop + Auto-Playing YouTube Video Layer (LcF6ut-1M94) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-x-clip select-none"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden lg:static lg:h-full">
          {/* Guaranteed 60fps TIM Orange Embers & Light-Wave Canvas (Always active on Desktop, Mobile & GitHub Pages) */}
          <HeroEmberCanvas />

          {/* Live YouTube LcF6ut-1M94 Embed — Fades in cleanly only once PLAYING confirms active playback */}
          <div
            id="tim-hero-yt-wrap"
            className={`absolute inset-0 overflow-hidden transition-opacity duration-700 ${
              ytPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <iframe
              ref={ytIframeRef}
              onLoad={handleYtLoad}
              src={ytEmbedSrc}
              title="The IT Mechanics Hero Background Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              loading="eager"
              tabIndex={-1}
            />
          </div>

          {/* Directional readability soften behind left headline without hiding background motion */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#EDF1F6]/50 via-transparent to-transparent dark:from-[#040507]/50 dark:via-transparent dark:to-transparent" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 6 Cols: Open Executive Hero Column matching approved clean layout */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wide text-[#C2410C] dark:text-[#F97316]">
                theitmechanics.com · AI Automation, Custom Software &amp; Proprietary SaaS Studio
              </p>

              <h1 className="mt-4 font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.2rem] dark:text-white">
                Engineering Intelligent Software &amp; Digital Systems That{' '}
                <span className="bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#F97316] bg-clip-text text-transparent dark:from-orange-200 dark:via-[#F97316] dark:to-amber-400">
                  Scale Businesses.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                From custom real estate engines and AI-powered CRMs to cross-platform mobile apps,
                TIM builds practical, high-performance digital products.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#EA580C] px-6 py-3.5 font-display text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C2410C] sm:text-base dark:bg-[#F97316] dark:hover:bg-orange-500"
                >
                  <span>Explore Case Studies</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onBookCall}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white/90 px-6 py-3.5 font-display text-sm font-semibold text-slate-900 shadow-xs backdrop-blur-sm transition-colors hover:border-[#EA580C] hover:text-[#EA580C] sm:text-base dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-[#F97316] dark:hover:text-[#F97316]"
                >
                  <span>Book a Strategy Call</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-t border-slate-300/80 pt-5 font-mono text-[11px] font-medium text-slate-600 sm:text-xs dark:border-white/12 dark:text-slate-300">
              <span className="whitespace-nowrap">Full-Stack Web &amp; Android</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="whitespace-nowrap">Multi-Tenant AI CRMs</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <a
                href={OFFICIAL_CHANNELS.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap font-semibold text-slate-900 underline decoration-slate-400 underline-offset-4 hover:text-[#EA580C] dark:text-white dark:hover:text-[#F97316]"
              >
                Verified GitHub Repositories
              </a>
            </div>
          </div>

          {/* Right 6 Cols: Interactive TIM Solution Overview Card */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/92 p-5 shadow-xl backdrop-blur-md sm:p-7 dark:border-white/[0.12] dark:bg-[#0D111A]/88">
              {/* Top Card Header */}
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <TimLogo size="sm" />
                    <div>
                      <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        TIM Solution Overview
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Parent Agency &amp; Product Studio
                      </div>
                    </div>
                  </div>

                  <a
                    href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#EA580C] hover:underline whitespace-nowrap shrink-0 dark:text-[#F97316]"
                  >
                    <span>Real Estate Arm</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* 3 Segmented Tabs: Agency Core | In-House SaaS | Verticals */}
                <div
                  role="tablist"
                  aria-label="TIM Solution Division"
                  className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-slate-200 bg-[#EDF1F6] p-1 dark:border-white/[0.08] dark:bg-[#040507]"
                >
                  {(
                    [
                      { key: 'agency', label: 'Agency Core', Icon: Layers },
                      { key: 'saas', label: 'In-House SaaS', Icon: Cpu },
                      { key: 'realestate', label: 'Verticals', Icon: Building2 },
                    ] as const
                  ).map(({ key, label }) => {
                    const active = activeTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(key)}
                        className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                          active
                            ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-[#171E2C] dark:text-white dark:ring-white/15'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Title & Summary */}
                <div className="mt-5">
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                    {activeTab === 'agency' && (
                      <Layers className="h-4 w-4 shrink-0 text-[#EA580C] dark:text-[#F97316]" aria-hidden="true" />
                    )}
                    {activeTab === 'saas' && (
                      <Cpu className="h-4 w-4 shrink-0 text-[#EA580C] dark:text-[#F97316]" aria-hidden="true" />
                    )}
                    {activeTab === 'realestate' && (
                      <Building2 className="h-4 w-4 shrink-0 text-[#EA580C] dark:text-[#F97316]" aria-hidden="true" />
                    )}
                    <span>{currentOverview.heading}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {currentOverview.description}
                  </p>
                </div>

                {/* Interactive 3-Step Pills: 01. Scope | 02. Build & AI | 03. Launch */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: '01', label: '01. Scope' },
                      { id: '02', label: '02. Build & AI' },
                      { id: '03', label: '03. Launch' },
                    ] as const
                  ).map((step) => {
                    const selected = activeStep === step.id;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveStep(step.id)}
                        className={`rounded-lg border px-3 py-2 text-left font-mono text-xs font-semibold transition-all ${
                          selected
                            ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C] dark:border-[#F97316] dark:bg-[#F97316]/15 dark:text-[#FB923C]'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.08] dark:bg-black/40 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {step.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-xs leading-relaxed text-slate-700 dark:border-white/[0.08] dark:bg-black/40 dark:text-slate-300">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C] dark:text-[#F97316]"
                    aria-hidden="true"
                  />
                  <span>{currentOverview.steps[activeStep]}</span>
                </div>
              </div>

              {/* Spec Summary Rows & Footer Action */}
              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-white/[0.08]">
                <div className="space-y-2.5 text-xs">
                  {currentOverview.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="text-slate-500 dark:text-slate-400">
                        {row.label}
                      </span>
                      <span className="text-right font-mono font-semibold text-slate-900 dark:text-white">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3.5 text-xs dark:border-white/[0.08]">
                  <span className="text-slate-500 dark:text-slate-400">
                    Direct engineering ownership to launch
                  </span>
                  <button
                    type="button"
                    onClick={onInspectStack}
                    className="inline-flex items-center gap-1 font-display font-semibold text-[#EA580C] hover:underline dark:text-[#F97316]"
                  >
                    <span>Inspect Stack</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-Metric Verified Studio Strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-4 shadow-md backdrop-blur-md sm:p-5 dark:border-white/[0.1] dark:bg-[#0D111A]/88">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
              Production Builds
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">
              <span>11+</span>
              <span className="font-mono text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
                verified
              </span>
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Web, CRMs &amp; Google Play
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-4 shadow-md backdrop-blur-md sm:p-5 dark:border-white/[0.1] dark:bg-[#0D111A]/88">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
              AI Lead Triage
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">
              <span>11s</span>
              <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                24/7
              </span>
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              WhatsApp &amp; CounselPilot SLA
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-4 shadow-md backdrop-blur-md sm:p-5 dark:border-white/[0.1] dark:bg-[#0D111A]/88">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
              Website Ownership
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">
              <span>12 Mo</span>
              <span className="font-mono text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                to own
              </span>
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Keep source code or stay hosted
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-4 shadow-md backdrop-blur-md sm:p-5 dark:border-white/[0.1] dark:bg-[#0D111A]/88">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
              Delivery Regions
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5 font-display text-2xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              <span>EU · CY · Global</span>
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Cyprus, Europe &amp; South Asia
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
