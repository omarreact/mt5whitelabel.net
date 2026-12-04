/*
 * Two columns on a grey background: a picture on one side, and a label, heading, text and a
 * checklist on the other.
 *
 *   mediaSplit({
 *     title: 'What PSPs Look For',
 *     intro: '<p>Being ready speeds everything up ...</p>',      // optional, above the list
 *     items: ['A registered company ...', 'Clear ownership ...'],  // the checklist
 *     after: '<p>Missing something? ...</p>',                   // optional, under the list
 *     photo: { src: '/images/banners/team-meeting.webp', alt: '...', width: 960, height: 633 },
 *   })
 *
 * With a photo, the photo sits on the right. Without one, the account mockup (a balance card
 * with deposit and margin widgets) sits on the left. eyebrow changes the label ('Overview').
 */
'use strict';

const { html } = require('./html');
const { eyebrow, prose, checklist } = require('./parts');
const { makeId } = require('./ids');

// Client account balance card with two floating widgets (images/mockups/)
function accountMockup() {
  return html`<div class="max-lg:order-0">
    <div class="relative z-10 inline-block max-lg:left-1/2 max-lg:-translate-x-1/2">
      <figure class="max-w-[358px] rounded-[20px]" data-ns-animate="true">
        <img
          alt="Client account balance card"
          class="size-full rounded-[20px] object-cover text-transparent"
          decoding="async"
          height="1056"
          loading="lazy"
          src="/images/mockups/account-balance-card.webp"
          width="716"
        />
      </figure>
      <figure
        class="absolute -top-12 -right-14 overflow-hidden rounded-2xl max-sm:w-[200px] sm:-top-[90px] sm:-right-[200px] md:-right-[150px] md:w-[250px] lg:-right-[150px] lg:w-[260px] xl:-right-[200px] xl:w-auto"
        data-ns-animate="true"
      >
        <img
          alt="Weekly deposit statistics chart"
          class="block size-full object-cover text-transparent"
          decoding="async"
          height="217"
          loading="lazy"
          src="/images/mockups/deposit-statistics-card.webp"
          srcset="/images/mockups/deposit-statistics-card.webp 1x, /images/mockups/deposit-statistics-card@2x.webp 2x"
          width="331"
        />
      </figure>
      <figure
        class="absolute -right-14 bottom-12 -z-10 overflow-hidden rounded-2xl max-sm:w-[130px] sm:-right-[200px] sm:bottom-[85px] md:-right-[150px] lg:-right-[150px] xl:-right-[200px]"
        data-ns-animate="true"
      >
        <img
          alt="Margin usage gauge"
          class="block size-full object-cover text-transparent"
          decoding="async"
          height="178"
          loading="lazy"
          src="/images/mockups/margin-gauge-card.webp"
          srcset="/images/mockups/margin-gauge-card.webp 1x, /images/mockups/margin-gauge-card@2x.webp 2x"
          width="225"
        />
      </figure>
    </div>
  </div>`;
}

function sidePhoto(photo) {
  return html`<div class="max-lg:order-0 lg:order-2">
    <figure class="mx-auto aspect-4/3 w-full max-w-[640px] overflow-hidden rounded-[20px]" data-ns-animate="true">
      <img
        alt="${photo.alt}"
        class="size-full object-cover"
        decoding="async"
        height="${photo.height}"
        loading="lazy"
        src="${photo.src}"
        width="${photo.width}"
      />
    </figure>
  </div>`;
}

function mediaSplit({ eyebrow: label = 'Overview', title, intro, items = [], after, photo }) {
  const id = makeId(title);
  return html`<section
    aria-labelledby="${id}"
    class="overflow-hidden bg-background-2 pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]"
  >
    <div class="main-container">
      <div
        class="grid grid-cols-1 items-center justify-center gap-y-28 sm:gap-y-10 md:gap-y-20 lg:grid-cols-2 lg:gap-[100px]"
      >
        ${photo ? sidePhoto(photo) : accountMockup()}
        <div class="pt-5 max-lg:order-1">
          <div class="mx-auto max-w-[592px] text-center lg:mx-0 lg:max-w-full lg:text-left">
            <div class="mb-8 space-y-5">
              ${eyebrow(label, { wrap: 'flex items-start' })}
              <div class="mb-8 space-y-3">
                <h2 class="mx-auto max-w-[592px] lg:mx-0" data-ns-animate="true" id="${id}">${title}</h2>
                ${intro && html`<div class="space-y-4">${prose(intro)}</div>`}
              </div>
            </div>
            ${items.length > 0 && checklist(items)} ${after && html`<div class="mt-8 space-y-4">${prose(after)}</div>`}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

module.exports = { mediaSplit, accountMockup };
