/*
 * Sections of the home page (src/pages/index.js). The text comes from the page source; the
 * illustrations are in home-art.js.
 *
 *   homeHero        dark teal banner: label, heading, one short sentence, buttons, three highlights
 *                   and two dashboard screenshots
 *   whyMt5          heading with text and a button, then four cards with an illustration each
 *   processSteps    heading and button, then numbered steps that turn dark on hover
 *   benefits        centred heading and button, then the cards of benefitsBento()
 *   includes        centred heading and button, a wall of feature icons, then numbered cards
 *   compareOptions  centred heading and text, then one card per option with a short list
 *   audience        heading and button, then one card with an icon for each kind of client
 *   homeFaq         heading and button on the left, the questions on the right
 */
'use strict';

const { html, cls } = require('./html');
const { button } = require('./button');
const { eyebrow } = require('./parts');
const { faqItem } = require('./faq');
const { makeId } = require('./ids');
const art = require('./home-art');

const LEFT_ON_DESKTOP = 'flex items-center justify-center lg:items-start lg:justify-start';

function homeSection(id, content) {
  return html`<section aria-labelledby="${id}" class="py-[60px] lg:py-[80px] xl:py-[112px]">
    <div class="main-container">${content}</div>
  </section>`;
}

// Secondary (white) button used next to the home section headings.
function sideButton(link) {
  return link && button({ ...link, variant: 'light', wrap: '' });
}

// Small tick in front of list items.
function tickItem(text) {
  return html`<li class="flex items-center gap-x-2 text-tagline-2 text-secondary">
    <span
      ><svg class="size-4 stroke-secondary" fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M13.3337 4L6.00033 11.3333L2.66699 8"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></path></svg></span
    >${text}
  </li>`;
}

// Label and heading on the left, text and a button on the right (stacked on small screens).
function splitHeading({ id, eyebrow: label, title, text, button: link }) {
  return html`<div class="flex flex-col items-center gap-x-10 gap-y-5 lg:flex-row xl:gap-x-18 lg:gap-y-0">
    <div class="w-full space-y-5 lg:w-1/2">
      ${eyebrow(label, { wrap: LEFT_ON_DESKTOP })}
      <h2 class="text-center lg:max-w-[500px] lg:text-left" data-text-reveal="true" id="${id}">${title}</h2>
    </div>
    <div class="w-full space-y-6 text-center lg:w-1/2 lg:text-left">
      ${text && html`<p class="mx-auto max-w-[560px] lg:mx-0" data-text-reveal="true">${text}</p>`}
      <div data-ns-animate="true">${sideButton(link)}</div>
    </div>
  </div>`;
}

// Centred label, heading, optional text and an optional button under them.
function centerHeading({ id, eyebrow: label, title, text, button: link, narrow }) {
  return html`<div class="space-y-8">
    <div class="space-y-5">
      ${eyebrow(label)}
      <div class="${cls(narrow && 'mx-auto max-w-[600px]', 'space-y-3 text-center')}">
        <h2 data-text-reveal="true" id="${id}">${title}</h2>
        ${text && html`<p class="mx-auto max-w-[650px]" data-text-reveal="true">${text}</p>`}
      </div>
    </div>
    ${link && html`<div class="text-center" data-ns-animate="true">${sideButton(link)}</div>`}
  </div>`;
}

// Label, heading and button for the left column of a two-column section.
function sideHeading({ id, eyebrow: label, title, button: link }) {
  return html`<div class="space-y-8 lg:space-y-14">
    <div class="space-y-5">
      ${eyebrow(label, { wrap: LEFT_ON_DESKTOP })}
      <div class="space-y-3 text-center lg:w-[80%] lg:text-left">
        <h2 data-text-reveal="true" id="${id}">${title}</h2>
      </div>
    </div>
    <div class="text-center lg:text-left" data-ns-animate="true">${sideButton(link)}</div>
  </div>`;
}

function twoColumns(left, right) {
  return html`<div class="grid grid-cols-12 items-start gap-y-6 md:gap-y-0 lg:gap-x-18">
    <div class="col-span-12 md:col-span-6 lg:col-span-6">${left}</div>
    <div class="col-span-12 md:col-span-6 lg:col-span-6" data-ns-animate="true">${right}</div>
  </div>`;
}

// Numbered card that turns dark on hover (process steps, included features).
function stepCard({ title, text }, index) {
  return html`<div
    class="group/process-card flex h-full w-full flex-col items-start gap-10 rounded-3xl bg-white p-6 transition-colors duration-500 ease-out hover:bg-background-15 md:min-h-[275px]"
  >
    <span
      class="rounded-full border border-stroke-1 px-5 py-1.5 font-medium text-secondary transition-all duration-400 ease-out group-hover/process-card:border-transparent group-hover/process-card:bg-ns-green group-hover/process-card:text-background-15"
      >${String(index + 1).padStart(2, '0')}</span
    >
    <div class="space-y-3 overflow-hidden transition-[height] duration-600 ease-out h-auto">
      <h3 class="text-heading-6 transition-colors duration-400 ease-out group-hover/process-card:text-white">
        ${title}
      </h3>
      <div
        class="h-px w-full bg-stroke-3 transition-colors duration-400 ease-out group-hover/process-card:bg-accent/40"
      ></div>
      <p class="text-secondary/60 transition-colors duration-400 ease-out group-hover/process-card:text-accent/80">
        ${text}
      </p>
    </div>
  </div>`;
}

/*
 *   homeHero({
 *     badge: { text: 'MT5 White Label', link: { label: 'Learn more', href: '/pages/mt5-white-label.html' } },
 *     title: 'MT5 White Label Solution for',
 *     accent: 'Forex Brokers',           // optional ending of the heading in lime
 *     lead: 'One or two short sentences.',
 *     buttons: [{ label: 'Get Started', href: '...' }, { label: 'Learn More', href: '...' }],
 *     highlights: ['Your Brand Everywhere', ...],
 *   })
 *
 * Dark teal banner with the brand wave artwork: the text on the left, the dashboard screenshots
 * and an activity card on the right (below the text on tablets, left out on phones). The artwork
 * drifts slowly, the badge dot pulses and the highlights come in one by one; the screenshots
 * move as described in home-art.js.
 */
function homeHero({ badge, title, accent, lead, buttons, highlights }) {
  return html`<section
    aria-labelledby="page-title"
    class="relative overflow-hidden bg-background-15 pt-[140px] pb-[80px] md:pb-[120px] lg:pt-[190px] lg:pb-[130px]"
    data-hero-parallax="true"
  >
    <img
      alt=""
      aria-hidden="true"
      class="absolute inset-y-0 right-0 h-full w-full animate-drift object-cover opacity-70 will-change-transform motion-reduce:animate-none lg:w-[75%] lg:[mask-image:linear-gradient(to_right,transparent,black_45%)]"
      decoding="async"
      height="1000"
      src="/images/banners/abstract-teal-waves.webp"
      width="1000"
    />
    <div
      aria-hidden="true"
      class="absolute inset-0 bg-linear-to-r from-background-15 via-background-15/90 to-background-15/20"
    ></div>
    <div class="main-container relative grid items-center gap-16 lg:grid-cols-12">
      <div class="space-y-7 text-center lg:col-span-6 lg:text-left">
        <div data-ns-animate="true">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-inter-tight text-tagline-3 text-white"
            ><span aria-hidden="true" class="relative flex size-2"
              ><span
                class="absolute inline-flex size-full animate-ping rounded-full bg-ns-green opacity-75 motion-reduce:animate-none"
              ></span
              ><span class="relative inline-flex size-2 rounded-full bg-ns-green"></span></span
            >${badge.text} <a class="text-ns-green underline" href="${badge.link.href}">${badge.link.label}</a></span
          >
        </div>
        <h1 class="font-medium text-white" data-text-reveal="true" id="page-title">
          ${title}${accent && html` <span class="text-ns-green">${accent}</span>`}
        </h1>
        <p class="mx-auto max-w-[540px] text-tagline-lg text-white/80 lg:mx-0" data-text-reveal="true">${lead}</p>
        <div
          class="flex flex-col items-center justify-center gap-y-4 md:flex-row md:gap-x-4 lg:justify-start"
          data-ns-animate="true"
        >
          ${buttons.map((link, i) =>
            button({
              ...link,
              variant: i === 0 ? 'green' : 'light',
              wrap: 'inline-block w-[80%] md:w-auto',
              width: 'w-full md:w-auto',
            }),
          )}
        </div>
        <ul class="mx-auto flex max-w-max flex-col gap-3 text-left lg:mx-0">
          ${highlights.map(
            (item) =>
              html`<li class="flex items-center gap-3 text-tagline-1 text-white/90" data-ns-animate="true">
                <span class="grid size-6 shrink-0 place-items-center rounded-full bg-ns-green" aria-hidden="true"
                  ><svg
                    class="size-3.5 text-background-15"
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 6 9 17l-5-5" /></svg
                ></span>
                ${item}
              </li>`,
          )}
        </ul>
      </div>
      ${art.heroScreens}
    </div>
  </section>`;
}

/*
 *   whyMt5({ eyebrow, title, text, button: { label, href }, cards: [{ title, text }, ... four] })
 */
function whyMt5({ eyebrow: label, title, text, button: link, cards }) {
  const id = makeId(title);
  return homeSection(
    id,
    html`<div class="space-y-10 xl:space-y-18">
      ${splitHeading({ id, eyebrow: label, title, text, button: link })}
      <div class="grid grid-cols-12 lg:gap-6 max-lg:gap-y-5">
        ${cards.map(
          (card, i) =>
            html`<div class="col-span-12 lg:col-span-6" data-ns-animate="true">
              <div class="w-full space-y-14 overflow-hidden rounded-[20px] bg-white pt-12 h-auto min-h-[442px] pb-6">
                ${art.whyMt5[i]}
                <div class="space-y-2 text-center">
                  <h3 class="text-heading-5" data-text-reveal="true">${card.title}</h3>
                  <p class="px-6" data-text-reveal="true">${card.text}</p>
                </div>
              </div>
            </div>`,
        )}
      </div>
    </div>`,
  );
}

/*
 *   processSteps({ eyebrow, title, text, button, steps: [{ title, text }, ...] })
 */
function processSteps({ eyebrow: label = 'Process', title, text, button: link, steps }) {
  const id = makeId(title);
  return homeSection(
    id,
    html`<div class="space-y-18">
      ${splitHeading({ id, eyebrow: label, title, text, button: link })}
      <div class="grid grid-cols-12 items-stretch gap-y-5 md:gap-x-4 lg:gap-y-4 lg:grid-cols-6 xl:grid-cols-5">
        ${steps.map(
          (step, i) =>
            html`<div class="col-span-12 flex md:col-span-6 lg:col-span-2 xl:col-span-1" data-ns-animate="true">
              ${stepCard(step, i)}
            </div>`,
        )}
      </div>
    </div>`,
  );
}

/*
 *   benefits({ eyebrow, title, button, cards: [{ title, text }, ... four] })
 */
function benefits({ eyebrow: label = 'Benefits', title, button: link, cards }) {
  const id = makeId(title);
  return homeSection(
    id,
    html`<div class="space-y-8 lg:space-y-18">
      ${centerHeading({ id, eyebrow: label, title, button: link })} ${art.benefitsBento(cards)}
    </div>`,
  );
}

/*
 *   includes({
 *     eyebrow, title, button,
 *     icons: [['risk-management'], ['branding', 'liquidity-bridge'], ...],  // columns of the icon wall
 *     cards: [{ title, text }, ...],
 *   })
 * Icons are the files in images/icons/features/. Every second column sits a little lower.
 */
function includes({ eyebrow: label = 'Features', title, button: link, icons, cards }) {
  const id = makeId(title);
  const tile = (name) =>
    html`<div
      class="flex size-[80px] items-center justify-center rounded-xl bg-white md:size-[104px] [filter:drop-shadow(0_2px_5px_rgba(0,1,15,0.08))_drop-shadow(0_8px_8px_rgba(0,1,15,0.06))_drop-shadow(0_19px_11px_rgba(0,1,15,0.04))_drop-shadow(0_34px_14px_rgba(0,1,15,0.02))_drop-shadow(0_53px_15px_rgba(0,1,15,0))]"
    >
      <figure class="relative isolate size-10 md:size-12" data-logo-wall-item="true" data-state="">
        <img
          alt=""
          class="size-full origin-center object-contain data-[state=swapping]:absolute data-[state=swapping]:inset-0 data-[state=swapping]:will-change-transform motion-reduce:data-[state=swapping]:will-change-auto text-transparent"
          data-state=""
          decoding="async"
          height="48"
          loading="lazy"
          src="/images/icons/features/${name}.svg"
          width="48"
        />
      </figure>
    </div>`;
  return homeSection(
    id,
    html`<div class="space-y-8 lg:space-y-18">
      ${centerHeading({ id, eyebrow: label, title, button: link, narrow: true })}
      <div class="grid grid-cols-12" data-ns-animate="true">
        <div
          class="col-span-12 grid grid-cols-3 justify-items-center gap-4 md:grid-cols-5 lg:flex lg:flex-wrap lg:items-center lg:justify-center"
          data-logo-wall="true"
        >
          ${icons.map(
            (column, i) =>
              html`<div
                class="${cls('contents lg:flex lg:flex-col lg:items-center lg:gap-4', i % 2 === 1 && 'lg:translate-y-10')}"
              >
                ${column.map(tile)}
              </div>`,
          )}
        </div>
      </div>
      <div class="grid grid-cols-12 gap-y-4 md:gap-x-4">
        ${cards.map(
          (card, i) =>
            html`<div class="col-span-12 flex md:col-span-6 lg:col-span-3" data-ns-animate="true">
              ${stepCard(card, i)}
            </div>`,
        )}
      </div>
    </div>`,
  );
}

/*
 *   compareOptions({
 *     eyebrow, title, text,
 *     options: [{ title, text, points: ['Lowest cost', ...], href, recommended: true }],
 *   })
 * The recommended option gets a lime label and the dark button.
 */
function compareOptions({ eyebrow: label = 'Compare', title, text, options }) {
  const id = makeId(title);
  const heading = (option) =>
    option.recommended
      ? html`<div class="flex items-center justify-between">
          <h3 class="text-heading-6">${option.title}</h3>
          <span class="rounded-full bg-ns-green px-3 py-1 text-tagline-3 text-background-15">Recommended</span>
        </div>`
      : html`<h3 class="text-heading-6">${option.title}</h3>`;
  return homeSection(
    id,
    html`<div class="space-y-8 lg:space-y-18">
      ${centerHeading({ id, eyebrow: label, title, text })}
      <div class="grid grid-cols-12 items-stretch gap-y-6 md:gap-x-6 lg:gap-y-0">
        ${options.map(
          (option) =>
            html`<div class="col-span-12 md:col-span-6 lg:col-span-4" data-ns-animate="true">
              <div class="flex h-full flex-col items-start justify-between gap-y-14 rounded-[20px] bg-white p-6">
                <div class="w-full space-y-10">
                  <div class="space-y-1">
                    ${heading(option)}
                    <p class="text-tagline-2">${option.text}</p>
                  </div>
                  <div class="space-y-6">
                    <p class="text-secondary">At a glance:</p>
                    <ul class="space-y-4">
                      ${option.points.map(tickItem)}
                    </ul>
                  </div>
                </div>
                <div class="w-full">
                  ${button({
                    label: 'Learn More',
                    href: option.href,
                    variant: option.recommended ? 'dark' : 'light',
                    subtle: !option.recommended,
                    wrap: 'block w-full',
                    width: 'w-full',
                    center: true,
                    ariaLabel: `Learn more about the ${option.title}`,
                  })}
                </div>
              </div>
            </div>`,
        )}
      </div>
    </div>`,
  );
}

/*
 *   audience({ eyebrow, title, button, items: ['New brokers launching with a clear business plan', ...] })
 *     items appear as cards with an icon, three a row on large screens; shapes (optional) picks
 *     the icons from the site-icons font, one per item.
 */
function audience({ eyebrow: label = 'Audience', title, button: link, items, shapes = [27, 28, 29, 30, 31, 32] }) {
  const id = makeId(title);
  return homeSection(
    id,
    html`<div class="space-y-14 lg:space-y-[70px]">
      ${splitHeading({ id, eyebrow: label, title, button: link })}
      <ul class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        ${items.map(
          (item, i) =>
            html`<li class="flex items-center gap-x-5 rounded-[20px] bg-white p-5 md:p-6" data-ns-animate="true">
              <span
                aria-hidden="true"
                class="flex size-14 shrink-0 items-center justify-center rounded-full bg-background-2 text-[34px] text-background-15 ns-shape-${shapes[i % shapes.length]}"
              ></span>
              <p class="text-tagline-1 text-secondary">${item}</p>
            </li>`,
        )}
      </ul>
    </div>`,
  );
}

/*
 *   homeFaq({ eyebrow, title, button, items: [{ question, answer }, ...] })
 */
function homeFaq({ eyebrow: label = 'FAQ', title = 'FAQs', button: link, items }) {
  const id = makeId(title);
  return homeSection(
    id,
    twoColumns(
      sideHeading({ id, eyebrow: label, title, button: link }),
      html`<div class="w-full space-y-2" data-faq-accordion="true">
        ${items.map((item, i) => faqItem(item, i === 0, id, i + 1, { reveal: true }))}
      </div>`,
    ),
  );
}

module.exports = { homeHero, whyMt5, processSteps, benefits, includes, compareOptions, audience, homeFaq };
