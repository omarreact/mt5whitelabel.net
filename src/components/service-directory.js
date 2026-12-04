/*
 * The services overview (services.html): the page heading, then one group of service cards per
 * menu (Platforms, Solutions, ...). Every card links to the service's page.
 *
 *   serviceDirectory({
 *     eyebrow: 'Our services',
 *     title: 'Services for Forex Brokers',
 *     lead: 'All of our MT5 white label ... services in one place.',
 *     groups: [
 *       {
 *         title: 'Platforms',
 *         services: [
 *           { shape: 2, title: 'MT5 White Label', text: 'Launch your own ...', href: '/pages/mt5-white-label.html' },
 *         ],
 *       },
 *     ],
 *   })
 */
'use strict';

const { html, text } = require('./html');
const { eyebrow } = require('./parts');
const { button } = require('./button');
const { makeId } = require('./ids');

function serviceCard({ shape, title, text: summary, href }) {
  return html`<div class="col-span-12 md:col-span-6 lg:col-span-4" data-ns-animate="true">
    <div class="space-y-6">
      <div class="flex items-center justify-center md:items-start md:justify-start">
        <span aria-hidden="true" class="text-[52px] text-secondary ns-shape-${shape}"></span>
      </div>
      <div class="space-y-2 text-center md:text-left">
        <h3 class="text-heading-5">${title}</h3>
        <p>${summary}</p>
      </div>
      <div class="text-center md:text-left">
        ${button({ label: 'Read more', href, wrap: '', ariaLabel: `Read more about ${text(title)}` })}
      </div>
    </div>
  </div>`;
}

function serviceGroup({ title, services }, index) {
  const id = makeId(title);
  const spacing = index > 0 ? ' class="mt-20 lg:mt-[120px]"' : '';
  return html`<div aria-labelledby="${id}" ${spacing} role="region">
    <h2 class="mb-10 text-center md:text-left lg:text-heading-4" id="${id}">${title}</h2>
    <div class="grid grid-cols-12 gap-y-12 md:gap-14 lg:gap-[72px]">${services.map(serviceCard)}</div>
  </div>`;
}

function serviceDirectory({ eyebrow: label, title, lead, groups }) {
  return html`<section
    aria-labelledby="page-title"
    class="pb-14 md:pb-16 lg:pt-[120px] lg:pb-[120px] xl:pt-[160px] xl:pb-[160px] pt-[140px]"
  >
    <div class="main-container">
      <div class="mb-[70px] space-y-3 text-center">
        ${eyebrow(label, { wrap: '' })}
        <h1 class="mx-auto max-w-[600px] xl:max-w-[878px]" data-ns-animate="true" id="page-title">${title}</h1>
        <p class="mx-auto max-w-[500px] xl:max-w-[700px]" data-ns-animate="true">${lead}</p>
      </div>
      ${groups.map(serviceGroup)}
    </div>
  </section>`;
}

module.exports = { serviceDirectory };
