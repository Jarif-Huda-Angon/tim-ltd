import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Film,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import hospitalityBeforeImg from '../assets/images/reel_hospitality_before_1797583315751.jpg';
import hospitalityAfterImg from '../assets/images/reel_hospitality_after_1797583316843.jpg';
import villaBeforeImg from '../assets/images/reel_villa_before_1797583315513.jpg';
import villaAfterImg from '../assets/images/reel_villa_after_1797583315628.jpg';
import towerBeforeImg from '../assets/images/reel_tower_before_1797583317051.jpg';
import towerAfterImg from '../assets/images/reel_tower_after_1797583317066.jpg';

type SceneKey = 'hospitality' | 'tower' | 'villa';
type LeadPresetKey = 'b2b' | 'education' | 'property';

interface SimLogEntry {
  time: string;
  tagClass: string;
  message: string;
}

const SCENE_OPTIONS: {
  key: SceneKey;
  label: string;
  title: string;
  subtitle: string;
  meta: string;
  badgeTag: string;
  durationSec: number;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}[] = [
  {
    key: 'hospitality',
    label: 'Hospitality & F&B Reel',
    title: 'Mediterranean Kitchen & Dining · Cinema Grade',
    subtitle: 'AIM (ai-mechanics.net) · IG-to-Web & Reel Synthesis',
    meta: 'Warm Amber Grade · Table Tracking Dolly · Steam Highlights',
    badgeTag: 'Hospitality AI',
    durationSec: 16,
    beforeSrc: hospitalityBeforeImg,
    beforeAlt: 'Raw overcast daylight photograph of a Mediterranean restaurant table and interior',
    afterSrc: hospitalityAfterImg,
    afterAlt: 'AI-graded warm twilight Mediterranean grill dining showcase ready for 4K motion reel',
  },
  {
    key: 'tower',
    label: 'Commercial Tower Reel',
    title: 'Marina Business & Residence Tower · Skyline Push',
    subtitle: 'Enterprise & Development Showcase · 4K Vertical & 16:9',
    meta: 'Skyline Grade · Harbor Reflection · Aerial Dolly Push',
    badgeTag: 'Commercial Cut',
    durationSec: 18,
    beforeSrc: towerBeforeImg,
    beforeAlt: 'Raw overcast exterior photograph of a modern glass commercial and residential tower',
    afterSrc: towerAfterImg,
    afterAlt: 'Cinematic golden-hour architectural reel render of the marina commercial tower',
  },
  {
    key: 'villa',
    label: 'Luxury Villa Reel',
    title: 'Amathus Seafront Villa · Twilight Grade',
    subtitle: 'TIM Real Estate Vertical · Nelaza Cyprus Format',
    meta: 'Twilight Relighting · Camera Dolly · Infinity Pool Shimmer',
    badgeTag: '€1.4M Listing',
    durationSec: 16,
    beforeSrc: villaBeforeImg,
    beforeAlt: 'Raw daytime listing photograph of a contemporary Mediterranean villa and pool',
    afterSrc: villaAfterImg,
    afterAlt: 'Warm twilight architectural reel frame of the luxury seafront infinity villa',
  },
];

const REEL_PORTFOLIO_CARDS: {
  id: string;
  title: string;
  clientOrTrack: string;
  format: string;
  duration: string;
  scene: SceneKey;
  thumbSrc: string;
  thumbAlt: string;
}[] = [
  {
    id: 'reel-aim',
    title: 'Mediterranean Grill & Dish Motion Cut',
    clientOrTrack: 'AIM (ai-mechanics.net) · F&B',
    format: 'IG-to-Web Reel',
    duration: '00:16',
    scene: 'hospitality',
    thumbSrc: hospitalityAfterImg,
    thumbAlt: 'Warm hospitality dining reel thumbnail',
  },
  {
    id: 'reel-tower',
    title: 'Marina Commercial Tower Skyline Push',
    clientOrTrack: 'Enterprise Development Cut',
    format: '4K Widescreen',
    duration: '00:18',
    scene: 'tower',
    thumbSrc: towerAfterImg,
    thumbAlt: 'Commercial waterfront tower reel thumbnail',
  },
  {
    id: 'reel-villa',
    title: 'Seafront Villa Twilight Walkthrough',
    clientOrTrack: 'TIM Real Estate Vertical',
    format: '9:16 & 16:9 Cut',
    duration: '00:16',
    scene: 'villa',
    thumbSrc: villaAfterImg,
    thumbAlt: 'Twilight seafront infinity pool villa reel thumbnail',
  },
  {
    id: 'reel-brand',
    title: 'Multi-Branch Hospitality Brand Teaser',
    clientOrTrack: 'Sesula & Burger Box Format',
    format: 'Social Campaign Cut',
    duration: '00:14',
    scene: 'hospitality',
    thumbSrc: hospitalityAfterImg,
    thumbAlt: 'Brand promotional reel thumbnail',
  },
];

const LEAD_PRESETS: Record<
  LeadPresetKey,
  {
    label: string;
    inboundBadge: string;
    scoredBadge: string;
    bookedBadge: string;
    steps: {
      inboundMsg: string;
      aiReply: string;
      prospectReply: string;
      crmSync: string;
      actionMsg: string;
    };
  }
> = {
  b2b: {
    label: 'B2B / Hospitality',
    inboundBadge: 'Andreas M. (18 Stores)',
    scoredBadge: '94/100 · Wholesale',
    bookedBadge: 'Thu 10:30 AM',
    steps: {
      inboundMsg:
        'INBOUND WhatsApp from Andreas M.: "We run 18 F&B outlets in Cyprus and need a unified B2B ordering portal + IG reel engine."',
      aiReply:
        'TIM AI Reply: "Got it, Andreas. Are you migrating from spreadsheet supplier lists, and does Thursday 10:30 AM work for a 20-min architecture walkthrough?"',
      prospectReply:
        'CLIENT Reply: "Yes, replacing manual WhatsApp & PDF orders across 4 suppliers. Thursday 10:30 AM works."',
      crmSync:
        'CRM Sync: Account scored 94/100 · Tag #MULTI_OUTLET_B2B · Scope brief pre-filled.',
      actionMsg:
        'ACTION Complete: Calendar invite dispatched + Slack/WhatsApp priority alert routed to TIM Lead Architect.',
    },
  },
  education: {
    label: 'Education CRM',
    inboundBadge: 'Nadia R. (GPA 3.8)',
    scoredBadge: '98/100 · Eligible',
    bookedBadge: 'Counselor SLA 11s',
    steps: {
      inboundMsg:
        'INBOUND Web Widget from Nadia R.: "Applying for Fall MSc Data Science in Germany, GPA 3.8/4.0, budget $18k/yr."',
      aiReply:
        'CounselPilot AI: "Eligibility verified (98/100). Shortlisted 4 EU programs matching your GPA & budget. Pick a counselor slot below?"',
      prospectReply:
        'STUDENT Reply: "Selected Friday 2:00 PM · Uploaded IELTS & transcript PDF."',
      crmSync:
        'CRM Sync: Record placed in Stage 02 (Docs Verified) · Two-way Google Sheets row updated.',
      actionMsg:
        'ACTION Complete: 15-minute counselor SLA timer started · automated Zoom intake room created.',
    },
  },
  property: {
    label: 'Property Vertical',
    inboundBadge: 'Elena K. (€1.4M)',
    scoredBadge: '96/100 · Cash',
    bookedBadge: 'Thu 11:00 AM',
    steps: {
      inboundMsg:
        'INBOUND WhatsApp from Elena K.: "Hi, is the €1.4M sea-view Limassol villa available for a private viewing this week?"',
      aiReply:
        'TIM AI Reply: "Yes Elena, it is available. Are you buying cash or mortgage, and does Thursday 11:00 AM or Friday 4:00 PM suit you?"',
      prospectReply:
        'BUYER Reply: "Cash buyer relocating within 60 days. Thursday 11:00 AM works great."',
      crmSync:
        'CRM Sync: Lead scored 96/100 · Tag #CASH_BUYER · 60-day timeline logged.',
      actionMsg:
        'ACTION Complete: Calendar invite sent to buyer + WhatsApp priority alert dispatched to Senior Broker.',
    },
  },
};

function formatTimecode(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `00:${String(s).padStart(2, '0')}`;
}

interface RealEstateGrowthLabProps {
  onBookDemo: () => void;
}

export const RealEstateGrowthLab: React.FC<RealEstateGrowthLabProps> = ({
  onBookDemo,
}) => {
  const [scene, setScene] = useState<SceneKey>('hospitality');
  const [activeReelId, setActiveReelId] = useState<string>('reel-aim');
  const [splitPct, setSplitPct] = useState<number>(46);
  const [motionPlaying, setMotionPlaying] = useState<boolean>(true);
  const [elapsedSec, setElapsedSec] = useState<number>(4);
  const draggingRef = useRef<boolean>(false);
  const compareRef = useRef<HTMLDivElement | null>(null);

  const [leadPreset, setLeadPreset] = useState<LeadPresetKey>('b2b');
  const [simRunning, setSimRunning] = useState<boolean>(false);
  const [simStage, setSimStage] = useState<
    'Standby' | 'Inbound' | 'Qualified' | 'Viewing Set'
  >('Standby');
  const [simLatency, setSimLatency] = useState<string>('--');
  const [simLogs, setSimLogs] = useState<SimLogEntry[]>([]);
  const timersRef = useRef<number[]>([]);

  const activeScene =
    SCENE_OPTIONS.find((s) => s.key === scene) || SCENE_OPTIONS[0];
  const currentPreset = LEAD_PRESETS[leadPreset];

  // Live video timecode progression when playing
  useEffect(() => {
    if (!motionPlaying) return;
    const intervalId = window.setInterval(() => {
      setElapsedSec((prev) =>
        prev + 0.5 >= activeScene.durationSec ? 0 : prev + 0.5
      );
    }, 500);
    return () => window.clearInterval(intervalId);
  }, [motionPlaying, activeScene.durationSec]);

  useEffect(() => {
    setElapsedSec(2);
  }, [scene]);

  const updateSplitFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(5, Math.min(95, raw)));
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (draggingRef.current) updateSplitFromClientX(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (draggingRef.current && e.touches[0]) {
        updateSplitFromClientX(e.touches[0].clientX);
      }
    };
    const handleEnd = () => {
      draggingRef.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleEnd);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const resetSimulator = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setSimRunning(false);
    setSimStage('Standby');
    setSimLatency('--');
    setSimLogs([]);
  };

  const runSimulator = (presetOverride?: LeadPresetKey) => {
    const activeData = LEAD_PRESETS[presetOverride || leadPreset];
    resetSimulator();
    setSimRunning(true);

    const schedule = [
      {
        delay: 120,
        fn: () => {
          setSimStage('Inbound');
          setSimLogs([
            {
              time: '02:14:01',
              tagClass: 'text-[#EA580C] dark:text-[#F97316]',
              message: activeData.steps.inboundMsg,
            },
          ]);
        },
      },
      {
        delay: 950,
        fn: () => {
          setSimLatency('3.4s');
          setSimLogs((prev) => [
            ...prev,
            {
              time: '02:14:04',
              tagClass: 'text-[#0284C7] dark:text-[#38BDF8]',
              message: activeData.steps.aiReply,
            },
          ]);
        },
      },
      {
        delay: 1950,
        fn: () => {
          setSimLogs((prev) => [
            ...prev,
            {
              time: '02:14:19',
              tagClass: 'text-slate-600 dark:text-slate-300',
              message: activeData.steps.prospectReply,
            },
          ]);
        },
      },
      {
        delay: 2900,
        fn: () => {
          setSimStage('Qualified');
          setSimLogs((prev) => [
            ...prev,
            {
              time: '02:14:21',
              tagClass: 'text-[#0284C7] dark:text-[#38BDF8]',
              message: activeData.steps.crmSync,
            },
          ]);
        },
      },
      {
        delay: 3800,
        fn: () => {
          setSimStage('Viewing Set');
          setSimLogs((prev) => [
            ...prev,
            {
              time: '02:14:22',
              tagClass: 'text-emerald-600 dark:text-emerald-400',
              message: activeData.steps.actionMsg,
            },
          ]);
          setSimRunning(false);
        },
      },
    ];

    schedule.forEach((step) => {
      const id = window.setTimeout(step.fn, step.delay);
      timersRef.current.push(id);
    });
  };

  const progressPct = Math.min(
    100,
    Math.round((elapsedSec / activeScene.durationSec) * 100)
  );

  return (
    <section
      id="ai-demo"
      className="scroll-mt-20 border-b border-slate-300/80 bg-[#F8FAFC] py-16 lg:py-22 dark:border-white/[0.06] dark:bg-[#07090F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#F97316]">
              01. AI Motion Media &amp; Automation Studio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              AI Video Reels &amp; 24/7 Lead Qualification Studio
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              See how TIM transforms static photography across hospitality, commercial enterprise, and real estate into 4K motion reels while qualifying leads in seconds.
            </p>
          </div>

          <a
            href="https://www.ai-mechanics.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-xs transition-colors hover:border-[#EA580C] hover:text-[#EA580C] whitespace-nowrap lg:self-auto dark:border-white/15 dark:bg-[#0D111A] dark:text-white dark:hover:border-[#F97316]"
          >
            <span>Explore AIM Media Engine</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Main 2-Part Interactive Stage: Photorealistic Motion Video Reel Player (7 cols) + Live CRM Simulator (5 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 7 Cols: Interactive Before/After Photorealistic Motion Stage */}
          <div className="tim-card flex flex-col rounded-3xl p-5 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AI IMAGE-TO-VIDEO MOTION STUDIO</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {activeScene.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setMotionPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#EA580C] whitespace-nowrap shrink-0 dark:border-white/15 dark:bg-black/40 dark:text-white"
              >
                {motionPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Pause Reel</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Play Reel</span>
                  </>
                )}
              </button>
            </div>

            {/* Scene Selector */}
            <div className="mt-4 flex flex-wrap gap-2">
              {SCENE_OPTIONS.map((item) => {
                const active = item.key === scene;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setScene(item.key)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#EA580C] text-white shadow-xs dark:bg-[#F97316]'
                        : 'border border-slate-200 bg-[#EDF1F6] text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-black/40 dark:text-slate-300 dark:hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Photorealistic Dark Cinema Motion Reel Stage */}
            <div
              ref={compareRef}
              onMouseDown={(e) => {
                draggingRef.current = true;
                updateSplitFromClientX(e.clientX);
              }}
              onTouchStart={(e) => {
                draggingRef.current = true;
                if (e.touches[0]) updateSplitFromClientX(e.touches[0].clientX);
              }}
              className="relative mt-4 aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-2xl border border-slate-300 bg-[#0A0D14] select-none dark:border-white/15"
            >
              {/* Upgraded Animated 4K AI Motion Stream */}
              <div
                className={`absolute inset-0 overflow-hidden ${
                  !motionPlaying ? 'tim-ai-motion-paused' : ''
                }`}
              >
                <div className="tim-ai-motion h-full w-full">
                  <img
                    src={activeScene.afterSrc}
                    alt={activeScene.afterAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Specular Cinema Light Sweep */}
                <div
                  aria-hidden="true"
                  className="tim-ai-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/35 to-transparent mix-blend-screen"
                />

                {/* Bottom Cinema Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"
                />

                <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#EA580C] px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-sm">
                  <span>4K MOTION REEL · {activeScene.badgeTag}</span>
                </div>
              </div>

              {/* Raw Original Input Photo Layer (Left of Divider) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <img
                  src={activeScene.beforeSrc}
                  alt={activeScene.beforeAlt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 rounded-md bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-100 backdrop-blur-xs">
                  RAW STATIC PHOTO
                </div>
              </div>

              {/* Drag Handle */}
              <div
                className="absolute top-0 bottom-11 w-0.5 bg-white shadow-md"
                style={{ left: `${splitPct}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#EA580C] bg-white text-slate-900 shadow-md">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              {/* Live Reel Playback Transport & Progress Bar */}
              <div
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                className="absolute inset-x-0 bottom-0 z-20 cursor-default border-t border-white/15 bg-slate-950/90 px-3.5 py-2.5 backdrop-blur-md"
              >
                <div className="mb-1.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-[#F97316] transition-[width] duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-slate-200">
                  <span className="truncate text-slate-300">{activeScene.meta}</span>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="tabular-nums text-white">
                      {formatTimecode(elapsedSec)} / {formatTimecode(activeScene.durationSec)}
                    </span>
                    <span className="text-[#FB923C]">
                      {motionPlaying ? 'PLAYING' : 'PAUSED'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Drag divider left or right to compare raw photo vs. 4K AI reel</span>
              <span className="font-mono font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                48-hour turnaround · 4K Vertical &amp; Landscape
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Interactive Multi-Industry 24/7 WhatsApp & CRM Simulator */}
          <div className="tim-card flex flex-col justify-between rounded-3xl p-5 sm:p-7 lg:col-span-5">
            <div className="flex flex-1 flex-col">
              <div className="font-mono text-[11px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                LIVE 24/7 WHATSAPP &amp; CRM SIMULATOR
              </div>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Catch &amp; Qualify Inbound Leads Automatically
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                Choose an industry track below and trigger a 2:14 AM inquiry to watch TIM score, sync, and route leads to your team.
              </p>

              {/* Industry Scenario Switcher */}
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {(Object.keys(LEAD_PRESETS) as LeadPresetKey[]).map((key) => {
                  const active = key === leadPreset;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setLeadPreset(key);
                        resetSimulator();
                      }}
                      className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                          : 'border border-slate-200 bg-[#EDF1F6] text-slate-700 hover:bg-slate-200 dark:border-white/10 dark:bg-black/40 dark:text-slate-300'
                      }`}
                    >
                      {LEAD_PRESETS[key].label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => runSimulator()}
                  disabled={simRunning}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0369A1] disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-[#38BDF8] dark:text-[#040507]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{simRunning ? 'Simulating Live Lead...' : 'Simulate Incoming Lead'}</span>
                </button>

                <button
                  type="button"
                  onClick={resetSimulator}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-white/15 dark:bg-black/40 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div
                  className={`rounded-xl border p-2.5 transition-colors ${
                    simStage === 'Inbound'
                      ? 'border-[#EA580C] bg-[#FFF7ED] dark:border-[#F97316] dark:bg-[#F97316]/15'
                      : 'border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-black/40'
                  }`}
                >
                  <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    01. INBOUND
                  </div>
                  <div className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
                    {simStage === 'Standby' ? '—' : currentPreset.inboundBadge}
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-2.5 transition-colors ${
                    simStage === 'Qualified'
                      ? 'border-[#0284C7] bg-sky-50 dark:border-[#38BDF8] dark:bg-[#38BDF8]/15'
                      : 'border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-black/40'
                  }`}
                >
                  <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    02. SCORED
                  </div>
                  <div className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
                    {simStage === 'Qualified' || simStage === 'Viewing Set'
                      ? currentPreset.scoredBadge
                      : '—'}
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-2.5 transition-colors ${
                    simStage === 'Viewing Set'
                      ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-500/15'
                      : 'border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-black/40'
                  }`}
                >
                  <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    03. ROUTED
                  </div>
                  <div className="mt-0.5 truncate text-xs font-bold text-slate-900 dark:text-white">
                    {simStage === 'Viewing Set' ? currentPreset.bookedBadge : '—'}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex-1 min-h-48 max-h-60 overflow-y-auto rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 font-mono text-[11px] leading-relaxed dark:border-white/10 dark:bg-[#040507]">
                {simLogs.length === 0 ? (
                  <div className="flex h-full min-h-40 items-center justify-center px-3 text-center text-slate-500 dark:text-slate-400">
                    Click “Simulate Incoming Lead” to watch TIM’s 24/7 WhatsApp &amp; CRM engine run live.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {simLogs.map((entry) => (
                      <div
                        key={entry.time}
                        className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#0D111A]"
                      >
                        <span className={`font-bold ${entry.tagClass}`}>[{entry.time}] </span>
                        <span className="text-slate-800 dark:text-slate-200">
                          {entry.message}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3.5 text-xs dark:border-white/10">
              <div className="flex items-center gap-3 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                  Latency: <strong className="text-slate-900 dark:text-white">{simLatency}</strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Stage: <strong className="text-slate-900 dark:text-white">{simStage}</strong>
                </span>
              </div>

              <button
                type="button"
                onClick={onBookDemo}
                className="font-semibold text-[#EA580C] hover:underline dark:text-[#F97316]"
              >
                Request Custom Demo →
              </button>
            </div>
          </div>
        </div>

        {/* Visual Reel Formats Strip Using Photorealistic Previews */}
        <div className="mt-10 rounded-3xl border border-slate-300 bg-white p-6 shadow-xs sm:p-8 dark:border-white/[0.1] dark:bg-[#0D111A]">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end dark:border-white/[0.08]">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
                <Film className="h-4 w-4" aria-hidden="true" />
                <span>TIM REEL &amp; MOTION PRODUCTION FORMATS</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                Click any reel format to preview in the studio player above
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Hospitality AI · Commercial Developments · Property Showcases
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REEL_PORTFOLIO_CARDS.map((reel) => {
              const isActive = reel.id === activeReelId;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setActiveReelId(reel.id);
                    setScene(reel.scene);
                    setMotionPlaying(true);
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${
                    isActive
                      ? 'border-[#EA580C] ring-2 ring-[#EA580C]/20 dark:border-[#F97316]'
                      : 'border-slate-200 hover:border-[#EA580C]/60 dark:border-white/10'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0D14]">
                    <img
                      src={reel.thumbSrc}
                      alt={reel.thumbAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-slate-950/35" />
                    <div className="absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between font-mono text-[10px] text-white">
                      <span className="rounded bg-black/70 px-2 py-0.5 backdrop-blur-xs">
                        {reel.format}
                      </span>
                      <span className="rounded bg-[#EA580C] px-2 py-0.5 font-semibold">
                        {reel.duration}
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between text-white">
                      <span className="font-mono text-[10px] text-orange-200">
                        {isActive ? 'ACTIVE IN VIEWER' : 'PREVIEW FORMAT'}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#EA580C] shadow-xs">
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between bg-white p-4 dark:bg-[#0D111A]">
                    <div className="font-display text-sm font-bold text-slate-900 group-hover:text-[#EA580C] dark:text-white dark:group-hover:text-[#F97316]">
                      {reel.title}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {reel.clientOrTrack}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
