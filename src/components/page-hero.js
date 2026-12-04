/*
 * Top section of an inner page: label, the page's <h1>, an introduction, up to two buttons and
 * a row of two photos.
 *
 *   pageHero({
 *     eyebrow: 'B-Book',
 *     title: 'B-Book Risk Management Solution',
 *     muted: 'for Forex Brokers',          // optional ending of the heading in grey
 *     lead: 'Manage client flow internally ...',
 *     more: '<p>...</p>',                  // optional extra paragraphs under the lead
 *     buttons: [{ label: 'Book a Demo', href: '/pages/contact-us.html' }],
 *     photos: [
 *       { src: '/images/banners/data-center-servers.webp', alt: '...', width: 874, height: 576 },
 *       { src: '/images/banners/mobile-trading-app.webp', alt: '...', width: 641, height: 641 },
 *     ],
 *   })
 */
'use strict';

const { html } = require('./html');
const { button } = require('./button');
const { eyebrow, title: heading, prose } = require('./parts');

function heroPhoto(photo, wide) {
  const box = wide ? 'w-full max-w-[758px]' : 'w-full max-w-full md:max-w-[500px]';
  const figure = wide
    ? 'overflow-hidden rounded-t-xl w-full max-w-[758px] 2xl:min-h-[500px]'
    : 'overflow-hidden rounded-t-xl size-full max-w-full md:max-w-[500px] 2xl:max-h-[500px]';
  return html`<div class="${box}" data-ns-animate="true">
    <div class="group block overflow-hidden rounded-xl border border-stroke-1 bg-white">
      <figure class="${figure}">
        <img
          alt="${photo.alt}"
          class="size-full object-cover transition-all duration-500 ease-in-out group-hover:scale-105 text-transparent"
          decoding="async"
          height="${photo.height}"
          loading="lazy"
          src="${photo.src}"
          width="${photo.width}"
        />
      </figure>
    </div>
  </div>`;
}

function pageHero({ eyebrow: label, title, muted, lead, more, buttons = [], photos = [] }) {
  return html`<section aria-labelledby="page-title" class="overflow-hidden pt-32 pb-10 sm:pt-36 md:pt-42 xl:pt-[180px]">
    <div class="main-container">
      <div class="space-y-5 text-center">
        ${eyebrow(label)}
        <div class="space-y-3">
          <h1 data-ns-animate="true" id="page-title">${heading(title, muted)}</h1>
          ${lead && html`<p class="mx-auto max-w-[758px]" data-ns-animate="true">${lead}</p>`}
          ${more && html`<div class="mx-auto max-w-[758px] space-y-4">${prose(more)}</div>`}
        </div>
        ${
          buttons.length > 0 &&
          html`<div class="flex items-center justify-center flex-col gap-4 md:flex-row" data-ns-animate="true">
            ${buttons.map((b) => button({ ...b, wrap: 'w-[80%] md:w-auto', width: 'w-full' }))}
          </div>`
        }
      </div>
      ${
        photos.length > 0 &&
        html`<div class="flex w-full flex-col items-start gap-y-5 md:flex-row md:gap-x-5 mt-14">
          ${photos.map((photo, i) => heroPhoto(photo, i === 1))}
        </div>`
      }
    </div>
  </section>`;
}

module.exports = { pageHero };
