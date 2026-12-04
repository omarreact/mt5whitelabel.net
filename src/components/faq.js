/*
 * Frequently asked questions as an accordion (opened and closed by js/main.js). The first
 * question starts open.
 *
 *   faq({
 *     items: [
 *       { question: 'What is a B-book broker?', answer: 'A B-book broker takes the opposite side ...' },
 *     ],
 *   })
 *
 * An answer is one paragraph and may contain <strong> or <a>. title and eyebrow change the
 * heading ('Frequently Asked Questions') and its label ('FAQ').
 */
'use strict';

const { html } = require('./html');
const { prose } = require('./parts');
const { sectionHeader } = require('./section');
const { makeId } = require('./ids');

// One question; reveal makes the answer's lines rise in as it opens (used on the home page).
function faqItem({ question, answer }, open, base, n, { reveal = false } = {}) {
  const expand = open ? 'true' : 'false';
  return html`<div
    class="min-w-0 overflow-hidden rounded-[20px] bg-white"
    data-default-open="${expand}"
    data-expand="${expand}"
    data-faq-item="true"
  >
    <h3 class="min-w-0 text-heading-6">
      <button
        aria-controls="${base}-a${n}"
        aria-expanded="${expand}"
        class="flex w-full min-w-0 cursor-pointer items-start justify-between gap-x-4 px-6 pt-6 text-left transition-all duration-400 ease-bouncy md:pt-8 data-[expand=false]:pb-6 md:data-[expand=false]:pb-8 data-[expand=true]:pb-2.5 md:data-[expand=true]:pb-4"
        data-expand="${expand}"
        data-faq-action="true"
        id="${base}-q${n}"
        type="button"
      >
        <span class="min-w-0 flex-1 text-wrap">${question}</span
        ><span class="group shrink-0" data-expand="${expand}" data-faq-icon="true"
          ><svg aria-hidden="true" fill="none" height="28" viewBox="0 0 28 28" width="28">
            <path d="M4.375 14H23.625" stroke="#1A1A1C" stroke-linecap="round" stroke-linejoin="round"></path>
            <path
              class="origin-center transition-opacity duration-400 group-data-[expand=true]:opacity-0"
              d="M14 4.375V23.625"
              stroke="#1A1A1C"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path></svg
        ></span>
      </button>
    </h3>
    <div
      aria-labelledby="${base}-q${n}"
      class="min-w-0 overflow-hidden transition-[height] duration-600 ease-[cubic-bezier(.625,.05,0,1)]${open ? '' : ' h-0'}"
      data-faq-content="true"
      id="${base}-a${n}"
      role="region"
    >
      <p
        class="wrap-break-word px-6 pb-6 text-tagline-2 md:pb-8 md:text-tagline-1"
        ${reveal ? ' data-faq-text-reveal="true"' : ''}
      >
        ${prose(answer)}
      </p>
    </div>
  </div>`;
}

function faq({ title = 'Frequently Asked Questions', eyebrow = 'FAQ', items }) {
  const id = makeId(title);
  return html`<section aria-labelledby="${id}" class="bg-background-2 pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]">
    <div class="main-container">
      ${sectionHeader({ id, eyebrow, title })}
      <div class="mx-auto w-full max-w-[850px] space-y-2" data-faq-accordion="true" data-ns-animate="true">
        ${items.map((item, i) => faqItem(item, i === 0, id, i + 1))}
      </div>
    </div>
  </section>`;
}

module.exports = { faq, faqItem };
