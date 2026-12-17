import React, { useEffect, useState } from 'react';
import {
  Send,
  CheckCircle2,
  ArrowUpRight,
  Mail,
  Code2,
  Globe,
  Copy,
  Check,
} from 'lucide-react';
import { OFFICIAL_CHANNELS } from '../data/projects';
import {
  BUDGET_OPTIONS,
  InquiryFormInput,
  InquiryServiceOption,
  InquiryValidationErrors,
  SERVICE_OPTIONS,
  SubmittedInquiry,
  createInquirySubmission,
  validateInquiryForm,
} from '../utils/portfolioLogic';
import { NeonCard } from './NeonCard';

interface ContactSectionProps {
  selectedService: InquiryServiceOption;
  prefilledNote: string;
}

const STORAGE_KEY = 'tim-submitted-inquiries';

const SERVICE_BLUEPRINT_PREVIEW: Record<
  InquiryServiceOption,
  { stack: string; reference: string }
> = {
  'Real Estate Website': {
    stack: 'Custom Search Taxonomy · ACF Pro / Next.js · Direct Buyer Lead Routing',
    reference: 'Modeled after Nelaza Ltd & TIM Real Estate Vertical',
  },
  'Custom CRM': {
    stack: 'TypeScript · PostgreSQL / Firebase · Kanban SLA Engine · 2-Way Sheets Sync',
    reference: 'Modeled after CounselPilot & 4UEducation CRM',
  },
  'Mobile/Web App': {
    stack: 'React / Vite · Android / Google Play Package · Firebase Auth & Firestore',
    reference: 'Modeled after ScholarBridge & Gym-Flow',
  },
  'AI Automation': {
    stack: 'Server-Side LLM APIs · Make.com Webhooks · WhatsApp Cloud API',
    reference: 'Modeled after AIM (AI Mechanics) & ScholarBridge',
  },
  Other: {
    stack: 'Tailored Full-Stack Architecture · Express / Next.js · Custom API Integrations',
    reference: 'Scoped directly with TIM engineering lead',
  },
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
  prefilledNote,
}) => {
  const [form, setForm] = useState<InquiryFormInput>({
    name: '',
    email: '',
    company: '',
    serviceNeeded: selectedService,
    estimatedBudget: BUDGET_OPTIONS[1],
    projectBrief: '',
  });

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedList, setSubmittedList] = useState<SubmittedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedInquiry[]) : [];
    } catch {
      return [];
    }
  });
  const [latestSubmission, setLatestSubmission] = useState<SubmittedInquiry | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceNeeded: selectedService,
      projectBrief:
        prefilledNote && !prev.projectBrief.trim()
          ? prefilledNote
          : prev.projectBrief,
    }));
    setLatestSubmission(null);
  }, [selectedService, prefilledNote]);

  const handleChange = (
    field: keyof InquiryFormInput,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof InquiryValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const record = createInquirySubmission(form);
    const updated = [record, ...submittedList];
    setSubmittedList(updated);
    setLatestSubmission(record);
    setErrors({});

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  };

  const handleCopySummary = async () => {
    if (!latestSubmission) return;
    const text = [
      `Reference: ${latestSubmission.id}`,
      `Name: ${latestSubmission.name}`,
      `Email: ${latestSubmission.email}`,
      `Company: ${latestSubmission.company || 'N/A'}`,
      `Service: ${latestSubmission.serviceNeeded}`,
      `Budget: ${latestSubmission.estimatedBudget}`,
      `Brief: ${latestSubmission.projectBrief}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleResetForNewBrief = () => {
    setLatestSubmission(null);
    setForm({
      name: '',
      email: '',
      company: '',
      serviceNeeded: 'Custom CRM',
      estimatedBudget: BUDGET_OPTIONS[1],
      projectBrief: '',
    });
  };

  const dynamicStackHint = SERVICE_BLUEPRINT_PREVIEW[form.serviceNeeded];

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#F5F5F7] py-16 md:py-24 dark:bg-[#0B0C0F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Engineering Contact & Verified Channels */}
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold tracking-wide text-[#C81E37] dark:text-[#FB566E]">
              06. Start a Project
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7]">
              Scope Your Platform or Custom System with TIM.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Share your workflow bottlenecks, target launch scope, or architecture questions. You
              will speak directly with the engineering lead building your system.
            </p>

            {/* Clean Executive Stack Match Preview */}
            <div className="mt-6 rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs dark:border-white/[0.09] dark:bg-[#14151A]">
              <div className="text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
                Recommended Stack · {form.serviceNeeded}
              </div>
              <div className="mt-1.5 font-mono text-xs leading-relaxed text-[#1D1D1F] dark:text-[#F5F5F7]">
                {dynamicStackHint.stack}
              </div>
              <div className="mt-1.5 text-xs text-[#6E6E73] dark:text-[#A1A1AA]">
                {dynamicStackHint.reference}
              </div>
            </div>

            {/* Verified Official Channels */}
            <div className="mt-6 space-y-3">
              <NeonCard className="rounded-xl">
                <a
                  href={`mailto:${OFFICIAL_CHANNELS.contactEmail}`}
                  className="flex items-center justify-between px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" />
                    <div>
                      <div className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        Official Agency Email
                      </div>
                      <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        {OFFICIAL_CHANNELS.contactEmail}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1AA]" />
                </a>
              </NeonCard>

              <NeonCard className="rounded-xl">
                <a
                  href={OFFICIAL_CHANNELS.githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Code2 className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" />
                    <div>
                      <div className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        Verified GitHub Profile
                      </div>
                      <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        github.com/Jarif-Huda-Angon
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1AA]" />
                </a>
              </NeonCard>

              <NeonCard className="rounded-xl">
                <a
                  href={OFFICIAL_CHANNELS.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" />
                    <div>
                      <div className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        LinkedIn &amp; Founder Network
                      </div>
                      <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        linkedin.com/in/jarif-huda-angon
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1AA]" />
                </a>
              </NeonCard>

              <NeonCard className="rounded-xl">
                <a
                  href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-[#C81E37] dark:text-[#FB566E]" />
                    <div>
                      <div className="text-xs font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        TIM Real Estate Vertical
                      </div>
                      <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        {OFFICIAL_CHANNELS.realEstateVerticalDomain}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1AA]" />
                </a>
              </NeonCard>
            </div>

            {submittedList.length > 0 && (
              <div className="mt-6 rounded-xl border border-black/[0.08] bg-white p-4 dark:border-white/[0.09] dark:bg-[#14151A]">
                <div className="font-mono text-xs tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
                  Recorded Project Briefs in Session: {submittedList.length} (Latest:{' '}
                  <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {submittedList[0].id}
                  </span>{' '}
                  · {submittedList[0].serviceNeeded})
                </div>
              </div>
            )}
          </div>

          {/* Right Column: High-Converting Validated Project Inquiry Form */}
          <div className="lg:col-span-7">
            <NeonCard className="p-6 sm:p-8">
              {latestSubmission ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#C81E37] dark:text-[#FB566E]"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-mono text-xs font-semibold text-[#C81E37] dark:text-[#FB566E]">
                        Brief Logged · Reference {latestSubmission.id}
                      </div>
                      <h3 className="mt-1 text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        Thank you, {latestSubmission.name}. Your architecture brief is ready.
                      </h3>
                      <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                        We have recorded your inquiry for{' '}
                        <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {latestSubmission.serviceNeeded}
                        </span>
                        . You can also dispatch a direct email copy or copy the structured brief
                        below.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-xl border border-black/[0.08] bg-[#FBFBFD] p-4 font-mono text-xs dark:border-white/[0.09] dark:bg-[#0B0C0F]">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6E6E73] dark:text-[#A1A1AA]">Contact</span>
                      <span className="text-right font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {latestSubmission.name} ({latestSubmission.email})
                      </span>
                    </div>
                    {latestSubmission.company && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#6E6E73] dark:text-[#A1A1AA]">Company / Brand</span>
                        <span className="text-right font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {latestSubmission.company}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6E6E73] dark:text-[#A1A1AA]">Service &amp; Budget</span>
                      <span className="text-right font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {latestSubmission.serviceNeeded} · {latestSubmission.estimatedBudget}
                      </span>
                    </div>
                    <div className="border-t border-black/[0.07] pt-2 dark:border-white/[0.08]">
                      <div className="text-[#6E6E73] dark:text-[#A1A1AA]">Project Brief</div>
                      <p className="mt-1 whitespace-pre-wrap text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {latestSubmission.projectBrief}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${OFFICIAL_CHANNELS.contactEmail}?subject=${encodeURIComponent(
                        `[${latestSubmission.id}] ${latestSubmission.serviceNeeded} Inquiry — ${
                          latestSubmission.company || latestSubmission.name
                        }`
                      )}&body=${encodeURIComponent(
                        `Name: ${latestSubmission.name}\nEmail: ${latestSubmission.email}\nCompany: ${latestSubmission.company}\nService: ${latestSubmission.serviceNeeded}\nEstimated Budget: ${latestSubmission.estimatedBudget}\n\nProject Brief:\n${latestSubmission.projectBrief}`
                      )}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1D1D1F] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-black whitespace-nowrap shrink-0 dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Direct Email Copy</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/25 whitespace-nowrap shrink-0 dark:border-white/[0.12] dark:bg-[#1C1E26] dark:text-[#F5F5F7]"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#C81E37] dark:text-[#FB566E]" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Structured Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetForNewBrief}
                      className="inline-flex min-h-10 items-center px-3 py-2 text-xs font-semibold text-[#6E6E73] underline underline-offset-4 hover:text-[#1D1D1F] whitespace-nowrap shrink-0 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        Name <span className="text-[#C81E37] dark:text-[#FB566E]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                        placeholder="Your full name"
                        className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#1D1D1F] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0B0C0F] dark:text-[#F5F5F7] dark:focus:border-white/40"
                      />
                      {errors.name && (
                        <p
                          id="inquiry-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#C81E37] dark:text-[#FB566E]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        Email <span className="text-[#C81E37] dark:text-[#FB566E]">*</span>
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                        placeholder="you@company.com"
                        className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#1D1D1F] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0B0C0F] dark:text-[#F5F5F7] dark:focus:border-white/40"
                      />
                      {errors.email && (
                        <p
                          id="inquiry-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#C81E37] dark:text-[#FB566E]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Company / Brand */}
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        Company / Brand
                      </label>
                      <input
                        id="inquiry-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Organization or project name"
                        className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#1D1D1F] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0B0C0F] dark:text-[#F5F5F7] dark:focus:border-white/40"
                      />
                    </div>

                    {/* Service Needed */}
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                      >
                        Service Needed <span className="text-[#C81E37] dark:text-[#FB566E]">*</span>
                      </label>
                      <select
                        id="inquiry-service"
                        name="serviceNeeded"
                        value={form.serviceNeeded}
                        onChange={(e) =>
                          handleChange('serviceNeeded', e.target.value as InquiryServiceOption)
                        }
                        className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3 text-sm text-[#1D1D1F] focus:border-[#1D1D1F] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0B0C0F] dark:text-[#F5F5F7] dark:focus:border-white/40"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Estimated Budget */}
                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                    >
                      Estimated Budget <span className="text-[#C81E37] dark:text-[#FB566E]">*</span>
                    </label>
                    <select
                      id="inquiry-budget"
                      name="estimatedBudget"
                      value={form.estimatedBudget}
                      onChange={(e) => handleChange('estimatedBudget', e.target.value)}
                      aria-invalid={Boolean(errors.estimatedBudget)}
                      aria-describedby={errors.estimatedBudget ? 'inquiry-budget-error' : undefined}
                      className="mt-1.5 h-11 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3 text-sm text-[#1D1D1F] focus:border-[#1D1D1F] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0B0C0F] dark:text-[#F5F5F7] dark:focus:border-white/40"
                    >
                      <option value="">Select estimated budget range...</option>
                      {BUDGET_OPTIONS.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                    {errors.estimatedBudget && (
                      <p
                        id="inquiry-budget-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#C81E37] dark:text-[#FB566E]"
                      >
                        {errors.estimatedBudget}
                      </p>
                    )}
                  </div>

                  {/* Project Brief */}
                  <div>
                    <label
                      htmlFor="inquiry-brief"
                      className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
                    >
                      Project Brief <span className="text-[#C81E37] dark:text-[#FB566E]">*</span>
                    </label>
                    <textarea
                      id="inquiry-brief"
                      name="projectBrief"
                      rows={4}
                      required
                      value={form.projectBrief}
                      onChange={(e) => handleChange('projectBrief', e.target.value)}
                      aria-invalid={Boolean(errors.projectBrief)}
                      aria-describedby={errors.projectBrief ? 'inquiry-brief-error' : undefined}
                      placeholder="Describe your target platform, current workflow bottleneck, integrations (WhatsApp, Sheets, LLM), or desired timeline..."
                      className="mt-1.5 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] p-3.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#1D1D1F] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#0B0C0F] dark:text-[#F5F5F7] dark:focus:border-white/40"
                    />
                    {errors.projectBrief && (
                      <p
                        id="inquiry-brief-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#C81E37] dark:text-[#FB566E]"
                      >
                        {errors.projectBrief}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#6E6E73] dark:text-[#A1A1AA]">
                      Direct technical review · No sales middlemen
                    </span>

                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-black whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] dark:bg-[#F5F5F7] dark:text-[#1D1D1F] dark:hover:bg-white"
                    >
                      <span>Submit Project Brief</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </NeonCard>
          </div>
        </div>
      </div>
    </section>
  );
};
