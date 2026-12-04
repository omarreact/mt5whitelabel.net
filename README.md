# mt5whitelabel.net

Static website: every page is plain HTML, styled with [Tailwind CSS](https://tailwindcss.com) v4
utility classes. Vercel serves the files as they are. The header and footer are shared components
that a small script copies into every page, and the stylesheet is compiled from a Tailwind source
file. Both outputs (the pages and `css/style.css`) are committed, so the site needs no build step
on Vercel.

```
index.html              Home page (loads css/style.css and js/main.js)
pages/                  Every inner page (loads ../css/style.css and ../js/main.js)
  about-us.html
  services.html                   (overview of every service, grouped like the header menu)
  mt5-white-label.html
  company-formation-uk-fca.html   (one file per jurisdiction)
  ...
components/header.html  Site header: logo, desktop mega menus and the mobile menu
components/footer.html  Site footer
scripts/build-pages.js  Copies the components into every page and formats the HTML
src/tailwind.css        Tailwind source: theme (colours, type scale), fonts, base styles
css/style.css           Generated from src/tailwind.css. Do not edit by hand
js/main.js              The one script every page uses (menus, FAQ, tabs, animations), loaded with defer
images/brand/           Logo, logo mark (each with a -dark version for dark backgrounds) and the social share image
images/icons/           Favicons, app icons and small SVG illustrations
images/icons/features/  Feature icons used on the home page
images/banners/         Photos, hero dashboards and mega menu images
images/mockups/         Product mockups used on the inner pages (1x and @2x)
images/avatars/         Avatars in the home page hero
fonts/                  Inter Tight and the site-icons font used by css/style.css
data/                   Web app manifest
package.json            Tailwind CLI, Prettier and the npm scripts below
vercel.json             Redirects from the old folder URLs (/about-us/) to pages/about-us.html
.vercelignore           Source and tooling files that are not deployed
CREDITS.md              Sources and licences of the images, icons and fonts
```

File names are lowercase with hyphens. Install the tools once:

```bash
npm install
```

## Header and footer

Edit `components/header.html` or `components/footer.html`, never the copies inside the pages.
Then copy them into every page:

```bash
npm run build:pages
```

Each page marks where the components go with `<!-- site-header -->` ... `<!-- /site-header -->`
and `<!-- site-footer -->` ... `<!-- /site-footer -->`. In the components, `{{root}}` is the path
from the page to the site root and `{{pages}}` the path to the `pages/` folder. The script adds
`aria-current="page"` to links to the page being built and `data-current` to the desktop menu
button whose menu contains it, so the current section is highlighted.

To add a page, copy one from `pages/`, keep its `../` paths, add it to the menus in the
components and run `npm run build:pages`.

## Styles

Style elements with Tailwind classes in the HTML (`class="rounded-3xl bg-white p-6"`). The
design tokens are available as classes too: colours such as `bg-background-15`, `text-secondary`
or `border-stroke-1`, type sizes `text-heading-1` to `text-heading-6` and `text-tagline-1` to
`text-tagline-3`, the `main-container` page width, and `ns-shape-2` to `ns-shape-38` for icons
from the site-icons font. They are defined in `src/tailwind.css`.

After changing classes, rebuild the stylesheet and commit `css/style.css` with the HTML:

```bash
npm run build:css
```

`npm run build:site` runs both builds. `npm run watch:css` rebuilds the stylesheet on every save
while you work. Tailwind scans `index.html`, `pages/*.html`, `components/*.html` and `js/main.js`,
and writes only the classes they use.

`js/main.js` finds elements by `data-*` attributes (`data-menu`, `data-mobile-nav-open`,
`data-faq-item`, ...) and marks open menus and panels with `data-open`, which the HTML styles
with Tailwind's `data-open:` variant.

## Formatting

The HTML, JavaScript and CSS sources are formatted with [Prettier](https://prettier.io)
(settings in `.prettierrc.json`). `npm run format` formats them and `npm run check` reports any
file that is not formatted.
