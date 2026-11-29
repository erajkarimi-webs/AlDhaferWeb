import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateVolumetricAudit,
  createProposalReference,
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
