/*
 * Text section in two columns: label and heading on the left, text on the right.
 *
 *   proseSplit({
 *     title: 'Running a B-Book the Right Way',
 *     text: '<p>...</p><ul><li>...</li></ul>',
 *   })
 *
 * eyebrow changes the label ('Overview'); tinted: true gives the section the grey background.
 */
'use strict';

const { html, cls } = require('./html');
const { eyebrow, prose } = require('./parts');
const { makeId } = require('./ids');

function proseSplit({ eyebrow: label = 'Overview', title, text, tinted = false }) {
  const id = makeId(title);
  return html`<section
    aria-labelledby="${id}"
    class="${cls(tinted && 'bg-background-2', 'pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]')}"
  >
    <div class="main-container">
      <div class="flex flex-col items-center justify-between gap-4 lg:flex-row lg:items-start lg:gap-0">
        <div class="flex-1 text-center lg:text-left">
          <div class="space-y-3">
            ${eyebrow(label, { wrap: 'flex items-start' })}
            <h2 class="max-w-[518px]" data-ns-animate="true" id="${id}">${title}</h2>
          </div>
        </div>
        <div class="flex-1 text-center lg:text-left">
          <div class="mx-auto max-w-[518px] space-y-4 lg:mx-0">${prose(text)}</div>
        </div>
      </div>
    </div>
  </section>`;
}

module.exports = { proseSplit };
