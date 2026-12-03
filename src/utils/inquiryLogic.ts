export type ServiceDivision =
  | 'tank-calibration'
  | 'civil-water'
  | 'advisory-training'
  | 'industrial-trading';

export interface ProposalRequestInput {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  division: ServiceDivision;
  location: string;
  scopeSummary: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ProposalRequestInput, string>>;
}

export interface SubmittedProposal {
  referenceId: string;
  submittedAt: string;
  input: ProposalRequestInput;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateProposalRequest(input: ProposalRequestInput): ValidationResult {
  const errors: Partial<Record<keyof ProposalRequestInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name or engineering contact.';
  }

  if (!input.organization.trim() || input.organization.trim().length < 2) {
    errors.organization = 'Please specify your company or authority name.';
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid corporate email address.';
  }

  const digits = input.phone.replace(/[^\d]/g, '');
  if (input.phone.trim() && digits.length < 7) {
    errors.phone = 'If provided, please enter a valid contact number (at least 7 digits).';
  }

  if (!input.scopeSummary.trim() || input.scopeSummary.trim().length < 12) {
    errors.scopeSummary = 'Please provide at least 12 characters describing your site or project scope.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateQuickEmail(email: string): string | null {
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Please enter a valid business email address.';
  }
  return null;
}

export const CORPORATE_INQUIRY_EMAIL = 'info@aldhaferinternational.com';

/** Express route (server/sendEmail.ts) that delivers quote and callback forms. */
export const EMAIL_API_ENDPOINT = '/api/send-email';

/** POST a form submission as JSON to the email API and parse the reply. */
export async function postEmailRequest(
  payload: Record<string, string>,
): Promise<{ httpOk: boolean; result: EmailApiResponse }> {
  const response = await fetch(EMAIL_API_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const rawText = await response.text();
  return { httpOk: response.ok, result: parseEmailApiResponse(rawText, response.ok) };
}

export const DIVISION_LABELS: Record<ServiceDivision, string> = {
  'tank-calibration': 'Tank Calibration & ATG',
  'civil-water': 'Civil & Water Engineering',
  'advisory-training': 'Feasibility & Training',
  'industrial-trading': 'Industrial Trading',
};

export function createProposalReference(
  division: ServiceDivision,
  timestampMs: number = Date.now(),
): string {
  const prefixMap: Record<ServiceDivision, string> = {
    'tank-calibration': 'ADT-3DLS',
    'civil-water': 'ADC-WRE',
    'advisory-training': 'ADA-FEAS',
    'industrial-trading': 'ADI-TRD',
  };
  const suffix = String(timestampMs).slice(-5);
  return `${prefixMap[division]}-2026-${suffix}`;
}

export interface EmailApiResponse {
  status: 'success' | 'error';
  message: string;
  referenceId?: string;
}

export function buildProposalPlainText(submitted: SubmittedProposal): string {
  const { referenceId, submittedAt, input } = submitted;
  const divisionLabel = DIVISION_LABELS[input.division] ?? input.division;

  return [
    `Reference ID: ${referenceId}`,
    `Submitted Date: ${submittedAt}`,
    `Service Division: ${divisionLabel}`,
    `Full Name: ${input.fullName.trim()}`,
    `Company / Authority: ${input.organization.trim()}`,
    `Corporate Email: ${input.email.trim()}`,
    `Direct Phone: ${input.phone.trim() || 'Not provided'}`,
    `Project Location: ${input.location.trim() || 'Muscat, Oman'}`,
    '',
    'Technical Scope & Tank / Site Details:',
    input.scopeSummary.trim(),
  ].join('\n');
}

export function parseEmailApiResponse(rawText: string, httpOk: boolean): EmailApiResponse {
  try {
    const parsed = JSON.parse(rawText) as Partial<EmailApiResponse>;
    if (
      parsed &&
      (parsed.status === 'success' || parsed.status === 'error') &&
      typeof parsed.message === 'string'
    ) {
      if (!httpOk && parsed.status === 'success') {
        return {
          status: 'error',
          message: 'Server returned an unexpected status while sending your inquiry.',
        };
      }
      return {
        status: parsed.status,
        message: parsed.message,
        referenceId: typeof parsed.referenceId === 'string' ? parsed.referenceId : undefined,
      };
    }
  } catch {
    // Non-JSON response (e.g., plain Vite preview without the Express server)
  }

  return {
    status: 'error',
    message:
      'Unable to reach the email server (/api/send-email). Please email info@aldhaferinternational.com directly or call +968-91175743.',
  };
}

export interface VolumetricAuditParams {
  tankCount: number;
  capacityLitersPerTank: number;
  monthlyThroughputPerTankLiters: number;
  nominalErrorPercent: number;
  fuelPriceOmrPerLiter: number;
}

export interface VolumetricAuditResult {
  totalNominalCapacityLiters: number;
  annualThroughputLiters: number;
  legacyAnnualVarianceLiters: number;
  doverAnnualVarianceLiters: number;
  recoverableVarianceLiters: number;
  estimatedAnnualExposureOmr: number;
  estimatedScanDurationHours: number;
}

/**
 * Computes volumetric reconciliation variance comparing legacy manual strapping /
 * uncalibrated tank tilt against DOVER FS 3DLS 99.95% accuracy (0.05% uncertainty band).
 */
export function calculateVolumetricAudit(params: VolumetricAuditParams): VolumetricAuditResult {
  const safeTanks = Math.max(1, Math.min(500, Math.round(params.tankCount)));
  const safeCap = Math.max(5000, params.capacityLitersPerTank);
  const safeMonthly = Math.max(10000, params.monthlyThroughputPerTankLiters);
  const safeLegacyError = Math.max(0.05, Math.min(5, params.nominalErrorPercent));
  const safePrice = Math.max(0.05, params.fuelPriceOmrPerLiter);

  const totalNominalCapacityLiters = safeTanks * safeCap;
  const annualThroughputLiters = safeTanks * safeMonthly * 12;

  const legacyAnnualVarianceLiters = Math.round(annualThroughputLiters * (safeLegacyError / 100));
  const doverResidualError = 0.05; // 99.95% volumetric accuracy => 0.05% max residual band
  const doverAnnualVarianceLiters = Math.round(annualThroughputLiters * (doverResidualError / 100));

  const recoverableVarianceLiters = Math.max(
    0,
    legacyAnnualVarianceLiters - doverAnnualVarianceLiters,
  );
  const estimatedAnnualExposureOmr = Number((recoverableVarianceLiters * safePrice).toFixed(2));
  const estimatedScanDurationHours = Number((safeTanks * 1.5).toFixed(1));

  return {
    totalNominalCapacityLiters,
    annualThroughputLiters,
    legacyAnnualVarianceLiters,
    doverAnnualVarianceLiters,
    recoverableVarianceLiters,
    estimatedAnnualExposureOmr,
    estimatedScanDurationHours,
  };
}
