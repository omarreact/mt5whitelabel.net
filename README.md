# mt5whitelabel.net

Static website styled with [Tailwind CSS](https://tailwindcss.com) v4 utility classes. The pages
are written in JavaScript from reusable components (`src/`) and built into plain HTML files, which
Vercel serves as they are. The built pages and the stylesheet are committed, so the site needs no
build step on Vercel, and visitors and search engines get complete HTML without running any
JavaScript.

```
src/pages/              One file per page: its title, description and list of sections
  index.js              -> index.html
  about-us.js           -> pages/about-us.html
  ...
src/components/         The sections and smaller parts the pages are made of (see below)
src/site.js             Site name and address, header menus and footer links
src/tailwind.css        Tailwind source: theme (colours, type scale), fonts, base styles
scripts/build.js        Builds the pages from src/ and formats them with Prettier
index.html, pages/      The built pages. Do not edit by hand: edit src/ and rebuild
css/style.css           Generated from src/tailwind.css. Do not edit by hand
js/main.js              The one script every page uses (menus, FAQ, tabs, animations), loaded with defer
images/brand/           Logo, logo mark (each with a -dark version for dark backgrounds) and the social share image
images/icons/           Favicons, app icons and small SVG illustrations
images/icons/features/  Feature icons used on the home page
images/banners/         Photos, hero dashboards and mega menu images
images/mockups/         Product mockups used on the inner pages (1x and @2x)
images/avatars/         Avatars in the home page illustrations
fonts/                  Inter Tight and the site-icons font used by css/style.css
data/                   Web app manifest
package.json            Tailwind CLI, Prettier and the npm scripts below
vercel.json             Redirects from the old folder URLs (/about-us/) to pages/about-us.html
.vercelignore           Source and tooling files that are not deployed
CREDITS.md              Sources and licences of the images, icons and fonts
```

File names are lowercase with hyphens. Install the tools once, then build after every change:

```bash
npm install
npm run build:site
```

## Pages

A page is a list of sections, each made by a component with the page's own text:

```js
const { pageHero, cardGrid, faq, cta } = require('../components');

module.exports = {
  title: 'B-Book Brokerage Setup | mt5whitelabel.net',   // keep it under about 60 characters
  description: 'Text for search results and social sharing.',
  sections: [
    pageHero({ eyebrow: 'Solutions', title: 'B-Book', muted: 'Brokerage Setup', lead: '...' }),
    cardGrid({ title: 'Key Features', cols: 4, cards: [{ shape: 12, title: '...', text: '...' }] }),
    faq({ items: [{ question: '...', answer: '...' }] }),
    cta({ title: '...', text: '<p>...</p>', buttons: [{ label: 'Contact Us', href: '/pages/contact-us.html' }] }),
  ],
};
```

Write paths from the site root (`/pages/contact-us.html`, `/images/...`); the build rewrites them
relative to each page, so the site also works when opened from disk. Text may contain simple HTML
(`<p>`, `<strong>`, `<a>`, and `<ul><li>` lists, which get a tick in front of each item); the
components add the site's classes to it.

`npm run build:pages` writes `index.html` and `pages/*.html`. To add a page, add a file to
`src/pages/`, link it from the menus or footer in `src/site.js` if it should appear there, and
rebuild.

## Components

Each file in `src/components/` starts with a comment that shows how to use it.

```
layout.js             The whole document: <head>, header, <main> and footer
header.js, footer.js  Site header (mega menus, mobile menu) and footer, from src/site.js
button.js             Rounded button with the sliding arrow (dark, light and lime versions)
parts.js              Section label (eyebrow), headings, text styles and the checklist
section.js            Centred label, heading and introduction above a section
page-hero.js          Top of an inner page: label, heading, text, buttons and two photos
prose-split.js        Heading on the left, text on the right
media-split.js        Photo or account mockup next to a heading and a checklist
cards.js              cardGrid (icon cards under a centred heading), cardSteps (numbered steps);
                      a contact tile fills any gap at the end of the last row
photo-cards.js        Cards with a photo, two per row
table.js              Comparison table, on its own or inside another section
service-directory.js  The services overview page
value-cards.js        The values cards of the about page
faq.js                Questions and answers (accordion)
cta.js                Dark call-to-action band, with buttons or an email field
legal.js              Legal pages: a heading, the date and the text
packages.js           Package cards and add-on lists
home.js, home-art.js  Home page sections and their illustrations
icons.js, html.js     Shared SVG icons and the html`` template helper
```

## Styles

Style elements with Tailwind classes in the components (`class="rounded-3xl bg-white p-6"`). The
design tokens are available as classes too: colours such as `bg-background-15`, `text-secondary`
or `border-stroke-1`, type sizes `text-heading-1` to `text-heading-6` and `text-tagline-1` to
`text-tagline-3`, the `main-container` page width, and `ns-shape-2` to `ns-shape-38` for icons
from the site-icons font. They are defined in `src/tailwind.css`.

After changing classes, rebuild the stylesheet and commit `css/style.css` with the pages:

```bash
npm run build:css
```

`npm run build:site` runs both builds. `npm run watch:css` rebuilds the stylesheet on every save
while you work. Tailwind scans the built pages, `src/` and `js/main.js`, and writes only the
classes they use. Run `build:pages` before `build:css` (as `build:site` does) so new classes are
found.

`js/main.js` finds elements by `data-*` attributes (`data-menu`, `data-mobile-nav-open`,
`data-faq-item`, ...) and marks open menus and panels with `data-open`, which the HTML styles
with Tailwind's `data-open:` variant.

## Formatting

The sources and the built pages are formatted with [Prettier](https://prettier.io)
(settings in `.prettierrc.json`). `npm run format` formats them and `npm run check` reports any
file that is not formatted.
