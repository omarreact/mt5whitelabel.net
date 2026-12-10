/*
 * Site footer on the brand's dark teal: logo, a short description, the link columns from
 * `footerColumns` and the legal links from `legalLinks` in src/site.js.
 */
'use strict';

const { html } = require('./html');
const { site, footerColumns, legalLinks } = require('../site');

// Link with an underline that slides in on hover
const LINK =
  'relative inline-block overflow-hidden font-normal text-accent/85 transition-colors duration-300 hover:text-white before:absolute before:bottom-0 before:left-0 before:h-px before:w-full before:origin-right before:scale-x-0 before:bg-ns-green before:transition-transform before:duration-500 hover:before:origin-left hover:before:scale-x-100';

function escape(text) {
  return text.replace(/&/g, '&amp;');
}

function link({ label, href }, size) {
  return html`<a class="${LINK} ${size}" href="${href}">${escape(label)}</a>`;
}

function footerColumn(column) {
  return html`<div class="col-span-12 md:col-span-4">
    <div class="space-y-8" data-ns-animate="true">
      <p class="text-tagline-1 font-medium text-white sm:text-heading-6">${escape(column.title)}</p>
      <ul class="space-y-5">
        ${column.links.map((item) => html`<li>${link(item, 'text-tagline-1 max-[426px]:text-tagline-2')}</li>`)}
      </ul>
    </div>
  </div>`;
}

function footer() {
  return html`<footer class="relative z-0 overflow-hidden bg-background-15">
    <img
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute -right-24 -bottom-28 -z-10 w-[420px] opacity-[0.06] select-none md:w-[560px]"
      decoding="async"
      height="44"
      loading="lazy"
      src="/images/brand/logo-mark.webp"
      width="44"
    />
    <div class="main-container px-5">
      <div class="grid grid-cols-12 justify-between gap-x-0 gap-y-16 pt-24 pb-12 lg:pt-28">
        <div class="col-span-12 xl:col-span-4" data-ns-animate="true">
          <div class="max-w-[306px]">
            <figure>
              <img
                src="/images/brand/logo-light.webp"
                alt="MT5 White Label"
                width="200"
                height="59"
                class="h-auto w-[200px]"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <p class="mt-4 text-tagline-1 font-normal text-accent/80">${site.description}</p>
          </div>
        </div>
        <div class="col-span-12 grid grid-cols-12 gap-x-0 gap-y-8 xl:col-span-8">
          ${footerColumns.map(footerColumn)}
        </div>
      </div>
      <div
        class="flex flex-col items-center gap-y-4 border-t border-white/15 pt-[26px] pb-[42px] lg:flex-row lg:justify-between"
        data-ns-animate="true"
      >
        <p class="text-tagline-2 font-medium text-accent/80 sm:text-tagline-1">Copyright © ${site.name}</p>
        <ul aria-label="Legal" class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          ${legalLinks.map((item) => html`<li>${link(item, 'text-tagline-2')}</li>`)}
        </ul>
      </div>
    </div>
  </footer>`;
}

module.exports = { footer };
