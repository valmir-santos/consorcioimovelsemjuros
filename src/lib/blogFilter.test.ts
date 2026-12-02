import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLUSTER_ARTICLES,
  filterArticlesByCategory,
  formatArticleCountLabel,
  getCategoryMeta,
  isValidBlogCategory,
} from './blogFilter';

test('isValidBlogCategory accepts known categories and rejects arbitrary strings', () => {
  assert.equal(isValidBlogCategory('todos'), true);
  assert.equal(isValidBlogCategory('imovel'), true);
  assert.equal(isValidBlogCategory('automovel'), true);
  assert.equal(isValidBlogCategory('maquinas'), true);
  assert.equal(isValidBlogCategory('como-funciona'), true);
  assert.equal(isValidBlogCategory('investimentos'), false);
  assert.equal(isValidBlogCategory(''), false);
});

test('filterArticlesByCategory returns pillar and 3 cluster articles for todos and imovel', () => {
  const all = filterArticlesByCategory(CLUSTER_ARTICLES, 'todos');
  assert.equal(all.length, 4);
  assert.equal(all.filter((a) => a.isPillar).length, 1);

  const imovel = filterArticlesByCategory(CLUSTER_ARTICLES, 'imovel');
  assert.equal(imovel.length, 4);

  const auto = filterArticlesByCategory(CLUSTER_ARTICLES, 'automovel');
  assert.equal(auto.length, 0);
});

test('empty categories provide valid service page redirect metadata and accurate counts', () => {
  const autoMeta = getCategoryMeta('automovel');
  assert.equal(autoMeta.serviceUrl, '/consorcio-de-automovel/');
  assert.ok(autoMeta.emptyTitle);

  const maquinasMeta = getCategoryMeta('maquinas');
  assert.equal(maquinasMeta.serviceUrl, '/consorcio-de-maquinas-pesadas/');

  const comoMeta = getCategoryMeta('como-funciona');
  assert.equal(comoMeta.serviceUrl, '/como-funciona/');

  assert.equal(
    formatArticleCountLabel(4, 'imovel'),
    '4 artigos publicados em Imóvel',
  );
  assert.equal(
    formatArticleCountLabel(0, 'automovel'),
    'Nenhum artigo publicado ainda em Automóvel',
  );
});
