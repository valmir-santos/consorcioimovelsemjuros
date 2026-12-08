import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProposalWhatsAppUrl,
  formatBrazilianPhone,
  validateProposalForm,
} from './contactForm';
import { WHATSAPP_NUMBER } from './simulator';

test('validateProposalForm rejects empty and malformed inputs', () => {
  const empty = validateProposalForm({
    name: '   ',
    phone: '',
    service: '',
    optIn: false,
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.phone);
  assert.ok(empty.errors.service);
  assert.ok(empty.errors.optIn);
  assert.equal(empty.sanitized, null);

  const shortPhone = validateProposalForm({
    name: 'Carlos Eduardo',
    phone: '119999',
    service: 'Consórcio de Imóvel',
    optIn: true,
  });
  assert.equal(shortPhone.valid, false);
  assert.ok(shortPhone.errors.phone);
});

test('validateProposalForm accepts valid 10 and 11 digit Brazilian phones and builds WhatsApp URL', () => {
  const res = validateProposalForm({
    name: 'Fernanda Costa',
    phone: '(11) 98765-4321',
    service: 'Consórcio de Máquinas Pesadas (CNPJ)',
    notes: 'Escavadeira para construtora em SP',
    optIn: true,
  });

  assert.equal(res.valid, true);
  assert.ok(res.sanitized);
  assert.equal(res.sanitized.phoneFormatted, '(11) 98765-4321');
  assert.equal(formatBrazilianPhone('1132345678'), '(11) 3234-5678');

  const url = buildProposalWhatsAppUrl(res.sanitized);
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Fernanda Costa/);
  assert.match(decoded, /telefone \(11\) 98765-4321/);
  assert.doesNotMatch(decoded, /\(\(/);
  assert.match(decoded, /Consórcio de Máquinas Pesadas \(CNPJ\)/);
  assert.match(decoded, /Escavadeira para construtora em SP/);
});
