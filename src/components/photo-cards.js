/*
 * Cards with a photo on top, two per row, a narrow card next to a wide one. The order flips on
 * every row (narrow-wide, then wide-narrow), which gives the section its staggered look.
 *
 *   photoCards({
 *     eyebrow: 'Highlights',             // default 'Highlights'
 *     title: 'What Happens Next',
 *     intro: '<p>...</p>',               // optional, under the heading
 *     cards: [
 *       {
 *         title: 'We Review Your Enquiry',
 *         text: 'A member of our team reads your message ...',
 *         photo: { src: '/images/banners/city-skyline.webp', alt: '...', width: 666, height: 666 },
 *       },
 *       ...
 *     ],
 *     outro: '<p>...</p>',               // optional, under the cards
 *   })
 */
'use strict';

const { html, chunk } = require('./html');
const { prose } = require('./parts');
const { sectionHeader } = require('./section');
const { paragraphs, outroBlock } = require('./cards');
const { makeId } = require('./ids');

const SIZES = {
  narrow: {
    card: 'w-full max-w-full md:max-w-[500px]',
    figure: 'overflow-hidden rounded-t-xl size-full max-w-full md:max-w-[500px] 2xl:max-h-[500px]',
  },
  wide: {
    card: 'w-full max-w-[758px]',
    figure: 'overflow-hidden rounded-t-xl w-full max-w-[758px] 2xl:min-h-[500px]',
  },
};

function photoCard({ title, text, photo }, size) {
  return html`<div class="${size.card}" data-ns-animate="true">
    <div class="group block overflow-hidden rounded-xl border border-stroke-1 bg-white">
      <figure class="${size.figure}">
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
      <div class="space-y-1 px-6 py-8 text-center md:px-10.5">
        <h3 class="text-heading-6 md:text-heading-6 xl:text-heading-5">${title}</h3>
        <div class="mx-auto w-full max-w-[416px] text-tagline-2 space-y-3">${paragraphs(text)}</div>
      </div>
    </div>
  </div>`;
}

function photoCards({ eyebrow = 'Highlights', title, intro, cards, outro }) {
  const id = makeId(title);
  return html`<section aria-labelledby="${id}" class="overflow-hidden pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]">
    <div class="main-container">
      ${sectionHeader({ id, eyebrow, title, intro: intro && prose(intro) })}
      <div class="flex flex-wrap items-start gap-x-5 gap-y-5 2xl:gap-x-8 2xl:gap-y-8">
        ${chunk(cards, 2).map(
          (row, r) =>
            html`<div class="flex w-full flex-col items-start gap-y-5 md:flex-row md:gap-x-5">
              ${row.map((card, p) => photoCard(card, (r + p) % 2 === 0 ? SIZES.narrow : SIZES.wide))}
            </div>`,
        )}
      </div>
      ${outroBlock(outro)}
    </div>
  </section>`;
}

module.exports = { photoCards };
