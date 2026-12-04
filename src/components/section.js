/*
 * Heading blocks shared by the section components.
 */
'use strict';

const { html } = require('./html');
const { eyebrow } = require('./parts');

/*
 * Centred label, heading and optional introduction above a section's content.
 *   sectionHeader({ id, eyebrow: 'Features', title: 'Key Features', intro: '<p>...</p>' })
 */
function sectionHeader({ id, eyebrow: label, title, intro }) {
  return html`<div class="mb-[70px] space-y-3 text-center">
    ${eyebrow(label, { wrap: '' })}
    <h2 class="mx-auto max-w-[600px] xl:max-w-[878px]" data-ns-animate="true" id="${id}">${title}</h2>
    ${intro && html`<div class="mx-auto max-w-[700px] space-y-4">${intro}</div>`}
  </div>`;
}

module.exports = { sectionHeader };
