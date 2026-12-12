#!/usr/bin/env node
/*
 * Builds the site's HTML pages from the JavaScript sources in src/.
 *
 *   src/pages/index.js     ->  index.html
 *   src/pages/<name>.js    ->  pages/<name>.html
 *   every page             ->  sitemap.xml, plus robots.txt pointing at it
 *
 * Each page file exports its title, description and a list of sections made with the
 * components in src/components/ (hero, cardGrid, faq, cta, ...). The components return plain
 * HTML, so the deployed site stays static: search engines and visitors get complete pages and
 * no JavaScript is needed to show the content.
 *
 * Paths in the sources start at the site root (/pages/contact-us.html, /images/...). They are
 * rewritten relative to each page, so the pages also work when opened from disk. Every page is
 * formatted with Prettier before it is written.
 *
 * Usage: npm run build:pages            (writes into the repository)
 *        node scripts/build.js --out DIR  (writes into DIR instead, e.g. to compare builds)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const prettier = require('prettier');
const { layout } = require('../src/components/layout');
const { resetIds } = require('../src/components/ids');
const { site } = require('../src/site');

const ROOT = path.join(__dirname, '..');
const SOURCES = path.join(ROOT, 'src', 'pages');

function outputPath(source) {
  const name = path.basename(source, '.js');
  return name === 'index' ? 'index.html' : `pages/${name}.html`;
}

// Rewrites root paths (/images/x.webp) relative to the page: images/x.webp from index.html,
// ../images/x.webp from a page in pages/.
function relativeUrls(markup, page) {
  const fromDir = path.posix.dirname(page);
  const relative = (url) => {
    const [target, hash = ''] = url.split('#');
    let rel = path.posix.relative(fromDir, target.slice(1));
    return rel + (hash ? '#' + hash : '');
  };
  return markup
    .replace(/\b(href|src|action)="(\/[^/"][^"]*)"/g, (m, name, url) => `${name}="${relative(url)}"`)
    .replace(/\bsrcset="([^"]*)"/g, (m, list) => {
      const entries = list.split(',').map((entry) => {
        const [url, ...rest] = entry.trim().split(/\s+/);
        return [url.startsWith('/') ? relative(url) : url, ...rest].join(' ');
      });
      return `srcset="${entries.join(', ')}"`;
    });
}

function generatedNote(source) {
  return `<!-- Generated from src/pages/${path.basename(source)} by scripts/build.js. Edit the source, not this file. -->`;
}

async function main() {
  const outIndex = process.argv.indexOf('--out');
  const outDir = outIndex > -1 ? path.resolve(process.argv[outIndex + 1]) : ROOT;
  const sources = fs
    .readdirSync(SOURCES)
    .filter((name) => name.endsWith('.js'))
    .sort();

  let changed = 0;
  for (const name of sources) {
    const source = path.join(SOURCES, name);
    resetIds();
    const page = { ...require(source), path: outputPath(source) };
    let markup = layout(page).replace('<html', generatedNote(source) + '\n<html');
    markup = relativeUrls(markup, page.path);

    const file = path.join(outDir, page.path);
    const options = await prettier.resolveConfig(path.join(ROOT, page.path));
    markup = await prettier.format(markup, { ...options, filepath: file });

    fs.mkdirSync(path.dirname(file), { recursive: true });
    const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    if (markup !== before) {
      fs.writeFileSync(file, markup);
      changed += 1;
    }
  }
  console.log(`build: wrote ${changed} of ${sources.length} pages`);

  writeIfChanged(path.join(outDir, 'sitemap.xml'), sitemap(sources.map(outputPath)));
  writeIfChanged(path.join(outDir, 'robots.txt'), robots());
  console.log('build: wrote sitemap.xml and robots.txt');
}

function writeIfChanged(file, text) {
  const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  if (text !== before) fs.writeFileSync(file, text);
}

// Lists every built page at its canonical address (the same addresses as the canonical tags).
function sitemap(pages) {
  const urls = pages
    .map((page) => (page === 'index.html' ? `${site.url}/` : `${site.url}/${page}`))
    .sort()
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// Keeps the duplicate distribution bundles out of search results and points crawlers at the sitemap.
function robots() {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /static-html/',
    'Disallow: /wordpress-theme/',
    '',
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ].join('\n');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
