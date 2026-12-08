import { buildWhatsAppUrl } from './simulator';

export type ProposalService =
  | 'Consórcio de Imóvel'
  | 'Consórcio de Automóvel'
  | 'Consórcio de Máquinas Pesadas (CNPJ)';

export interface ProposalFormInput {
  name: string;
  phone: string;
  service: string;
  notes?: string;
  optIn?: boolean;
}

export interface ProposalValidationErrors {
  name?: string;
  phone?: string;
  service?: string;
  optIn?: string;
}

export interface ProposalValidationResult {
  valid: boolean;
  errors: ProposalValidationErrors;
  sanitized: {
    name: string;
    phoneDigits: string;
    phoneFormatted: string;
    service: ProposalService;
    notes: string;
  } | null;
}

export const ALLOWED_PROPOSAL_SERVICES: ProposalService[] = [
  'Consórcio de Imóvel',
  'Consórcio de Automóvel',
  'Consórcio de Máquinas Pesadas (CNPJ)',
];

export function stripPhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function formatBrazilianPhone(raw: string): string {
  const digits = stripPhoneDigits(raw);
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return raw.trim();
}

export function validateProposalForm(
  input: ProposalFormInput,
): ProposalValidationResult {
  const errors: ProposalValidationErrors = {};
  const trimmedName = input.name.trim();
  const digits = stripPhoneDigits(input.phone);

  if (trimmedName.length < 2) {
    errors.name = 'Informe seu nome completo ou como prefere ser chamado.';
  }

  if (digits.length < 10 || digits.length > 11) {
    errors.phone = 'Informe um telefone ou WhatsApp com DDD (10 ou 11 dígitos).';
  }

  const matchedService = ALLOWED_PROPOSAL_SERVICES.find(
    (s) => s === input.service,
  );
  if (!matchedService) {
    errors.service = 'Selecione a modalidade de consórcio desejada.';
  }

  if (input.optIn !== true) {
    errors.optIn = 'Marque a caixa de autorização para receber mensagens sobre sua simulação.';
  }

  if (Object.keys(errors).length > 0 || !matchedService) {
    return {
      valid: false,
      errors,
      sanitized: null,
    };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name: trimmedName,
      phoneDigits: digits,
      phoneFormatted: formatBrazilianPhone(digits),
      service: matchedService,
      notes: (input.notes ?? '').trim(),
    },
  };
}

export function buildProposalWhatsAppUrl(input: {
  name: string;
  phoneFormatted: string;
  service: ProposalService;
  notes?: string;
}): string {
  const lines = [
    `Olá, sou ${input.name}, telefone ${input.phoneFormatted}, e gostaria de uma simulação de ${input.service} pela Ademicon.`,
  ];
  if (input.notes && input.notes.trim().length > 0) {
    lines.push(`Detalhes: ${input.notes.trim()}`);
  }
  return buildWhatsAppUrl(lines.join(' '));
}
