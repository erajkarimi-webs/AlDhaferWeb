import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, X } from 'lucide-react';
import {
  buildProposalPlainText,
  CORPORATE_INQUIRY_EMAIL,
  createProposalReference,
  parseEmailApiResponse,
  ProposalRequestInput,
  ServiceDivision,
  SubmittedProposal,
  validateProposalRequest,
} from '../utils/inquiryLogic';

interface QuoteModalProps {
  isOpen: boolean;
  initialDivision?: ServiceDivision;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  initialDivision = 'tank-calibration',
  onClose,
}) => {
  const [form, setForm] = useState<ProposalRequestInput>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    division: initialDivision,
    location: 'Muscat, Oman',
    scopeSummary: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ProposalRequestInput, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    proposal: SubmittedProposal;
    serverMessage: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({ ...prev, division: initialDivision }));
    }
  }, [isOpen, initialDivision]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetFormFields = () => {
    setForm({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      division: initialDivision,
      location: 'Muscat, Oman',
      scopeSummary: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateProposalRequest(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError(null);
      return;
    }

    const referenceId = createProposalReference(form.division);
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    formData.set('formType', 'proposal');
    formData.set('referenceId', referenceId);

    const submittedSnapshot: SubmittedProposal = {
      referenceId,
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      input: { ...form },
    };

    setErrors({});
    setSubmitError(null);
    setCopied(false);
    setIsSubmitting(true);

    try {
      const response = await fetch('send-email.php', {
        method: 'POST',
        body: formData,
      });
      const rawText = await response.text();
      const result = parseEmailApiResponse(rawText, response.ok);

      if (!response.ok || result.status !== 'success') {
        setSubmitError(result.message);
        return;
      }

      const finalProposal: SubmittedProposal = {
        ...submittedSnapshot,
        referenceId: result.referenceId || submittedSnapshot.referenceId,
      };

      resetFormFields();
      setSubmitted({
        proposal: finalProposal,
        serverMessage: result.message,
      });
    } catch {
      setSubmitError(
        `Network error while sending your proposal request. Please try again or reach us at ${CORPORATE_INQUIRY_EMAIL}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDetails = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard?.writeText(buildProposalPlainText(submitted.proposal));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(null);
    setSubmitError(null);
    setIsSubmitting(false);
    setCopied(false);
    setErrors({});
    resetFormFields();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A192F]/70 backdrop-blur-xs"
    >
      <div className="bg-white border border-slate-200 rounded-lg shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#004A87]">
              Technical Desk · Muscat, Oman
            </p>
            <h2
              id="quote-modal-title"
              className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0A192F]"
            >
              Request Technical Proposal
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close technical proposal dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-[#0A192F] hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 space-y-5" role="status" aria-live="polite">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#004A87] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0A192F]">
                  Proposal Request Sent
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {submitted.serverMessage} Our engineering desk in Muscat will review your scope
                  for{' '}
                  <strong className="text-[#0A192F]">
                    {submitted.proposal.input.organization}
                  </strong>{' '}
                  and reply to{' '}
                  <strong className="text-[#0A192F]">{submitted.proposal.input.email}</strong>{' '}
                  within one business day (Sun–Thu, 9:00 AM – 5:00 PM GST).
                </p>
              </div>
            </div>

            <dl className="p-4 rounded-md bg-[#F8FAFC] border border-slate-200 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Reference ID</dt>
                <dd className="font-[family-name:var(--font-mono)] font-semibold text-[#0A192F] tabular-nums">
                  {submitted.proposal.referenceId}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Delivered To</dt>
                <dd className="font-semibold text-[#0A192F] truncate">
                  {CORPORATE_INQUIRY_EMAIL}
                </dd>
              </div>
            </dl>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopyDetails}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0A192F] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#004A87]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Copy Details
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0A192F] hover:bg-[#004A87] rounded-md cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-4">
            <input type="hidden" name="formType" value="proposal" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-fullname"
                  className="block text-xs font-semibold text-[#0A192F] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="quote-fullname"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Eng. Tariq Al-Balushi"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#004A87]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#D92D20]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quote-org"
                  className="block text-xs font-semibold text-[#0A192F] mb-1.5"
                >
                  Company / Authority *
                </label>
                <input
                  id="quote-org"
                  name="organization"
                  type="text"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder="Oman Oil / Al Maha / Shell Oman / Ministry"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#004A87]"
                />
                {errors.organization && (
                  <p className="mt-1 text-xs text-[#D92D20]">{errors.organization}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-email"
                  className="block text-xs font-semibold text-[#0A192F] mb-1.5"
                >
                  Corporate Email *
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.om"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#004A87]"
                />
                {errors.email && <p className="mt-1 text-xs text-[#D92D20]">{errors.email}</p>}
              </div>

              <div>
                <label
                  htmlFor="quote-phone"
                  className="block text-xs font-semibold text-[#0A192F] mb-1.5"
                >
                  Direct Phone (Optional)
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+968 9XXX XXXX"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#004A87]"
                />
                {errors.phone && <p className="mt-1 text-xs text-[#D92D20]">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-division"
                  className="block text-xs font-semibold text-[#0A192F] mb-1.5"
                >
                  Service Division *
                </label>
                <select
                  id="quote-division"
                  name="division"
                  value={form.division}
                  onChange={(e) =>
                    setForm({ ...form, division: e.target.value as ServiceDivision })
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#004A87]"
                >
                  <option value="tank-calibration">Tank Calibration &amp; ATG</option>
                  <option value="civil-water">Civil &amp; Water Engineering</option>
                  <option value="advisory-training">Feasibility &amp; Training</option>
                  <option value="industrial-trading">Industrial Trading</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-location"
                  className="block text-xs font-semibold text-[#0A192F] mb-1.5"
                >
                  Project Location
                </label>
                <input
                  id="quote-location"
                  name="location"
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Muscat / Sohar / Nizwa / GCC"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#004A87]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="quote-scope"
                className="block text-xs font-semibold text-[#0A192F] mb-1.5"
              >
                Technical Scope &amp; Tank / Site Details *
              </label>
              <textarea
                id="quote-scope"
                name="scopeSummary"
                rows={3}
                value={form.scopeSummary}
                onChange={(e) => setForm({ ...form, scopeSummary: e.target.value })}
                placeholder="Example: 3D laser calibration for 4x 50,000L underground fuel tanks and ATG reconciliation audit."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#004A87]"
              />
              {errors.scopeSummary && (
                <p className="mt-1 text-xs text-[#D92D20]">{errors.scopeSummary}</p>
              )}
            </div>

            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-md bg-red-50 border border-red-200 text-xs text-[#B42318]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="pt-3 flex items-center justify-between gap-4 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                Direct desk: +968-91175743 · {CORPORATE_INQUIRY_EMAIL}
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#004A87] hover:bg-[#0A192F] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Sending Request...
                  </>
                ) : (
                  'Submit Proposal Request'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
