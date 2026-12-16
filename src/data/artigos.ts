export interface ArtigoAgendado {
  slug: string;
  date: string;
  category: 'imovel' | 'automovel' | 'maquinas' | 'como-funciona';
  isPillar?: boolean;
}

export const ARTIGOS: ArtigoAgendado[] = [
  {
    slug: 'consorcio-de-imovel-como-funciona',
    date: '2026-12-01T06:00:00-03:00',
    category: 'imovel',
    isPillar: true,
  },
  {
    slug: 'lance-embutido-consorcio',
    date: '2026-12-01T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'nao-contemplado-consorcio',
    date: '2026-12-01T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'consorcio-ou-financiamento-imovel',
    date: '2026-12-01T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'consorcio-de-automovel-como-funciona',
    date: '2026-12-03T06:00:00-03:00',
    category: 'automovel',
    isPillar: true,
  },
  {
    slug: 'como-dar-lance-consorcio-automovel',
    date: '2026-12-03T06:00:00-03:00',
    category: 'automovel',
  },
  {
    slug: 'consorcio-de-maquinas-pesadas-cnpj',
    date: '2026-12-03T06:00:00-03:00',
    category: 'maquinas',
    isPillar: true,
  },
  {
    slug: 'consorcio-ou-financiamento-caminhoes-maquinas',
    date: '2026-12-03T06:00:00-03:00',
    category: 'maquinas',
  },
  {
    slug: 'fgts-consorcio-imovel',
    date: '2026-12-07T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'consorcio-ou-financiamento-carro',
    date: '2026-12-07T06:00:00-03:00',
    category: 'automovel',
  },
  {
    slug: 'consorcio-caminhoes-transportadoras',
    date: '2026-12-07T06:00:00-03:00',
    category: 'maquinas',
  },
  {
    slug: 'taxa-administracao-fundo-reserva-consorcio',
    date: '2026-12-07T06:00:00-03:00',
    category: 'como-funciona',
  },
  {
    slug: 'carta-contemplada-ou-grupo-aberto',
    date: '2026-12-07T06:00:00-03:00',
    category: 'como-funciona',
  },
  {
    slug: 'consorcio-imovel-construcao-reforma',
    date: '2026-12-16T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'quitar-financiamento-com-consorcio-imovel',
    date: '2026-12-18T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'comprar-carro-seminovo-com-consorcio',
    date: '2026-12-22T06:00:00-03:00',
    category: 'automovel',
  },
  {
    slug: 'consorcio-tratores-maquinas-agricolas',
    date: '2026-12-25T06:00:00-03:00',
    category: 'maquinas',
  },
  {
    slug: 'consorcio-para-comprar-terreno',
    date: '2027-01-01T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'juntar-cartas-de-credito-consorcio-imovel',
    date: '2027-01-05T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'consorcio-carro-aplicativo-frota-leve',
    date: '2027-01-08T06:00:00-03:00',
    category: 'automovel',
  },
  {
    slug: 'consorcio-sala-comercial-galpao-cnpj',
    date: '2027-01-12T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'atraso-parcela-consorcio-regras',
    date: '2027-01-15T06:00:00-03:00',
    category: 'como-funciona',
  },
  {
    slug: 'consorcio-escavadeira-retroescavadeira-obra',
    date: '2027-01-19T06:00:00-03:00',
    category: 'maquinas',
  },
  {
    slug: 'transferencia-cota-consorcio-regras',
    date: '2027-01-22T06:00:00-03:00',
    category: 'como-funciona',
  },
  {
    slug: 'consorcio-imovel-renda-aluguel',
    date: '2027-01-26T06:00:00-03:00',
    category: 'imovel',
  },
  {
    slug: 'consorcio-caminhao-seminovo-regras',
    date: '2027-01-29T06:00:00-03:00',
    category: 'maquinas',
  },
];

export function isPublished(
  post: Pick<ArtigoAgendado, 'date'>,
  now: Date = new Date(),
  showScheduled = false,
): boolean {
  if (showScheduled) return true;
  return new Date(post.date).getTime() <= now.getTime();
}
