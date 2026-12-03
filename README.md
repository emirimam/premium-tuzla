# Premium Tuzla Apartment

Website for a modern two-bedroom apartment in Tuzla city center.

## How it works

- `scripts/site.config.mjs` holds everything specific to the apartment:
  domain, phone, address, prices, platform links, walking times. Fields marked
  `TODO` are empty on purpose — the build leaves that bit of content (and the
  matching structured data) out instead of publishing a placeholder.
- `scripts/i18n.mjs` holds all page text in Bosnian, English and German.
- `scripts/page.mjs` renders one page from a language's text, including
  `<html lang>`, canonical, hreflang, Open Graph and the JSON-LD
  (`LodgingBusiness` + `FAQPage`).
- `npm run build` writes `dist/index.html` (BS), `dist/en/index.html`,
  `dist/de/index.html`, plus `sitemap.xml` and `robots.txt`, copies the static
  assets from `src/` and optimises the photos from `photos/` with `sharp`
  (auto-crop, light exposure/colour correction, sharpening, WebP).
  `npm run build -- --skip-photos` renders the pages only.
- `api/availability.js` reads the Booking.com / Airbnb iCal feeds listed in the
  `ICAL_URLS` environment variable and feeds the availability calendar.
- Deployed on Vercel (`vercel.json`), which also redirects the old
  `premium-tuzla.vercel.app` host and `/?lang=en|de` links to the new URLs.

## URLs

| Language | URL |
| --- | --- |
| Bosnian | `/` |
| English | `/en` |
| German | `/de` |

Each page is a separate static file, so search engines index all three
languages. There is no client-side translation; `src/main.js` only reads
`<html lang>` for the calendar labels.

## Changing things

- Text → `scripts/i18n.mjs`
- Facts, prices, links, domain → `scripts/site.config.mjs`
- Markup → `scripts/page.mjs`
- Styles → `src/styles.css`
- Photos → drop new `.jpg` files in `photos/` and reference them in
  `scripts/page.mjs` as `/img/<name>.webp` (or `<name>-sm.webp`)

## Analytics

`site.vercelAnalytics` adds the Vercel Web Analytics script. It only starts
reporting once Web Analytics is enabled for the project in the Vercel
dashboard.
