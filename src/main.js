// ---------- Translations (EN default, BS) ----------
const BS = {
  'nav.avail': 'Slobodni termini',
  'av.eyebrow': 'Slobodni termini', 'av.title': 'Odaberite datume.',
  'av.sub': 'Kliknite dan dolaska, pa dan odlaska. Upit stiže direktno na naš WhatsApp, bez provizije.',
  'av.free': 'Slobodno', 'av.busy': 'Zauzeto', 'av.in': 'Dolazak', 'av.out': 'Odlazak', 'av.guests': 'Broj gostiju',
  'av.send': 'Pošalji upit na WhatsApp', 'av.small': 'Direktna rezervacija · najbolja cijena · plaćanje pri dolasku',
  'nav.about': 'O apartmanu', 'nav.rooms': 'Sobe', 'nav.gallery': 'Galerija', 'nav.location': 'Lokacija', 'nav.book': 'Rezerviši',
  'hero.eyebrow': 'Kratki boravak · centar Tuzle',
  'hero.title': 'Vaš miran,<br />moderan dom<br />u Tuzli.',
  'hero.sub': 'Svijetao dvosoban apartman u srcu grada — nekoliko minuta od Panonskih jezera, restorana i trgovina.',
  'cta.whatsapp': 'Rezerviši na WhatsApp', 'cta.explore': 'Pogledaj apartman',
  'price.from': 'već od', 'price.per': '/ noć', 'price.note': 'Najbolja cijena u centru · ograničeni termini',
  'facts.bedrooms': 'spavaće sobe', 'facts.beds': 'queen i bračni krevet', 'facts.sofaTitle': 'Kauč na razvlačenje',
  'facts.sofa': 'u dnevnom boravku', 'facts.centerTitle': 'Centar', 'facts.center': 'sve na dohvat ruke',
  'about.eyebrow': 'Dobrodošli', 'about.title': 'Udobnost, privatnost i opuštena atmosfera.',
  'about.p1': 'Bilo da u Tuzlu dolazite poslovno, na kratki odmor ili da istražite grad i poznata Panonska jezera, naš apartman nudi sve što vam treba za ugodan i praktičan boravak.',
  'about.p2': 'Apartman je potpuno opremljen i pažljivo pripremljen — čist, moderan prostor s pouzdanim Wi-Fi-jem i svim osnovnim stvarima. Idealan za turiste, poslovne putnike i sve koji traže mirno mjesto blizu restorana, trgovina i znamenitosti.',
  'about.sign': 'Radujemo se vašem dolasku.',
  'rooms.eyebrow': 'Sobe', 'rooms.title': 'Prostor za odmor i opuštanje.',
  'rooms.queen.title': 'Spavaća soba s queen krevetom',
  'rooms.queen.text': 'Udoban krevet 160×200 cm za miran san — savršen za parove ili poslovne putnike.',
  'rooms.double.title': 'Spavaća soba s bračnim krevetom',
  'rooms.double.text': 'Bračni krevet 140×200 cm u svijetloj sobi s toplim, ugodnim osvjetljenjem — idealno za parove ili prijatelje.',
  'rooms.living.title': 'Dnevni boravak s ugaonom garniturom',
  'rooms.living.text': 'Prostrana ugaona garnitura na razvlačenje, Smart TV za filmove i serije i puno dnevnog svjetla — mjesto za odmor nakon dana u gradu.',
  'chip.guests2': '2 gosta', 'chip.wifi': 'Brzi Wi-Fi', 'chip.ac': 'Klima uređaj', 'chip.light': 'Dnevno svjetlo', 'chip.sofabed': 'Kauč na razvlačenje',
  'am.eyebrow': 'Sadržaji', 'am.title': 'Sve što vam treba, ništa suvišno.',
  'am.wifi.t': 'Brzi Wi-Fi', 'am.wifi.d': 'Brz i pouzdan, u svakoj prostoriji.',
  'am.ac.t': 'Klima uređaj', 'am.ac.d': 'Grijanje i hlađenje tokom cijele godine.',
  'am.tv.d': 'TV kanali i streaming servisi.',
  'am.kitchen.t': 'Opremljena kuhinja', 'am.kitchen.d': 'Kuhajte kao kod kuće.',
  'am.bath.t': 'Moderno kupatilo', 'am.bath.d': 'Čisto, svijetlo, svježi peškiri.',
  'am.light.t': 'Svijetle prostorije', 'am.light.d': 'Puno prirodnog dnevnog svjetla.',
  'gal.eyebrow': 'Galerija', 'gal.title': 'Razgledajte apartman.',
  'loc.eyebrow': 'Lokacija', 'loc.title': 'U srcu Tuzle.', 'loc.text': 'Izađite na vrata i već ste u centru grada. Sve što vam treba je blizu:',
  'loc.lakes': 'Panonska jezera', 'loc.center': 'Stari grad i centar', 'loc.food': 'Restorani, kafići i trgovine',
  'loc.airport': 'Međunarodni aerodrom Tuzla', 'loc.directions': 'Otvori u Google Maps',
  'book.eyebrow': 'Rezervišite boravak', 'book.title': 'Već od 49€ po noći.',
  'book.sub': 'Rezervišite preko platforme koju preferirate — ili nam pišite direktno na WhatsApp za najbolju cijenu.',
  'book.direct': 'Direktno · najbolja cijena', 'book.platform': 'Platforma', 'book.instant': 'Recenzije i sigurno plaćanje',
  'book.form': 'Radije putem forme?', 'book.formLink': 'Pošaljite upit za rezervaciju →',
  'footer.text': 'Moderan apartman u centru Tuzle.',
};

const EN = {};
document.querySelectorAll('[data-i18n]').forEach((el) => { EN[el.dataset.i18n] = el.textContent; });
document.querySelectorAll('[data-i18n-html]').forEach((el) => { EN[el.dataset.i18nHtml] = el.innerHTML; });

const DE = {
  'nav.avail': 'Verfügbarkeit',
  'av.eyebrow': 'Verfügbarkeit', 'av.title': 'Wählen Sie Ihre Daten.',
  'av.sub': 'Tippen Sie auf den Anreisetag und dann auf den Abreisetag. Ihre Anfrage geht direkt an unser WhatsApp, ohne Buchungsgebühren.',
  'av.free': 'Frei', 'av.busy': 'Belegt', 'av.in': 'Anreise', 'av.out': 'Abreise', 'av.guests': 'Gäste',
  'av.send': 'Anfrage per WhatsApp senden', 'av.small': 'Direkt buchen · bester Preis · Zahlung bei Ankunft',
  'nav.about': 'Über uns', 'nav.rooms': 'Zimmer', 'nav.gallery': 'Galerie', 'nav.location': 'Lage', 'nav.book': 'Jetzt buchen',
  'hero.eyebrow': 'Kurzaufenthalt · Stadtzentrum Tuzla',
  'hero.title': 'Ihr ruhiges,<br />modernes Zuhause<br />in Tuzla.',
  'hero.sub': 'Eine helle Wohnung mit zwei Schlafzimmern im Herzen der Stadt — nur wenige Minuten von den Pannonischen Seen, Restaurants und Geschäften entfernt.',
  'cta.whatsapp': 'Über WhatsApp buchen', 'cta.explore': 'Wohnung ansehen',
  'price.from': 'ab', 'price.per': '/ Nacht', 'price.note': 'Bester Preis im Zentrum · begrenzte Termine',
  'facts.bedrooms': 'Schlafzimmer', 'facts.beds': 'Queen- & Doppelbett', 'facts.sofaTitle': 'Schlafsofa',
  'facts.sofa': 'im Wohnzimmer', 'facts.centerTitle': 'Zentrum', 'facts.center': 'alles zu Fuß erreichbar',
  'about.eyebrow': 'Willkommen', 'about.title': 'Komfort, Privatsphäre und eine entspannte Atmosphäre.',
  'about.p1': 'Ob Sie Tuzla geschäftlich besuchen, einen Kurzurlaub planen oder die Stadt und die berühmten Pannonischen Seen erkunden möchten — unsere Wohnung bietet alles für einen angenehmen und bequemen Aufenthalt.',
  'about.p2': 'Die Wohnung ist voll ausgestattet und liebevoll vorbereitet — ein sauberer, moderner Raum mit zuverlässigem WLAN und allem Nötigen. Ideal für Touristen, Geschäftsreisende und alle, die einen ruhigen Ort in der Nähe von Restaurants, Geschäften und Sehenswürdigkeiten suchen.',
  'about.sign': 'Wir freuen uns auf Ihren Besuch.',
  'rooms.eyebrow': 'Die Zimmer', 'rooms.title': 'Raum zum Ausruhen, Raum zum Entspannen.',
  'rooms.queen.title': 'Schlafzimmer mit Queen-Size-Bett',
  'rooms.queen.text': 'Ein bequemes Bett (160×200 cm) für erholsamen Schlaf — perfekt für Paare oder Geschäftsreisende.',
  'rooms.double.title': 'Schlafzimmer mit Doppelbett',
  'rooms.double.text': 'Ein Doppelbett (140×200 cm) in einem hellen Zimmer mit warmer, gemütlicher Beleuchtung — ideal für Paare oder Freunde.',
  'rooms.living.title': 'Wohnzimmer mit Ecksofa',
  'rooms.living.text': 'Ein geräumiges Ecksofa mit Schlaffunktion, Smart TV für Filme und Serien und viel Tageslicht — der perfekte Ort nach einem Tag in der Stadt.',
  'chip.guests2': '2 Gäste', 'chip.wifi': 'Schnelles WLAN', 'chip.ac': 'Klimaanlage', 'chip.light': 'Viel Tageslicht', 'chip.sofabed': 'Schlafsofa',
  'am.eyebrow': 'Ausstattung', 'am.title': 'Alles, was Sie brauchen — nichts Überflüssiges.',
  'am.wifi.t': 'Schnelles WLAN', 'am.wifi.d': 'Schnell und zuverlässig, in jedem Raum.',
  'am.ac.t': 'Klimaanlage', 'am.ac.d': 'Heizen und Kühlen das ganze Jahr.',
  'am.tv.d': 'TV-Sender und Streaming-Dienste.',
  'am.kitchen.t': 'Ausgestattete Küche', 'am.kitchen.d': 'Kochen wie zu Hause.',
  'am.bath.t': 'Modernes Bad', 'am.bath.d': 'Sauber, hell, frische Handtücher.',
  'am.light.t': 'Helle Räume', 'am.light.d': 'Viel natürliches Tageslicht.',
  'gal.eyebrow': 'Galerie', 'gal.title': 'Schauen Sie sich um.',
  'loc.eyebrow': 'Lage', 'loc.title': 'Im Herzen von Tuzla.', 'loc.text': 'Vor der Haustür beginnt das Stadtzentrum. Alles Wichtige ist ganz in der Nähe:',
  'loc.lakes': 'Pannonische Seen', 'loc.center': 'Altstadt & Stadtzentrum', 'loc.food': 'Restaurants, Cafés & Geschäfte',
  'loc.airport': 'Internationaler Flughafen Tuzla', 'loc.directions': 'In Google Maps öffnen',
  'book.eyebrow': 'Aufenthalt buchen', 'book.title': 'Ab 49€ pro Nacht.',
  'book.sub': 'Buchen Sie über die Plattform Ihrer Wahl — oder schreiben Sie uns direkt auf WhatsApp für den besten Preis.',
  'book.direct': 'Direkt · bester Preis', 'book.platform': 'Plattform', 'book.instant': 'Bewertungen & sichere Zahlung',
  'book.form': 'Lieber per Formular?', 'book.formLink': 'Buchungsanfrage senden →',
  'footer.text': 'Moderne Wohnung im Stadtzentrum von Tuzla.',
};

const DICTS = { en: EN, bs: BS, de: DE };
const LANGS = Object.keys(DICTS);

function setLang(lang, manual = false) {
  const dict = DICTS[lang] || EN;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = dict[el.dataset.i18n] || EN[el.dataset.i18n]; if (v) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const v = dict[el.dataset.i18nHtml] || EN[el.dataset.i18nHtml]; if (v) el.innerHTML = v;
  });
  document.documentElement.lang = lang;
  document.title = ({ en: 'Premium Tuzla Apartment · City Center Stay', bs: 'Premium Tuzla Apartman · smještaj u centru Tuzle', de: 'Premium Tuzla Apartment · Unterkunft im Zentrum' })[lang] || document.title;
  document.querySelectorAll('.lang-switch button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });
  if (manual) { try { localStorage.setItem('lang', lang); } catch {} }
}

// Visitor language: ?lang=xx > own earlier choice > browser languages > English
function detectLang() {
  const param = new URLSearchParams(location.search).get('lang');
  if (param && LANGS.includes(param)) return param;
  try { const saved = localStorage.getItem('lang'); if (saved && LANGS.includes(saved)) return saved; } catch {}
  const prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
  for (const l of prefs) {
    const code = String(l).toLowerCase().split('-')[0];
    if (['bs', 'hr', 'sr', 'sh', 'cnr', 'sl', 'mk'].includes(code)) return 'bs';
    if (code === 'de') return 'de';
    if (code === 'en') return 'en';
  }
  return 'en';
}

setLang(detectLang());
document.querySelectorAll('.lang-switch button').forEach((b) => {
  b.addEventListener('click', () => setLang(b.dataset.lang, true));
});

// ---------- Nav background on scroll ----------
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ---------- Lightbox ----------
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const items = [...document.querySelectorAll('#gal .g')];
const sources = items.map((b) => ({ src: b.dataset.full, alt: b.querySelector('img').alt }));
let idx = 0;
function open(src, alt) {
  const i = sources.findIndex((s) => s.src === src);
  idx = i >= 0 ? i : 0;
  lbImg.src = src; lbImg.alt = alt || '';
  lb.hidden = false; document.body.style.overflow = 'hidden';
}
function show(step) {
  idx = (idx + step + sources.length) % sources.length;
  lbImg.src = sources[idx].src; lbImg.alt = sources[idx].alt;
}
function close() { lb.hidden = true; document.body.style.overflow = ''; }
items.forEach((b) => b.addEventListener('click', () => open(b.dataset.full, b.querySelector('img').alt)));
document.querySelectorAll('.room-media img, .loc-photo').forEach((img) => img.addEventListener('click', () => open(img.dataset.full, img.alt)));
lb.querySelector('.lb-close').addEventListener('click', close);
lb.querySelector('.lb-prev').addEventListener('click', () => show(-1));
lb.querySelector('.lb-next').addEventListener('click', () => show(1));
lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
document.addEventListener('keydown', (e) => {
  if (lb.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(-1);
  if (e.key === 'ArrowRight') show(1);
});

document.getElementById('year').textContent = new Date().getFullYear();


// ---------- Availability calendar ----------
// Booked nights come from /api/availability (Booking.com + Airbnb iCal feeds).
(() => {
  const PHONE = '387671024813';
  const root = document.getElementById('availability');
  if (!root) return;
  const $ = (id) => document.getElementById(id);
  const A = $('av-a'), B = $('av-b'), G = $('av-g');
  const T = {
    en: { months: ['January','February','March','April','May','June','July','August','September','October','November','December'], dow: ['Mo','Tu','We','Th','Fr','Sa','Su'],
      synced: 'Calendar synced with Booking.com and Airbnb.', unsynced: 'Booked dates are confirmed on WhatsApp.', loading: 'Loading availability…',
      nights: (n) => n + (n === 1 ? ' night' : ' nights'), errDates: 'Choose check-in and check-out dates.', errOrder: 'Check-out must be after check-in.', errBusy: 'Some of these nights are already booked.',
      msg: 'Hello! I would like to book Premium Tuzla Apartment from {a} to {b} ({n}), guests: {g}. Is it available?' },
    bs: { months: ['Januar','Februar','Mart','April','Maj','Juni','Juli','August','Septembar','Oktobar','Novembar','Decembar'], dow: ['Po','Ut','Sr','Če','Pe','Su','Ne'],
      synced: 'Kalendar je usklađen s Bookingom i Airbnbom.', unsynced: 'Zauzetost potvrđujemo na WhatsAppu.', loading: 'Učitavam slobodne termine…',
      nights: (n) => n + (n === 1 ? ' noćenje' : ' noćenja'), errDates: 'Odaberite datum dolaska i odlaska.', errOrder: 'Odlazak mora biti nakon dolaska.', errBusy: 'Neke od ovih noći su već zauzete.',
      msg: 'Pozdrav! Želim rezervisati Premium Tuzla Apartment od {a} do {b} ({n}), broj gostiju: {g}. Je li slobodno?' },
    de: { months: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'], dow: ['Mo','Di','Mi','Do','Fr','Sa','So'],
      synced: 'Kalender mit Booking.com und Airbnb synchronisiert.', unsynced: 'Die Belegung bestätigen wir per WhatsApp.', loading: 'Verfügbarkeit wird geladen…',
      nights: (n) => n + (n === 1 ? ' Nacht' : ' Nächte'), errDates: 'Bitte An- und Abreisedatum wählen.', errOrder: 'Die Abreise muss nach der Anreise liegen.', errBusy: 'Einige dieser Nächte sind bereits belegt.',
      msg: 'Hallo! Ich möchte das Premium Tuzla Apartment vom {a} bis {b} ({n}) buchen, Gäste: {g}. Ist es frei?' }
  };
  const L = () => T[document.documentElement.lang] || T.en;
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = (s) => new Date(s + 'T00:00:00');
  const fmt = (s) => { const p = s.split('-'); return p[2] + '.' + p[1] + '.' + p[0] + '.'; };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let view = new Date(today.getFullYear(), today.getMonth() + (today.getDate() > 20 ? 1 : 0), 1);
  const busy = new Set();
  let state = 'loading';
  A.min = B.min = iso(today);

  function month(base) {
    const y = base.getFullYear(), m = base.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    let h = '<div class="av-month"><h3>' + L().months[m] + ' ' + y + '</h3><div class="av-grid">' + L().dow.map((d) => '<span class="av-dow">' + d + '</span>').join('');
    for (let i = 0; i < first; i++) h += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d), k = iso(dt);
      let cls = '', dis = '';
      if (dt < today) { cls = 'past'; dis = ' disabled'; } else if (busy.has(k)) { cls = 'busy'; dis = ' disabled'; }
      if (k === A.value || k === B.value) cls += ' sel'; else if (A.value && B.value && k > A.value && k < B.value) cls += ' mid';
      h += '<button type="button" class="' + cls + '" data-d="' + k + '"' + dis + '>' + d + '</button>';
    }
    return h + '</div></div>';
  }
  function draw() {
    $('av-months').innerHTML = month(view) + month(new Date(view.getFullYear(), view.getMonth() + 1, 1));
    $('av-note').textContent = state === 'loading' ? L().loading : state === 'synced' ? L().synced : L().unsynced;
    const n = A.value && B.value ? Math.round((parse(B.value) - parse(A.value)) / 864e5) : 0;
    $('av-sum').textContent = n > 0 ? fmt(A.value) + ' – ' + fmt(B.value) + ' · ' + L().nights(n) : '';
  }
  $('av-months').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-d]');
    if (!b || b.disabled) return;
    const k = b.dataset.d;
    if (!A.value || B.value || k <= A.value) { A.value = k; B.value = ''; } else B.value = k;
    $('av-err').textContent = ''; draw();
  });
  $('av-prev').addEventListener('click', () => { const p = new Date(view.getFullYear(), view.getMonth() - 1, 1); if (p >= new Date(today.getFullYear(), today.getMonth(), 1)) { view = p; draw(); } });
  $('av-next').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); draw(); });
  [A, B].forEach((el) => el.addEventListener('change', () => { $('av-err').textContent = ''; draw(); }));
  document.querySelectorAll('.lang-switch button').forEach((b) => b.addEventListener('click', () => setTimeout(draw, 0)));

  $('av-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const a = A.value, b = B.value, err = $('av-err');
    if (!a || !b) { err.textContent = L().errDates; return; }
    if (b <= a) { err.textContent = L().errOrder; return; }
    for (let d = parse(a); d < parse(b); d.setDate(d.getDate() + 1)) if (busy.has(iso(d))) { err.textContent = L().errBusy; return; }
    const n = Math.round((parse(b) - parse(a)) / 864e5);
    const text = L().msg.replace('{a}', fmt(a)).replace('{b}', fmt(b)).replace('{n}', L().nights(n)).replace('{g}', G.value);
    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });

  draw();
  fetch('/api/availability')
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (j && j.synced) {
        (j.busy || []).forEach(([s, e]) => { for (let d = parse(s); d < parse(e); d.setDate(d.getDate() + 1)) busy.add(iso(d)); });
        state = 'synced';
      } else state = 'unsynced';
      draw();
    })
    .catch(() => { state = 'unsynced'; draw(); });
})();
