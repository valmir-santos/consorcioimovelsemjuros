import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const ALL_PAGES = [
  'index.html',
  'consorcio-de-imovel/index.html',
  'consorcio-de-automovel/index.html',
  'consorcio-de-maquinas-pesadas/index.html',
  'como-funciona/index.html',
  'simulador/index.html',
  'sobre/index.html',
  'solicite-uma-proposta/index.html',
  'blog/index.html',
  'blog/consorcio-de-imovel-como-funciona/index.html',
  'blog/lance-embutido-consorcio/index.html',
  'blog/nao-contemplado-consorcio/index.html',
  'blog/consorcio-ou-financiamento-imovel/index.html',
  'blog/consorcio-de-automovel-como-funciona/index.html',
  'blog/como-dar-lance-consorcio-automovel/index.html',
  'blog/consorcio-de-maquinas-pesadas-cnpj/index.html',
  'blog/consorcio-ou-financiamento-caminhoes-maquinas/index.html',
  'blog/fgts-consorcio-imovel/index.html',
  'blog/consorcio-ou-financiamento-carro/index.html',
  'blog/consorcio-caminhoes-transportadoras/index.html',
  'blog/taxa-administracao-fundo-reserva-consorcio/index.html',
  'blog/carta-contemplada-ou-grupo-aberto/index.html',
  'blog/consorcio-imovel-construcao-reforma/index.html',
  'blog/quitar-financiamento-com-consorcio-imovel/index.html',
  'blog/comprar-carro-seminovo-com-consorcio/index.html',
  'blog/consorcio-tratores-maquinas-agricolas/index.html',
  'blog/consorcio-para-comprar-terreno/index.html',
  'blog/juntar-cartas-de-credito-consorcio-imovel/index.html',
  'blog/consorcio-carro-aplicativo-frota-leve/index.html',
  'blog/consorcio-sala-comercial-galpao-cnpj/index.html',
  'blog/atraso-parcela-consorcio-regras/index.html',
  'blog/consorcio-escavadeira-retroescavadeira-obra/index.html',
  'blog/transferencia-cota-consorcio-regras/index.html',
  'blog/consorcio-imovel-renda-aluguel/index.html',
  'blog/consorcio-caminhao-seminovo-regras/index.html',
  'politica-de-privacidade/index.html',
  'termos-de-uso/index.html',
];

const BLOG_ARTICLES = [
  'blog/consorcio-de-imovel-como-funciona/index.html',
  'blog/lance-embutido-consorcio/index.html',
  'blog/nao-contemplado-consorcio/index.html',
  'blog/consorcio-ou-financiamento-imovel/index.html',
  'blog/consorcio-de-automovel-como-funciona/index.html',
  'blog/como-dar-lance-consorcio-automovel/index.html',
  'blog/consorcio-de-maquinas-pesadas-cnpj/index.html',
  'blog/consorcio-ou-financiamento-caminhoes-maquinas/index.html',
  'blog/fgts-consorcio-imovel/index.html',
  'blog/consorcio-ou-financiamento-carro/index.html',
  'blog/consorcio-caminhoes-transportadoras/index.html',
  'blog/taxa-administracao-fundo-reserva-consorcio/index.html',
  'blog/carta-contemplada-ou-grupo-aberto/index.html',
  'blog/consorcio-imovel-construcao-reforma/index.html',
  'blog/quitar-financiamento-com-consorcio-imovel/index.html',
  'blog/comprar-carro-seminovo-com-consorcio/index.html',
  'blog/consorcio-tratores-maquinas-agricolas/index.html',
  'blog/consorcio-para-comprar-terreno/index.html',
  'blog/juntar-cartas-de-credito-consorcio-imovel/index.html',
  'blog/consorcio-carro-aplicativo-frota-leve/index.html',
  'blog/consorcio-sala-comercial-galpao-cnpj/index.html',
  'blog/atraso-parcela-consorcio-regras/index.html',
  'blog/consorcio-escavadeira-retroescavadeira-obra/index.html',
  'blog/transferencia-cota-consorcio-regras/index.html',
  'blog/consorcio-imovel-renda-aluguel/index.html',
  'blog/consorcio-caminhao-seminovo-regras/index.html',
];

const FAQ_PAGES = [
  'consorcio-de-imovel/index.html',
  'consorcio-de-automovel/index.html',
  'consorcio-de-maquinas-pesadas/index.html',
  'como-funciona/index.html',
];

function extractJsonLd(html: string): Record<string, unknown>[] {
  const matches = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ];
  return matches.map((m) => JSON.parse(m[1]) as Record<string, unknown>);
}

test('Checklist 1 & 2: Every page has exact LocalBusiness+FinancialService and separate Organization JSON-LD', () => {
  for (const rel of ALL_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const schemas = extractJsonLd(html);

    const lb = schemas.find(
      (s) =>
        Array.isArray(s['@type']) &&
        s['@type'].includes('LocalBusiness') &&
        s['@type'].includes('FinancialService'),
    );
    assert.ok(lb, `${rel} missing LocalBusiness + FinancialService JSON-LD`);
    assert.equal(lb.name, 'Consórcio Imóvel Sem Juros', `${rel} name mismatch`);
    assert.equal(lb.telephone, '+55-11-99193-7930', `${rel} phone mismatch`);

    const addr = lb.address as Record<string, string>;
    assert.equal(addr.streetAddress, 'Rua Monte Serrat, 295');
    assert.equal(addr.addressLocality, 'São Paulo');
    assert.equal(addr.addressRegion, 'SP');
    assert.equal(addr.postalCode, '03312-000');
    assert.equal(addr.addressCountry, 'BR');

    const geo = lb.geo as Record<string, number>;
    assert.equal(geo.latitude, -23.541);
    assert.equal(geo.longitude, -46.6032);

    const areas = lb.areaServed as Array<{ '@type': string; name: string }>;
    assert.equal(areas.length, 8, `${rel} areaServed must have 8 State objects`);
    assert.ok(areas.every((a) => a['@type'] === 'State'));

    assert.ok(
      Array.isArray(lb.openingHoursSpecification),
      `${rel} missing openingHoursSpecification`,
    );

    const org = schemas.find((s) => s['@type'] === 'Organization');
    assert.ok(org, `${rel} missing separate Organization JSON-LD`);
    assert.equal(org.name, 'Consórcio Imóvel Sem Juros');
    assert.equal(org.logo, 'https://consorcioimovelsemjuros.com.br/logo.png');
    assert.deepEqual(org.sameAs, [
      'https://www.instagram.com/consorcionacionalvip',
      'https://web.facebook.com/consorcionacionalvip',
    ]);
  }
});

test('Checklist 3, 4, 5, 6: Service, FAQPage, BreadcrumbList, and Article schemas are complete', () => {
  // 3 Service schemas on index.html
  const homeSchemas = extractJsonLd(
    fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'),
  );
  const homeServices = homeSchemas.filter((s) => s['@type'] === 'Service');
  assert.equal(homeServices.length, 3, 'Home must declare all 3 Service schemas');
  assert.deepEqual(
    homeServices.map((s) => s.name),
    [
      'Consórcio de Imóvel',
      'Consórcio de Automóvel',
      'Consórcio de Máquinas Pesadas',
    ],
  );

  // FAQPage on all FAQ pages
  for (const rel of FAQ_PAGES) {
    const schemas = extractJsonLd(
      fs.readFileSync(path.join(ROOT, rel), 'utf8'),
    );
    const faq = schemas.find((s) => s['@type'] === 'FAQPage');
    assert.ok(faq, `${rel} missing FAQPage JSON-LD`);
    assert.ok(
      Array.isArray(faq.mainEntity) && faq.mainEntity.length >= 4,
      `${rel} FAQPage must have at least 4 questions`,
    );
  }

  // BreadcrumbList on all internal pages
  for (const rel of ALL_PAGES.filter((p) => p !== 'index.html')) {
    const schemas = extractJsonLd(
      fs.readFileSync(path.join(ROOT, rel), 'utf8'),
    );
    const bc = schemas.find((s) => s['@type'] === 'BreadcrumbList');
    assert.ok(bc, `${rel} missing BreadcrumbList JSON-LD`);
  }

  // Article on all blog posts
  for (const rel of BLOG_ARTICLES) {
    const schemas = extractJsonLd(
      fs.readFileSync(path.join(ROOT, rel), 'utf8'),
    );
    const article = schemas.find((s) => s['@type'] === 'Article');
    assert.ok(article, `${rel} missing Article JSON-LD`);
    assert.ok(article.headline);
    assert.ok(article.datePublished);
    assert.ok(article.dateModified);
    assert.ok(article.url, `${rel} Article missing url`);
    assert.ok(article.image);
  }
});

test('Checklist 7, 8, 9, 10, 14, 15: Canonicals, unique meta descriptions, unique H1s, clean anchors, Google follow, exact NAP', () => {
  const seenDescs = new Set<string>();
  const seenH1s = new Set<string>();

  for (const rel of ALL_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const expectedPath = rel === 'index.html' ? '/' : `/${rel.replace('index.html', '')}`;
    const expectedCanonical = `https://consorcioimovelsemjuros.com.br${expectedPath}`;

    const canonical = html.match(
      /<link[\s\S]*?rel="canonical"[\s\S]*?href="([^"]+)"/,
    )?.[1];
    assert.equal(canonical, expectedCanonical, `${rel} canonical mismatch`);

    const desc = html.match(
      /<meta[\s\S]*?name="description"[\s\S]*?content="([^"]+)"/,
    )?.[1];
    assert.ok(desc && desc.length >= 60, `${rel} meta description missing or too short`);
    assert.equal(seenDescs.has(desc), false, `${rel} duplicate meta description`);
    seenDescs.add(desc);

    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) =>
      m[1].replace(/\s+/g, ' ').trim(),
    );
    assert.equal(h1s.length, 1, `${rel} must have exactly 1 H1`);
    assert.equal(seenH1s.has(h1s[0]), false, `${rel} duplicate H1`);
    seenH1s.add(h1s[0]);

    assert.equal(
      /clique aqui|saiba mais|leia mais|veja aqui/i.test(html),
      false,
      `${rel} contains forbidden generic anchor text`,
    );

    assert.ok(
      html.includes('Adicione como fonte preferencial no Google'),
      `${rel} missing Google Preferred Source button`,
    );

    assert.ok(
      html.includes(
        'Rua Monte Serrat, 295 - Tatuapé, São Paulo - SP, 03312-000',
      ),
      `${rel} missing exact NAP address`,
    );
    assert.ok(html.includes('(11) 99193-7930'), `${rel} missing exact NAP phone`);
    assert.ok(
      html.includes('Consórcio Imóvel Sem Juros'),
      `${rel} missing exact NAP name`,
    );
    assert.ok(
      html.includes('href="/politica-de-privacidade/"') &&
        html.includes('href="/termos-de-uso/"') &&
        html.includes('href="/simulador/"'),
      `${rel} missing footer/nav links to prevent orphan pages`,
    );
  }
});

test('Checklist 12 & 13: robots.txt and sitemap.xml are compliant', () => {
  const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Disallow:\s*\/wp-admin\//);
  assert.match(robots, /Allow:\s*\/wp-admin\/admin-ajax\.php/);
  assert.match(
    robots,
    /Sitemap:\s*https:\/\/consorcioimovelsemjuros\.com\.br\/sitemap\.xml/,
  );

  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('/consorcio-de-imovel/'));
  assert.ok(sitemap.includes('/consorcio-de-automovel/'));
  assert.ok(sitemap.includes('/consorcio-de-maquinas-pesadas/'));
  assert.ok(sitemap.includes('/como-funciona/'));
  assert.ok(sitemap.includes('/simulador/'));
  assert.ok(sitemap.includes('/blog/consorcio-de-imovel-como-funciona/'));
  assert.ok(sitemap.includes('/blog/lance-embutido-consorcio/'));
  assert.ok(sitemap.includes('/blog/nao-contemplado-consorcio/'));
  assert.ok(sitemap.includes('/blog/consorcio-ou-financiamento-imovel/'));
  assert.equal(sitemap.includes('/politica-de-privacidade/'), false);
  assert.equal(sitemap.includes('/termos-de-uso/'), false);
});

test('Pre-launch contacts, hours, indexability, and unverified claim audit', () => {
  const LEGAL_ONLY = new Set([
    'politica-de-privacidade/index.html',
    'termos-de-uso/index.html',
  ]);

  for (const rel of ALL_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const schemas = extractJsonLd(html);
    const lb = schemas.find(
      (s) =>
        Array.isArray(s['@type']) &&
        s['@type'].includes('LocalBusiness') &&
        s['@type'].includes('FinancialService'),
    );
    assert.ok(lb, `${rel} missing LocalBusiness`);
    assert.equal(
      lb.email,
      'comercial@sismailing.com.br',
      `${rel} LocalBusiness JSON-LD missing real email`,
    );

    const hours = lb.openingHoursSpecification as Array<Record<string, unknown>>;
    assert.equal(hours[0].opens, '09:00', `${rel} opens must be 09:00`);
    assert.equal(hours[0].closes, '18:00', `${rel} closes must be 18:00`);

    assert.ok(
      html.includes('mailto:comercial@sismailing.com.br'),
      `${rel} missing clickable commercial email`,
    );
    assert.ok(
      html.includes('09h às 18h'),
      `${rel} missing real operating hours`,
    );
    assert.equal(
      /40\+\s*anos|mais de 40 anos/i.test(html),
      false,
      `${rel} contains unverified 40+ anos claim`,
    );

    if (!LEGAL_ONLY.has(rel)) {
      assert.equal(
        /noindex/i.test(html),
        false,
        `${rel} indexable page must NOT contain noindex`,
      );
    }
  }
});

