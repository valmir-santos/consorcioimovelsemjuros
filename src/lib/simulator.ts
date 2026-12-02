export type ModalityId = 'imovel' | 'automovel' | 'maquinas';

export interface ModalityConfig {
  id: ModalityId;
  label: string;
  whatsappTitle: string;
  minCredit: number;
  maxCredit: number;
  defaultCredit: number;
  stepCredit: number;
  minMonths: number;
  maxMonths: number;
  defaultMonths: number;
  stepMonths: number;
  supportsFgts: boolean;
  presets: number[];
  termNote: string;
}

export interface SimulationInput {
  modality: ModalityId;
  creditAmount: number;
  months: number;
  useFgts?: boolean;
  clientName?: string;
  stateCode?: string;
}

export interface SimulationValidationResult {
  valid: boolean;
  errors: string[];
  sanitized: SimulationInput;
}

export interface CoveredState {
  code: 'SP' | 'RJ' | 'MG' | 'PR' | 'RS' | 'GO' | 'SC' | 'DF';
  name: string;
  serviceMode: string;
  detail: string;
}

export const WHATSAPP_NUMBER = '5511991937930';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá, gostaria de uma simulação de consórcio';

export const MODALITIES: Record<ModalityId, ModalityConfig> = {
  imovel: {
    id: 'imovel',
    label: 'Imóvel',
    whatsappTitle: 'consórcio de imóvel da Ademicon',
    minCredit: 55_000,
    maxCredit: 10_000_000,
    defaultCredit: 350_000,
    stepCredit: 5_000,
    minMonths: 60,
    maxMonths: 200,
    defaultMonths: 200,
    stepMonths: 10,
    supportsFgts: true,
    presets: [150_000, 350_000, 600_000, 1_000_000],
    termNote: 'Prazo de até 200 meses na Ademicon, com possibilidade de uso do FGTS no lance.',
  },
  automovel: {
    id: 'automovel',
    label: 'Automóvel',
    whatsappTitle: 'consórcio de automóvel da Ademicon',
    minCredit: 40_000,
    maxCredit: 500_000,
    defaultCredit: 100_000,
    stepCredit: 5_000,
    minMonths: 36,
    maxMonths: 100,
    defaultMonths: 80,
    stepMonths: 4,
    supportsFgts: false,
    presets: [60_000, 100_000, 150_000, 250_000],
    termNote: 'Sem entrada obrigatória e contemplação por sorteio mensal ou oferta de lance.',
  },
  maquinas: {
    id: 'maquinas',
    label: 'Máquinas Pesadas (PJ)',
    whatsappTitle: 'consórcio de máquinas pesadas (CNPJ) da Ademicon',
    minCredit: 150_000,
    maxCredit: 3_000_000,
    defaultCredit: 500_000,
    stepCredit: 25_000,
    minMonths: 48,
    maxMonths: 120,
    defaultMonths: 100,
    stepMonths: 6,
    supportsFgts: false,
    presets: [300_000, 500_000, 900_000, 1_500_000],
    termNote: 'Crédito em nome da empresa (CNPJ) para construtoras, transportadoras e agronegócio.',
  },
};

export const COVERED_STATES: CoveredState[] = [
  {
    code: 'SP',
    name: 'São Paulo',
    serviceMode: 'Presencial no Belenzinho e online',
    detail:
      'Sede na Rua Irmã Carolina, 135 (Belenzinho). Atendimento consultivo presencial na capital, Grande São Paulo e interior.',
  },
  {
    code: 'RJ',
    name: 'Rio de Janeiro',
    serviceMode: 'Consultoria dedicada online',
    detail:
      'Simulação, envio de tabela oficial de grupos da Ademicon e acompanhamento das assembleias pelo WhatsApp e videoconferência.',
  },
  {
    code: 'MG',
    name: 'Minas Gerais',
    serviceMode: 'Consultoria dedicada online',
    detail:
      'Atendimento direto para imóvel, automóvel e renovação de frota pesada em Belo Horizonte e no interior mineiro.',
  },
  {
    code: 'PR',
    name: 'Paraná',
    serviceMode: 'Consultoria dedicada online',
    detail:
      'Suporte completo na escolha do grupo Ademicon para pessoa física, construtoras e agronegócio paranaense.',
  },
  {
    code: 'RS',
    name: 'Rio Grande do Sul',
    serviceMode: 'Consultoria dedicada online',
    detail:
      'Comparação franca entre consórcio e financiamento com acompanhamento individual do contrato até a contemplação.',
  },
  {
    code: 'GO',
    name: 'Goiás',
    serviceMode: 'Consultoria dedicada online',
    detail:
      'Cartas de crédito para imóveis e máquinas agrícolas ou pesadas com planejamento de lance junto ao consultor.',
  },
  {
    code: 'SC',
    name: 'Santa Catarina',
    serviceMode: 'Consultoria dedicada online',
    detail:
      'Atendimento direto para aquisição de imóvel, automóvel ou frota empresarial em todo o estado catarinense.',
  },
  {
    code: 'DF',
    name: 'Distrito Federal',
    serviceMode: 'Consultoria dedicada online',
    detail:
      'Simulação personalizada de grupos abertos na Ademicon com envio de demonstrativo pelo WhatsApp.',
  },
];

export function formatBrl(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(Math.round(safe));
}

export function formatBrlWithCents(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function formatBrlCompact(value: number): string {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    const formatted = Number.isInteger(millions)
      ? String(millions)
      : millions.toFixed(1).replace('.', ',');
    return `R$ ${formatted} mi`;
  }
  if (value >= 1_000) {
    return `R$ ${Math.round(value / 1_000)} mil`;
  }
  return formatBrl(value);
}

/**
 * Calculates the pure interest-free principal quota (fundo comum base) without
 * inventing administration fee percentages. Exact Ademicon group fees are
 * confirmed in the official table sent by the consultant.
 */
export function calculateReferenceBaseInstallment(
  creditAmount: number,
  months: number,
): number {
  if (!Number.isFinite(creditAmount) || creditAmount <= 0) {
    return 0;
  }
  if (!Number.isFinite(months) || months <= 0) {
    return 0;
  }
  return Math.round((creditAmount / months) * 100) / 100;
}

export function validateSimulationInput(
  input: SimulationInput,
): SimulationValidationResult {
  const config = MODALITIES[input.modality];
  const errors: string[] = [];

  if (!config) {
    return {
      valid: false,
      errors: ['Modalidade de consórcio inválida.'],
      sanitized: {
        modality: 'imovel',
        creditAmount: MODALITIES.imovel.defaultCredit,
        months: MODALITIES.imovel.defaultMonths,
        useFgts: false,
      },
    };
  }

  let creditAmount = Number(input.creditAmount);
  if (!Number.isFinite(creditAmount)) {
    errors.push('Informe um valor de crédito válido.');
    creditAmount = config.defaultCredit;
  } else if (creditAmount < config.minCredit) {
    errors.push(
      `O valor mínimo para ${config.label} é ${formatBrl(config.minCredit)}.`,
    );
    creditAmount = config.minCredit;
  } else if (creditAmount > config.maxCredit) {
    errors.push(
      `O valor máximo para ${config.label} é ${formatBrl(config.maxCredit)}.`,
    );
    creditAmount = config.maxCredit;
  }

  let months = Math.round(Number(input.months));
  if (!Number.isFinite(months)) {
    errors.push('Informe um prazo em meses válido.');
    months = config.defaultMonths;
  } else if (months < config.minMonths) {
    errors.push(`O prazo mínimo é de ${config.minMonths} meses.`);
    months = config.minMonths;
  } else if (months > config.maxMonths) {
    errors.push(`O prazo máximo é de ${config.maxMonths} meses.`);
    months = config.maxMonths;
  }

  const trimmedName = input.clientName?.trim();
  const validState = COVERED_STATES.find((s) => s.code === input.stateCode);

  return {
    valid: errors.length === 0,
    errors,
    sanitized: {
      modality: config.id,
      creditAmount,
      months,
      useFgts: config.supportsFgts ? Boolean(input.useFgts) : false,
      clientName: trimmedName || undefined,
      stateCode: validState?.code,
    },
  };
}

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildSimulationMessage(input: SimulationInput): string {
  const { sanitized } = validateSimulationInput(input);
  const config = MODALITIES[sanitized.modality];
  const parts: string[] = [
    `Olá, gostaria de uma simulação de ${config.whatsappTitle}.`,
    `Crédito desejado: ${formatBrl(sanitized.creditAmount)} em até ${sanitized.months} meses.`,
  ];

  if (sanitized.useFgts && config.supportsFgts) {
    parts.push('Tenho interesse em avaliar o uso do FGTS para lance.');
  }

  if (sanitized.stateCode) {
    const state = COVERED_STATES.find((s) => s.code === sanitized.stateCode);
    if (state) {
      parts.push(`Estado: ${state.name} (${state.code}).`);
    }
  }

  if (sanitized.clientName) {
    parts.push(`Nome: ${sanitized.clientName}.`);
  }

  return parts.join(' ');
}

export function buildStateInquiryUrl(stateCode: CoveredState['code']): string {
  const state = COVERED_STATES.find((s) => s.code === stateCode);
  if (!state) {
    return buildWhatsAppUrl();
  }
  return buildWhatsAppUrl(
    `Olá, estou em ${state.name} (${state.code}) e gostaria de uma simulação de consórcio da Ademicon.`,
  );
}
