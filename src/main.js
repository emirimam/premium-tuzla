// Page behaviour only. The text is prerendered per language by the build
// (scripts/i18n.mjs), so there is no client-side translation any more — the
// language is whatever <html lang> says.
const LANG = (document.documentElement.lang || 'en').slice(0, 2);

// ---------- Nav background on scroll ----------
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ---------- Mobile menu ----------
const menuBtn = document.querySelector('.menu-btn');
const setMenu = (on) => { nav.classList.toggle('open', on); menuBtn.setAttribute('aria-expanded', String(on)); };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// ---------- WhatsApp button: step aside where the page has its own ----------
const waFloat = document.querySelector('.wa-float');
const covering = new Set();
const waIo = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? covering.add(e.target) : covering.delete(e.target)));
  waFloat.classList.toggle('away', covering.size > 0);
});
document.querySelectorAll('.hero, .av-wrap, .book-grid').forEach((el) => waIo.observe(el));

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
  const PHONE = '38761720335';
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
  const L = () => T[LANG] || T.en;
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = (s) => new Date(s + 'T00:00:00');
  const fmt = (s) => { const p = s.split('-'); return p[2] + '.' + p[1] + '.' + p[0] + '.'; };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  let moved = false; // the visitor has paged the calendar
  const busy = new Set();
  let state = 'loading';
  A.min = B.min = iso(today);

  // Every night from a up to (not including) b is free.
  const nightsFree = (a, b) => {
    for (let d = parse(a); d < parse(b); d.setDate(d.getDate() + 1)) if (busy.has(iso(d))) return false;
    return true;
  };
  // While picking the departure, a day whose own night is booked can still be
  // the check-out day, as long as all nights before it are free.
  const canLeave = (k) => !!A.value && !B.value && k > A.value && nightsFree(A.value, k);

  function month(base) {
    const y = base.getFullYear(), m = base.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    let h = '<div class="av-month"><h3>' + L().months[m] + ' ' + y + '</h3><div class="av-grid">' + L().dow.map((d) => '<span class="av-dow">' + d + '</span>').join('');
    for (let i = 0; i < first; i++) h += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d), k = iso(dt);
      let cls = '', dis = '';
      if (dt < today) { cls = 'past'; dis = ' disabled'; } else if (busy.has(k)) { if (canLeave(k)) cls = 'leave'; else { cls = 'busy'; dis = ' disabled'; } }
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
    if (canLeave(k)) B.value = k; else { A.value = k; B.value = ''; }
    $('av-err').textContent = ''; draw();
  });
  $('av-prev').addEventListener('click', () => { const p = new Date(view.getFullYear(), view.getMonth() - 1, 1); if (p >= new Date(today.getFullYear(), today.getMonth(), 1)) { view = p; moved = true; draw(); } });
  $('av-next').addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); moved = true; draw(); });
  [A, B].forEach((el) => el.addEventListener('change', () => { $('av-err').textContent = ''; draw(); }));

  $('av-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const a = A.value, b = B.value, err = $('av-err');
    if (!a || !b) { err.textContent = L().errDates; return; }
    if (b <= a) { err.textContent = L().errOrder; return; }
    if (!nightsFree(a, b)) { err.textContent = L().errBusy; return; }
    const n = Math.round((parse(b) - parse(a)) / 864e5);
    const text = L().msg.replace('{a}', fmt(a)).replace('{b}', fmt(b)).replace('{n}', L().nights(n)).replace('{g}', G.value);
    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });

  draw();
  fetch('/api/availability')
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (j) (j.busy || []).forEach(([s, e]) => { for (let d = parse(s); d < parse(e); d.setDate(d.getDate() + 1)) busy.add(iso(d)); });
      // Only claim to be in sync when every feed was actually read.
      state = j && j.synced && j.loaded === j.feeds ? 'synced' : 'unsynced';
      // Nothing free left this month: open on the next one.
      if (!moved) {
        let free = false;
        for (let d = new Date(today); d.getMonth() === today.getMonth(); d.setDate(d.getDate() + 1)) if (!busy.has(iso(d))) free = true;
        if (!free) view = new Date(today.getFullYear(), today.getMonth() + 1, 1);
      }
      draw();
    })
    .catch(() => { state = 'unsynced'; draw(); });
})();
