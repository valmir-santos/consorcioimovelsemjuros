export type BlogCategoryId =
  | 'todos'
  | 'imovel'
  | 'automovel'
  | 'maquinas'
  | 'como-funciona';

export interface BlogCategoryMeta {
  id: BlogCategoryId;
  label: string;
  emptyTitle?: string;
  emptyDescription?: string;
  serviceUrl?: string;
  serviceLabel?: string;
  whatsappText?: string;
}

export interface BlogArticleItem {
  slug: string;
  category: Exclude<BlogCategoryId, 'todos'>;
  isPillar: boolean;
}

export const BLOG_CATEGORIES: BlogCategoryMeta[] = [
  {
    id: 'todos',
    label: 'Todos os guias',
  },
  {
    id: 'imovel',
    label: 'Imóvel',
  },
  {
    id: 'automovel',
    label: 'Automóvel',
    emptyTitle: 'Cluster editorial de Consórcio de Automóvel em produção',
    emptyDescription:
      'Publicamos um cluster completo por vez para manter profundidade técnica. Enquanto os artigos de automóvel entram no ar, consulte nossa página completa da modalidade ou fale direto no WhatsApp.',
    serviceUrl: '/consorcio-de-automovel/',
    serviceLabel: 'Ver guia completo de Consórcio de Automóvel',
    whatsappText:
      'Olá, quero tirar dúvidas e simular consórcio de automóvel da Ademicon',
  },
  {
    id: 'maquinas',
    label: 'Máquinas Pesadas',
    emptyTitle: 'Cluster editorial de Máquinas Pesadas (PJ) em produção',
    emptyDescription:
      'Os artigos técnicos sobre renovação de frota e aquisição de linha amarela em CNPJ estão sendo revisados com as regras vigentes. Acesse a página dedicada para empresas ou solicite estudo direto.',
    serviceUrl: '/consorcio-de-maquinas-pesadas/',
    serviceLabel: 'Ver página de Consórcio de Máquinas Pesadas',
    whatsappText:
      'Olá, quero simular consórcio de máquinas pesadas para pessoa jurídica',
  },
  {
    id: 'como-funciona',
    label: 'Como Funciona',
    emptyTitle: 'Guia mestre de regras do consórcio já disponível',
    emptyDescription:
      'Reunimos todas as regras gerais de grupos, assembleias, sorteio, lances e fiscalização do Banco Central em uma página dedicada — além dos artigos aprofundados no cluster de Imóvel.',
    serviceUrl: '/como-funciona/',
    serviceLabel: 'Acessar o guia Como Funciona o Consórcio',
    whatsappText:
      'Olá, tenho uma dúvida sobre como funciona o consórcio da Ademicon',
  },
];

export const CLUSTER_ARTICLES: BlogArticleItem[] = [
  {
    slug: 'consorcio-de-imovel-como-funciona',
    category: 'imovel',
    isPillar: true,
  },
  {
    slug: 'lance-embutido-consorcio',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'nao-contemplado-consorcio',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-ou-financiamento-imovel',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-de-automovel-como-funciona',
    category: 'automovel',
    isPillar: true,
  },
  {
    slug: 'como-dar-lance-consorcio-automovel',
    category: 'automovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-de-maquinas-pesadas-cnpj',
    category: 'maquinas',
    isPillar: true,
  },
  {
    slug: 'consorcio-ou-financiamento-caminhoes-maquinas',
    category: 'maquinas',
    isPillar: false,
  },
  {
    slug: 'fgts-consorcio-imovel',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-ou-financiamento-carro',
    category: 'automovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-caminhoes-transportadoras',
    category: 'maquinas',
    isPillar: false,
  },
  {
    slug: 'taxa-administracao-fundo-reserva-consorcio',
    category: 'como-funciona',
    isPillar: false,
  },
  {
    slug: 'carta-contemplada-ou-grupo-aberto',
    category: 'como-funciona',
    isPillar: false,
  },
  {
    slug: 'consorcio-imovel-construcao-reforma',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'quitar-financiamento-com-consorcio-imovel',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'comprar-carro-seminovo-com-consorcio',
    category: 'automovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-tratores-maquinas-agricolas',
    category: 'maquinas',
    isPillar: false,
  },
  {
    slug: 'consorcio-para-comprar-terreno',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'juntar-cartas-de-credito-consorcio-imovel',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-carro-aplicativo-frota-leve',
    category: 'automovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-sala-comercial-galpao-cnpj',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'atraso-parcela-consorcio-regras',
    category: 'como-funciona',
    isPillar: false,
  },
  {
    slug: 'consorcio-escavadeira-retroescavadeira-obra',
    category: 'maquinas',
    isPillar: false,
  },
  {
    slug: 'transferencia-cota-consorcio-regras',
    category: 'como-funciona',
    isPillar: false,
  },
  {
    slug: 'consorcio-imovel-renda-aluguel',
    category: 'imovel',
    isPillar: false,
  },
  {
    slug: 'consorcio-caminhao-seminovo-regras',
    category: 'maquinas',
    isPillar: false,
  },
];

export function isValidBlogCategory(value: string): value is BlogCategoryId {
  return BLOG_CATEGORIES.some((cat) => cat.id === value);
}

export function filterArticlesByCategory<T extends { category: string }>(
  items: T[],
  category: BlogCategoryId,
): T[] {
  if (category === 'todos') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function getCategoryMeta(category: BlogCategoryId): BlogCategoryMeta {
  return (
    BLOG_CATEGORIES.find((cat) => cat.id === category) ?? BLOG_CATEGORIES[0]
  );
}

export function formatArticleCountLabel(count: number, category: BlogCategoryId): string {
  const meta = getCategoryMeta(category);
  if (count === 0) {
    return `Nenhum artigo publicado ainda em ${meta.label}`;
  }
  if (count === 1) {
    return category === 'todos'
      ? '1 artigo publicado'
      : `1 artigo publicado em ${meta.label}`;
  }
  return category === 'todos'
    ? `${count} artigos publicados no Cluster Imóvel`
    : `${count} artigos publicados em ${meta.label}`;
}
