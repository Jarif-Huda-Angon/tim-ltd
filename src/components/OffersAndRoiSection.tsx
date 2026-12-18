import React, { useState } from 'react';
import { ArrowRight, Calculator, Check } from 'lucide-react';
import {
  CurrencyCode,
  InquiryServiceOption,
  calculateMissedRevenueRecovery,
  formatOfferPrice,
} from '../utils/portfolioLogic';

interface OffersAndRoiSectionProps {
  onSelectOffer: (service: InquiryServiceOption, offerTitle: string) => void;
  onJumpToProof: (projectId?: string) => void;
}

export const OffersAndRoiSection: React.FC<OffersAndRoiSectionProps> = ({
  onSelectOffer,
  onJumpToProof,
}) => {
  const [currency, setCurrency] = useState<CurrencyCode>('EUR');
  const [rentOption, setRentOption] = useState<'monthly' | 'full'>('monthly');

  // Interactive Missed-Revenue Calculator State
  const [avgCommission, setAvgCommission] = useState<number>(12000);
  const [monthlyLeads, setMonthlyLeads] = useState<number>(45);
  const [missedPct, setMissedPct] = useState<number>(35);

  const recovery = calculateMissedRevenueRecovery(
    avgCommission,
    monthlyLeads,
    missedPct
  );

  const annualFormatted = formatOfferPrice(
    recovery.annualRecoverableEur,
    currency
  );

  const offer1Price =
    rentOption === 'monthly'
      ? formatOfferPrice(299, currency)
      : formatOfferPrice(2990, currency);

  return (
    <section
      id="offers"
      className="scroll-mt-20 border-b border-slate-300/80 bg-[#EDF1F6] py-16 sm:py-22 dark:border-white/[0.06] dark:bg-[#0A0D14]/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C] dark:text-[#F97316]">
            02. Transparent Engineering Offers
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Clear tracks built to scale.
            <span className="mt-1 block text-slate-500 dark:text-slate-400">
              Zero hidden retainers. Own your code.
            </span>
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Start lean with predictable monthly sprints or fixed-scope builds. Click “See proof” on any capability to inspect live client systems.
          </p>

          {/* Toggle Group: Payment Mode + Currency */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div
              role="group"
              aria-label="Website ownership mode"
              className="inline-flex rounded-xl border border-slate-300 bg-white p-1.5 shadow-xs dark:border-white/10 dark:bg-black/70"
            >
              <button
                type="button"
                aria-pressed={rentOption === 'monthly'}
                onClick={() => setRentOption('monthly')}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  rentOption === 'monthly'
                    ? 'bg-[#EA580C] text-white shadow-xs dark:bg-[#F97316]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                12-Mo Rent-to-Own
              </button>
              <button
                type="button"
                aria-pressed={rentOption === 'full'}
                onClick={() => setRentOption('full')}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  rentOption === 'full'
                    ? 'bg-[#EA580C] text-white shadow-xs dark:bg-[#F97316]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                One-Time Ownership
              </button>
            </div>

            <div
              role="group"
              aria-label="Pricing Currency"
              className="inline-flex rounded-xl border border-slate-300 bg-white p-1.5 shadow-xs dark:border-white/10 dark:bg-black/70"
            >
              {(['EUR', 'USD'] as CurrencyCode[]).map((code) => {
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-[#040507]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 White & TIM Orange Plan Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {/* Card 1: Featured Rent-to-Own Website Engine (TIM Orange Signature) */}
          <article className="tim-orange-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C2410C] whitespace-nowrap dark:text-[#F97316]">
                  Offer 01 · Web-as-a-Service
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EA580C] whitespace-nowrap shrink-0 dark:text-[#FB923C]">
                  Most Popular
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Custom Website &amp; Business Platform
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Launch a custom web flagship, B2B catalog, or portal with zero €3,000+ upfront fee. After <strong>12 months</strong>, you keep{' '}
                <strong>100% of the source code</strong>—or stay cloud-managed.
              </p>

              <div className="mt-6 border-b border-slate-200 pb-6 dark:border-white/10">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tabular-nums text-slate-900 sm:text-5xl dark:text-white">
                    {offer1Price}
                  </span>
                  <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
                    {rentOption === 'monthly' ? '/ month' : 'one-time build'}
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-[11px] font-medium text-[#C2410C] dark:text-orange-300">
                  {rentOption === 'monthly'
                    ? '€0 Upfront Build · Full Ownership Month 12'
                    : 'Immediate Full Codebase & Repo Transfer'}
                </div>

                {/* Progress Meter */}
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    <span>Month 1 (Launch)</span>
                    <span className="font-semibold text-[#C2410C] dark:text-[#F97316]">
                      Month 12 (100% Yours)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-[#0284C7] via-orange-400 to-[#EA580C]" />
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {[
                  { text: 'Custom CMS, catalog & multi-filter portals', id: 'itfoodonline-allfoodonline' },
                  { text: 'Mobile-first speed & SSL monitoring', id: 'sesula-kalamaki' },
                  { text: 'WhatsApp instant lead & order capture', id: 'nelaza-ltd' },
                  { text: 'Full source ownership & repo transfer', id: 'lifeline-group' },
                ].map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="flex items-start gap-2">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                      <span>{item.text}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToProof(item.id)}
                      className="shrink-0 font-mono text-[11px] font-semibold text-[#C2410C] hover:underline dark:text-[#F97316]"
                    >
                      Proof
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectOffer(
                  'Custom Web Platform',
                  `Custom Web Platform (${offer1Price} ${rentOption === 'monthly' ? '/mo Rent-to-Own' : 'One-Time'})`
                )
              }
              className="mt-8 w-full rounded-xl bg-[#EA580C] py-3.5 font-display text-sm font-semibold text-white shadow-sm transition hover:bg-[#C2410C] dark:bg-[#F97316] dark:hover:bg-orange-500"
            >
              Lock Web Platform Slot →
            </button>
          </article>

          {/* Card 2: Custom CRM & AI Automation Engine */}
          <article className="tim-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0284C7] dark:text-[#38BDF8]">
                Offer 02 · Systems &amp; CRM
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Custom CRM &amp; AI Follow-Up Engine
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Eliminate leaky spreadsheets and slow manual follow-ups. Every inquiry from WhatsApp, IG, or web forms is scored and routed 24/7.
              </p>

              <div className="mt-6 border-b border-slate-200 pb-6 dark:border-white/10">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tabular-nums text-slate-900 sm:text-5xl dark:text-white">
                    {formatOfferPrice(1200, currency)}
                  </span>
                  <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
                    core build
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-[11px] font-medium text-[#0284C7] dark:text-[#38BDF8]">
                  Or Managed Ops: {formatOfferPrice(399, currency)}/mo (AI Tuning + Cloud)
                </div>

                <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-3 font-mono text-[11px] font-medium text-[#0369A1] dark:border-[#38BDF8]/25 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                  Powered by CounselPilot &amp; IronLedger Architectures
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {[
                  { text: '11-second automated lead qualification', id: '4ueducation-crm' },
                  { text: '7-stage Kanban pipeline & 15m SLAs', id: 'counselpilot' },
                  { text: '2-way Google Sheets & WhatsApp sync', id: '4ueducation-crm' },
                  { text: 'Multi-tenant role portals (Owner / Staff)', id: 'gym-flow-ironledger' },
                ].map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="flex items-start gap-2">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
                      <span>{item.text}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToProof(item.id)}
                      className="shrink-0 font-mono text-[11px] font-semibold text-[#0284C7] hover:underline dark:text-[#38BDF8]"
                    >
                      Proof
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectOffer(
                  'Custom CRM',
                  `Custom CRM & AI Follow-Up Engine (${formatOfferPrice(1200, currency)})`
                )
              }
              className="mt-8 w-full rounded-xl bg-slate-900 py-3.5 font-display text-sm font-semibold text-white transition hover:bg-[#0284C7] dark:bg-white/[0.08] dark:hover:bg-[#38BDF8] dark:hover:text-[#040507]"
            >
              Deploy Custom CRM →
            </button>
          </article>

          {/* Card 3: AI Reels, Content Automation & SaaS Sprint */}
          <article className="tim-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Offer 03 · AI Media &amp; SaaS
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                AI Video Reels &amp; Automation Studio
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Turn static brand, hospitality, or architectural photography into 4K motion reels, AIM IG-to-Web builds, and LLM workflow automation.
              </p>

              <div className="mt-6 border-b border-slate-200 pb-6 dark:border-white/10">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tabular-nums text-slate-900 sm:text-5xl dark:text-white">
                    {formatOfferPrice(490, currency)}
                  </span>
                  <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
                    / month
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  48-Hour Reel Turnaround · Zero Film Crew
                </div>

                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 font-mono text-[11px] font-medium text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                  Includes AIM (ai-mechanics.net) &amp; LLM Integrations
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {[
                  { text: '4K Twilight Cinema Reels from flat photos', id: 'ai-demo' },
                  { text: 'AIM (AI Mechanics) IG-to-Web synthesis', id: 'aim-mechanics' },
                  { text: 'ScholarBridge-grade LLM outreach pipelines', id: 'scholarbridge' },
                  { text: 'Web & Google Play scaling sprints', id: 'scholarbridge' },
                ].map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="flex items-start gap-2">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item.text}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.id === 'ai-demo') {
                          document
                            .getElementById('ai-demo')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          onJumpToProof(item.id);
                        }
                      }}
                      className="shrink-0 font-mono text-[11px] font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      Proof
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectOffer(
                  'AI Automation',
                  `AI Video Reels & Automation (${formatOfferPrice(490, currency)}/mo)`
                )
              }
              className="mt-8 w-full rounded-xl bg-slate-900 py-3.5 font-display text-sm font-semibold text-white transition hover:bg-emerald-600 dark:bg-white/[0.08] dark:hover:bg-emerald-500 dark:hover:text-[#040507]"
            >
              Start AI Studio →
            </button>
          </article>
        </div>

        {/* Crisp Interactive ROI Calculator Matching Flagship White & Orange Aesthetic */}
        <div className="mt-10 rounded-3xl border border-slate-300 bg-white p-6 shadow-sm sm:p-10 dark:border-white/[0.1] dark:bg-[#0D111A]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0284C7] dark:text-[#38BDF8]">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>Pipeline Economics</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  How much revenue leaks without automation?
                </h3>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label
                      htmlFor="calcCommission"
                      className="text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      Avg. Client / Contract Value
                    </label>
                    <span className="font-mono text-base font-bold tabular-nums text-slate-900 dark:text-white">
                      {formatOfferPrice(avgCommission, currency)}
                    </span>
                  </div>
                  <input
                    id="calcCommission"
                    type="range"
                    min={2000}
                    max={40000}
                    step={500}
                    value={avgCommission}
                    onChange={(e) => setAvgCommission(Number(e.target.value))}
                    className="tim-range w-full"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label
                      htmlFor="calcLeads"
                      className="text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      Monthly Inquiries
                    </label>
                    <span className="font-mono text-base font-bold tabular-nums text-slate-900 dark:text-white">
                      {monthlyLeads} leads
                    </span>
                  </div>
                  <input
                    id="calcLeads"
                    type="range"
                    min={10}
                    max={250}
                    step={5}
                    value={monthlyLeads}
                    onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                    className="tim-range w-full"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label
                      htmlFor="calcMissed"
                      className="text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      After-Hours / Slow Follow-Up Rate
                    </label>
                    <span className="font-mono text-base font-bold tabular-nums text-[#EA580C] dark:text-[#F97316]">
                      {missedPct}%
                    </span>
                  </div>
                  <input
                    id="calcMissed"
                    type="range"
                    min={10}
                    max={75}
                    step={5}
                    value={missedPct}
                    onChange={(e) => setMissedPct(Number(e.target.value))}
                    className="tim-range w-full"
                  />
                </div>
              </div>

              <p className="font-mono text-[11px] text-slate-500">
                *Conservative model assuming 10% of recovered missed inquiries close with instant AI lead capture &amp; CRM routing.
              </p>
            </div>

            <div className="rounded-2xl border border-[#EA580C]/35 bg-gradient-to-br from-[#FFF7ED] via-white to-[#F0F9FF] p-6 text-center lg:col-span-5 dark:border-[#F97316]/35 dark:from-[#F97316]/15 dark:via-black/60 dark:to-[#38BDF8]/10">
              <div className="font-mono text-[11px] uppercase tracking-widest text-slate-600 dark:text-slate-300">
                Est. Annual Recoverable Revenue
              </div>
              <div className="mt-2 font-display text-4xl font-bold tracking-tight tabular-nums text-slate-900 sm:text-5xl dark:text-white">
                {annualFormatted}
              </div>
              <div className="mt-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                ~{recovery.extraDealsPerMonth} extra deals captured / month
              </div>
              <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                Just <strong className="text-slate-900 dark:text-white">1 closed deal</strong> typically pays for an entire year of your custom web &amp; CRM engine.
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectOffer(
                    'Custom CRM',
                    `Lead Recovery Audit (${annualFormatted}/yr upside)`
                  )
                }
                className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#EA580C] py-3 font-display text-sm font-semibold text-white shadow-sm transition hover:bg-[#C2410C] dark:bg-[#F97316]"
              >
                <span>Stop the Leak</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
