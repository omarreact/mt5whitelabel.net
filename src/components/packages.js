/*
 * Package cards and add-on lists for the packages page.
 *
 *   packageCards({
 *     title: 'Choose Your Package',
 *     intro: '<p>...</p>',                                   // optional
 *     packages: [
 *       {
 *         name: 'Starter',
 *         audience: 'New brokers, IBs launching their own brand and small prop firms',
 *         price: 'Price on request',
 *         items: ['MT5 white label with branded desktop, web and mobile terminals', ...],
 *         button: { label: 'Get Started', href: '/pages/contact-us.html' },
 *       },
 *     ],
 *   })
 *
 *   addOns({
 *     title: 'Add-Ons',
 *     groups: [{ title: 'Licensing Add-Ons', intro: '<p>...</p>', items: ['...'], note: '<p>...</p>' }],
 *   })
 *   A card without a note ends in a band of the brand artwork, so cards side by side end level.
 */
'use strict';

const { html } = require('./html');
const { prose, checklist } = require('./parts');
const { button } = require('./button');
const { sectionHeader } = require('./section');
const { makeId } = require('./ids');

const LIST = 'flex flex-col items-start gap-3 text-left';

function packageCard({ name, audience, price, items, button: link }) {
  return html`<div class="col-span-12 flex lg:col-span-4" data-ns-animate="true">
    <div class="flex w-full flex-col gap-8 rounded-[20px] border border-stroke-1 bg-white p-6 md:p-8">
      <div class="space-y-2">
        <h3 class="text-heading-5">${name}</h3>
        <p class="text-tagline-2"><span class="font-medium text-secondary">For:</span> ${audience}</p>
      </div>
      <div class="rounded-2xl bg-background-2 px-5 py-4">
        <p class="text-tagline-3 uppercase">Pricing</p>
        <p class="text-heading-6 text-secondary">${price}</p>
      </div>
      <div class="flex-1 space-y-4">
        <p class="font-medium text-secondary">Includes:</p>
        ${checklist(items, { listClass: LIST, animate: false })}
      </div>
      ${button({ ...link, wrap: 'block w-full', width: 'w-full', center: true, ariaLabel: `${link.label}: ${name} package` })}
    </div>
  </div>`;
}

function packageCards({ eyebrow = 'Packages', title, intro, packages, id: anchor }) {
  const id = anchor || makeId(title);
  return html`<section aria-labelledby="${id}" class="bg-background-2 pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]">
    <div class="main-container">
      ${sectionHeader({ id, eyebrow, title, intro: intro && prose(intro) })}
      <div class="grid grid-cols-12 gap-6">${packages.map(packageCard)}</div>
    </div>
  </section>`;
}

function addOns({ eyebrow = 'Add-ons', title, intro, groups }) {
  const id = makeId(title);
  return html`<section aria-labelledby="${id}" class="pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]">
    <div class="main-container">
      ${sectionHeader({ id, eyebrow, title, intro: intro && prose(intro) })}
      <div class="grid grid-cols-12 gap-6">
        ${groups.map(
          (group) =>
            html`<div class="col-span-12 flex md:col-span-6" data-ns-animate="true">
              <div class="flex w-full flex-col gap-5 rounded-[20px] bg-white p-6 md:p-8">
                <h3 class="text-heading-5">${group.title}</h3>
                ${group.intro && prose(group.intro)} ${checklist(group.items, { listClass: LIST, animate: false })}
                ${
                  group.note
                    ? html`<div class="mt-auto border-t border-stroke-3 pt-5">${prose(group.note)}</div>`
                    : html`<div
                        aria-hidden="true"
                        class="mt-auto hidden min-h-20 flex-1 rounded-2xl bg-background-15 bg-[url(../images/banners/abstract-teal-waves.webp)] bg-cover bg-center md:block"
                      ></div>`
                }
              </div>
            </div>`,
        )}
      </div>
    </div>
  </section>`;
}

module.exports = { packageCards, addOns };
