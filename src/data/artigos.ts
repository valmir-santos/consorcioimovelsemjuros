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
];

export function isPublished(
  post: Pick<ArtigoAgendado, 'date'>,
  now: Date = new Date(),
  showScheduled = false,
): boolean {
  if (showScheduled) return true;
  return new Date(post.date).getTime() <= now.getTime();
}
