# mt5whitelabel.net

Static website. No build step: every page is plain HTML.

```
index.html              Home page (loads css/style.css and js/main.js)
pages/                  Every inner page (loads ../css/style.css and ../js/main.js)
  about-us.html
  services.html                   (overview of every service, grouped like the header menu)
  mt5-white-label.html
  company-formation-uk-fca.html   (one file per jurisdiction)
  ...
css/style.css           The one stylesheet every page uses
js/main.js              The one script every page uses (menus, FAQ, tabs, animations), loaded with defer
images/icons/           SVG, ICO and small PNG files (logos, favicons, social icons)
images/banners/         Photos and large images
fonts/                  Web fonts used by css/style.css
data/                   Web app manifest
vercel.json             Redirects from the old folder URLs (/about-us/) to pages/about-us.html
```

File names are lowercase with hyphens. To add a page, copy one from `pages/`, keep its
`../` paths, and link to it from the header and footer of every page.
