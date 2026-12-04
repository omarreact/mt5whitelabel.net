# mt5whitelabel.net

Static website: every page is plain HTML, styled with [Tailwind CSS](https://tailwindcss.com) v4
utility classes. Vercel serves the files as they are; the only build step is compiling the
stylesheet, and its output (`css/style.css`) is committed.

```
index.html              Home page (loads css/style.css and js/main.js)
pages/                  Every inner page (loads ../css/style.css and ../js/main.js)
  about-us.html
  services.html                   (overview of every service, grouped like the header menu)
  mt5-white-label.html
  company-formation-uk-fca.html   (one file per jurisdiction)
  ...
src/tailwind.css        Tailwind source: theme (colours, type scale), fonts, base styles
css/style.css           Generated from src/tailwind.css. Do not edit by hand
js/main.js              The one script every page uses (menus, FAQ, tabs, animations), loaded with defer
images/icons/           SVG, ICO and small PNG files (logos, favicons, social icons)
images/banners/         Photos and large images
fonts/                  Web fonts used by css/style.css
data/                   Web app manifest
package.json            Tailwind CLI and the build:css / watch:css scripts
vercel.json             Redirects from the old folder URLs (/about-us/) to pages/about-us.html
```

File names are lowercase with hyphens. To add a page, copy one from `pages/`, keep its
`../` paths, and link to it from the header and footer of every page.

## Styles

Style elements with Tailwind classes in the HTML (`class="rounded-3xl bg-white p-6"`). The
template's design tokens are available as classes too: colours such as `bg-background-15`,
`text-secondary` or `border-stroke-1`, type sizes `text-heading-1` to `text-heading-6` and
`text-tagline-1` to `text-tagline-3`, the `main-container` page width, and `ns-shape-1` to
`ns-shape-128` for icons from the next-sass icon font. They are defined in `src/tailwind.css`.

After changing classes, rebuild the stylesheet and commit `css/style.css` with the HTML:

```bash
npm install
```

```bash
npm run build:css
```

`npm run watch:css` rebuilds on every save while you work. Tailwind scans `index.html`,
`pages/*.html` and `js/main.js`, and writes only the classes they use.

`js/main.js` finds elements by `data-*` attributes (`data-menu`, `data-mobile-nav-open`,
`data-faq-item`, ...) and marks open menus and panels with `data-open`, which the HTML styles
with Tailwind's `data-open:` variant.
