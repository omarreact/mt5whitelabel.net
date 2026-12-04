/*
 * Ids for headings (used by aria-labelledby) and FAQ items, made from their text:
 * "Key Features" -> "key-features". An id that is already taken on the page gets -2, -3, ...
 * scripts/build.js calls resetIds() before each page, so every page starts afresh.
 */
'use strict';

const { text } = require('./html');

let taken = new Set();

function resetIds() {
  taken = new Set();
}

function makeId(label) {
  const base =
    text(label)
      .toLowerCase()
      .replace(/&amp;/g, 'and')
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60)
      .replace(/-$/, '') || 'section';
  let id = base;
  for (let n = 2; taken.has(id); n += 1) id = `${base}-${n}`;
  taken.add(id);
  return id;
}

module.exports = { makeId, resetIds };
