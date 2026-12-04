/*
 * Rounded button with the arrow that slides across on hover (animated by js/main.js through
 * data-btn-icon-slide and data-icon-state).
 *
 *   button({ label: 'Contact Us', href: '/pages/contact-us.html' })
 *
 * Options
 *   variant  'dark'  teal button, lime arrow (default)
 *            'light' white button with a border
 *            'green' lime button, teal arrow (for dark backgrounds)
 *   wrap     classes of the <a> that holds the button, e.g. 'w-[80%] md:w-auto'. Pass false to
 *            make the <a> itself the button (used inside the dark call-to-action band).
 *   width    extra width classes on the button, e.g. 'w-full' or 'w-full md:w-auto'
 *   center   true to centre the label in a full-width button
 *   subtle   true for the softer shadow on light buttons
 *   type     render a <button type="..."> (for forms) instead of a link
 *   current  path of the page being built; a link to that page gets aria-current="page"
 *   ariaLabel  longer name for screen readers when the label alone is vague ('Read more')
 */
'use strict';

const { html, cls, attr } = require('./html');
const { arrowSquares } = require('./icons');

const VARIANTS = {
  dark: {
    colors: 'bg-background-15 text-ns-green',
    ring: 'ns-green',
    shadow: 'shadow-[0_1px_1px_rgba(16,24,40,0.16)]',
    slider: 'bg-ns-green text-background-15',
    arrow: 'fill-background-15',
  },
  green: {
    colors: 'bg-ns-green text-background-15',
    ring: 'background-15',
    shadow: 'shadow-[0_1px_1px_rgba(16,24,40,0.16)]',
    slider: 'bg-background-15 text-ns-green',
    arrow: 'fill-ns-green',
  },
  light: {
    colors: 'border-stroke-1 text-secondary',
    ring: 'ns-green',
    border: 'border bg-white',
    slider: 'bg-background-15 text-ns-green',
    arrow: 'fill-ns-green',
    sliderShadowFades: true,
    quickLabel: true,
  },
};

const SLIDER_SHADOW =
  'shadow-[0_53px_15px_0_rgba(0,1,15,0),0_34px_14px_0_rgba(0,1,15,0.03),0_19px_11px_0_rgba(0,1,15,0.09),0_8px_8px_0_rgba(0,1,15,0.15),0_2px_5px_0_rgba(0,1,15,0.18)]';

// One of the five arrows that sweep across while the button expands.
function sweepArrow(index, fill) {
  const delay = 40 + index * 25;
  const opacity = ['', 'opacity-80', 'opacity-60', 'opacity-40', 'opacity-20'][index];
  return html`<span
    class="size-6 -translate-x-[6px] opacity-0 transition-[opacity,translate] duration-[260ms] ease-expand-in delay-0 motion-reduce:transition-none motion-reduce:!delay-0 motion-reduce:!-translate-x-[6px] group-data-[icon-state=expand]:translate-x-0 group-data-[icon-state=expand]:opacity-100 group-data-[icon-state=park]:translate-x-[6px] group-data-[icon-state=park]:opacity-0 group-data-[icon-state=expand]:delay-[${delay}ms]"
    ><svg class="${cls('size-full', fill, opacity)}" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      ${arrowSquares}
    </svg></span
  >`;
}

function button({
  label,
  href,
  variant = 'dark',
  wrap = 'inline-flex shrink-0',
  width,
  center,
  subtle,
  type,
  current,
  ariaLabel,
}) {
  const v = VARIANTS[variant];
  const bare = wrap === false || type;
  const focus = bare ? 'focus-visible' : 'in-focus-visible';

  const buttonClass = cls(
    'group',
    v.colors,
    'ease-expand-in',
    `${focus}:ring-${v.ring}`,
    'relative inline-flex h-12 origin-center cursor-pointer items-center overflow-hidden rounded-full',
    v.border,
    'p-1',
    subtle ? 'shadow-[0_1px_2px_rgba(16,24,40,0.06)]' : v.shadow,
    'transition-[scale] duration-[280ms] outline-none select-none',
    `${focus}:ring-2`,
    'not-disabled:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100',
    width,
  );
  const sliderClass = cls(
    v.slider,
    'ease-expand-in absolute inset-y-1 left-1 z-10 w-13 overflow-hidden rounded-full',
    SLIDER_SHADOW,
    v.sliderShadowFades ? 'transition-[width,left,box-shadow]' : 'transition-[width,left]',
    'duration-[500ms] group-data-[icon-state=expand]:w-[calc(100%-8px)]',
    v.sliderShadowFades && 'group-data-[icon-state=expand]:shadow-none',
    'group-data-[icon-state=expand]:duration-[640ms] group-data-[icon-state=park]:left-[calc(100%-3.25rem-0.25rem)] motion-reduce:transition-none',
  );
  const labelClass = cls(
    'font-inter-tight text-tagline-1 ease-expand-in relative z-20 mr-3 ml-15',
    center && 'flex-1',
    'origin-center scale-100',
    center && 'text-center',
    'font-normal whitespace-nowrap transition-[scale,opacity,margin] duration-[500ms] group-data-[icon-state=expand]:scale-90 group-data-[icon-state=expand]:opacity-0',
    v.quickLabel
      ? 'group-data-[icon-state=expand]:duration-[220ms]'
      : 'group-data-[icon-state=expand]:duration-[640ms]',
    'group-data-[icon-state=park]:mr-15 group-data-[icon-state=park]:ml-3 motion-reduce:!scale-100 motion-reduce:transition-none',
  );

  const inside = html`<span class="${sliderClass}"
      ><span
        aria-hidden="true"
        class="absolute inset-0 grid place-items-center opacity-100 transition-opacity duration-[260ms] ease-expand-in motion-reduce:transition-none group-data-[icon-state=expand]:opacity-0"
        ><svg class="${cls('size-6', v.arrow)}" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          ${arrowSquares}
        </svg></span
      ><span aria-hidden="true" class="absolute inset-0 flex items-center justify-around px-3"
        >${[0, 1, 2, 3, 4].map((i) => sweepArrow(i, v.arrow))}</span
      ></span
    ><span class="${labelClass}">${label}</span>`;

  if (type) {
    return html`<button class="${buttonClass}" data-btn-icon-slide="true" data-icon-state="idle" type="${type}">
      ${inside}
    </button>`;
  }
  if (bare) {
    return html`<a class="${buttonClass}" data-btn-icon-slide="true" data-icon-state="idle" href="${href}"
      >${inside}</a
    >`;
  }
  const here = href === current ? ' aria-current="page"' : '';
  const name = ariaLabel ? ` aria-label="${attr(ariaLabel)}"` : '';
  return html`<a${name} class="${cls(wrap, 'outline-none')}"${here} href="${href}"
    ><span class="${buttonClass}" data-btn-icon-slide="true" data-icon-state="idle">
      ${inside}
    </span></a
  >`;
}

module.exports = { button };
