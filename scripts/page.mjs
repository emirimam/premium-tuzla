// Renders one fully translated HTML page. Called once per language by
// scripts/build.mjs, so every language ships as its own static file with the
// right <html lang>, canonical URL and structured data.
import { site, urlFor } from './site.config.mjs';
import { fill } from './i18n.mjs';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const abs = (p) => site.origin + p;

// --- FAQ entries, skipping anything the config does not answer -------------
export function faqItems(t) {
  const out = [];
  const pay = site.payment || {};
  out.push({
    q: t.faq.booking.q,
    a: fill(t.faq.booking.a, { phone: site.phone }),
  });
  out.push({
    q: t.faq.guests.q,
    a: fill(t.faq.guests.a, { guests: site.maxGuests }),
  });
  out.push({
    q: t.faq.location.q,
    a: site.streetAddress && t.faq.location.aStreet
      ? fill(t.faq.location.aStreet, { street: site.streetAddress, hood: site.neighbourhood })
      : fill(t.faq.location.a, { hood: site.neighbourhood }),
  });
  if (site.priceToEur) {
    out.push({
      q: t.faq.price.q,
      a: fill(t.faq.price.a, { from: site.priceFromEur, to: site.priceToEur, kmTo: site.priceToKm }),
    });
  }
  if (site.checkIn && site.checkOut) {
    out.push({
      q: t.faq.checkin.q,
      a: fill(t.faq.checkin.a, { in: site.checkIn, out: site.checkOut }),
    });
  }
  if (pay.cash && pay.currencies) {
    out.push({
      q: t.faq.payment.q,
      a: fill(t.faq.payment.a, { currencies: pay.currencies }),
    });
  }
  if (site.parking) out.push({ q: t.faq.parking.q, a: t.faq.parking.a });
  if (site.walk?.lakes > 0) {
    out.push({ q: t.faq.lakes.q, a: fill(t.faq.lakes.a, { min: site.walk.lakes }) });
  }
  return out;
}

// --- Structured data -------------------------------------------------------
function jsonLd(lang, t) {
  const l = site.languages.find((x) => x.code === lang);
  const amenities = [t.am.wifi.t, t.am.ac.t, t.am.tv.t, t.am.kitchen.t, t.am.bath.t];

  const address = {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    postalCode: site.postalCode,
    addressRegion: site.region,
    addressCountry: site.country,
  };
  if (site.streetAddress) address.streetAddress = site.streetAddress;

  const lodging = {
    '@type': 'LodgingBusiness',
    '@id': abs('/#lodging'),
    name: 'Premium Tuzla Apartment',
    alternateName: ['Premium Skver Tuzla - City Center', 'Premium Tuzla Apartman'],
    url: urlFor(l.path),
    description: t.meta.description,
    image: [abs('/img/og.jpg'), abs('/img/living-wide.webp'), abs('/img/queen-2.webp')],
    telephone: site.phone,
    address,
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`,
    numberOfRooms: site.bedrooms,
    priceRange: site.priceToEur
      ? `${site.priceFromEur}-${site.priceToEur} EUR`
      : `from ${site.priceFromEur} EUR`,
    amenityFeature: amenities.map((name) => ({
      '@type': 'LocationFeatureSpecification',
      name,
      value: true,
    })),
    sameAs: [site.airbnb, site.booking],
  };
  if (site.checkIn) lodging.checkinTime = site.checkIn;
  if (site.checkOut) lodging.checkoutTime = site.checkOut;
  if (site.payment?.currencies) lodging.currenciesAccepted = 'EUR, BAM';
  if (site.payment?.cash) lodging.paymentAccepted = 'Cash';

  // Tells Google which site name to show above the result.
  const website = {
    '@type': 'WebSite',
    '@id': abs('/#website'),
    name: 'Premium Tuzla Apartment',
    alternateName: ['Premium Tuzla', 'premium.apartlino.com'],
    url: abs('/'),
  };

  const graph = [website, lodging];
  const faq = faqItems(t);
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': urlFor(l.path) + '#faq',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

// --- Head fragments --------------------------------------------------------
function alternates() {
  const rows = site.languages.map(
    (l) => `  <link rel="alternate" hreflang="${l.code}" href="${urlFor(l.path)}" />`
  );
  const x = site.languages.find((l) => l.code === site.xDefault);
  rows.push(`  <link rel="alternate" hreflang="x-default" href="${urlFor(x.path)}" />`);
  return rows.join('\n');
}

function langSwitch(lang) {
  const items = site.languages
    .map((l) => {
      const on = l.code === lang;
      return `<a href="${urlFor(l.path)}" hreflang="${l.code}" lang="${l.code}"${
        on ? ' aria-current="true"' : ''
      }>${l.code.toUpperCase()}</a>`;
    })
    .join('');
  return items;
}

// --- The page --------------------------------------------------------------
export function renderPage(lang, t) {
  const l = site.languages.find((x) => x.code === lang);
  const wa = `https://wa.me/${site.whatsapp}`;
  const maps = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;
  const a = t.alt;

  // Location list: a walking time replaces the plain label when it is known.
  const near = [
    ['🌊', site.walk?.lakes > 0 ? fill(t.loc.lakesWalk, { min: site.walk.lakes }) : t.loc.lakes],
    ['🏛️', site.walk?.center > 0 ? fill(t.loc.centerWalk, { min: site.walk.center }) : t.loc.center],
    ['🍽️', t.loc.food],
    ['✈️', site.airportKm > 0 ? fill(t.loc.airportKm, { km: site.airportKm, min: site.airportMin }) : t.loc.airport],
  ]
    .map(([icon, text]) => `          <li><span>${icon}</span><span>${esc(text)}</span></li>`)
    .join('\n');

  const faq = faqItems(t)
    .map(
      (f) => `        <details class="faq-item">
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`
    )
    .join('\n');

  const addressLines = [
    '<strong>Premium Tuzla Apartment</strong>',
    site.streetAddress ? esc(site.streetAddress) : '',
    `${esc(site.postalCode)} ${esc(site.city)}, ${esc(site.region)}`,
    `<a href="${wa}">${esc(site.phone)}</a>`,
  ]
    .filter(Boolean)
    .join('<br />');

  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(t.meta.title)}</title>
  <meta name="description" content="${esc(t.meta.description)}" />
${site.googleSiteVerification ? `  <meta name="google-site-verification" content="${site.googleSiteVerification}" />\n` : ''}  <link rel="canonical" href="${urlFor(l.path)}" />
${alternates()}
  <meta property="og:site_name" content="Premium Tuzla Apartment" />
  <meta property="og:title" content="${esc(t.meta.ogTitle)}" />
  <meta property="og:description" content="${esc(t.meta.ogDescription)}" />
  <meta property="og:image" content="${abs('/img/og.jpg')}" />
  <meta property="og:url" content="${urlFor(l.path)}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="${l.ogLocale}" />
${site.languages
  .filter((x) => x.code !== lang)
  .map((x) => `  <meta property="og:locale:alternate" content="${x.ogLocale}" />`)
  .join('\n')}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="#1f2a24" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="preload" as="image" href="/img/hero.webp" />
  <link rel="stylesheet" href="/styles.css" />
  <script type="application/ld+json">
${jsonLd(lang, t)}
  </script>
${site.vercelAnalytics ? '  <script defer src="/_vercel/insights/script.js"></script>\n' : ''}</head>
<body>
  <header class="nav" id="top">
    <a href="${urlFor(l.path)}" class="brand" aria-label="Premium Tuzla Apartment">
      <span class="brand-mark">P</span>
      <span class="brand-text">Premium <em>Tuzla</em></span>
    </a>
    <nav class="nav-links" id="nav-links" aria-label="${esc(t.nav.main)}">
      <a href="#about">${esc(t.nav.about)}</a>
      <a href="#rooms">${esc(t.nav.rooms)}</a>
      <a href="#gallery">${esc(t.nav.gallery)}</a>
      <a href="#location">${esc(t.nav.location)}</a>
      <a href="#availability">${esc(t.nav.avail)}</a>
      <a href="#faq">${esc(t.nav.faq)}</a>
    </nav>
    <div class="nav-actions">
      <nav class="lang-switch" aria-label="${esc(t.switchTo)}">${langSwitch(lang)}</nav>
      <a href="#book" class="btn btn-small">${esc(t.nav.book)}</a>
      <button type="button" class="menu-btn" aria-label="${esc(t.nav.main)}" aria-expanded="false" aria-controls="nav-links"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </header>

  <main>
    <!-- HERO -->
    <section class="hero">
      <img class="hero-img" src="/img/hero.webp" alt="${esc(a.hero)}" fetchpriority="high" />
      <div class="hero-shade"></div>
      <div class="hero-content">
        <p class="eyebrow">${esc(t.hero.eyebrow)}</p>
        <h1>${t.hero.h1}</h1>
        <p class="hero-sub">${esc(t.hero.sub)}</p>
        <div class="hero-cta">
          <a class="btn btn-wa" href="${wa}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>
            <span>${esc(t.hero.ctaWhatsapp)}</span>
          </a>
          <a class="btn btn-ghost" href="#rooms">${esc(t.hero.ctaExplore)}</a>
        </div>
      </div>
      <div class="price-card">
        <span class="price-from">${esc(t.price.from)}</span>
        <span class="price-num">${site.priceFromEur}€</span>
        <span class="price-per">${esc(t.price.per)}</span>
        <span class="price-note">${esc(fill(t.price.note, { from: site.priceFromEur, to: site.priceToEur }))}</span>
      </div>
    </section>

    <!-- FACTS -->
    <section class="facts" aria-label="${esc(t.am.eyebrow)}">
      <div class="fact"><strong>${site.bedrooms}</strong><span>${esc(t.facts.bedrooms)}</span></div>
      <div class="fact"><strong>160 · 140</strong><span>${esc(t.facts.beds)}</span></div>
      <div class="fact"><strong>${esc(t.facts.sofaTitle)}</strong><span>${esc(t.facts.sofa)}</span></div>
      <div class="fact"><strong>${esc(t.facts.centerTitle)}</strong><span>${esc(t.facts.center)}</span></div>
    </section>

    <!-- ABOUT -->
    <section class="section about" id="about">
      <div class="about-text reveal">
        <p class="eyebrow dark">${esc(t.about.eyebrow)}</p>
        <h2>${esc(t.about.title)}</h2>
        <p>${esc(t.about.p1)}</p>
        <p>${esc(t.about.p2)}</p>
        <p class="signature">${esc(t.about.sign)}</p>
      </div>
      <div class="about-media reveal">
        <img src="/img/living-3-sm.webp" alt="${esc(a.living3)}" loading="lazy" />
        <img src="/img/kitchen-sm.webp" alt="${esc(a.kitchen)}" loading="lazy" />
      </div>
    </section>

    <!-- ROOMS -->
    <section class="section rooms" id="rooms">
      <div class="section-head reveal">
        <p class="eyebrow dark">${esc(t.rooms.eyebrow)}</p>
        <h2>${esc(t.rooms.title)}</h2>
      </div>

      <article class="room reveal">
        <div class="room-media">
          <img src="/img/queen-2.webp" alt="${esc(a.queen2)}" loading="lazy" data-full="/img/queen-2.webp" />
          <img src="/img/queen.webp" alt="${esc(a.queen)}" loading="lazy" data-full="/img/queen.webp" />
        </div>
        <div class="room-body">
          <span class="room-tag">01</span>
          <h3>${esc(t.rooms.queen.title)}</h3>
          <p>${esc(t.rooms.queen.text)}</p>
          <ul class="chips">
            <li>${esc(t.chips.guests2)}</li>
            <li>${esc(t.chips.wifi)}</li>
            <li>${esc(t.chips.ac)}</li>
            <li>Smart TV</li>
            <li>${esc(t.chips.light)}</li>
          </ul>
        </div>
      </article>

      <article class="room room-flip reveal">
        <div class="room-media">
          <img src="/img/double.webp" alt="${esc(a.double)}" loading="lazy" data-full="/img/double.webp" />
          <img src="/img/double-2.webp" alt="${esc(a.double2)}" loading="lazy" data-full="/img/double-2.webp" />
        </div>
        <div class="room-body">
          <span class="room-tag">02</span>
          <h3>${esc(t.rooms.double.title)}</h3>
          <p>${esc(t.rooms.double.text)}</p>
          <ul class="chips">
            <li>${esc(t.chips.guests2)}</li>
            <li>${esc(t.chips.wifi)}</li>
            <li>${esc(t.chips.ac)}</li>
            <li>${esc(t.chips.light)}</li>
          </ul>
        </div>
      </article>

      <article class="room reveal">
        <div class="room-media">
          <img src="/img/living.webp" alt="${esc(a.living)}" loading="lazy" data-full="/img/living.webp" />
          <img src="/img/living-tv.webp" alt="${esc(a.livingTv)}" loading="lazy" data-full="/img/living-tv.webp" />
        </div>
        <div class="room-body">
          <span class="room-tag">03</span>
          <h3>${esc(t.rooms.living.title)}</h3>
          <p>${esc(t.rooms.living.text)}</p>
          <ul class="chips">
            <li>${esc(t.chips.sofabed)}</li>
            <li>Smart TV</li>
            <li>${esc(t.chips.wifi)}</li>
            <li>${esc(t.chips.ac)}</li>
          </ul>
        </div>
      </article>
    </section>

    <!-- AMENITIES -->
    <section class="section amenities" id="amenities">
      <div class="section-head reveal">
        <p class="eyebrow">${esc(t.am.eyebrow)}</p>
        <h2>${esc(t.am.title)}</h2>
      </div>
      <div class="am-grid reveal">
        <div class="am"><svg viewBox="0 0 24 24"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/></svg><h4>${esc(t.am.wifi.t)}</h4><p>${esc(t.am.wifi.d)}</p></div>
        <div class="am"><svg viewBox="0 0 24 24"><path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/></svg><h4>${esc(t.am.ac.t)}</h4><p>${esc(t.am.ac.d)}</p></div>
        <div class="am"><svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8"/></svg><h4>${esc(t.am.tv.t)}</h4><p>${esc(t.am.tv.d)}</p></div>
        <div class="am"><svg viewBox="0 0 24 24"><path d="M4 3v8a3 3 0 0 0 3 3v7M7 3v5M10 3v8a3 3 0 0 1-3 3M17 21V3c-2 1-3 4-3 7s1 4 3 4"/></svg><h4>${esc(t.am.kitchen.t)}</h4><p>${esc(t.am.kitchen.d)}</p></div>
        <div class="am"><svg viewBox="0 0 24 24"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3ZM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2"/></svg><h4>${esc(t.am.bath.t)}</h4><p>${esc(t.am.bath.d)}</p></div>
        <div class="am"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><h4>${esc(t.am.light.t)}</h4><p>${esc(t.am.light.d)}</p></div>
      </div>
    </section>

    <!-- GALLERY -->
    <section class="section gallery" id="gallery">
      <div class="section-head reveal">
        <p class="eyebrow dark">${esc(t.gal.eyebrow)}</p>
        <h2>${esc(t.gal.title)}</h2>
      </div>
      <div class="gal-grid reveal" id="gal">
        <button class="g g-wide" data-full="/img/living-wide.webp"><img src="/img/living-wide-sm.webp" alt="${esc(a.livingWide)}" loading="lazy" /></button>
        <button class="g" data-full="/img/queen-2.webp"><img src="/img/queen-2-sm.webp" alt="${esc(a.queen2)}" loading="lazy" /></button>
        <button class="g" data-full="/img/kitchen-2.webp"><img src="/img/kitchen-2-sm.webp" alt="${esc(a.kitchen2)}" loading="lazy" /></button>
        <button class="g" data-full="/img/double-2.webp"><img src="/img/double-2-sm.webp" alt="${esc(a.double2)}" loading="lazy" /></button>
        <button class="g" data-full="/img/bathroom.webp"><img src="/img/bathroom-sm.webp" alt="${esc(a.bathroom)}" loading="lazy" /></button>
        <button class="g g-wide" data-full="/img/living-2.webp"><img src="/img/living-2-sm.webp" alt="${esc(a.living2)}" loading="lazy" /></button>
        <button class="g" data-full="/img/hallway.webp"><img src="/img/hallway-sm.webp" alt="${esc(a.hallway)}" loading="lazy" /></button>
        <button class="g" data-full="/img/entrance.webp"><img src="/img/entrance-sm.webp" alt="${esc(a.entrance)}" loading="lazy" /></button>
        <button class="g" data-full="/img/kitchen.webp"><img src="/img/kitchen-sm.webp" alt="${esc(a.kitchen)}" loading="lazy" /></button>
        <button class="g" data-full="/img/building-night.webp"><img src="/img/building-night-sm.webp" alt="${esc(a.buildingNight)}" loading="lazy" /></button>
      </div>
    </section>

    <!-- LOCATION -->
    <section class="section location" id="location">
      <div class="loc-text reveal">
        <p class="eyebrow dark">${esc(t.loc.eyebrow)}</p>
        <h2>${esc(t.loc.title)}</h2>
        <p>${esc(t.loc.text)}</p>
        <ul class="near">
${near}
        </ul>
        <div class="loc-address">
          <h3>${esc(t.loc.addressTitle)}</h3>
          <address>${addressLines}</address>
        </div>
        <a class="btn btn-dark" href="${maps}" target="_blank" rel="noopener">${esc(t.loc.directions)}</a>
      </div>
      <div class="loc-media reveal">
        <img class="loc-photo" src="/img/building-sm.webp" alt="${esc(a.building)}" loading="lazy" data-full="/img/building.webp" />
        <div class="map">
          <iframe title="${esc(t.loc.mapTitle)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=${site.geo.lat},${site.geo.lng}&amp;z=16&amp;output=embed"></iframe>
        </div>
      </div>
    </section>

    <!-- AVAILABILITY -->
    <section class="section avail" id="availability">
      <div class="section-head reveal">
        <p class="eyebrow dark">${esc(t.av.eyebrow)}</p>
        <h2>${esc(t.av.title)}</h2>
        <p class="av-sub">${esc(t.av.sub)}</p>
      </div>
      <div class="av-wrap reveal">
        <div class="av-cal">
          <div class="av-head">
            <button type="button" class="av-nav" id="av-prev" aria-label="${esc(t.av.prev)}">‹</button>
            <div class="av-months" id="av-months"></div>
            <button type="button" class="av-nav" id="av-next" aria-label="${esc(t.av.next)}">›</button>
          </div>
          <p class="av-legend"><span class="av-key av-key-free"></span><span>${esc(t.av.free)}</span><span class="av-key av-key-busy"></span><span>${esc(t.av.busy)}</span></p>
          <p class="av-note" id="av-note"></p>
        </div>
        <form class="av-form" id="av-form" novalidate>
          <div class="av-field"><label for="av-a">${esc(t.av.in)}</label><input type="date" id="av-a" /></div>
          <div class="av-field"><label for="av-b">${esc(t.av.out)}</label><input type="date" id="av-b" /></div>
          <div class="av-field"><label for="av-g">${esc(t.av.guests)}</label>
            <select id="av-g">${Array.from({ length: site.maxGuests }, (_, i) => i + 1)
              .map((n) => `<option${n === 2 ? ' selected' : ''}>${n}</option>`)
              .join('')}</select></div>
          <p class="av-sum" id="av-sum" aria-live="polite"></p>
          <p class="av-err" id="av-err" role="alert"></p>
          <button class="btn btn-wa av-send" type="submit">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z"/></svg>
            <span>${esc(t.av.send)}</span>
          </button>
          <p class="av-small">${esc(t.av.small)}</p>
        </form>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section faq" id="faq">
      <div class="section-head reveal">
        <p class="eyebrow dark">${esc(t.faq.eyebrow)}</p>
        <h2>${esc(t.faq.title)}</h2>
      </div>
      <div class="faq-list reveal">
${faq}
      </div>
    </section>

    <!-- BOOK -->
    <section class="section book" id="book">
      <div class="book-inner reveal">
        <p class="eyebrow">${esc(t.book.eyebrow)}</p>
        <h2>${esc(t.book.title)}</h2>
        <p class="book-sub">${esc(t.book.sub)}</p>
        <div class="book-grid">
          <a class="book-card featured" href="${wa}" target="_blank" rel="noopener">
            <span class="bc-label">${esc(t.book.direct)}</span>
            <span class="bc-name">WhatsApp</span>
            <span class="bc-meta">${esc(site.phone)}</span>
            <span class="bc-arrow">→</span>
          </a>
          <a class="book-card" href="${site.airbnb}" target="_blank" rel="noopener">
            <span class="bc-label">${esc(t.book.platform)}</span>
            <span class="bc-name">Airbnb</span>
            <span class="bc-meta">${esc(t.book.instant)}</span>
            <span class="bc-arrow">→</span>
          </a>
          <a class="book-card" href="${site.booking}" target="_blank" rel="noopener">
            <span class="bc-label">${esc(t.book.platform)}</span>
            <span class="bc-name">Booking.com</span>
            <span class="bc-meta">Premium Skver Tuzla - City Center</span>
            <span class="bc-arrow">→</span>
          </a>
        </div>
        <p class="book-form"><span>${esc(t.book.form)}</span> <a href="${site.form}" target="_blank" rel="noopener">${esc(t.book.formLink)}</a></p>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="brand"><span class="brand-mark">P</span><span class="brand-text">Premium <em>Tuzla</em></span></div>
    <p>${esc(t.footer.text)}</p>
    <p>${esc(t.footer.alsoAs)}</p>
    <p class="foot-links"><a href="${wa}">${esc(site.phone)}</a> · <a href="${site.airbnb}">Airbnb</a> · <a href="${site.booking}">Booking.com</a></p>
    <p class="foot-langs">${site.languages
      .map((x) => `<a href="${urlFor(x.path)}" hreflang="${x.code}" lang="${x.code}">${esc(
        (dictName(x.code))
      )}</a>`)
      .join(' · ')}</p>
    <p class="copy">© <span id="year"></span> Premium Tuzla Apartment</p>
  </footer>

  <a class="wa-float" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>
  </a>

  <div class="lightbox" id="lightbox" hidden>
    <button class="lb-close" aria-label="Close">×</button>
    <button class="lb-prev" aria-label="Previous">‹</button>
    <img alt="" />
    <button class="lb-next" aria-label="Next">›</button>
  </div>

  <script src="/main.js" defer></script>
</body>
</html>
`;
}

// Native language names for the footer language links.
function dictName(code) {
  return { bs: 'Bosanski', en: 'English', de: 'Deutsch' }[code] || code;
}

export default renderPage;
