import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COVERED_STATES,
  MODALITIES,
  WHATSAPP_NUMBER,
  buildSimulationMessage,
  buildStateInquiryUrl,
  buildWhatsAppUrl,
  calculateReferenceBaseInstallment,
  formatBrlCompact,
  validateSimulationInput,
} from './simulator';

test('buildWhatsAppUrl encodes message with exact official number', () => {
  const url = buildWhatsAppUrl();
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.equal(
    decodeURIComponent(url.split('?text=')[1]),
    'Olá, gostaria de uma simulação de consórcio',
  );
});

test('calculateReferenceBaseInstallment computes pure principal quota without invented fees', () => {
  assert.equal(calculateReferenceBaseInstallment(200_000, 200), 1000);
  assert.equal(calculateReferenceBaseInstallment(350_000, 200), 1750);
  assert.equal(calculateReferenceBaseInstallment(100_000, 80), 1250);
  assert.equal(calculateReferenceBaseInstallment(0, 200), 0);
  assert.equal(calculateReferenceBaseInstallment(200_000, 0), 0);
});

test('validateSimulationInput enforces modality min/max bounds and strips FGTS on non-imovel', () => {
  const underMin = validateSimulationInput({
    modality: 'imovel',
    creditAmount: 20_000,
    months: 200,
    useFgts: true,
  });
  assert.equal(underMin.valid, false);
  assert.equal(underMin.sanitized.creditAmount, MODALITIES.imovel.minCredit);
  assert.equal(underMin.sanitized.useFgts, true);

  const autoWithFgts = validateSimulationInput({
    modality: 'automovel',
    creditAmount: 120_000,
    months: 80,
    useFgts: true,
  });
  assert.equal(autoWithFgts.valid, true);
  assert.equal(autoWithFgts.sanitized.useFgts, false);

  const overTerm = validateSimulationInput({
    modality: 'maquinas',
    creditAmount: 500_000,
    months: 240,
  });
  assert.equal(overTerm.valid, false);
  assert.equal(overTerm.sanitized.months, MODALITIES.maquinas.maxMonths);
});

test('buildSimulationMessage includes credit, months, FGTS and state cleanly', () => {
  const msg = buildSimulationMessage({
    modality: 'imovel',
    creditAmount: 450_000,
    months: 200,
    useFgts: true,
    stateCode: 'SP',
    clientName: 'Marcelo',
  });
  assert.match(msg, /consórcio de imóvel da Ademicon/);
  assert.match(msg, /450\.000/);
  assert.match(msg, /200 meses/);
  assert.match(msg, /FGTS/);
  assert.match(msg, /São Paulo \(SP\)/);
  assert.match(msg, /Marcelo/);
});

test('COVERED_STATES contains exactly the 8 authorized regions and builds state URL', () => {
  assert.equal(COVERED_STATES.length, 8);
  const codes = COVERED_STATES.map((s) => s.code);
  assert.deepEqual(codes, ['SP', 'RJ', 'MG', 'PR', 'RS', 'GO', 'SC', 'DF']);

  const mgUrl = buildStateInquiryUrl('MG');
  assert.ok(mgUrl.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.match(decodeURIComponent(mgUrl), /Minas Gerais \(MG\)/);
});

test('formatBrlCompact formats thousands and millions cleanly in pt-BR', () => {
  assert.equal(formatBrlCompact(55_000), 'R$ 55 mil');
  assert.equal(formatBrlCompact(1_000_000), 'R$ 1 mi');
  assert.equal(formatBrlCompact(1_500_000), 'R$ 1,5 mi');
  assert.equal(formatBrlCompact(10_000_000), 'R$ 10 mi');
});
