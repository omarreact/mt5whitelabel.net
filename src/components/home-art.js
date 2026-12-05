/*
 * Illustrations of the home page sections: animated cards, charts and mock interface elements.
 * They are artwork, not content, so they are kept apart from the page text in src/pages/index.js.
 * js/main.js animates them through their data-* attributes.
 */
'use strict';

const { html } = require('./html');

// Hero: a large dashboard screenshot with a smaller one overlapping its lower left corner, both
// in frosted frames, plus a card of back-office activity. Shown from the md breakpoint up.
// Movement: the frames bob up and down (animate-float), a band of light crosses the large one
// (animate-sheen) and the activity card shows one event after another (animate-feed, 3s each).
// js/main.js shifts the [data-depth] layers a little with the pointer. All of it stops with
// reduced motion.
const screenshot = (name, alt, sizes, cls) =>
  html`<img
    alt="${alt}"
    class="${cls}"
    decoding="async"
    height="793"
    sizes="${sizes}"
    src="/images/banners/${name}-1600.webp"
    srcset="
      /images/banners/${name}-640.webp   640w,
      /images/banners/${name}-1080.webp 1080w,
      /images/banners/${name}-1600.webp 1600w,
      /images/banners/${name}-2400.webp 2400w
    "
    width="1600"
  />`;

const lucide = (paths) =>
  `<svg class="size-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">${paths}</svg>`;

// Example events, like the figures in the screenshots (Lucide icons, ISC licence).
const ACTIVITY = [
  {
    title: 'New client registered',
    icon: lucide(
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6M22 11h-6" />',
    ),
  },
  {
    title: 'Deposit approved',
    icon: lucide(
      '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
    ),
  },
  { title: 'Order executed', icon: lucide('<path d="M22 7 13.5 15.5l-5-5L2 17" /><path d="M16 7h6v6" />') },
  { title: 'Withdrawal processed', icon: lucide('<path d="M7 7h10v10" /><path d="M7 17 17 7" />') },
];
const FEED_DELAY = ['', '[animation-delay:3s]', '[animation-delay:6s]', '[animation-delay:9s]'];
const PARALLAX = 'transition-[translate] duration-700 ease-out';

const activityFeed = html`<div
  aria-hidden="true"
  class="absolute -top-8 left-6 z-10 h-[68px] w-[290px] ${PARALLAX} lg:left-10"
  data-depth="2.2"
>
  ${ACTIVITY.map(
    (item, i) =>
      html`<div
        class="absolute inset-0 flex animate-feed items-center gap-3 rounded-2xl bg-white px-4 shadow-[0_20px_40px_rgba(0,0,0,0.25)] motion-reduce:animate-none ${
          i ? 'opacity-0' : ''
        } ${FEED_DELAY[i]}"
      >
        <span class="grid size-10 shrink-0 place-items-center rounded-full bg-ns-green text-background-15"
          >${item.icon}</span
        >
        <div class="min-w-0 flex-1">
          <p class="text-tagline-2 font-medium text-secondary">${item.title}</p>
          <p class="text-tagline-3 text-secondary/60">Just now</p>
        </div>
        <span class="relative flex size-2.5">
          <span
            class="absolute inline-flex size-full animate-ping rounded-full bg-ns-green opacity-75 motion-reduce:animate-none"
          ></span>
          <span class="relative inline-flex size-2.5 rounded-full bg-background-15"></span>
        </span>
      </div>`,
  )}
</div>`;

const heroScreens = html`<div class="relative hidden md:block lg:col-span-6 lg:-mr-[18%]" data-ns-animate="true">
  <div class="${PARALLAX}" data-depth="1">
    <div
      class="relative animate-float rounded-[22px] bg-white/10 p-2 shadow-[0_40px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/20 backdrop-blur motion-reduce:animate-none"
    >
      ${screenshot(
        'dashboard-overview',
        'Broker dashboard with daily trading volume, clients by region and active accounts',
        '(min-width: 1024px) 60vw, (min-width: 768px) 90vw, 1px',
        'block w-full rounded-2xl',
      )}
      <div aria-hidden="true" class="pointer-events-none absolute inset-2 overflow-hidden rounded-2xl">
        <div
          class="absolute inset-y-0 left-0 w-1/4 animate-sheen bg-linear-to-r from-transparent via-white/30 to-transparent motion-reduce:hidden"
        ></div>
      </div>
    </div>
  </div>
  <div class="absolute -bottom-12 -left-3 w-[52%] ${PARALLAX} lg:-left-12" data-depth="1.8">
    <div
      class="animate-float rounded-[18px] bg-white/10 p-1.5 shadow-[0_30px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/25 backdrop-blur [animation-delay:-3.5s] [animation-duration:6s] motion-reduce:animate-none"
    >
      ${screenshot(
        'dashboard-payments',
        'Payments overview with deposits, withdrawals and approved requests',
        '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 1px',
        'block w-full rounded-xl',
      )}
    </div>
  </div>
  ${activityFeed}
</div>`;

const marketsCarousel = html`<div class="relative z-30 h-[224px]">
  <div class="relative z-30 h-full" data-features-carousel="true">
    <div class="relative z-30 h-full w-full" data-features-carousel-list="true">
      <div
        class="absolute top-0 left-1/2 h-[192px] w-[340px] -translate-x-1/2 space-y-8 rounded-2xl border border-stroke-1 bg-white px-5 py-6 shadow-8 xl:w-[380px] xl:px-[42px] origin-top"
      >
        <p class="text-tagline-lg text-secondary">Monthly revenue</p>
        <div class="space-y-4">
          <h3 class="text-heading-5">$48,290</h3>
          <div class="flex items-center gap-x-3">
            <div class="inline-block rounded-full bg-background-15 px-[14px] py-2 text-white">
              <span class="flex items-center gap-x-1 text-tagline-lg font-normal text-ns-green"
                >+17%<svg
                  class="size-6 stroke-ns-green"
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path></svg
              ></span>
            </div>
            <p class="text-tagline-lg text-secondary">vs last month</p>
          </div>
        </div>
      </div>
      <div
        class="absolute top-0 left-1/2 h-[192px] w-[340px] -translate-x-1/2 space-y-8 rounded-2xl border border-stroke-1 bg-white px-5 py-6 shadow-8 xl:w-[380px] xl:px-[42px] origin-top"
      >
        <p class="text-tagline-lg text-secondary">Active traders</p>
        <div class="space-y-4">
          <h3 class="text-heading-5">12,480</h3>
          <div class="flex items-center gap-x-3">
            <div class="inline-block rounded-full bg-background-15 px-[14px] py-2 text-white">
              <span class="flex items-center gap-x-1 text-tagline-lg font-normal text-ns-green"
                >+12%<svg
                  class="size-6 stroke-ns-green"
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path></svg
              ></span>
            </div>
            <p class="text-tagline-lg text-secondary">vs last month</p>
          </div>
        </div>
      </div>
      <div
        class="absolute top-0 left-1/2 h-[192px] w-[340px] -translate-x-1/2 space-y-8 rounded-2xl border border-stroke-1 bg-white px-5 py-6 shadow-8 xl:w-[380px] xl:px-[42px] origin-top"
      >
        <p class="text-tagline-lg text-secondary">New accounts</p>
        <div class="space-y-4">
          <h3 class="text-heading-5">1,842</h3>
          <div class="flex items-center gap-x-3">
            <div class="inline-block rounded-full bg-background-15 px-[14px] py-2 text-white">
              <span class="flex items-center gap-x-1 text-tagline-lg font-normal text-ns-green"
                >+24%<svg
                  class="size-6 stroke-ns-green"
                  fill="none"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path></svg
              ></span>
            </div>
            <p class="text-tagline-lg text-secondary">vs last month</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-y-0 left-0 z-30 w-24 bg-linear-to-r from-white to-transparent"></div>
  <div class="pointer-events-none absolute inset-y-0 right-0 z-30 w-24 bg-linear-to-l from-white to-transparent"></div>
</div>`;

const accountModes = html`<div
  class="relative mx-auto flex h-[224px] w-[90%] items-center justify-center overflow-hidden md:w-full lg:w-[85%] xl:w-full"
>
  <svg
    class=""
    data-feature-chart="true"
    fill="none"
    height="218"
    viewBox="0 0 510 218"
    width="510"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect fill="#1A1A1C" fill-opacity="0.05" height="157" rx="8.4375" width="16.875" y="61"></rect>
    <path
      d="M 8.4375 209.5625 V 84.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="98" rx="8.4375" width="16.875" x="32.875" y="120"></rect>
    <path
      d="M 41.3125 209.5625 V 160.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="66" rx="8.4375" width="16.875" x="65.75" y="152"></rect>
    <path
      d="M 74.1875 209.5625 V 182.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="144" rx="8.4375" width="16.875" x="98.625" y="74"></rect>
    <path
      d="M 107.0625 209.5625 V 97.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="152" rx="8.4375" width="16.875" x="131.5" y="66"></rect>
    <path
      d="M 139.9375 209.5625 V 134.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="79" rx="8.4375" width="16.875" x="164.375" y="139"></rect>
    <path
      d="M 172.8125 209.5625 V 182.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="199" rx="8.4375" width="16.875" x="197.25" y="19"></rect>
    <path
      d="M 205.6875 209.5625 V 46.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="130" rx="8.4375" width="16.875" x="230.125" y="88"></rect>
    <path
      d="M 238.5625 209.5625 V 111.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="163" rx="8.4375" width="16.875" x="263" y="55"></rect>
    <path
      d="M 271.4375 209.5625 V 127.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="204" rx="8.4375" width="16.875" x="295.875" y="14"></rect>
    <path
      d="M 304.3125 209.5625 V 47.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="130" rx="8.4375" width="16.875" x="328.75" y="88"></rect>
    <path
      d="M 337.1875 209.5625 V 111.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="163" rx="8.4375" width="16.875" x="361.625" y="55"></rect>
    <path
      d="M 370.0625 209.5625 V 89.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="148" rx="8.4375" width="16.875" x="394.5" y="70"></rect>
    <path
      d="M 402.9375 209.5625 V 102.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="218" rx="8.4375" width="16.875" x="427.375"></rect>
    <path
      d="M 435.8125 209.5625 V 18.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="163" rx="8.4375" width="16.875" x="460.25" y="55"></rect>
    <path
      d="M 468.6875 209.5625 V 116.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
    <rect fill="#1A1A1C" fill-opacity="0.05" height="130" rx="8.4375" width="16.875" x="493.125" y="88"></rect>
    <path
      d="M 501.5625 209.5625 V 111.4375"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="16.875"
    ></path>
  </svg>
</div>`;

const ordersGauge = html`<div
  class="relative flex h-[224px] items-center justify-center overflow-hidden max-sm:mx-auto max-sm:w-[90%]"
>
  <svg
    class=""
    data-feature-chart="true"
    fill="none"
    height="224"
    viewBox="0 0 416 224"
    width="416"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M 62.7415 205.4920 L 14.9317 201.0830"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 69.0733 168.6280 L 23.4543 153.6575"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 86.3734 134.9515 L 46.5709 108.1005"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 110.4465 104.7798 L 77.0992 70.2377"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 139.2350 81.4225 L 113.4230 40.9385"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 172.3090 67.7882 L 158.7240 21.7376"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 205.2050 62.0712 L 207.0415 14.0938"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 239.5485 67.4804 L 258.4650 23.3516"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 276.7345 82.5261 L 300.6485 40.8929"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 303.2030 104.3731 L 337.8620 71.1473"
      data-chart-bar="true"
      stroke="#045F64"
      stroke-linecap="round"
      stroke-width="25"
    ></path>
    <path
      d="M 330.0455 130.6345 L 371.6850 106.7314"
      data-chart-bar="true"
      stroke="#1A1A1C"
      stroke-linecap="round"
      stroke-opacity="0.05"
      stroke-width="25"
    ></path>
    <path
      d="M 344.5480 169.1690 L 389.6310 152.6550"
      data-chart-bar="true"
      stroke="#1A1A1C"
      stroke-linecap="round"
      stroke-opacity="0.05"
      stroke-width="25"
    ></path>
    <path
      d="M 352.8745 207.5145 L 400.7380 203.7350"
      data-chart-bar="true"
      stroke="#1A1A1C"
      stroke-linecap="round"
      stroke-opacity="0.05"
      stroke-width="25"
    ></path>
  </svg>
  <div class="absolute bottom-0 left-1/2 -translate-x-1/2 space-y-2" data-ns-animate="true">
    <div
      class="mx-auto flex h-[40px] w-[90px] items-center justify-center rounded-full bg-ns-green px-[14px] py-2 text-center text-heading-6 text-background-15 md:h-[58px] md:w-[110px] md:text-heading-4"
      data-counter-trigger="true"
    >
      <span>250</span>
    </div>
    <div class="space-y-1">
      <h4 class="text-tagline-1 text-secondary sm:text-tagline-lg">Orders this month</h4>
      <div class="flex items-center justify-center gap-x-[15px]">
        <p class="flex items-center gap-x-[7px]">
          <span
            ><svg fill="none" height="8" viewBox="0 0 8 8" width="8" xmlns="http://www.w3.org/2000/svg">
              <circle cx="3.69845" cy="3.69845" fill="#045F64" r="3.69845"></circle></svg></span
          ><span> High </span>
        </p>
        <p class="flex items-center gap-x-[7px]">
          <span
            ><svg class="size-2 fill-secondary/10" fill="none" viewBox="0 0 8 8" xmlns="http://www.w3.org/2000/svg">
              <circle cx="3.69845" cy="3.69845" r="3.69845"></circle></svg></span
          ><span> Low </span>
        </p>
      </div>
    </div>
  </div>
</div>`;

const reportFan = html`<div
  class="flex h-[224px] items-center justify-center overflow-hidden drop-shadow-[0_20px_24px_rgba(28,34,43,0.14)]"
>
  <div class="relative h-full w-[247px]" data-feature-fan="true">
    <figure
      class="absolute bottom-0 left-1/2 overflow-hidden -translate-x-1/2 -rotate-15"
      data-fan-card="true"
      data-fan-rotation="-15"
    >
      <img
        alt=""
        class="size-full object-cover text-transparent"
        decoding="async"
        height="186"
        loading="lazy"
        src="/images/icons/report-card.svg"
        width="144"
      />
    </figure>
    <figure
      class="absolute bottom-0 left-1/2 overflow-hidden -translate-x-1/2 rotate-15"
      data-fan-card="true"
      data-fan-rotation="15"
    >
      <img
        alt=""
        class="size-full object-cover text-transparent"
        decoding="async"
        height="186"
        loading="lazy"
        src="/images/icons/report-card.svg"
        width="144"
      />
    </figure>
    <figure
      class="absolute bottom-0 left-1/2 overflow-hidden -translate-x-1/2"
      data-fan-card="true"
      data-fan-rotation="0"
    >
      <img
        alt=""
        class="size-full object-cover text-transparent"
        decoding="async"
        height="186"
        loading="lazy"
        src="/images/icons/report-card.svg"
        width="144"
      />
    </figure>
    <div
      class="absolute bottom-0 left-1/2 flex h-12 w-[215px] items-center gap-x-5 rounded-full bg-background-15 py-2 pr-5 pl-2 -translate-x-1/2"
      data-fan-pill="true"
    >
      <div class="flex items-center -space-x-3">
        <figure class="size-8 overflow-hidden rounded-full" data-ns-avatar="true">
          <img
            alt=""
            class="size-full object-cover text-transparent"
            decoding="async"
            height="64"
            loading="lazy"
            src="/images/avatars/avatar-1.svg"
            width="64"
          />
        </figure>
        <figure class="size-8 overflow-hidden rounded-full" data-ns-avatar="true">
          <img
            alt=""
            class="size-full object-cover text-transparent"
            decoding="async"
            height="64"
            loading="lazy"
            src="/images/avatars/avatar-2.svg"
            width="64"
          />
        </figure>
        <figure class="size-8 overflow-hidden rounded-full" data-ns-avatar="true">
          <img
            alt=""
            class="size-full object-cover text-transparent"
            decoding="async"
            height="64"
            loading="lazy"
            src="/images/avatars/avatar-3.svg"
            width="64"
          />
        </figure>
      </div>
      <p class="text-ns-green">Data report</p>
    </div>
  </div>
</div>`;

// The four illustrations of the "Why MetaTrader 5" cards, in order.
const whyMt5 = [marketsCarousel, accountModes, ordersGauge, reportFan];

// "Why Brokers Choose Us": a grid of five cards; cards gives the heading and text of the four
// text cards, in order.
function benefitsBento(cards) {
  return html`<div class="grid grid-cols-12 gap-6">
    <div
      class="col-span-12 h-[298px] rounded-[20px] bg-white p-3 lg:col-span-8 lg:col-start-1 lg:row-start-1 xl:col-span-6 max-md:h-auto"
      data-ns-animate="true"
    >
      <div
        class="flex h-full items-center justify-center gap-x-12 rounded-xl border border-stroke-1 p-4 max-md:h-auto max-md:flex-col"
      >
        <div class="h-full flex-1 py-[30px] max-md:min-h-[200px] max-md:w-full max-md:flex-none">
          <div class="relative h-full">
            <figure
              class="w-full h-[62px] rounded-xl z-5 absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden shadow-[0_53px_15px_0_rgba(0,1,15,0),0_34px_14px_0_rgba(0,1,15,0.02),0_19px_11px_0_rgba(0,1,15,0.06),0_8px_8px_0_rgba(0,1,15,0.08),0_2px_5px_0_rgba(0,1,15,0.10)]"
              data-ns-animate="true"
            >
              <div class="flex size-full items-center gap-3 bg-ns-green px-3">
                <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
                  <svg
                    aria-hidden="true"
                    class="size-5 stroke-background-15"
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9 5v4"></path>
                    <rect height="6" rx="1" width="4" x="7" y="9"></rect>
                    <path d="M9 15v2"></path>
                    <path d="M17 3v2"></path>
                    <rect height="8" rx="1" width="4" x="15" y="5"></rect>
                    <path d="M17 13v3"></path>
                    <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="truncate text-tagline-2 font-medium text-secondary">MT5 Platform</p>
                  <p class="truncate text-tagline-3 font-normal text-secondary/75">Branded server and apps</p>
                </div>
              </div>
            </figure>
            <figure
              class="w-[95%] h-[62px] rounded-xl z-4 absolute top-[16%] left-1/2 -translate-x-1/2 overflow-hidden"
              data-ns-animate="true"
            >
              <div class="flex size-full items-center gap-3 bg-background-3 px-3">
                <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
                  <svg
                    aria-hidden="true"
                    class="size-5 stroke-background-15"
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z"></path>
                    <path d="M17 21v-2"></path>
                    <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10"></path>
                    <path d="M21 21v-2"></path>
                    <path d="M3 5V3"></path>
                    <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z"></path>
                    <path d="M7 5V3"></path>
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="truncate text-tagline-2 font-medium text-secondary">Liquidity and Bridge</p>
                  <p class="truncate text-tagline-3 font-normal text-secondary/75">Connected to your server</p>
                </div>
              </div>
            </figure>
            <figure
              class="w-[90%] h-[62px] rounded-xl z-3 absolute top-[32%] left-1/2 -translate-x-1/2 overflow-hidden"
              data-ns-animate="true"
            >
              <div class="flex size-full items-center gap-3 bg-background-3 px-3">
                <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
                  <svg
                    aria-hidden="true"
                    class="size-5 stroke-background-15"
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    ></path>
                    <path d="m9 12 2 2 4-4"></path>
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="truncate text-tagline-2 font-medium text-secondary">Risk Management</p>
                  <p class="truncate text-tagline-3 font-normal text-secondary/75">Real-time exposure monitoring</p>
                </div>
              </div>
            </figure>
            <figure
              class="w-[85%] h-[62px] z-2 rounded-xl absolute top-[48%] left-1/2 -translate-x-1/2 overflow-hidden"
              data-ns-animate="true"
            >
              <div class="flex size-full items-center gap-3 bg-background-3 px-3">
                <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
                  <svg
                    aria-hidden="true"
                    class="size-5 stroke-background-15"
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M18 21a8 8 0 0 0-16 0"></path>
                    <circle cx="10" cy="8" r="5"></circle>
                    <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"></path>
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="truncate text-tagline-2 font-medium text-secondary">Broker CRM</p>
                  <p class="truncate text-tagline-3 font-normal text-secondary/75">Clients, IBs and payments</p>
                </div>
              </div>
            </figure>
            <figure
              class="w-[80%] h-[62px] rounded-xl absolute top-[64%] left-1/2 -translate-x-1/2 overflow-hidden"
              data-ns-animate="true"
            >
              <div class="flex size-full items-center gap-3 bg-background-3 px-3">
                <div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
                  <svg
                    aria-hidden="true"
                    class="size-5 stroke-background-15"
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect height="14" rx="2" width="20" x="2" y="5"></rect>
                    <line x1="2" x2="22" y1="10" y2="10"></line>
                    <path d="M6 14h2"></path>
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="truncate text-tagline-2 font-medium text-secondary">Payments</p>
                  <p class="truncate text-tagline-3 font-normal text-secondary/75">Deposits and withdrawals</p>
                </div>
              </div>
            </figure>
          </div>
        </div>
        <div class="hidden h-full flex-1 items-center justify-center md:flex max-md:flex max-md:w-full max-md:pt-4">
          <div class="space-y-1">
            <h3 class="text-heading-5" data-text-reveal="true">${cards[0].title}</h3>
            <p class="max-w-[200px] text-tagline-2" data-text-reveal="true">${cards[0].text}</p>
          </div>
        </div>
      </div>
    </div>
    <div
      class="col-span-12 h-[298px] rounded-[20px] bg-white p-3 lg:col-span-8 lg:col-start-1 lg:row-start-2 xl:col-span-6 max-md:h-auto"
      data-ns-animate="true"
    >
      <div
        class="flex h-full items-center justify-center gap-x-12 rounded-xl border border-stroke-1 px-4 py-[26px] max-md:h-auto max-md:flex-col"
      >
        <figure class="relative w-full md:w-1/2 max-md:min-h-[200px] max-md:w-full max-md:flex-none">
          <img
            alt=""
            class="h-auto w-full text-transparent"
            decoding="async"
            height="201"
            loading="lazy"
            src="/images/icons/globe-network.svg"
            width="273"
          />
          <div class="absolute inset-0 flex items-center justify-center">
            <div
              class="flex size-[76px] items-center justify-center rounded-full bg-white shadow-[0_53px_15px_0_rgba(0,1,15,0),0_34px_14px_0_rgba(0,1,15,0.02),0_19px_11px_0_rgba(0,1,15,0.06),0_8px_8px_0_rgba(0,1,15,0.08),0_2px_5px_0_rgba(0,1,15,0.10)] animate-breathe motion-reduce:animate-none"
            >
              <div class="flex size-[52px] items-center justify-center rounded-full bg-[#E5F7F4]">
                <img
                  alt=""
                  class="size-7 rounded-full text-transparent"
                  decoding="async"
                  height="28"
                  loading="lazy"
                  src="/images/icons/user-badge.svg"
                  width="28"
                />
              </div>
            </div>
          </div>
        </figure>
        <div
          class="hidden h-full w-1/2 flex-col items-start justify-center md:flex max-md:flex max-md:w-full max-md:pt-4"
        >
          <div class="space-y-1">
            <h3 class="text-heading-5" data-text-reveal="true">${cards[1].title}</h3>
            <p class="text-tagline-2" data-text-reveal="true">${cards[1].text}</p>
          </div>
        </div>
      </div>
    </div>
    <div
      class="col-span-12 flex flex-col gap-y-6 md:flex-row md:gap-x-6 lg:row-start-3 xl:col-span-3 xl:col-start-7 xl:row-span-2 xl:row-start-1 xl:flex-col xl:gap-x-0 xl:gap-y-6"
    >
      <div
        class="h-[396px] min-w-0 flex-1 rounded-[20px] bg-background-15 p-6 xl:h-[200px] xl:w-full xl:flex-none xl:shrink-0"
        data-ns-animate="true"
      >
        <div class="space-y-20 lg:space-y-30 xl:space-y-[35px]">
          <h3 class="text-heading-6 text-white">${cards[2].title}</h3>
          <p class="text-tagline-2 text-accent/80 mt-3">${cards[2].text}</p>
        </div>
      </div>
      <div
        class="h-[396px] min-w-0 flex-1 rounded-[20px] bg-white p-6 xl:w-full xl:flex-none xl:shrink-0"
        data-ns-animate="true"
      >
        <div class="space-y-8.75">
          <h3 class="w-[60%] text-heading-6" data-text-reveal="true">${cards[3].title}</h3>
          <div class="space-y-4">
            <p class="text-tagline-2" data-text-reveal="true">${cards[3].text}</p>
            <svg
              class="h-[209px] w-full xl:w-[256px]"
              data-feature-chart="true"
              fill="none"
              viewBox="0 0 256 209"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect fill="#1A1A1C" fill-opacity="0.05" height="74" rx="8.42857" width="16.8571" y="135"></rect>
              <path
                d="M 8.4286 200.5714 V 178.4286"
                data-chart-bar="true"
                stroke="#045F64"
                stroke-linecap="round"
                stroke-width="16.8571"
              ></path>
              <rect
                fill="#1A1A1C"
                fill-opacity="0.05"
                height="152"
                rx="8.42857"
                width="16.8571"
                x="39.8555"
                y="57"
              ></rect>
              <path
                d="M 48.284 200.5714 V 129.4286"
                data-chart-bar="true"
                stroke="#C6F56F"
                stroke-linecap="round"
                stroke-width="16.8571"
              ></path>
              <rect
                fill="#1A1A1C"
                fill-opacity="0.05"
                height="185"
                rx="8.42857"
                width="16.8571"
                x="79.7148"
                y="24"
              ></rect>
              <path
                d="M 88.1434 200.5714 V 51.4286"
                data-chart-bar="true"
                stroke="#045F64"
                stroke-linecap="round"
                stroke-width="16.8571"
              ></path>
              <rect fill="#1A1A1C" fill-opacity="0.05" height="209" rx="8.42857" width="16.8571" x="119.57"></rect>
              <path
                d="M 127.9986 200.5714 V 32.4286"
                data-chart-bar="true"
                stroke="#C6F56F"
                stroke-linecap="round"
                stroke-width="16.8571"
              ></path>
              <rect
                fill="#1A1A1C"
                fill-opacity="0.05"
                height="163"
                rx="8.42857"
                width="16.8571"
                x="159.43"
                y="46"
              ></rect>
              <path
                d="M 167.8586 200.5714 V 74.4286"
                data-chart-bar="true"
                stroke="#045F64"
                stroke-linecap="round"
                stroke-width="16.8571"
              ></path>
              <rect
                fill="#1A1A1C"
                fill-opacity="0.05"
                height="142"
                rx="8.42857"
                width="16.8571"
                x="199.285"
                y="67"
              ></rect>
              <path
                d="M 207.7136 200.5714 V 135.4286"
                data-chart-bar="true"
                stroke="#C6F56F"
                stroke-linecap="round"
                stroke-width="16.8571"
              ></path>
              <rect
                fill="#1A1A1C"
                fill-opacity="0.05"
                height="170"
                rx="8.42857"
                width="16.8571"
                x="239.145"
                y="39"
              ></rect>
              <path
                d="M 247.5736 200.5714 V 64.4286"
                data-chart-bar="true"
                stroke="#045F64"
                stroke-linecap="round"
                stroke-width="16.8571"
              ></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
    <div
      class="col-span-12 flex h-[400px] items-end justify-end rounded-[20px] bg-[url(../images/banners/city-office-towers.webp)] bg-cover bg-center px-6 pb-6 md:h-[620px] lg:col-span-4 lg:row-span-2 lg:row-start-1 lg:pb-12 xl:col-span-3 xl:col-start-10"
      data-ns-animate="true"
    ></div>
  </div>`;
}

module.exports = { heroScreens, whyMt5, benefitsBento };
