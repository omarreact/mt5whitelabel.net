/*
 * Sections built from a row of small cards. Each card has an icon (or a step number), a heading
 * and a short text.
 *
 *   cardGrid   centred heading above the cards (features, benefits, ...)
 *   cardSteps  heading on the left, a note on the right, cards on a grey background
 *              (numbered process steps, highlights, ...)
 *
 * A card is { shape, title, text }:
 *   shape  number of the icon from the site's icon font (ns-shape-<n>, see css/style.css)
 *   text   a sentence, or HTML when it needs several paragraphs ('<p>...</p><p>...</p>')
 */
'use strict';

const { html, cls } = require('./html');
const { eyebrow, prose } = require('./parts');
const { sectionHeader } = require('./section');
const { button } = require('./button');
const { makeId } = require('./ids');

// A plain sentence becomes a paragraph; HTML is used as it is.
function paragraphs(text) {
  return prose(/^\s*</.test(text) ? text : `<p>${text}</p>`);
}

function shapeIcon(shape) {
  return html`<span aria-hidden="true" class="text-[52px] text-secondary ns-shape-${shape}"></span>`;
}

function stepNumber(index) {
  return html`<span
    aria-hidden="true"
    class="inline-block text-[52px] leading-none font-medium opacity-50 text-secondary"
    >${String(index + 1).padStart(2, '0')}</span
  >`;
}

// Text under the cards, centred.
function outroBlock(outro) {
  return (
    outro &&
    html`<div class="mx-auto mt-14 max-w-[758px] space-y-4 text-center">${prose([].concat(outro).join(''))}</div>`
  );
}

/*
 * When the cards do not fill the last row, a tile with the brand artwork and a contact button
 * fills the gap. It shows only where there is a gap: two cards a row on tablets, cols on large
 * screens. The classes are written out in full so Tailwind finds them.
 */
const FILL_MD = ['hidden', 'hidden md:block md:col-span-6'];
const FILL_LG = {
  2: ['lg:hidden', 'lg:block lg:col-span-6'],
  3: ['lg:hidden', 'lg:block lg:col-span-4', 'lg:block lg:col-span-8'],
  4: ['lg:hidden', 'lg:block lg:col-span-3', 'lg:block lg:col-span-6', 'lg:block lg:col-span-9'],
};

function fillerTile(count, cols) {
  const emptyMd = (2 - (count % 2)) % 2;
  const emptyLg = (cols - (count % cols)) % cols;
  if (!emptyMd && !emptyLg) return '';
  return html`<div class="${cls(FILL_MD[emptyMd], FILL_LG[cols][emptyLg])}" data-ns-animate="true">
    <div
      class="relative flex h-full min-h-[240px] flex-col items-start justify-end gap-5 overflow-hidden rounded-[20px] bg-background-15 bg-[url(../images/banners/abstract-teal-waves.webp)] bg-cover bg-center p-8"
    >
      <div
        aria-hidden="true"
        class="absolute inset-0 bg-linear-to-t from-background-15 via-background-15/80 to-transparent"
      ></div>
      <p class="relative text-heading-6 text-white">Not sure which setup fits your brokerage?</p>
      <div class="relative">
        ${button({ label: 'Talk to Our Team', href: '/pages/contact-us.html', variant: 'green', wrap: '' })}
      </div>
    </div>
  </div>`;
}

const GRID_SPAN = {
  2: 'col-span-12 md:col-span-6',
  3: 'col-span-12 md:col-span-6 lg:col-span-4',
  4: 'col-span-12 md:col-span-6 lg:col-span-3',
};

/*
 *   cardGrid({
 *     eyebrow: 'Features',                // label above the heading (default 'Features')
 *     title: 'Key Features',
 *     intro: '<p>...</p>',                // optional, under the heading
 *     cols: 4,                            // cards per row on large screens: 2, 3 (default) or 4
 *     cards: [{ shape: 12, title: 'Real-Time Exposure Dashboard', text: 'See net positions ...' }],
 *     outro: '<p>...</p>',                // optional, under the cards
 *     tinted: true,                       // optional grey background
 *     filler: false,                      // optional: leave a gap in the last row empty
 *   })
 */
function cardGrid({ eyebrow: label = 'Features', title, intro, cols = 3, cards, outro, tinted, filler = true }) {
  const id = makeId(title);
  const gap = cols === 4 ? 'lg:gap-8' : 'lg:gap-[72px]';
  return html`<section
    aria-labelledby="${id}"
    class="${cls(tinted && 'bg-background-2', 'pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]')}"
  >
    <div class="main-container">
      ${sectionHeader({ id, eyebrow: label, title, intro: intro && prose(intro) })}
      <div class="grid grid-cols-12 gap-y-12 md:gap-14 ${gap}">
        ${cards.map(
          (card) =>
            html`<div class="${GRID_SPAN[cols]}" data-ns-animate="true">
              <div class="space-y-6">
                <div class="flex items-center justify-center md:items-start md:justify-start">
                  ${shapeIcon(card.shape)}
                </div>
                <div class="space-y-2 text-center md:text-left">
                  <h3 class="text-heading-5">${card.title}</h3>
                  <div class="space-y-3">${paragraphs(card.text)}</div>
                </div>
              </div>
            </div>`,
        )}
        ${filler && fillerTile(cards.length, cols)}
      </div>
      ${outroBlock(outro)}
    </div>
  </section>`;
}

/*
 *   cardSteps({
 *     eyebrow: 'Process',                 // default 'Process'
 *     title: 'Our Vanuatu Setup Process',
 *     badge: '<strong>Typical timeline: 3 to 6 months.</strong>',  // optional pill on the right
 *     intro: '<p>...</p>',                // optional text on the right (instead of a badge)
 *     cards: [{ title: 'Consultation', text: 'We review your business model ...' }],
 *     cols: 4,                            // cards per row on large screens: 3 (default) or 4
 *     outro: '<p>...</p>',                // optional, under the cards
 *     filler: false,                      // optional: leave a gap in the last row empty
 *   })
 *
 * Cards without a shape are numbered 01, 02, 03 ...
 */
function cardSteps({ eyebrow: label = 'Process', title, badge, intro, cards, cols = 3, outro, filler = true }) {
  const id = makeId(title);
  const side = badge
    ? html`<p class="max-w-full inline-block rounded-full bg-white px-5 py-2.5 text-secondary">${prose(badge)}</p>`
    : intro && prose(intro);
  return html`<section aria-labelledby="${id}" class="bg-background-2 pt-[80px] pb-[80px] xl:pb-[160px]">
    <div class="main-container">
      <div class="mb-[70px] flex flex-col items-center justify-between gap-4 lg:flex-row lg:items-end lg:gap-0">
        <div class="flex-1 text-center lg:text-left">
          <div class="space-y-3">
            ${eyebrow(label, { wrap: 'flex items-start' })}
            <h2 class="max-w-[518px]" data-ns-animate="true" id="${id}">${title}</h2>
          </div>
        </div>
        ${
          side &&
          html`<div class="flex-1 text-center lg:text-left">
            <div class="mx-auto max-w-[518px] space-y-4 lg:mx-0">${side}</div>
          </div>`
        }
      </div>
      <div class="grid grid-cols-12 gap-y-14 lg:gap-8">
        ${cards.map(
          (card, index) =>
            html`<div class="${GRID_SPAN[cols]}" data-ns-animate="true">
              <div class="space-y-6">
                <div class="max-lg:text-center">${card.shape ? shapeIcon(card.shape) : stepNumber(index)}</div>
                <div class="space-y-1 text-center lg:text-left">
                  <h3 class="text-heading-5">${card.title}</h3>
                  <div class="mx-auto max-w-[337px] space-y-3 lg:mx-0">${paragraphs(card.text)}</div>
                </div>
              </div>
            </div>`,
        )}
        ${filler && fillerTile(cards.length, cols)}
      </div>
      ${outroBlock(outro)}
    </div>
  </section>`;
}

module.exports = { cardGrid, cardSteps, paragraphs, outroBlock, shapeIcon };
