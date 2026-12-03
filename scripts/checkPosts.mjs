import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'blog');

const postDirs = fs
  .readdirSync(BLOG_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.join('blog', d.name, 'index.html'))
  .filter((rel) => fs.existsSync(path.join(ROOT, rel)));

let errors = 0;

function fail(rel, msg) {
  console.error(`FAIL [${rel}]: ${msg}`);
  errors++;
}

for (const rel of postDirs) {
  const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');

  if (/noindex/i.test(html)) {
    fail(rel, 'Contains noindex directive');
  }
  if (!/<article\b/i.test(html)) {
    fail(rel, 'Missing <article> container');
  }
  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) {
    fail(rel, `Expected 1 <h1>, found ${h1Count}`);
  }
  if (!/<time[^>]+datetime="\d{4}-\d{2}-\d{2}"/i.test(html)) {
    fail(rel, 'Missing <time datetime="YYYY-MM-DD">');
  }
  if (!/aria-current="page"/i.test(html)) {
    fail(rel, 'Missing breadcrumb aria-current="page"');
  }
  if (!/<aside\b/i.test(html)) {
    fail(rel, 'Missing <aside> sidebar');
  }
  if (!/aria-expanded="false"/i.test(html) || !/\bhidden\b/i.test(html)) {
    fail(rel, 'Missing collapsible FAQ block (aria-expanded + hidden)');
  }
  if (/clique aqui|saiba mais|leia mais|veja aqui/i.test(html)) {
    fail(rel, 'Contains forbidden generic anchor text');
  }

  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (m) => JSON.parse(m[1]),
  );
  for (const requiredType of ['Article', 'BreadcrumbList', 'FAQPage']) {
    if (!schemas.some((s) => s['@type'] === requiredType)) {
      fail(rel, `Missing ${requiredType} JSON-LD`);
    }
  }
}

if (errors > 0) {
  console.error(`\ncheck:posts failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`check:posts passed: ${postDirs.length} blog article(s) verified with 0 errors.`);
