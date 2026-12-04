/*
 * Legal pages (privacy policy, terms, cookie policy, risk disclosure): a short heading block,
 * then the text in a white panel of reading width.
 *
 *   sections: legalPage({
 *     title: 'Privacy Policy',
 *     updated: '2026-12-04',        // date of the last change, shown as 4 December 2026
 *     text: `<h2>Introduction</h2>
 *            <p>...</p>
 *            <ul><li>...</li></ul>`,
 *   })
 *
 * The text is simple HTML: <h2>, <h3>, <p>, <strong>, <a> and <ul><li> (shown with bullets).
 */
'use strict';

const { html } = require('./html');
const { eyebrow, prose } = require('./parts');

const STYLES = {
  h2: 'pt-6 text-heading-5 first:pt-0 md:text-heading-4',
  h3: 'pt-2 text-heading-6',
  a: 'text-secondary underline underline-offset-2 hover:text-background-15',
  ul: 'list-disc space-y-2 pl-5 marker:text-secondary/40',
  li: 'text-tagline-2 text-background-14/60 sm:text-tagline-1',
};

// Plain bullet lists: legal text reads better without the tick icons of the other pages.
function bulletLists(markup) {
  return markup.replace(/<ul>/g, `<ul class="${STYLES.ul}">`);
}

function longDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  const name = new Date(Date.UTC(year, month - 1, day)).toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' });
  return `${day} ${name} ${year}`;
}

function legalPage({ eyebrow: label = 'Legal', title, updated, text }) {
  return [
    html`<section aria-labelledby="page-title" class="pt-32 pb-10 sm:pt-36 md:pt-42 xl:pt-[180px] xl:pb-14">
      <div class="main-container">
        <div class="mx-auto max-w-[758px] space-y-5 text-center">
          ${eyebrow(label)}
          <h1 data-text-reveal="true" id="page-title">${title}</h1>
          <p>Last updated: <time datetime="${updated}">${longDate(updated)}</time></p>
        </div>
      </div>
    </section>`,
    html`<div class="pb-[80px] xl:pb-[100px]">
      <div class="main-container">
        <article
          class="mx-auto max-w-[858px] space-y-5 rounded-[20px] bg-white px-6 py-8 md:px-12 md:py-12 lg:px-16 lg:py-14"
        >
          ${prose(bulletLists(text), STYLES)}
        </article>
      </div>
    </div>`,
  ];
}

module.exports = { legalPage };
