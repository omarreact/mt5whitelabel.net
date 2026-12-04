/*
 * All components, so a page can write: const { hero, faq, cta } = require('../components');
 */
'use strict';

module.exports = {
  ...require('./html'),
  ...require('./button'),
  ...require('./parts'),
  ...require('./section'),
  ...require('./cta'),
  ...require('./faq'),
  ...require('./prose-split'),
  ...require('./page-hero'),
  ...require('./media-split'),
  ...require('./cards'),
  ...require('./table'),
  ...require('./photo-cards'),
  ...require('./service-directory'),
  ...require('./value-cards'),
  ...require('./home'),
  ...require('./legal'),
  ...require('./packages'),
  // Section markup copied as it is (for one-off sections that have no component of their own)
  raw: (markup) => markup,
};
