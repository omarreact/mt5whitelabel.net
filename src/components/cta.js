/*
 * Calls to action in a dark rounded band: a label, a heading, a short text and then buttons or
 * an email field.
 *
 *   cta({
 *     title: 'Take Control of Your Risk',
 *     text: '<p>The right tools let you keep more margin ...</p>',
 *     buttons: [
 *       { label: 'Book a Demo', href: '/pages/contact-us.html' },
 *       { label: 'Contact Us', href: '/pages/contact-us.html' },
 *     ],
 *   })
 *   The first button is lime, the second white. eyebrow changes the label ('Get started').
 *
 *   emailCta({
 *     eyebrow: 'Licensing',
 *     title: 'Licensing Support Alongside the Technology',
 *     text: 'A white label is a technology solution ...',
 *   })
 *   An email field and a button that open the contact page with the address filled in.
 */
'use strict';

const { html } = require('./html');
const { button } = require('./button');
const { eyebrow, prose } = require('./parts');
const { makeId } = require('./ids');

function darkBand({ id, label, title, body, actions }) {
  return html`<section aria-labelledby="${id}" class="py-[60px] lg:py-[80px] xl:py-[112px]">
    <div class="main-container">
      <div class="space-y-11 rounded-4xl bg-secondary py-10 md:py-[72px]" data-ns-animate="true">
        <div class="space-y-9 md:space-y-14">
          <div class="space-y-5">
            ${eyebrow(label, { dark: true })}
            <h2 class="mx-auto max-w-[600px] text-center text-accent" data-text-reveal="true" id="${id}">${title}</h2>
            ${body}
          </div>
          <div class="space-y-6">${actions}</div>
        </div>
      </div>
    </div>
  </section>`;
}

function cta({ title, text, buttons = [], eyebrow: label = 'Get started' }) {
  return darkBand({
    id: makeId(title),
    label,
    title,
    body: html`<div class="text-accent/70 mx-auto max-w-[620px] space-y-4 px-5 text-center">
      ${prose(text, { p: 'text-accent/70', strong: 'font-medium text-white' })}
    </div>`,
    actions: html`<div class="flex flex-col items-center justify-center gap-y-4 md:flex-row md:gap-x-4">
      ${buttons.map((b, i) => button({ ...b, variant: i === 0 ? 'green' : 'light', wrap: false }))}
    </div>`,
  });
}

function emailCta({
  title,
  text,
  eyebrow: label = 'Get started',
  action = '/pages/contact-us.html',
  submit = 'Get Started',
}) {
  const id = makeId(title);
  return darkBand({
    id,
    label,
    title,
    body: html`<p class="text-accent/70 mx-auto max-w-[620px] text-center">${text}</p>`,
    actions: html`<form
      action="${action}"
      class="flex flex-col items-center justify-center gap-y-4 md:flex-row md:gap-x-4"
      data-ns-animate="true"
      method="get"
    >
      <label class="sr-only" for="${id}-email">Email</label
      ><input
        class="h-12 w-[89%] rounded-full border border-accent/40 px-[18px] py-3 text-tagline-1 text-white placeholder:text-tagline-1 placeholder:text-white/60 md:w-[438px]"
        id="${id}-email"
        name="email"
        placeholder="Enter your email"
        required
        type="email"
      />
      <div class="w-[89%] md:w-auto">
        ${button({ label: submit, type: 'submit', variant: 'green', width: 'w-full md:w-auto' })}
      </div>
    </form>`,
  });
}

module.exports = { cta, emailCta };
