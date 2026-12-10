# MT5 White Label — WordPress FSE Block Theme

A WordPress Full-Site Editing (FSE) theme matching the `mt5whitelabel.net` static site design system, typography (`Inter Tight`), icons, and interactive animations (`assets/js/main.js`).

## Folder Structure

- `style.css` — Theme metadata header (`mt5wl`).
- `theme.json` — Color palette, spacing/layout (`1290px` content width), `Inter Tight` font faces, and base typography.
- `functions.php` — Theme setup, asset enqueuing (`assets/css/style.css`, `assets/js/main.js`), early `mt5wl-js` script hook, and pattern categories.
- `parts/` — FSE Header (`header.html`) and Footer (`footer.html`) template parts.
- `templates/` — FSE templates (`front-page.html`, `page.html`, `page-blank.html`, `index.html`, `single.html`, `archive.html`, `search.html`, `404.html`).
- `patterns/` — PHP block patterns for the header, footer, homepage, 404, and all inner brokerage/company-formation/service pages.
- `assets/` — Compiled Tailwind CSS (`css/style.css`), vanilla JS (`js/main.js`), web fonts (`fonts/`), and images (`images/`).

## Installation in WordPress

1. Compress the `mt5wl` directory into a zip archive (`mt5wl.zip`), ensuring `style.css` sits directly inside the `mt5wl/` root folder inside the zip.
2. In your WordPress admin dashboard, go to **Appearance → Themes → Add New → Upload Theme** and upload `mt5wl.zip`, then click **Activate**.
3. For inner pages, create a Page in WordPress with the matching URL slug (e.g., `about-us`, `mt5-white-label`, `contact-us`, `company-formation-dubai-dfsa`), select the **Full-Bleed Pattern Page** (`page-blank`) template, and insert the matching **MT5WL Full Pages** pattern from the block inserter.
4. Rebuild theme patterns and assets anytime from the project root with `npm run build:bundles`.
