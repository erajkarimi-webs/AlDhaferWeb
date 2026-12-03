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

/**
 * Web3Forms endpoint that delivers quote and callback forms straight from the
 * browser, so the site works on static hosting (no Express server needed).
 */
export const EMAIL_API_ENDPOINT = 'https://api.web3forms.com/submit';

export const EMAIL_SUBJECT = 'New Technical Proposal Request from Al-Dhafer Website';

/**
 * Web3Forms access key. Web3Forms keys are designed to be public (they only
 * allow sending to the inbox registered with the key), so shipping it in the
 * static bundle is expected. VITE_WEB3FORMS_ACCESS_KEY overrides it at build time.
 */
export const WEB3FORMS_ACCESS_KEY: string =
  (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_WEB3FORMS_ACCESS_KEY ||
  'e9d99580-a044-444b-873c-30bf0e1264c8';

const FIELD_LABELS: Record<string, string> = {
  formType: 'Form Type',
  referenceId: 'Reference ID',
  fullName: 'Name',
  organization: 'Company',
  email: 'Email',
  phone: 'Phone',
  division: 'Service Division',
  location: 'Location',
  scopeSummary: 'Details',
};

/** Turn the form payload into the JSON body Web3Forms expects. */
export function buildWeb3FormsBody(
  payload: Record<string, string>,
  accessKey: string = WEB3FORMS_ACCESS_KEY,
): Record<string, string> {
  const body: Record<string, string> = {
    access_key: accessKey,
    subject: EMAIL_SUBJECT,
    from_name: 'Al-Dhafer Website',
  };

  const visitorEmail = payload.email?.trim();
  if (visitorEmail) {
    body.replyto = visitorEmail;
  }

  // Every field the form sends is included; blank optional ones are marked so the
  // email always shows the full set (Name, Company, Email, Phone, Division, Location, Details).
  for (const [key, rawValue] of Object.entries(payload)) {
    let value = (rawValue ?? '').trim() || 'Not provided';
    if (key === 'division') {
      value = DIVISION_LABELS[value as ServiceDivision] ?? value;
    }
    body[FIELD_LABELS[key] ?? key] = value;
  }

  return body;
}

/** POST a form submission as JSON to Web3Forms and parse the reply. */
export async function postEmailRequest(
  payload: Record<string, string>,
): Promise<{ httpOk: boolean; result: EmailApiResponse }> {
  const response = await fetch(EMAIL_API_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(buildWeb3FormsBody(payload)),
  });
  const rawText = await response.text();
  const result = parseEmailApiResponse(rawText, response.ok);
  if (result.status === 'success' && !result.referenceId && payload.referenceId) {
    result.referenceId = payload.referenceId;
  }
  return { httpOk: response.ok, result };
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
    const parsed = JSON.parse(rawText) as Partial<EmailApiResponse> & { success?: unknown };

    // Web3Forms replies with { success: boolean, message: string, ... }.
    if (parsed && typeof parsed.success === 'boolean') {
      if (parsed.success && httpOk) {
        return {
          status: 'success',
          message: `Your request has been delivered to ${CORPORATE_INQUIRY_EMAIL}.`,
        };
      }
      return {
        status: 'error',
        message:
          typeof parsed.message === 'string' && parsed.message
            ? parsed.message
            : 'The email service could not deliver your inquiry. Please try again.',
      };
    }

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
    // Non-JSON response (e.g., an HTML error page from a proxy)
  }

  return {
    status: 'error',
    message:
      'Unable to reach the email service. Please email info@aldhaferinternational.com directly or call +968-91175743.',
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
