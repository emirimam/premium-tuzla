// Build: prerender one HTML file per language, generate sitemap.xml and
// robots.txt, copy the static assets from src/ and optimise the apartment
// photos from photos/.
//
//   npm run build                full build
//   npm run build -- --skip-photos   pages only (fast, for local iteration)
//
// Each photo is gently brightened, sharpened and saved as WebP in two sizes:
// a large version (max 2000px) and a 4:3 thumbnail cropped to the most
// interesting part of the image.
import { mkdir, cp, readdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { site, urlFor } from './site.config.mjs';
import { dict } from './i18n.mjs';
import { renderPage, faqItems } from './page.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const photos = path.join(root, 'photos');
const dist = path.join(root, 'dist');
const out = path.join(dist, 'img');
const skipPhotos = process.argv.includes('--skip-photos');

await rm(dist, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(path.join(root, 'src'), dist, { recursive: true });

// ---------- Pages ----------------------------------------------------------
for (const lang of site.languages) {
  const t = dict[lang.code];
  if (!t) throw new Error(`No translations for language "${lang.code}"`);
  const file =
    lang.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, lang.path.replace(/^\//, ''), 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, renderPage(lang.code, t), 'utf8');
  console.log(`✓ ${lang.code.toUpperCase()}  ${urlFor(lang.path)}  (${faqItems(t).length} FAQ)`);
}

// ---------- sitemap.xml ----------------------------------------------------
const alternates = site.languages
  .map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${urlFor(l.path)}"/>`)
  .concat([
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(
      site.languages.find((l) => l.code === site.xDefault).path
    )}"/>`,
  ])
  .join('\n');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${site.languages
  .map(
    (l) => `  <url>
    <loc>${urlFor(l.path)}</loc>
${alternates}
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${l.path === '/' ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');
console.log('✓ sitemap.xml');

// ---------- robots.txt ----------------------------------------------------
await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`,
  'utf8'
);
console.log('✓ robots.txt');

// ---------- Photos --------------------------------------------------------
if (skipPhotos) {
  console.log('… photos skipped (--skip-photos)');
} else {
  const { default: sharp } = await import('sharp');
  const enhance = (file) =>
    sharp(file)
      .rotate()
      .normalise({ lower: 1, upper: 99 })
      .modulate({ brightness: 1.03, saturation: 1.05 })
      .sharpen({ sigma: 0.7 });

  const files = (await readdir(photos)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  for (const f of files) {
    const name = f.replace(/\.[^.]+$/, '');
    const src = path.join(photos, f);
    const { width } = await sharp(src).metadata();
    await enhance(src)
      .resize({ width: Math.min(2000, width), withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(out, `${name}.webp`));
    await enhance(src)
      .resize({ width: 900, height: 675, fit: 'cover', position: sharp.strategy.attention })
      .webp({ quality: 78 })
      .toFile(path.join(out, `${name}-sm.webp`));
    console.log(`✓ ${name}`);
  }

  // Social preview image (1200×630)
  await enhance(path.join(photos, 'hero.jpg'))
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82 })
    .toFile(path.join(out, 'og.jpg'));
}

// ---------- Reminders about unfinished facts ------------------------------
const todo = [];
if (!site.streetAddress) todo.push('streetAddress (visible address block + JSON-LD)');
if (!site.checkIn || !site.checkOut) todo.push('checkIn / checkOut (FAQ + JSON-LD)');
if (!site.walk?.lakes) todo.push('walk.lakes (walking time to the Pannonian Lakes)');
if (!site.walk?.center) todo.push('walk.center (walking time to the old town)');
if (!site.airportKm) todo.push('airportKm (distance to the airport)');
if (!site.parking) todo.push('parking (FAQ entry)');
if (!site.priceToEur) todo.push('priceToEur (JSON-LD priceRange)');
if (todo.length) {
  console.log(`\n! Still empty in scripts/site.config.mjs — these parts are left out:`);
  for (const x of todo) console.log(`  · ${x}`);
}

console.log('\nBuild done →', dist, `(${site.origin})`);
