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
  forceDark?: boolean;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  variant,
  domain,
  compact = false,
  tall = false,
  forceDark = false,
}) => {
  const heightClass = tall
    ? 'h-64 sm:h-72 lg:h-80'
    : compact
      ? 'h-48'
      : 'h-56 sm:h-64';

  return (
    <div
      className={`${forceDark ? 'dark ' : ''}overflow-hidden rounded-xl border border-black/[0.08] bg-[#FBFBFD] dark:border-white/[0.09] dark:bg-[#0B0C0F] ${heightClass} flex flex-col select-none group-hover:border-black/20 dark:group-hover:border-white/20`}
      aria-hidden="true"
    >
      {/* Clean Browser Chrome */}
      <div className="flex h-8 shrink-0 items-center justify-between gap-3 border-b border-black/[0.07] bg-white px-3 dark:border-white/[0.08] dark:bg-[#14151A]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#D1D1D6] dark:bg-[#3F3F46]" />
          <span className="h-2 w-2 rounded-full bg-[#D1D1D6] dark:bg-[#3F3F46]" />
          <span className="h-2 w-2 rounded-full bg-[#D1D1D6] dark:bg-[#3F3F46]" />
        </div>
        <div className="flex min-w-0 max-w-[240px] flex-1 items-center justify-center gap-1.5 rounded-md border border-black/[0.07] bg-[#F5F5F7] px-2.5 py-0.5 font-mono text-[11px] text-[#6E6E73] dark:border-white/[0.08] dark:bg-[#0B0C0F] dark:text-[#A1A1AA]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[#C81E37] dark:text-[#FB566E]" />
          <span className="truncate">{domain}</span>
        </div>
        <div className="w-8 shrink-0 text-right font-mono text-[10px] text-[#8E8E93]">HTTPS</div>
      </div>

      {/* Domain-Specific Real Project UI Mockup Canvas */}
      <div className="flex-1 overflow-hidden p-3.5">
        {variant === 'nelaza-realestate' && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2 border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  NELAZA CYPRUS DEVELOPMENTS
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                Limassol · Paphos · Larnaca
              </span>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-4 gap-1.5 rounded-lg border border-black/[0.08] bg-white p-1.5 font-mono text-[10px] dark:border-white/[0.08] dark:bg-[#14151A]">
              <div className="truncate px-1.5 py-1 text-[#1D1D1F] dark:text-[#F5F5F7]">
                District: Limassol
              </div>
              <div className="truncate border-l border-black/[0.07] px-1.5 py-1 text-[#6E6E73] dark:border-white/[0.08] dark:text-[#A1A1AA]">
                3+ Bedrooms
              </div>
              <div className="truncate border-l border-black/[0.07] px-1.5 py-1 text-[#6E6E73] dark:border-white/[0.08] dark:text-[#A1A1AA]">
                Off-Plan / Ready
              </div>
              <div className="flex items-center justify-center rounded bg-[#1D1D1F] px-1.5 py-1 font-semibold text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]">
                Filter (24)
              </div>
            </div>

            {/* Listing Grid */}
            <div className="grid flex-1 grid-cols-2 gap-2.5">
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  <span>SEAFRONT RESIDENCE</span>
                  <span className="text-[#C81E37] dark:text-[#FB566E]">READY</span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Amathus Horizon Villas
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] tabular-nums text-[#6E6E73] dark:text-[#A1A1AA]">
                    4 Bed · 310 m² · €1,250,000
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  <span>PENTHOUSE SUITE</span>
                  <span>PHASE II</span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Marina Crest Residences
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] tabular-nums text-[#6E6E73] dark:text-[#A1A1AA]">
                    3 Bed · 195 m² · €780,000
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'counselpilot-crm' && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  CounselPilot Admissions Kanban
                </span>
              </div>
              <div className="flex items-center gap-1 font-mono text-[10px] tabular-nums text-[#C81E37] dark:text-[#FB566E]">
                <Clock className="h-3 w-3" />
                <span>11s Triage · 15m SLA</span>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-3 gap-2">
              <div className="flex flex-col gap-1.5 rounded-lg border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="font-mono text-[10px] font-semibold text-[#6E6E73] dark:text-[#A1A1AA]">
                  01. AUTO-QUALIFIED
                </div>
                <div className="rounded border border-black/[0.07] bg-[#F5F5F7] p-1.5 dark:border-white/[0.08] dark:bg-[#0B0C0F]">
                  <div className="text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    T. Rahman · UK MSc
                  </div>
                  <div className="font-mono text-[10px] tabular-nums text-[#6E6E73] dark:text-[#A1A1AA]">
                    GPA 3.72 · $24k/yr
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 rounded-lg border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="font-mono text-[10px] font-semibold text-[#6E6E73] dark:text-[#A1A1AA]">
                  04. DOC VERIFIED
                </div>
                <div className="rounded border border-black/[0.07] bg-[#F5F5F7] p-1.5 dark:border-white/[0.08] dark:bg-[#0B0C0F]">
                  <div className="text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    N. Karim · Canada
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                    <Check className="h-2.5 w-2.5" />
                    <span>IELTS 7.5 + Bank</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 rounded-lg border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="font-mono text-[10px] font-semibold text-[#6E6E73] dark:text-[#A1A1AA]">
                  07. VISA / SHEETS
                </div>
                <div className="rounded border border-black/[0.07] bg-[#F5F5F7] p-1.5 dark:border-white/[0.08] dark:bg-[#0B0C0F]">
                  <div className="text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Sheets 2-Way Sync
                  </div>
                  <div className="font-mono text-[10px] tabular-nums text-[#6E6E73] dark:text-[#A1A1AA]">
                    CAS Issued · Synced
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'scholarbridge-ai' && (
          <div className="flex h-full gap-2.5">
            {/* Web Professor Matcher */}
            <div className="flex flex-1 flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Search className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                  <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Professor Outreach CRM
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  Web + Android
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="rounded border border-black/[0.07] bg-[#F5F5F7] p-2 dark:border-white/[0.08] dark:bg-[#0B0C0F]">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <span>Prof. M. Lindqvist · ETH Zurich</span>
                    <span className="font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                      Lab Fit
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                    Topic: Distributed ML Systems · Cold Email Drafted
                  </div>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  <span>Personalized Thesis Citation Grounding</span>
                  <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Ready to Send</span>
                </div>
              </div>
            </div>

            {/* Companion Google Play Mobile Frame */}
            <div className="hidden sm:flex w-28 shrink-0 flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#14151A]">
              <div className="flex items-center justify-between font-mono text-[9px] text-[#6E6E73] dark:text-[#A1A1AA]">
                <Smartphone className="h-3 w-3 text-[#C81E37] dark:text-[#FB566E]" />
                <span>GOOGLE PLAY</span>
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-14 rounded bg-[#1D1D1F] dark:bg-[#F5F5F7]" />
                <div className="text-[10px] font-semibold leading-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                  PhD Grants & Replies
                </div>
              </div>
              <div className="rounded bg-[#F5F5F7] px-1.5 py-1 font-mono text-[9px] text-[#6E6E73] dark:bg-[#0B0C0F] dark:text-[#A1A1AA]">
                Android Live
              </div>
            </div>
          </div>
        )}

        {variant === 'sesula-hospitality' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <UtensilsCrossed className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  SESULA KALAMAKI · CYPRUS
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                Interactive Menu
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <span className="font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                  CHARCOAL GRILL
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Handcrafted Kalamaki Platter
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#6E6E73] dark:text-[#A1A1AA]">
                    Pita · Tzatziki · Oregano Fries · €14.50
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  GUEST ENGAGEMENT
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Zero-PDF Instant Table & Takeaway UX
                  </div>
                  <div className="mt-1 inline-block rounded bg-[#1D1D1F] px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]">
                    Reserve / Directions
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'burgerbox-fnb' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  BURGER BOX CYPRUS
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                Fast QSR Ordering UX
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {[
                { name: 'Double Smash Box', meta: 'Brioche · Aged Cheddar', price: '€10.90' },
                { name: 'Crispy Chicken Box', meta: 'Spicy Mayo · Slaw', price: '€9.80' },
                { name: 'Loaded Truffle Fries', meta: 'Parmesan · Herb Aioli', price: '€5.40' },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#14151A]"
                >
                  <div className="text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {item.name}
                  </div>
                  <div>
                    <div className="font-mono text-[9px] text-[#6E6E73] dark:text-[#A1A1AA]">
                      {item.meta}
                    </div>
                    <div className="mt-1 font-mono text-[11px] font-semibold tabular-nums text-[#C81E37] dark:text-[#FB566E]">
                      {item.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {variant === 'foodonline-b2b' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <PackageSearch className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  B2B MULTI-VENDOR F&B PORTAL
                </span>
              </div>
              <div className="flex items-center gap-1 font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                <SlidersHorizontal className="h-3 w-3" />
                <span>EN / Multi-Locale</span>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2.5">
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                  ITFOODONLINE.COM
                </div>
                <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Wholesale Specialty Food & HoReCa Distribution Catalog
                </div>
                <div className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  Supplier Storefronts · Bulk SKU Inquiry
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                  ALLFOODONLINE.COM/EN
                </div>
                <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  International Multi-Vendor Food & Beverage Marketplace
                </div>
                <div className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  Category Taxonomy · Vendor Onboarding
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'aim-mechanics' && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  AIM (AI Mechanics) · Zero-Prompt Engine
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                IG-to-Web Pipeline
              </span>
            </div>
            <div className="rounded-lg border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#14151A]">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className="truncate text-[#6E6E73] dark:text-[#A1A1AA]">
                  Input: instagram.com/bistro_limassol
                </span>
                <span className="rounded bg-[#1D1D1F] px-2 py-0.5 font-semibold text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]">
                  Build Live Site
                </span>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                  AI-MECHANICS.NET
                </div>
                <div className="text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Live Restaurant Site Built from IG Feed
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <div className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  ZERO PROMPTS
                </div>
                <div className="text-[11px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Menu Extraction · Brand Visuals · Deploy
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'draw-gym' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <Dumbbell className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  D-RAW FLOOR COMMAND OS
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                Peak-Hour Flow
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-3 dark:border-white/[0.08] dark:bg-[#14151A]">
              <div className="font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                ACTIVE MEMBER DIRECTIVE · 18:00 SLOT
              </div>
              <div className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                Chest & Triceps — Station Zone B
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] tabular-nums text-[#6E6E73] dark:text-[#A1A1AA]">
                <span>4 Compound Sets Assigned</span>
                <span>Trainer Synced</span>
              </div>
            </div>
          </div>
        )}

        {variant === 'gymflow-ironledger' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  IronLedger Gym CRM (gym-flow)
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                Owner · Trainer · Member
              </span>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                  GYM OPERATIONS
                </span>
                <div className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Attendance, Class Bookings & Subscriptions
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2.5 dark:border-white/[0.08] dark:bg-[#14151A]">
                <span className="font-mono text-[10px] text-[#C81E37] dark:text-[#FB566E]">
                  AI MEAL VISION
                </span>
                <div className="font-mono text-[11px] font-semibold tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7]">
                  48g Protein · 55g Carbs · 620 kcal
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 'lifeline-corporate' && (
          <div className="flex h-full flex-col justify-between gap-2">
            <div className="flex items-center justify-between border-b border-black/[0.07] pb-2 dark:border-white/[0.08]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                <span className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  LIFELINE GROUP ENTERPRISE PORTAL
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E73] dark:text-[#A1A1AA]">
                Multi-Division Web
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {[
                { div: '01. Pharma Packaging', desc: 'ISO-grade primary packaging supply' },
                { div: '02. Agro & Feed', desc: 'National animal nutrition distribution' },
                { div: '03. Healthcare Ops', desc: 'Clinical & diagnostic solutions' },
              ].map((d) => (
                <div
                  key={d.div}
                  className="flex flex-col justify-between rounded-lg border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#14151A]"
                >
                  <div className="font-mono text-[10px] font-semibold text-[#C81E37] dark:text-[#FB566E]">
                    {d.div}
                  </div>
                  <div className="text-[11px] font-medium leading-snug text-[#1D1D1F] dark:text-[#F5F5F7]">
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
