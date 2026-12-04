/*
 * Small pieces shared by the section components: the section label (eyebrow), headings with a
 * muted ending, prose styling and the checklist.
 */
'use strict';

const { html, cls } = require('./html');
const { star, check } = require('./icons');

/*
 * Section label: a star and an uppercase word between two short fading lines.
 *   eyebrow('Features')                              centred above a heading
 *   eyebrow('Overview', { wrap: 'flex items-start' })  aligned left
 *   eyebrow('Get started', { dark: true })             on a dark background
 */
function eyebrow(label, { wrap = 'flex items-center justify-center', dark = false } = {}) {
  const line = dark ? ['#fff', 'rgba(255,255,255,0)'] : ['#000', 'rgba(0,0,0,0)'];
  return html`<div${wrap ? ` class="${wrap}"` : ''} data-ns-animate="true">
    <div
      class="relative flex items-center justify-center gap-x-1 before:mr-2.5 before:block before:h-px before:w-4 before:bg-[linear-gradient(90deg,${line[0]}_0%,${line[1]}_100%)] before:opacity-50 before:content-[''] after:ml-2.5 after:block after:h-px after:w-4 after:bg-[linear-gradient(90deg,${line[1]}_0%,${line[0]}_100%)] after:opacity-50 after:content-['']"
    >
      <span class="shrink-0"
        ><svg class="${dark ? 'size-4.25 fill-ns-green' : 'size-4.25 fill-background-15'}" fill="none" viewBox="0 0 17 16" xmlns="http://www.w3.org/2000/svg">${star}</svg></span
      ><span class="${cls('font-inter-tight text-tagline-2 font-normal uppercase', dark ? 'text-white' : 'text-secondary')}">${label}</span>
    </div>
  </div>`;
}

/*
 * A heading whose last words are muted: title('Launch Your Brokerage', 'in Weeks') gives
 * "Launch Your Brokerage <span class="text-secondary/55">in Weeks</span>".
 */
function title(text, muted, mutedClass = 'text-secondary/55') {
  return muted ? html`${text} <span class="${mutedClass}">${muted}</span>` : text;
}

/*
 * Adds the site's text styles to plain tags in a piece of content, so content can be written
 * as simple HTML: <p>, <strong>, <a>, headings, and <ul><li> lists, which get a tick in front of
 * each item. Tags that already have a class keep it.
 *   prose('<p>Text with <strong>bold</strong></p>', { p: 'text-accent/70' })
 */
const PROSE = {
  strong: 'font-medium text-secondary',
};

const TICK =
  '<span class="pt-1 shrink-0"><svg aria-hidden="true" class="size-4 stroke-secondary" fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M13.3337 4L6.00033 11.3333L2.66699 8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>';

function tickList(markup) {
  return markup.replace(/<ul>([\s\S]*?)<\/ul>/g, (list, items) => {
    const lis = items.replace(
      /<li>([\s\S]*?)<\/li>/g,
      (li, item) =>
        `<li class="flex items-start gap-x-3 text-left text-tagline-1 text-secondary">${TICK}<span>${item}</span></li>`,
    );
    return `<ul class="space-y-3">${lis}</ul>`;
  });
}

function prose(markup, styles = {}) {
  const rules = { ...PROSE, ...styles };
  return tickList(String(markup)).replace(/<(p|strong|a|ul|ol|li|h2|h3|h4)(\s[^>]*)?>/g, (tag, name, attrs = '') => {
    if (!rules[name] || /\sclass="/.test(attrs)) return tag;
    return `<${name} class="${rules[name]}"${attrs}>`;
  });
}

/*
 * List with a tick in front of each item.
 *   checklist(['First point', 'Second point'])
 */
function checklist(items, { listClass = 'flex flex-col items-start gap-4 text-left', animate = true } = {}) {
  return html`<ul class="${listClass}">
    ${items.map(
      (item) =>
        html`<li class="flex items-start gap-3" ${animate ? ' data-ns-animate="true"' : ''}>
          ${check('shrink-0 mt-0.5')}<span class="text-tagline-1 font-normal text-secondary">${prose(item)}</span>
        </li>`,
    )}
  </ul>`;
}

module.exports = { eyebrow, title, prose, checklist };
