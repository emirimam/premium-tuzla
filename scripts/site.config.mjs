// Single source of truth for everything that is specific to this apartment.
// Change it here and `npm run build` updates the pages, the JSON-LD, the
// sitemap and robots.txt.
//
// Fields marked TODO are intentionally empty: the build simply leaves that
// piece of content out instead of publishing a placeholder. Fill them in and
// the matching text and structured data appear by themselves.

export const site = {
  // --- Where the site lives -------------------------------------------------
  // No trailing slash. Changing this updates canonical, hreflang, Open Graph,
  // sitemap.xml and robots.txt everywhere.
  origin: 'https://premium.apartlino.com',

  // Old hostnames that should permanently redirect to `origin`.
  // Handled in vercel.json, listed here so the two stay in sync.
  oldHosts: ['premium-tuzla.vercel.app'],

  // --- Languages ------------------------------------------------------------
  // `path` is the URL each language is served at. Bosnian owns the root.
  languages: [
    { code: 'bs', path: '/', ogLocale: 'bs_BA' },
    { code: 'en', path: '/en', ogLocale: 'en_US' },
    { code: 'de', path: '/de', ogLocale: 'de_DE' },
  ],
  // Language shown to visitors whose language matches none of the above.
  xDefault: 'en',

  // --- Contact and booking --------------------------------------------------
  phone: '+387 61 720 335',
  whatsapp: '38761720335',
  airbnb: 'https://www.airbnb.ba/rooms/1629616416792394695',
  booking: 'https://www.booking.com/hotel/ba/premium-skver-stay-city-center.html',
  form: 'https://docs.google.com/forms/d/e/1FAIpQLSeR3TIEpNjAUnLZSQlXaqSE-Sdos_H6zBmT5HFYhHPIEWdyZw/viewform',

  // --- Address and location -------------------------------------------------
  // streetAddress goes into the visible address block and into JSON-LD.
  // Google Business Profile and the website must show the exact same address,
  // so put in the same wording you use there.
  streetAddress: '', // TODO e.g. 'Ulica i broj'
  neighbourhood: 'Skver',
  city: 'Tuzla',
  postalCode: '75000',
  region: 'Tuzlanski kanton',
  country: 'BA',
  geo: { lat: 44.540188, lng: 18.672983 },

  // Walking times in whole minutes. Each one that is 0 is left out.
  walk: {
    lakes: 0,   // TODO Panonska jezera
    center: 0,  // TODO Trg slobode / stari grad
  },
  airportKm: 0, // TODO km to Tuzla International Airport

  // --- The apartment --------------------------------------------------------
  priceFromEur: 49,
  priceToEur: 0,       // TODO highest season price, for JSON-LD priceRange
  maxGuests: 6,
  bedrooms: 2,
  // Payment as advertised to guests. Empty string leaves the FAQ entry out.
  payment: { cash: true, card: false, currencies: 'EUR / KM' },
  checkIn: '',   // TODO e.g. '14:00'
  checkOut: '',  // TODO e.g. '10:00'
  parking: '',   // TODO 'free' | 'street' | 'garage' | '' to leave out

  // --- Analytics ------------------------------------------------------------
  // Vercel Web Analytics. The script only answers once Web Analytics is
  // switched on for the project in the Vercel dashboard.
  vercelAnalytics: true,

  // --- Google Search Console ------------------------------------------------
  // The token from the HTML-tag verification method. A new domain needs a new
  // property; the token below belongs to the old vercel.app property and is
  // harmless to keep.
  googleSiteVerification: 'rxATFzPkrhgsxQD6HBPlZ82laDueMDwt2T0iv7wdc1c',
};

// Full URL for a language path: '/' -> origin + '/', '/en' -> origin + '/en'.
export const urlFor = (path) => site.origin + (path === '/' ? '/' : path);

export default site;
