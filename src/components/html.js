/*
 * Small helpers every component uses to write HTML.
 *
 *   html`<p class="${cls('a', isB && 'b')}">${text}</p>`
 *
 * html`` is a tagged template: values are inserted as they are (content may contain markup such
 * as <strong>), arrays are joined, and null, undefined and false are left out, so a component can
 * write ${list.map(item)} or ${intro && html`<p>${intro}</p>`}.
 */
'use strict';

function render(value) {
  if (value === null || value === undefined || value === false) return '';
  if (Array.isArray(value)) return value.map(render).join('');
  return String(value);
}

function html(strings, ...values) {
  let out = strings[0];
  values.forEach((value, i) => {
    out += render(value) + strings[i + 1];
  });
  return out;
}

// Joins class names, skipping empty ones: cls('a', false, 'b') -> 'a b'
function cls(...names) {
  return names.flat().filter(Boolean).join(' ');
}

// Escapes text for use inside an attribute value ("..."). Entities already in the text (&amp;)
// are kept as they are.
function attr(value) {
  return String(value)
    .replace(/&(?!(?:#\d+|#x[\da-f]+|[a-z]\w*);)/gi, '&amp;')
    .replace(/"/g, '&quot;');
}

// Removes the tags from a fragment of markup, e.g. for an aria-label or <meta> content.
function text(markup) {
  return String(markup)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Splits ['a', 'b', 'c', 'd', 'e'] into rows of n: [['a', 'b'], ['c', 'd'], ['e']].
function chunk(list, n) {
  const rows = [];
  for (let i = 0; i < list.length; i += n) rows.push(list.slice(i, i + n));
  return rows;
}

module.exports = { html, cls, attr, text, chunk };
