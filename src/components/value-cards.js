/*
 * Four tall cards in three columns: one card, two stacked cards, and a card with a photo
 * behind its text (about-us.html, "Our Values").
 *
 *   valueCards({
 *     title: 'Our Values',
 *     cards: [{ title: 'Partnership Over Transactions', text: 'We measure success ...', shape: 23 }, ...],
 *                                         // four; shape (optional) adds an icon to the first three
 *     photo: 'bg-[url(../images/banners/business-planning-desk.webp)]',
 *   })
 *
 * photo is a Tailwind class, written out in full so Tailwind finds it in the page source. The
 * path is relative to css/style.css, where Tailwind writes the rule (../images/...).
 */
'use strict';

const { html, cls } = require('./html');
const { paragraphs, shapeIcon } = require('./cards');
const { makeId } = require('./ids');

const CARD = 'flex min-h-[347px] items-end rounded-xl border border-stroke-1 bg-background-1 p-8';
const HEADING = 'text-heading-6 md:text-heading-6 xl:text-heading-5';

// A card with a shape gets the icon at the top and the text at the bottom.
function plainCard({ title, text, shape }, { animate = false, clip = false } = {}) {
  let box = clip ? CARD.replace('rounded-xl', 'overflow-hidden rounded-xl') : CARD;
  if (shape) box = box.replace('items-end', 'flex-col items-start justify-between gap-10');
  return html`<div class="${box}" ${animate ? ' data-ns-animate="true"' : ''}>
    ${shape && shapeIcon(shape)}
    <div class="relative z-10 space-y-2">
      <h3 class="${HEADING}">${title}</h3>
      <div class="space-y-3">${paragraphs(text)}</div>
    </div>
  </div>`;
}

function photoCard({ title, text }, photo) {
  return html`<div
    class="${cls(
      'group relative flex min-h-[347px] items-end overflow-hidden rounded-xl border border-stroke-1',
      photo,
      'bg-cover bg-center bg-no-repeat p-8',
    )}"
  >
    <div
      class="absolute inset-0 z-0 size-full scale-105 bg-[linear-gradient(232deg,rgba(13,16,23,0.00)_49.68%,rgba(13,16,23,0.60)_70.59%,#0D1017_84.77%)] transition-all duration-700 group-hover:scale-100"
    ></div>
    <div class="relative z-10 space-y-2">
      <h3 class="relative z-10 text-heading-6 text-white md:text-heading-6 xl:text-heading-5">${title}</h3>
      <div class="text-tagline-2 text-accent/70 space-y-3"><p class="text-inherit">${text}</p></div>
    </div>
  </div>`;
}

function valueCards({ title, cards, photo }) {
  const id = makeId(title);
  const [first, second, third, fourth] = cards;
  return html`<section aria-labelledby="${id}" class="overflow-hidden pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]">
    <div class="main-container space-y-18">
      <div class="space-y-5">
        <div class="text-center"><h2 data-ns-animate="true" id="${id}">${title}</h2></div>
      </div>
      <div class="grid grid-cols-12 items-center gap-y-8 lg:gap-x-8">
        <div class="col-span-12 lg:col-span-4" data-ns-animate="true">${plainCard(first)}</div>
        <div class="col-span-12 space-y-8 lg:col-span-4">
          ${plainCard(second, { animate: true })} ${plainCard(third, { animate: true, clip: true })}
        </div>
        <div class="col-span-12 lg:col-span-4" data-ns-animate="true">${photoCard(fourth, photo)}</div>
      </div>
    </div>
  </section>`;
}

module.exports = { valueCards };
