import React from 'react';
import {
  Building2,
  GraduationCap,
  UtensilsCrossed,
  Flame,
  PackageSearch,
  Sparkles,
  Dumbbell,
  Camera,
  ShieldCheck,
  Lock,
  Search,
  SlidersHorizontal,
  Check,
  Clock,
  Smartphone,
} from 'lucide-react';
import { MockupVariant } from '../data/projects';

interface BrowserMockupProps {
  variant: MockupVariant;
  domain: string;
  compact?: boolean;
  tall?: boolean;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  variant,
  domain,
  compact = false,
  tall = false,
}) => {
  const heightClass = tall
    ? 'h-[360px] sm:h-[420px] lg:h-[450px]'
    : compact
      ? 'h-52'
      : 'h-64 sm:h-72';

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-[#F8FAFC] shadow-lg select-none dark:border-white/[0.12] dark:bg-[#0B0E14] ${heightClass}`}
      aria-hidden="true"
    >
      {/* Crisp Browser Chrome Bar */}
      <div className="flex h-10 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-[#E2E8F0] px-4 dark:border-white/[0.08] dark:bg-[#131722]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400/70 dark:bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400/70 dark:bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-400/70 dark:bg-white/20" />
        </div>
        <div className="flex min-w-0 max-w-[280px] flex-1 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-white/[0.08] dark:bg-[#040507] dark:text-slate-300">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
          <span className="truncate">{domain}</span>
        </div>
        <div className="w-10 shrink-0 text-right font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
          LIVE
        </div>
      </div>

      {/* Domain-Specific Real Project UI Mockup Canvas */}
      <div className="flex-1 overflow-hidden p-4 sm:p-6">
        {variant === 'nelaza-realestate' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#EA580C] dark:text-[#F97316]" />
                <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                  NELAZA CYPRUS DEVELOPMENTS
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Limassol · Paphos · Larnaca
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 rounded-xl border border-slate-200 bg-white p-2 font-mono text-[11px] shadow-xs dark:border-white/[0.09] dark:bg-[#131722]">
              <div className="truncate px-2 py-1.5 font-semibold text-slate-900 dark:text-white">
                Limassol
              </div>
              <div className="truncate border-l border-slate-200 px-2 py-1.5 text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
                3+ Beds
              </div>
              <div className="truncate border-l border-slate-200 px-2 py-1.5 text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
                Off-Plan / Ready
              </div>
              <div className="flex items-center justify-center rounded-lg bg-[#EA580C] px-2 py-1.5 font-semibold text-white dark:bg-[#F97316]">
                Filter (24)
              </div>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-3.5">
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-slate-500 dark:text-slate-400">SEAFRONT RESIDENCE</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">READY</span>
                </div>
                <div>
                  <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Amathus Horizon Villas
                  </div>
                  <div className="mt-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                    4 Bed · 310 m² · €1,250,000
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-slate-500 dark:text-slate-400">PENTHOUSE SUITE</span>
                  <span className="font-semibold text-[#0284C7] dark:text-[#38BDF8]">PHASE II</span>
                </div>
                <div>
                  <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Marina Crest Residences
                  </div>
                  <div className="mt-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                    3 Bed · 195 m² · €780,000
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'counselpilot-crm' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  CounselPilot Admissions Kanban
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tabular-nums text-[#EA580C] dark:text-[#F97316]">
                <Clock className="h-3.5 w-3.5" />
                <span>11s Triage · 15m SLA</span>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-3 gap-3">
              <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  01. AUTO-QUALIFIED
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-2.5 dark:border-white/[0.08] dark:bg-[#040507]">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    T. Rahman · UK MSc
                  </div>
                  <div className="mt-1 font-mono text-[10px] tabular-nums text-slate-600 dark:text-slate-300">
                    GPA 3.72 · $24k/yr
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  04. DOC VERIFIED
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-2.5 dark:border-white/[0.08] dark:bg-[#040507]">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    N. Karim · Canada
                  </div>
                  <div className="mt-1 flex items-center gap-1 font-mono text-[10px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                    <Check className="h-3 w-3" />
                    <span>IELTS 7.5 + Bank</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 rounded-xl border border-[#EA580C]/40 bg-[#FFF7ED] p-3 dark:border-[#F97316]/40 dark:bg-[#131722]">
                <div className="font-mono text-[10px] font-semibold text-[#C2410C] dark:text-[#F97316]">
                  07. SHEETS SYNCED
                </div>
                <div className="rounded-lg border border-orange-200 bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#040507]">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    2-Way Live Sync
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                    CAS Issued · Updated
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'scholarbridge-ai' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  ScholarBridge Professor Outreach CRM
                </span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                Web + Google Play
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3.5">
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                    LAB ALIGNMENT · 98%
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">ETH ZURICH</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Prof. M. Lindqvist · Distributed ML
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    Personalized cold email grounded in 2025 paper citations.
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-slate-500 dark:text-slate-400">OUTREACH CRM</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    READY TO SEND
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    14 Faculty Matches · 3 Replied
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    Synced live with Firebase Android build
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'sesula-hospitality' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-[#EA580C] dark:text-[#F97316]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  SESULA KALAMAKI · CYPRUS
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Interactive Menu
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3.5">
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <span className="font-mono text-[10px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                  CHARCOAL GRILL
                </span>
                <div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">
                    Handcrafted Kalamaki Platter
                  </div>
                  <div className="mt-1 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                    Pita · Tzatziki · Oregano Fries · €14.50
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  GUEST ENGAGEMENT
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Zero-PDF Instant Table &amp; Takeaway UX
                  </div>
                  <div className="mt-2 inline-block rounded-lg bg-[#EA580C] px-3 py-1 font-mono text-[10px] font-bold text-white dark:bg-[#F97316]">
                    Reserve / Directions
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'burgerbox-fnb' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#EA580C] dark:text-[#F97316]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  BURGER BOX CYPRUS
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Fast QSR Ordering UX
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-3">
              {[
                { name: 'Double Smash Box', meta: 'Brioche · Aged Cheddar', price: '€10.90' },
                { name: 'Crispy Chicken Box', meta: 'Spicy Mayo · Slaw', price: '€9.80' },
                { name: 'Loaded Truffle Fries', meta: 'Parmesan · Herb Aioli', price: '€5.40' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-white/[0.09] dark:bg-[#131722]"
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {item.meta}
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-bold tabular-nums text-[#EA580C] dark:text-[#F97316]">
                      {item.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {variant === 'foodonline-b2b' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <PackageSearch className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  B2B MULTI-VENDOR F&amp;B PORTAL
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>EN / Multi-Locale</span>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3.5">
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="font-mono text-[11px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                  ITFOODONLINE.COM
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Wholesale Specialty Food &amp; HoReCa Catalog
                </div>
                <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Supplier Storefronts · Bulk SKU Inquiry
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="font-mono text-[11px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                  ALLFOODONLINE.COM/EN
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  International Multi-Vendor F&amp;B Marketplace
                </div>
                <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Category Taxonomy · Vendor Onboarding
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'aim-mechanics' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#EA580C] dark:text-[#F97316]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  AIM (AI Mechanics) · Zero-Prompt Engine
                </span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                IG-to-Web Pipeline
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs dark:border-white/[0.09] dark:bg-[#131722]">
              <span className="truncate text-slate-600 dark:text-slate-300">
                Input: instagram.com/bistro_limassol
              </span>
              <span className="shrink-0 rounded-lg bg-[#EA580C] px-3 py-1 font-semibold text-white dark:bg-[#F97316]">
                Build Live Site
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3.5">
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="font-mono text-[10px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                  AI-MECHANICS.NET
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Live Hospitality Site Generated from IG Feed
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  ZERO PROMPTS
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Menu Extraction · Visual Brand · Instant Deploy
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'draw-gym' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Dumbbell className="h-4 w-4 text-[#EA580C] dark:text-[#F97316]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  D-RAW FLOOR COMMAND OS
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Peak-Hour Flow
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between rounded-xl border border-[#EA580C]/40 bg-[#FFF7ED] p-5 dark:border-[#F97316]/40 dark:bg-[#131722]">
              <div className="font-mono text-xs font-semibold text-[#C2410C] dark:text-[#F97316]">
                ACTIVE MEMBER DIRECTIVE · 18:00 SLOT
              </div>
              <div className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Chest &amp; Triceps — Station Zone B
              </div>
              <div className="flex items-center justify-between font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                <span>4 Compound Sets Assigned</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Trainer Synced
                </span>
              </div>
            </div>
          </div>
        )}

        {variant === 'gymflow-ironledger' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Camera className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  IronLedger Gym CRM (gym-flow)
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Owner · Trainer · Member
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3.5">
              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.09] dark:bg-[#131722]">
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  GYM OPERATIONS
                </span>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  Attendance, Class Bookings &amp; Subscriptions
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-[#EA580C]/40 bg-[#FFF7ED] p-4 dark:border-[#F97316]/40 dark:bg-[#131722]">
                <span className="font-mono text-[10px] font-semibold text-[#C2410C] dark:text-[#F97316]">
                  AI MEAL VISION
                </span>
                <div className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-white">
                  48g Protein · 55g Carbs · 620 kcal
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'lifeline-corporate' && (
          <div className="flex h-full flex-col justify-between gap-3.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  LIFELINE GROUP ENTERPRISE PORTAL
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Multi-Division Web
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-3">
              {[
                { div: '01. Pharma Packaging', desc: 'ISO-grade primary packaging supply' },
                { div: '02. Agro & Feed', desc: 'National animal nutrition distribution' },
                { div: '03. Healthcare Ops', desc: 'Clinical & diagnostic solutions' },
              ].map((d) => (
                <div
                  key={d.div}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-white/[0.09] dark:bg-[#131722]"
                >
                  <div className="font-mono text-[10px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                    {d.div}
                  </div>
                  <div className="text-xs font-medium leading-snug text-slate-800 dark:text-slate-200">
                    {d.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface MobileMockupFrameProps {
  variant: MockupVariant;
  title: string;
}

export const MobileMockupFrame: React.FC<MobileMockupFrameProps> = ({
  variant,
  title,
}) => {
  const mobileLabel: Record<MockupVariant, { tag: string; metric: string }> = {
    'nelaza-realestate': { tag: 'PROPERTY VIEW', metric: '€1.25M · 4 Bed' },
    'counselpilot-crm': { tag: '11s TRIAGE', metric: 'SLA: 04m 12s' },
    'scholarbridge-ai': { tag: 'GOOGLE PLAY', metric: '98% Match' },
    'sesula-hospitality': { tag: 'MOBILE MENU', metric: '1-Tap Reserve' },
    'burgerbox-fnb': { tag: 'QSR EXPRESS', metric: '€10.90 Combo' },
    'foodonline-b2b': { tag: 'B2B ORDER', metric: 'Wholesale SKU' },
    'aim-mechanics': { tag: 'IG-TO-WEB', metric: 'Auto-Built' },
    'draw-gym': { tag: '18:00 SLOT', metric: 'Zone B Ready' },
    'gymflow-ironledger': { tag: 'MEAL VISION', metric: '620 kcal logged' },
    'lifeline-corporate': { tag: 'GROUP PORTAL', metric: '3 Divisions' },
  };

  const info = mobileLabel[variant];

  return (
    <div
      aria-hidden="true"
      className="flex h-[244px] w-[138px] flex-col justify-between rounded-[26px] border-[4px] border-slate-800 bg-white p-3 shadow-xl dark:border-[#2A303E] dark:bg-[#0B0E14]"
    >
      {/* Dynamic Island Notch */}
      <div className="mx-auto h-3 w-12 rounded-full bg-slate-900 dark:bg-black" />

      <div className="my-2 flex flex-1 flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 dark:border-white/[0.08] dark:bg-[#131722]">
        <div className="flex items-center justify-between">
          <Smartphone className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316]" />
          <span className="font-mono text-[8px] font-bold text-[#EA580C] dark:text-[#F97316]">
            {info.tag}
          </span>
        </div>

        <div>
          <div className="truncate font-display text-xs font-bold text-slate-900 dark:text-white">
            {title}
          </div>
          <div className="mt-1 font-mono text-[10px] tabular-nums text-slate-600 dark:text-slate-300">
            {info.metric}
          </div>
        </div>

        <div className="rounded-lg bg-[#EA580C] py-1.5 text-center font-mono text-[9px] font-bold text-white dark:bg-[#F97316]">
          MOBILE READY
        </div>
      </div>

      {/* Bottom Gesture Pill */}
      <div className="mx-auto h-1 w-10 rounded-full bg-slate-300 dark:bg-white/25" />
    </div>
  );
};
