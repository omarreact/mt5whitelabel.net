#!/usr/bin/env node
/*
 * Copies the shared header and footer into every page.
 *
 *   components/header.html  ->  between <!-- site-header --> and <!-- /site-header -->
 *   components/footer.html  ->  between <!-- site-footer --> and <!-- /site-footer -->
 *
 * The pages stay plain static HTML, so the site needs no server-side includes or JavaScript
 * to show its navigation. Run `npm run build:pages` after editing a component. Each page is
 * formatted with Prettier (settings in .prettierrc.json) before it is written.
 *
 * In the components, {{root}} is the path from the page to the site root and {{pages}} the
 * path to the pages folder. Links to the page being built get aria-current="page", and the
 * desktop menu button whose menu contains that page gets data-current, so the header can
 * style the current section with Tailwind's aria-[current=page]: and data-current: variants.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const prettier = require('prettier');

const ROOT = path.join(__dirname, '..');

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

// Drops the leading <!-- ... --> note that documents each component.
function componentBody(file) {
  return read(file)
    .replace(/^\s*<!--[\s\S]*?-->\s*/, '')
    .trimEnd();
}

const components = {
  'site-header': componentBody('components/header.html'),
  'site-footer': componentBody('components/footer.html'),
};

function listPages() {
  const inner = fs
    .readdirSync(path.join(ROOT, 'pages'))
    .filter((name) => name.endsWith('.html'))
    .sort()
    .map((name) => 'pages/' + name);
  return ['index.html', ...inner];
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Adds an attribute in front of the first match of `before` (an attribute such as href="...").
// The whitespace before it is repeated so the attribute lands on its own line like its neighbours.
function addAttribute(html, before, attribute, all) {
  const pattern = new RegExp('(\\s+)' + escapeRegExp(before), all ? 'g' : '');
  return html.replace(pattern, (match, space) => space + attribute + space + before);
}

function markCurrentPage(html, self) {
  const selfHref = 'href="' + self + '"';
  html = addAttribute(html, selfHref, 'aria-current="page"', true);

  // The desktop nav is the first <nav>. Its top-level items are <li class="py-2.5"> (plain links)
  // and <li data-menu="..."> (a button and its mega menu); menu entries are nested <li>s.
  const navStart = html.indexOf('<nav');
  const navEnd = html.indexOf('</nav>', navStart);
  const nav = html
    .slice(navStart, navEnd)
    .split(/(?=<li (?:data-menu="|class="py-2\.5"))/)
    .map((item) =>
      item.startsWith('<li data-menu=') && item.includes(selfHref)
        ? addAttribute(item, 'type="button"', 'data-current', false)
        : item,
    )
    .join('');
  return html.slice(0, navStart) + nav + html.slice(navEnd);
}

function fill(template, page) {
  const inPages = page.startsWith('pages/');
  return template.replaceAll('{{root}}', inPages ? '../' : '').replaceAll('{{pages}}', inPages ? '' : 'pages/');
}

function indent(text, prefix) {
  return text
    .split('\n')
    .map((line) => (line ? prefix + line : line))
    .join('\n');
}

async function main() {
  let changed = 0;
  const pages = listPages();
  for (const page of pages) {
    const file = path.join(ROOT, page);
    const original = fs.readFileSync(file, 'utf8');
    let html = original;

    for (const [name, template] of Object.entries(components)) {
      const block = new RegExp('([ \\t]*)<!-- ' + name + ' -->[\\s\\S]*?<!-- /' + name + ' -->');
      const match = html.match(block);
      if (!match) throw new Error(`${page}: missing <!-- ${name} --> ... <!-- /${name} --> markers`);

      let part = fill(template, page);
      if (name === 'site-header') part = markCurrentPage(part, path.basename(page));
      const pad = match[1];
      const replacement = `${pad}<!-- ${name} -->\n${indent(part, pad)}\n${pad}<!-- /${name} -->`;
      html = html.replace(block, () => replacement);
    }

    const options = await prettier.resolveConfig(file);
    html = await prettier.format(html, { ...options, filepath: file });
    if (html !== original) {
      fs.writeFileSync(file, html);
      changed += 1;
    }
  }
  console.log(`build-pages: updated ${changed} of ${pages.length} pages`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
