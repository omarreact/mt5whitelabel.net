#!/usr/bin/env node
/*
 * Generates both distribution bundles from src/:
 *   1. wordpress-theme/mt5wl/  (WordPress FSE block theme: patterns + assets)
 *   2. static-html/            (Self-contained static HTML bundle for direct hosting / Vercel)
 *
 * Usage: node scripts/build-bundles.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { header } = require('../src/components/header');
const { footer } = require('../src/components/footer');
const { resetIds } = require('../src/components/ids');
const { html } = require('../src/components/html');

const ROOT = path.join(__dirname, '..');
const SRC_PAGES = path.join(ROOT, 'src', 'pages');
const WP_DIR = path.join(ROOT, 'wordpress-theme', 'mt5wl');
const STATIC_DIR = path.join(ROOT, 'static-html');

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function wpAssetUrl(relPath) {
  return `<?php echo esc_url( get_theme_file_uri( 'assets/${relPath}' ) ); ?>`;
}

function wpPageUrl(url) {
  const [pathname, hash = ''] = url.split('#');
  let wpPath = '/';
  if (pathname !== '/' && pathname !== '/index.html') {
    const match = pathname.match(/^\/pages\/(.+)\.html$/);
    wpPath = match ? `/${match[1]}/` : pathname;
  }
  const suffix = hash ? `#${hash}` : '';
  return `<?php echo esc_url( home_url( '${wpPath}${suffix}' ) ); ?>`;
}

function rewriteForWp(markup) {
  return markup
    .replace(/\bsrc="\/(images\/[^"]+)"/g, (m, rel) => `src="${wpAssetUrl(rel)}"`)
    .replace(/\bsrcset="([^"]+)"/g, (m, list) => {
      const entries = list.split(',').map((entry) => {
        const [url, ...rest] = entry.trim().split(/\s+/);
        const rewritten = url.startsWith('/images/') ? wpAssetUrl(url.slice(1)) : url;
        return [rewritten, ...rest].join(' ');
      });
      return `srcset="${entries.join(', ')}"`;
    })
    .replace(/\b(href|action)="(\/[^"]*)"/g, (m, attrName, url) => {
      if (url.startsWith('/images/')) {
        return `${attrName}="${wpAssetUrl(url.slice(1))}"`;
      }
      return `${attrName}="${wpPageUrl(url)}"`;
    });
}

function cleanPhpHeaderText(text) {
  return String(text || '')
    .replace(/\*\//g, '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function writePattern(fileName, meta, markup) {
  const headerLines = ['<?php', '/**', ` * Title: ${cleanPhpHeaderText(meta.title)}`, ` * Slug: ${meta.slug}`];
  if (meta.categories) headerLines.push(` * Categories: ${meta.categories}`);
  if (meta.blockTypes) headerLines.push(` * Block Types: ${meta.blockTypes}`);
  if (meta.templateTypes) headerLines.push(` * Template Types: ${meta.templateTypes}`);
  if (meta.inserter === false) headerLines.push(' * Inserter: no');
  if (meta.description) headerLines.push(` * Description: ${cleanPhpHeaderText(meta.description)}`);
  headerLines.push(' */', '?>');

  const content = `${headerLines.join('\n')}\n<!-- wp:html -->\n${markup.trim()}\n<!-- /wp:html -->\n`;
  fs.writeFileSync(path.join(WP_DIR, 'patterns', fileName), content);
}

function buildWordPressPatterns() {
  const patternsDir = path.join(WP_DIR, 'patterns');
  fs.mkdirSync(patternsDir, { recursive: true });

  // Header & Footer patterns
  writePattern(
    'header.php',
    {
      title: 'Site Header',
      slug: 'mt5wl/header',
      blockTypes: 'core/template-part/header',
      inserter: false,
    },
    rewriteForWp(header('')),
  );

  writePattern(
    'footer.php',
    {
      title: 'Site Footer',
      slug: 'mt5wl/footer',
      blockTypes: 'core/template-part/footer',
      inserter: false,
    },
    rewriteForWp(footer()),
  );

  // Page patterns from src/pages/*.js
  const pageFiles = fs
    .readdirSync(SRC_PAGES)
    .filter((name) => name.endsWith('.js'))
    .sort();

  for (const file of pageFiles) {
    const slugName = path.basename(file, '.js');
    resetIds();
    const pagePath = path.join(SRC_PAGES, file);
    delete require.cache[require.resolve(pagePath)];
    const page = require(pagePath);
    const sectionsMarkup = rewriteForWp(html`${page.sections}`);

    if (slugName === 'index') {
      writePattern(
        'home-page.php',
        {
          title: 'Home Page',
          slug: 'mt5wl/home-page',
          categories: 'mt5wl-pages',
          templateTypes: 'front-page',
          description: page.description,
        },
        sectionsMarkup,
      );
    } else {
      const label = page.shareTitle || page.title.split('|')[0].trim();
      writePattern(
        `page-${slugName}.php`,
        {
          title: `Page: ${label}`,
          slug: `mt5wl/page-${slugName}`,
          categories: 'mt5wl-pages',
          templateTypes: 'page, page-blank',
          description: page.description,
        },
        sectionsMarkup,
      );
    }
  }

  console.log(`wp-patterns: wrote header, footer, and ${pageFiles.length} page patterns`);
}

function syncAssets() {
  // Compile CSS once all templates & patterns exist so Tailwind picks up every class
  execFileSync('npx', ['tailwindcss', '-i', 'src/tailwind.css', '-o', 'css/style.css', '--minify'], {
    cwd: ROOT,
    stdio: 'inherit',
  });

  // Sync WordPress assets/
  const wpAssets = path.join(WP_DIR, 'assets');
  fs.mkdirSync(path.join(wpAssets, 'css'), { recursive: true });
  fs.mkdirSync(path.join(wpAssets, 'js'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'css', 'style.css'), path.join(wpAssets, 'css', 'style.css'));
  fs.copyFileSync(path.join(ROOT, 'js', 'main.js'), path.join(wpAssets, 'js', 'main.js'));
  copyDirSync(path.join(ROOT, 'fonts'), path.join(wpAssets, 'fonts'));
  copyDirSync(path.join(ROOT, 'images'), path.join(wpAssets, 'images'));
  fs.copyFileSync(path.join(ROOT, 'images', 'brand', 'og-image.jpg'), path.join(WP_DIR, 'screenshot.jpg'));

  // Build standalone static-html/ bundle
  fs.mkdirSync(STATIC_DIR, { recursive: true });
  execFileSync('node', ['scripts/build.js', '--out', STATIC_DIR], {
    cwd: ROOT,
    stdio: 'inherit',
  });
  fs.mkdirSync(path.join(STATIC_DIR, 'css'), { recursive: true });
  fs.mkdirSync(path.join(STATIC_DIR, 'js'), { recursive: true });
  fs.mkdirSync(path.join(STATIC_DIR, 'data'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'css', 'style.css'), path.join(STATIC_DIR, 'css', 'style.css'));
  fs.copyFileSync(path.join(ROOT, 'js', 'main.js'), path.join(STATIC_DIR, 'js', 'main.js'));
  fs.copyFileSync(path.join(ROOT, 'data', 'site.webmanifest'), path.join(STATIC_DIR, 'data', 'site.webmanifest'));
  fs.copyFileSync(path.join(ROOT, 'vercel.json'), path.join(STATIC_DIR, 'vercel.json'));
  copyDirSync(path.join(ROOT, 'fonts'), path.join(STATIC_DIR, 'fonts'));
  copyDirSync(path.join(ROOT, 'images'), path.join(STATIC_DIR, 'images'));

  fs.writeFileSync(
    path.join(STATIC_DIR, 'README.md'),
    `# MT5 White Label — Static HTML Bundle\n\nSelf-contained static HTML build ready for direct deployment to Vercel, Netlify, Cloudflare Pages, Amazon S3, Nginx, or Apache.\n\n- \`index.html\` and \`pages/*.html\` — Pre-rendered static HTML pages with relative asset links.\n- \`css/style.css\` — Minified Tailwind CSS bundle.\n- \`js/main.js\` — Zero-dependency interactive script (mega menus, mobile drawer, animations, FAQ accordions).\n- \`fonts/\`, \`images/\`, \`data/site.webmanifest\` — Static assets and web manifest.\n- \`vercel.json\` — Clean URL redirects for static deployments.\n`,
  );

  console.log('bundles: synced wordpress-theme/mt5wl/assets and static-html/');
}

buildWordPressPatterns();
syncAssets();
