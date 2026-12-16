import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const ARTIGOS_PATH = path.join(ROOT, 'src', 'data', 'artigos.ts');

if (!fs.existsSync(DIST_DIR) || !fs.existsSync(ARTIGOS_PATH)) {
  process.exit(0);
}

const rawArtigos = fs.readFileSync(ARTIGOS_PATH, 'utf8');
const entries = [
  ...rawArtigos.matchAll(/slug:\s*'([^']+)',\s*[\r\n]+\s*date:\s*'([^']+)'/g),
].map((m) => ({ slug: m[1], date: m[2] }));

const SHOW_SCHEDULED = process.env.VERCEL_ENV === 'preview';
const now = Date.now();
const futureSlugs = entries
  .filter((e) => !SHOW_SCHEDULED && new Date(e.date).getTime() > now)
  .map((e) => e.slug);

const blogIndexPath = path.join(DIST_DIR, 'blog', 'index.html');
if (SHOW_SCHEDULED && fs.existsSync(blogIndexPath)) {
  let blogHtml = fs.readFileSync(blogIndexPath, 'utf8');
  blogHtml = blogHtml.replace(
    '</head>',
    '<script>window.__SHOW_SCHEDULED__=true;</script></head>',
  );
  fs.writeFileSync(blogIndexPath, blogHtml, 'utf8');
  console.log('Preview build: window.__SHOW_SCHEDULED__=true enabled (all scheduled posts visible).');
  process.exit(0);
}

if (futureSlugs.length === 0) {
  console.log('Production build: all scheduled articles are already published.');
  process.exit(0);
}

// 1. Remove future article directories from dist/blog/
for (const slug of futureSlugs) {
  const dir = path.join(DIST_DIR, 'blog', slug);
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`Production build: excluded scheduled post /blog/${slug}/`);
  }
}

// 2. Remove future URLs from dist/sitemap.xml
const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  let sitemap = fs.readFileSync(sitemapPath, 'utf8');
  for (const slug of futureSlugs) {
    const escaped = slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    sitemap = sitemap.replace(
      new RegExp(`\\s*<url>\\s*<loc>[^<]*\\/blog\\/${escaped}\\/<\\/loc>[\\s\\S]*?<\\/url>`, 'g'),
      '',
    );
  }
  fs.writeFileSync(sitemapPath, sitemap, 'utf8');
}

// 3. Hide future article cards from dist/blog/index.html
if (fs.existsSync(blogIndexPath)) {
  let blogHtml = fs.readFileSync(blogIndexPath, 'utf8');
  for (const slug of futureSlugs) {
    const escaped = slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    blogHtml = blogHtml.replace(
      new RegExp(`<article[^>]*data-blog-article[^>]*>[\\s\\S]*?\\/blog\\/${escaped}\\/[\\s\\S]*?<\\/article>`, 'g'),
      '',
    );
  }
  fs.writeFileSync(blogIndexPath, blogHtml, 'utf8');
}
