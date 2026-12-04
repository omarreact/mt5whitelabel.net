/*
 * The whole HTML document around a page's sections: <head> with the title and social-sharing
 * tags, the header, <main> and the footer.
 *
 *   page.path         where the page is written, e.g. 'pages/b-book.html' or 'index.html'
 *   page.title        <title> (keep it under about 60 characters so search results show it whole)
 *   page.description  meta description and social-sharing text
 *   page.shareTitle   title for social sharing (og:title); defaults to page.title
 *   page.sections     the page's sections, in order (strings of HTML from the components)
 */
'use strict';

const { html, attr } = require('./html');
const { header } = require('./header');
const { footer } = require('./footer');
const { site } = require('../site');

function canonical(path) {
  return path === 'index.html' ? `${site.url}/` : `${site.url}/${path}`;
}

function layout(page) {
  const url = canonical(page.path);
  const shareTitle = attr(page.shareTitle || page.title);
  const description = attr(page.description);
  const image = `${site.url}/images/brand/og-image.jpg`;
  return html`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#045f64" />
        <title>${page.title}</title>
        <meta name="description" content="${description}" />
        <link rel="canonical" href="${url}" />
        <meta property="og:title" content="${shareTitle}" />
        <meta property="og:description" content="${description}" />
        <meta property="og:url" content="${url}" />
        <meta property="og:site_name" content="${site.name}" />
        <meta property="og:image" content="${image}" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="${shareTitle}" />
        <meta name="twitter:description" content="${description}" />
        <meta name="twitter:image" content="${image}" />
        <link
          rel="preload"
          href="/fonts/ab57efd000576a30-s.p.3fofz6dws3mg0.woff2"
          as="font"
          type="font/woff2"
          crossorigin=""
        />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="manifest" href="/data/site.webmanifest" />
        <link rel="icon" href="/images/icons/favicon.ico" type="image/x-icon" />
        <link rel="icon" href="/images/icons/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="icon" href="/images/icons/favicon-96x96.png" type="image/png" sizes="96x96" />
        <link rel="apple-touch-icon" href="/images/icons/apple-touch-icon.png" sizes="180x180" />
        <script>
          document.documentElement.classList.add('mt5wl-js');
        </script>
        <script src="/js/main.js" defer></script>
      </head>
      <body class="font-inter-tight antialiased">
        ${header('/' + page.path)}
        <main id="main-content" class="bg-background-13">${page.sections}</main>
        ${footer()}
      </body>
    </html>`;
}

module.exports = { layout };
