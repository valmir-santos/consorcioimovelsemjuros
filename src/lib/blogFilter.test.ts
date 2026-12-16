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

test('filterArticlesByCategory returns pillar and cluster articles by category', () => {
  const all = filterArticlesByCategory(CLUSTER_ARTICLES, 'todos');
  assert.equal(all.length, 26);
  assert.equal(all.filter((a) => a.isPillar).length, 3);

  const imovel = filterArticlesByCategory(CLUSTER_ARTICLES, 'imovel');
  assert.equal(imovel.length, 11);

  const auto = filterArticlesByCategory(CLUSTER_ARTICLES, 'automovel');
  assert.equal(auto.length, 5);

  const maquinas = filterArticlesByCategory(CLUSTER_ARTICLES, 'maquinas');
  assert.equal(maquinas.length, 6);

  const comoFunciona = filterArticlesByCategory(CLUSTER_ARTICLES, 'como-funciona');
  assert.equal(comoFunciona.length, 4);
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
    formatArticleCountLabel(0, 'como-funciona'),
    'Nenhum artigo publicado ainda em Como Funciona',
  );
});
