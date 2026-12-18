import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
  RotateCcw,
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

interface ContactSectionProps {
  selectedService?: InquiryServiceOption;
  prefilledNote?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
  prefilledNote,
}) => {
  const [formState, setFormState] = useState<InquiryFormInput>({
    name: '',
    email: '',
    company: '',
    serviceNeeded: selectedService || 'Custom Web Platform',
    estimatedBudget: BUDGET_OPTIONS[0],
    projectBrief: prefilledNote || '',
  });

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    if (selectedService) {
      setFormState((prev) => ({
        ...prev,
        serviceNeeded: selectedService,
      }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (prefilledNote) {
      setFormState((prev) => ({
        ...prev,
        projectBrief: prefilledNote,
      }));
    }
  }, [prefilledNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const record = createInquirySubmission(formState);
    setSubmittedRecord(record);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setFormState({
      name: '',
      email: '',
      company: '',
      serviceNeeded: 'Custom Web Platform',
      estimatedBudget: BUDGET_OPTIONS[0],
      projectBrief: '',
    });
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#EDF1F6] py-16 lg:py-22 dark:bg-[#040507]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EA580C] dark:text-[#F97316]">
            06. Launch Sequence &amp; Project Scoping
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Let&apos;s Build Your Next Digital System
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Share your web platform, mobile app, AI automation, or CRM requirements. TIM responds directly with technical architecture notes and milestone timelines.
          </p>
        </div>

        {/* Two-Column White & Orange Scoping Studio */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 4 Cols: Direct Channels */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-300 bg-white p-6 shadow-xs sm:p-8 lg:col-span-4 dark:border-white/[0.1] dark:bg-[#0D111A]">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#F97316]">
                Direct Channels
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                Reach TIM Studio Directly
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Direct access to engineering leadership — no commission-only account middlemen.
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-xs dark:border-white/[0.08]">
                <a
                  href={`mailto:${OFFICIAL_CHANNELS.contactEmail}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-slate-900 transition-colors hover:border-[#EA580C] dark:border-white/[0.08] dark:bg-black/40 dark:text-white dark:hover:border-[#F97316]"
                >
                  <span className="flex items-center gap-2 font-mono font-medium">
                    <Mail className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316]" aria-hidden="true" />
                    <span>{OFFICIAL_CHANNELS.contactEmail}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_CHANNELS.realEstateVerticalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-slate-900 transition-colors hover:border-[#EA580C] dark:border-white/[0.08] dark:bg-black/40 dark:text-white dark:hover:border-[#F97316]"
                >
                  <span className="font-mono font-medium">realestate.theitmechanics.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#EA580C] dark:text-[#F97316]" aria-hidden="true" />
                </a>

                <a
                  href={OFFICIAL_CHANNELS.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-white/[0.08] dark:bg-black/40 dark:text-slate-300 dark:hover:text-white"
                >
                  <span className="font-mono">LinkedIn · Jarif Huda Angon</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-4 font-mono text-[11px] text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
              Cyprus · Europe · South Asia · Worldwide Remote
            </div>
          </div>

          {/* Right 8 Cols: Validated Project Scoping Form */}
          <div className="rounded-3xl border border-slate-300 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8 dark:border-white/[0.12] dark:bg-[#0D111A]">
            {submittedRecord ? (
              <div className="flex h-full flex-col justify-between gap-6 py-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>BRIEF RECEIVED · REF {submittedRecord.id}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Thank you, {submittedRecord.name}. Your architecture brief is logged.
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    We have recorded your inquiry for{' '}
                    <strong className="text-slate-900 dark:text-white">
                      {submittedRecord.serviceNeeded}
                    </strong>{' '}
                    ({submittedRecord.estimatedBudget}) and will reply to{' '}
                    <strong className="text-[#EA580C] dark:text-[#F97316]">
                      {submittedRecord.email}
                    </strong>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-[#F8FAFC] px-5 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:border-[#EA580C] dark:border-white/[0.16] dark:bg-black/40 dark:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Submit Another Scope</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Elena Georgiou"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#EA580C] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#040507] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#F97316]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="elena@company.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#EA580C] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#040507] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#F97316]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      Company / Brand
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formState.company}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder="Optional"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#EA580C] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#040507] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#F97316]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      System Track *
                    </label>
                    <select
                      id="contact-service"
                      value={formState.serviceNeeded}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          serviceNeeded: e.target.value as InquiryServiceOption,
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#EA580C] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#040507] dark:text-white dark:focus:border-[#F97316]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                    >
                      Investment Track *
                    </label>
                    <select
                      id="contact-budget"
                      value={formState.estimatedBudget}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          estimatedBudget: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#EA580C] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#040507] dark:text-white dark:focus:border-[#F97316]"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.estimatedBudget && (
                      <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.estimatedBudget}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Project Goals &amp; Workflow Brief *
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={formState.projectBrief}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        projectBrief: e.target.value,
                      }))
                    }
                    placeholder="Briefly describe the website, CRM pipeline, or AI automation workflow you want built..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#EA580C] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#040507] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#F97316]"
                  />
                  {errors.projectBrief && (
                    <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.projectBrief}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Direct engineering reply within 1 business day
                  </span>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-2.5 font-display text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C2410C] dark:bg-[#F97316] dark:hover:bg-orange-500"
                  >
                    <span>Send Project Brief</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
