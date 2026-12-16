import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BLOG_DIR = path.join(ROOT, 'blog');
const ARTIGOS_PATH = path.join(ROOT, 'src', 'data', 'artigos.ts');

const postDirs = fs
  .readdirSync(BLOG_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => ({ slug: d.name, rel: path.join('blog', d.name, 'index.html') }))
  .filter((item) => fs.existsSync(path.join(ROOT, item.rel)));

let errors = 0;

function fail(rel, msg) {
  console.error(`FAIL [${rel}]: ${msg}`);
  errors++;
}

// Validate src/data/artigos.ts ordering (slug: followed immediately by date: in -03:00 ISO format)
const rawArtigos = fs.readFileSync(ARTIGOS_PATH, 'utf8');
const scheduleEntries = [
  ...rawArtigos.matchAll(/slug:\s*'([^']+)',\s*[\r\n]+\s*date:\s*'([^']+)'/g),
].map((m) => ({ slug: m[1], date: m[2] }));

const scheduleMap = new Map();
for (const entry of scheduleEntries) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}-03:00$/.test(entry.date)) {
    fail('src/data/artigos.ts', `Invalid ISO-8601 -03:00 date for ${entry.slug}: ${entry.date}`);
  }
  scheduleMap.set(entry.slug, new Date(entry.date).getTime());
}

for (const { slug, rel } of postDirs) {
  if (!scheduleMap.has(slug)) {
    fail('src/data/artigos.ts', `Missing schedule entry (slug: '${slug}' followed by date:)`);
  }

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

  // Ensure no link points to a blog post with a strictly later scheduled date
  const currentTs = scheduleMap.get(slug);
  if (currentTs) {
    const linkedSlugs = [...html.matchAll(/href="\/blog\/([a-z0-9-]+)\/"/gi)].map((m) => m[1]);
    for (const targetSlug of linkedSlugs) {
      const targetTs = scheduleMap.get(targetSlug);
      if (targetTs && targetTs > currentTs) {
        fail(rel, `Links to future-scheduled post /blog/${targetSlug}/`);
      }
    }
  }
}

if (errors > 0) {
  console.error(`\ncheck:posts failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`check:posts passed: ${postDirs.length} blog article(s) verified with 0 errors.`);
