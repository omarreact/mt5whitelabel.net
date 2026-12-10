/*
 * Site header: skip link, the header bar with the desktop mega menus, and the mobile menu.
 * The menus are built from `navigation` in src/site.js.
 *
 * `current` is the path of the page being built (/pages/b-book.html). Links to it get
 * aria-current="page", and the menu button whose menu contains it gets data-current, so the
 * current page and section are highlighted (Tailwind's aria-[current=page]: and data-current:).
 */
'use strict';

const { html, cls } = require('./html');
const { lucideIcon } = require('./icons');
const { button } = require('./button');
const { navigation } = require('../site');

// Escapes & < > in plain-text labels from src/site.js.
function escape(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function currentAttr(href, current) {
  return href === current ? ' aria-current="page"' : '';
}

// The links of a menu, without the group headings
function menuEntries(menu) {
  return menu.columns.flat().filter((entry) => entry.href);
}

const TOP_LINK =
  'text-tagline-1 text-secondary/60 hover:border-stroke-2 hover:text-secondary flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent px-3 py-2 font-normal transition-all duration-200 2xl:px-4';

// ---------------------------------------------------------------- desktop

function megaMenuEntry(entry, current) {
  if (entry.heading) {
    return html`<li class="px-3 pt-1.5 pb-1">
      <p class="text-tagline-3 font-normal text-secondary/60 uppercase">${escape(entry.heading)}</p>
    </li>`;
  }
  return html`<li>
    <a
      class="group relative flex items-start gap-2.5 rounded-[10px] p-3"
      ${currentAttr(entry.href, current)}
      href="${entry.href}"
      ><div
        class="absolute inset-0 rounded-[10px] bg-background-3 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=page]:opacity-100"
        aria-hidden="true"
      ></div>
      <div
        class="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-stroke-1 bg-white p-1"
      >
        ${lucideIcon(entry.icon, 'size-[17px] stroke-secondary')}
      </div>
      <div class="relative z-10 space-y-0.5">
        <p class="text-tagline-1 font-normal text-secondary">${escape(entry.title)}</p>
        <p class="text-tagline-3 font-normal text-secondary/60">${escape(entry.text)}</p>
      </div></a
    >
  </li>`;
}

function megaMenuCard(card, current) {
  return html`<a
    class="group flex w-full min-w-0 flex-1 self-stretch rounded-[14px]"
    ${currentAttr(card.href, current)}
    href="${card.href}"
    ><figure class="relative min-h-[280px] w-full flex-1 overflow-hidden rounded-[14px]">
      <img
        class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        src="${card.image}"
        alt=""
        width="${card.size || 720}"
        height="${card.size || 720}"
        loading="lazy"
        decoding="async"
      />
      <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" aria-hidden="true"></div>
      <figcaption
        class="absolute right-4 bottom-4 left-4 space-y-1 transition-all duration-500 ease-in-out group-hover:bottom-5"
      >
        <p class="text-heading-6 font-medium text-white">${escape(card.title)}</p>
        <p class="max-w-65 text-tagline-3 font-normal text-white/70">${escape(card.text)}</p>
      </figcaption>
    </figure></a
  >`;
}

function megaMenu(menu, current) {
  const isCurrent = [...menuEntries(menu), menu.card].some((entry) => entry.href === current);
  const panelId = `${menu.id}-mega-menu`;
  return html`<li data-menu="${panelId}" class="group/nav py-2.5">
    <button
      type="button"
      ${isCurrent && 'data-current'}
      class="${TOP_LINK} cursor-pointer data-current:border-stroke-2 data-current:text-secondary"
      aria-expanded="false"
      aria-controls="${panelId}"
    >
      <span>${escape(menu.label)}</span
      ><span
        class="block origin-center translate-y-px transition-[rotate] duration-300 ease-[ease] group-hover/nav:rotate-180 group-focus-within/nav:rotate-180 group-data-open/nav:rotate-180"
        aria-hidden="true"
        ><svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          class="size-4 stroke-current stroke-[1.5]"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"></path></svg
      ></span>
    </button>
    <div
      class="pointer-events-none absolute top-full left-1/2 z-40 h-3 w-screen -translate-x-1/2 bg-transparent opacity-0 transition-opacity duration-300 ease-[ease] group-data-open/nav:pointer-events-auto group-data-open/nav:opacity-100"
      aria-hidden="true"
    ></div>
    <div
      id="${panelId}"
      class="pointer-events-none invisible absolute top-full left-1/2 z-50 mt-3 w-4/5 -translate-x-1/2 translate-y-2.5 cursor-auto rounded-[20px] border border-stroke-1 bg-white p-5 opacity-0 shadow-lg max-xl:hidden! data-open:pointer-events-auto data-open:visible data-open:translate-y-0 data-open:animate-menu-in data-open:opacity-100"
    >
      <div class="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:gap-8">
        ${menu.columns.map(
          (column) =>
            html`<ul class="w-full shrink-0 space-y-1 lg:w-60">
              ${column.map((entry) => megaMenuEntry(entry, current))}
            </ul>`,
        )}
        ${megaMenuCard(menu.card, current)}
      </div>
    </div>
  </li>`;
}

function topLink(item, current) {
  return html`<li class="py-2.5">
    <a
      class="${TOP_LINK} aria-[current=page]:border-stroke-2 aria-[current=page]:text-secondary"
      ${currentAttr(item.href, current)}
      href="${item.href}"
      ><span>${escape(item.label)}</span></a
    >
  </li>`;
}

function headerBar(current) {
  return html`<header>
    <div
      data-header-bar
      class="lp:max-w-[1290px]! fixed left-1/2 z-50 mx-auto w-full max-w-[350px] -translate-x-1/2 transition-all duration-500 ease-in-out min-[425px]:max-w-[375px] min-[500px]:max-w-[450px] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] top-5"
    >
      <div
        class="flex w-full items-center justify-between rounded-full bg-white px-2.5 py-2.5 backdrop-blur-[25px] xl:py-0"
        data-ns-animate="true"
      >
        <div>
          <a href="/index.html" ${currentAttr('/index.html', current)}
            ><figure class="hidden lg:block">
              <img
                src="/images/brand/logo-dark.webp"
                alt="MT5 White Label"
                width="150"
                height="44"
                class="h-11 w-auto"
                decoding="async"
              />
            </figure>
            <figure class="block max-w-[44px] lg:hidden">
              <img
                class="block w-full"
                src="/images/brand/logo-mark-dark.webp"
                alt="MT5 White Label"
                width="44"
                height="44"
                decoding="async"
              /></figure
          ></a>
        </div>
        <nav class="hidden items-center xl:flex" aria-label="Primary">
          <ul class="flex items-center">
            ${navigation.map((item) => (item.columns ? megaMenu(item, current) : topLink(item, current)))}
          </ul>
        </nav>
        <div class="hidden items-center justify-center xl:flex">
          ${button({ label: 'Contact Us', href: '/pages/contact-us.html', current })}
        </div>
        <div class="block xl:hidden">
          <button
            data-mobile-nav-open
            type="button"
            class="bg-background-4 flex size-12 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full"
            aria-label="Open menu"
          >
            <span class="bg-stroke-9 block h-0.5 w-6"></span><span class="bg-stroke-9 block h-0.5 w-6"></span
            ><span class="bg-stroke-9 block h-0.5 w-6"></span>
          </button>
        </div>
      </div>
    </div>
  </header>`;
}

// ---------------------------------------------------------------- mobile

const CHEVRON = '<path d="M10 12L14 8L10 4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>';

function mobileTopItem(item, current) {
  if (!item.columns) {
    return html`<li>
      <a
        class="block text-heading-6 text-secondary transition-colors"
        ${currentAttr(item.href, current)}
        href="${item.href}"
        >${escape(item.label)}</a
      >
    </li>`;
  }
  return html`<li>
    <button
      type="button"
      class="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-heading-6 text-secondary transition-colors"
      data-mega="${item.id}"
      aria-expanded="false"
    >
      ${escape(item.label)}<svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="none"
        class="size-4.5 shrink-0 stroke-secondary"
      >
        ${CHEVRON}
      </svg>
    </button>
  </li>`;
}

function mobilePanel(menu, current) {
  return html`<div
    class="absolute inset-0 z-10 flex flex-col bg-white pointer-events-none invisible translate-x-full transition-[translate,visibility] duration-650 ease-[cubic-bezier(.22,1,.36,1)] data-open:pointer-events-auto data-open:visible data-open:translate-none"
    data-panel="${menu.id}"
  >
    <div class="flex items-center gap-2 border-b border-stroke-1 bg-white px-4 py-4">
      <button
        data-mobile-nav-back
        type="button"
        class="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
        aria-label="Back to menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="none"
          class="size-5 rotate-180 stroke-current"
        >
          ${CHEVRON}
        </svg>
      </button>
      <p class="min-w-0 flex-1 truncate text-base font-semibold text-secondary">${escape(menu.label)}</p>
    </div>
    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
      <ul class="space-y-1">
        ${menu.columns.flat().map((entry) =>
          entry.heading
            ? html`<li class="px-4 py-1.5">
                <p class="text-tagline-3 text-secondary/60 uppercase">${escape(entry.heading)}</p>
              </li>`
            : html`<li>
                <a
                  class="block rounded-lg px-4 py-3 text-heading-6 text-secondary transition-colors hover:bg-background-4"
                  ${currentAttr(entry.href, current)}
                  href="${entry.href}"
                  >${escape(entry.title)}</a
                >
              </li>`,
        )}
      </ul>
    </div>
  </div>`;
}

function mobileNav(current) {
  const menus = navigation.filter((item) => item.columns);
  const contact = { label: 'Contact Us', href: '/pages/contact-us.html' };
  return html`<button
      data-mobile-nav-backdrop
      type="button"
      class="fixed inset-0 z-60 bg-secondary/40 opacity-0 xl:hidden pointer-events-none transition-opacity duration-450 ease-[ease] data-open:pointer-events-auto data-open:opacity-100"
      aria-label="Close menu"
      tabindex="-1"
    ></button>
    <aside
      id="mobile-nav-sidebar"
      class="fixed top-0 left-0 z-70 flex h-dvh w-full flex-col overflow-hidden bg-white shadow-xl md:w-[min(100vw,22rem)] xl:hidden pointer-events-none invisible -translate-x-full transition-[translate,visibility] duration-750 ease-[cubic-bezier(.22,1,.36,1)] data-open:pointer-events-auto data-open:visible data-open:translate-none"
      aria-hidden="true"
    >
      <div class="flex min-h-0 flex-1 flex-col" data-mobile-root="true">
        <div class="flex items-center justify-between border-b border-stroke-1 bg-white px-7 py-5">
          <a class="block w-full max-w-[44px]" ${currentAttr('/index.html', current)} href="/index.html"
            ><img
              class="size-full object-cover"
              src="/images/brand/logo-mark-dark.webp"
              alt="MT5 White Label"
              width="44"
              height="44"
              decoding="async" /></a
          ><button
            data-mobile-nav-close
            type="button"
            class="flex size-9 cursor-pointer items-center justify-center rounded-md text-secondary transition-all duration-300 hover:bg-background-4"
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" class="size-5 stroke-current">
              <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </button>
        </div>
        <nav class="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-7" aria-label="Mobile">
          <ul class="space-y-6">
            ${[...navigation, contact].map((item) => mobileTopItem(item, current))}
          </ul>
        </nav>
      </div>
      ${menus.map((menu) => mobilePanel(menu, current))}
    </aside>`;
}

function header(current) {
  return html`<a
      href="#main-content"
      class="sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:m-0 focus:h-auto focus:w-auto focus:overflow-visible focus:[clip-path:none] focus:whitespace-normal focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-secondary"
      >Skip to content</a
    >
    ${headerBar(current)} ${mobileNav(current)}`;
}

module.exports = { header };
