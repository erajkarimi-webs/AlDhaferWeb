import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProposalPlainText,
  buildWeb3FormsBody,
  calculateVolumetricAudit,
  createProposalReference,
  parseEmailApiResponse,
  validateProposalRequest,
  validateQuickEmail,
} from './inquiryLogic';

test('validateProposalRequest rejects empty required fields and invalid email', () => {
  const res = validateProposalRequest({
    fullName: '',
    organization: 'A',
    email: 'invalid-email',
    phone: '123',
    division: 'tank-calibration',
    location: 'Muscat',
    scopeSummary: 'short',
  });

  assert.equal(res.valid, false);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.organization);
  assert.ok(res.errors.email);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.scopeSummary);
});

test('validateProposalRequest accepts complete valid engineering inquiry', () => {
  const res = validateProposalRequest({
    fullName: 'Tariq Al-Balushi',
    organization: 'Oman Oil Marketing Company',
    email: 'tariq@oomco.om',
    phone: '+968 9123 4567',
    division: 'tank-calibration',
    location: 'Nizwa / Firq',
    scopeSummary: '3D laser calibration for 4 underground storage tanks (50,000L each).',
  });

  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('validateQuickEmail validates business email format', () => {
  assert.equal(validateQuickEmail('info@aldhaferinternational.com'), null);
  assert.ok(validateQuickEmail('not-an-email'));
});

test('createProposalReference formats deterministic division-prefixed reference', () => {
  const ref = createProposalReference('civil-water', 1765432109876);
  assert.equal(ref, 'ADC-WRE-2026-09876');
});

test('buildProposalPlainText formats clean engineering inquiry summary', () => {
  const submitted = {
    referenceId: 'ADT-3DLS-2026-12345',
    submittedAt: '02 Dec 2026',
    input: {
      fullName: 'Tariq Al-Balushi',
      organization: 'Oman Oil Marketing',
      email: 'tariq@oomco.om',
      phone: '+968 9123 4567',
      division: 'tank-calibration' as const,
      location: 'Muscat, Oman',
      scopeSummary: '3D laser scan for 4 underground fuel tanks.',
    },
  };

  const plain = buildProposalPlainText(submitted);
  assert.ok(plain.includes('Reference ID: ADT-3DLS-2026-12345'));
  assert.ok(plain.includes('Service Division: Tank Calibration & ATG'));
  assert.ok(plain.includes('Full Name: Tariq Al-Balushi'));
});

test('parseEmailApiResponse handles PHP JSON success, error, and non-PHP fallback', () => {
  const ok = parseEmailApiResponse(
    JSON.stringify({
      status: 'success',
      message: 'Delivered to info@aldhaferinternational.com.',
      referenceId: 'ADT-3DLS-2026-12345',
    }),
    true,
  );
  assert.equal(ok.status, 'success');
  assert.equal(ok.referenceId, 'ADT-3DLS-2026-12345');

  const serverErr = parseEmailApiResponse(
    JSON.stringify({
      status: 'error',
      message: 'Please enter a valid corporate email address.',
    }),
    false,
  );
  assert.equal(serverErr.status, 'error');
  assert.equal(serverErr.message, 'Please enter a valid corporate email address.');

  const nonJson = parseEmailApiResponse('<!doctype html><html></html>', true);
  assert.equal(nonJson.status, 'error');
  assert.ok(nonJson.message.includes('info@aldhaferinternational.com'));
});

test('parseEmailApiResponse maps Web3Forms success and failure replies', () => {
  const ok = parseEmailApiResponse(JSON.stringify({ success: true, message: 'Email sent successfully!' }), true);
  assert.equal(ok.status, 'success');

  const fail = parseEmailApiResponse(JSON.stringify({ success: false, message: 'Invalid access key' }), false);
  assert.equal(fail.status, 'error');
  assert.equal(fail.message, 'Invalid access key');
});

test('buildWeb3FormsBody sets access key, subject, reply-to and every labelled field', () => {
  const body = buildWeb3FormsBody(
    {
      formType: 'proposal',
      fullName: 'Tariq Al-Balushi',
      organization: 'Oman Oil Marketing',
      email: ' tariq@oomco.om ',
      phone: '',
      division: 'tank-calibration',
      location: 'Muscat',
      scopeSummary: '3D laser scan for 4 underground fuel tanks.',
    },
    'test-key',
  );
  assert.equal(body.access_key, 'test-key');
  assert.equal(body.subject, 'New Technical Proposal Request from Al-Dhafer Website');
  assert.equal(body.replyto, 'tariq@oomco.om');
  assert.equal(body.Name, 'Tariq Al-Balushi');
  assert.equal(body.Company, 'Oman Oil Marketing');
  assert.equal(body.Email, 'tariq@oomco.om');
  assert.equal(body.Phone, 'Not provided');
  assert.equal(body['Service Division'], 'Tank Calibration & ATG');
  assert.equal(body.Location, 'Muscat');
  assert.equal(body.Details, '3D laser scan for 4 underground fuel tanks.');
});

test('buildWeb3FormsBody uses the embedded access key by default', () => {
  const body = buildWeb3FormsBody({ email: 'a@b.com' });
  assert.equal(body.access_key, 'e9d99580-a044-444b-873c-30bf0e1264c8');
});

test('calculateVolumetricAudit accurately quantifies 99.95% calibration improvement and 1.5h/tank schedule', () => {
  const audit = calculateVolumetricAudit({
    tankCount: 4,
    capacityLitersPerTank: 50000,
    monthlyThroughputPerTankLiters: 150000,
    nominalErrorPercent: 0.65,
    fuelPriceOmrPerLiter: 0.239,
  });

  assert.equal(audit.totalNominalCapacityLiters, 200000);
  assert.equal(audit.annualThroughputLiters, 7200000);
  assert.equal(audit.legacyAnnualVarianceLiters, 46800);
  assert.equal(audit.doverAnnualVarianceLiters, 3600);
  assert.equal(audit.recoverableVarianceLiters, 43200);
  assert.equal(audit.estimatedAnnualExposureOmr, 10324.8);
  assert.equal(audit.estimatedScanDurationHours, 6);
});
