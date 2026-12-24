// All page text, per language. Used at build time only: every language gets
// its own prerendered HTML file, so search engines and visitors without
// JavaScript see fully translated pages.
//
// {curly} placeholders are filled from scripts/site.config.mjs by page.mjs.

export const fill = (s, vars = {}) =>
  String(s).replace(/\{(\w+)\}/g, (m, k) =>
    vars[k] === undefined || vars[k] === null ? m : String(vars[k])
  );

export const dict = {
  // ===========================================================================
  bs: {
    htmlLang: 'bs',
    meta: {
      title: 'Apartman Tuzla centar, stan na dan · Premium Tuzla',
      description:
        'Apartman u centru Tuzle za do 6 osoba, 5 minuta hoda od Panonskih jezera. Stan na dan od 49 € po noći, direktna rezervacija bez provizije.',
      ogTitle: 'Premium Tuzla Apartment · apartman u centru Tuzle',
      ogDescription: 'Svijetao dvosoban apartman u centru Tuzle. Već od 49 € po noći, bez provizije.',
    },
    langName: 'Bosanski',
    switchTo: 'Jezik',
    nav: {
      about: 'O apartmanu', rooms: 'Sobe', gallery: 'Galerija', location: 'Lokacija',
      avail: 'Slobodni termini', faq: 'Česta pitanja', book: 'Rezerviši', main: 'Glavni meni',
    },
    hero: {
      eyebrow: 'Premium Tuzla Apartment · kratki boravak',
      h1: 'Apartman<br />u centru<br />Tuzle.',
      sub: 'Svijetao dvosoban apartman u srcu grada — nekoliko minuta hoda od Panonskih jezera, restorana i trgovina. Do šest gostiju, direktna rezervacija bez provizije.',
      ctaWhatsapp: 'Rezerviši na WhatsApp',
      ctaExplore: 'Pogledaj apartman',
    },
    price: { from: 'već od', per: '/ noć', note: '{from}–{to} € zavisno od sezone' },
    facts: {
      bedrooms: 'spavaće sobe', beds: 'queen i bračni krevet', sofaTitle: 'Kauč na razvlačenje',
      sofa: 'u dnevnom boravku', centerTitle: 'Centar', center: 'sve na dohvat ruke',
    },
    about: {
      eyebrow: 'Dobrodošli',
      title: 'Udobnost, privatnost i opuštena atmosfera.',
      p1: 'Tražite apartman ili stan na dan u centru Tuzle? Bilo da u Tuzlu dolazite poslovno, na kratki odmor ili da istražite grad i poznata Panonska jezera, naš apartman nudi sve što vam treba za ugodan i praktičan boravak.',
      p2: 'Apartman je potpuno opremljen i pažljivo pripremljen — čist, moderan prostor s pouzdanim Wi-Fi-jem i svim osnovnim stvarima. Idealan za turiste, poslovne putnike i sve koji traže mirno mjesto blizu restorana, trgovina i znamenitosti.',
      sign: 'Radujemo se vašem dolasku.',
    },
    rooms: {
      eyebrow: 'Sobe', title: 'Prostor za odmor i opuštanje.',
      queen: {
        title: 'Spavaća soba s queen krevetom',
        text: 'Udoban krevet 160×200 cm za miran san — savršen za parove ili poslovne putnike.',
      },
      double: {
        title: 'Spavaća soba s bračnim krevetom',
        text: 'Bračni krevet 140×200 cm u svijetloj sobi s toplim, ugodnim osvjetljenjem — idealno za parove ili prijatelje.',
      },
      living: {
        title: 'Dnevni boravak s ugaonom garniturom',
        text: 'Prostrana ugaona garnitura na razvlačenje, Smart TV za filmove i serije i puno dnevnog svjetla — mjesto za odmor nakon dana u gradu.',
      },
    },
    chips: { guests2: '2 gosta', wifi: 'Brzi Wi-Fi', ac: 'Klima uređaj', light: 'Dnevno svjetlo', sofabed: 'Kauč na razvlačenje' },
    am: {
      eyebrow: 'Sadržaji', title: 'Sve što vam treba, ništa suvišno.',
      wifi: { t: 'Brzi Wi-Fi', d: 'Brz i pouzdan, u svakoj prostoriji.' },
      ac: { t: 'Klima uređaj', d: 'Grijanje i hlađenje tokom cijele godine.' },
      tv: { t: 'Smart TV', d: 'TV kanali i streaming servisi.' },
      kitchen: { t: 'Opremljena kuhinja', d: 'Kuhajte kao kod kuće.' },
      bath: { t: 'Moderno kupatilo', d: 'Čisto, svijetlo, svježi peškiri.' },
      light: { t: 'Svijetle prostorije', d: 'Puno prirodnog dnevnog svjetla.' },
    },
    gal: { eyebrow: 'Galerija', title: 'Razgledajte apartman.' },
    loc: {
      eyebrow: 'Lokacija',
      title: 'U srcu Tuzle.',
      text: 'Izađite na vrata i već ste u centru grada. Sve što vam treba je blizu:',
      lakes: 'Panonska jezera', lakesWalk: 'Panonska jezera — {min} min hoda',
      center: 'Stari grad i centar', centerWalk: 'Trg slobode i stari grad — {min} min hoda',
      food: 'Restorani, kafići i trgovine',
      airport: 'Međunarodni aerodrom Tuzla', airportKm: 'Međunarodni aerodrom Tuzla — {km} km ({min} min autom)',
      directions: 'Otvori u Google Maps',
      addressTitle: 'Adresa',
      mapTitle: 'Karta lokacije apartmana u Tuzli',
    },
    av: {
      eyebrow: 'Slobodni termini', title: 'Odaberite datume.',
      sub: 'Kliknite dan dolaska, pa dan odlaska. Upit stiže direktno na naš WhatsApp, bez provizije.',
      free: 'Slobodno', busy: 'Zauzeto', in: 'Dolazak', out: 'Odlazak', guests: 'Broj gostiju',
      send: 'Pošalji upit na WhatsApp', small: 'Direktna rezervacija · najbolja cijena · plaćanje pri dolasku',
      prev: 'Prethodni mjesec', next: 'Sljedeći mjesec',
    },
    faq: {
      eyebrow: 'Česta pitanja', title: 'Dobro je znati prije dolaska.',
      booking: {
        q: 'Kako rezervisati apartman bez provizije?',
        a: 'Pošaljite nam datume na WhatsApp na {phone} ili iskoristite kalendar na ovoj stranici. Direktna rezervacija je najjeftinija jer nema provizije platforme. Ako vam je draža rezervacija preko platforme, apartman je dostupan i na Airbnbu i Booking.comu, gdje možete pročitati recenzije gostiju.',
      },
      guests: {
        q: 'Koliko gostiju prima apartman?',
        a: 'Apartman prima do {guests} gostiju: queen krevet 160×200 cm u jednoj spavaćoj sobi, bračni krevet 140×200 cm u drugoj i ugaona garnitura na razvlačenje u dnevnom boravku.',
      },
      price: {
        q: 'Koliko košta noćenje?',
        a: 'Od {from} do {to} € po noći za cijeli apartman, zavisno od sezone. Najviša sezonska cijena je {kmTo} KM.',
      },
      payment: {
        q: 'Kako se plaća boravak?',
        a: 'Plaćanje je gotovinom pri dolasku, u {currencies}. Nema skrivenih troškova ni naknade za rezervaciju.',
      },
      location: {
        q: 'Gdje se apartman nalazi?',
        a: 'U samom centru Tuzle, u naselju {hood} — sve glavne gradske znamenitosti, restorani i trgovine su u krugu kratke šetnje.',
        aStreet: 'Na adresi {street}, u samom centru Tuzle (naselje {hood}). Trg slobode je 2 minute hoda, Panonska jezera oko 5 minuta, a restorani i trgovine su odmah tu.',
      },
      checkin: {
        q: 'Kada su prijava i odjava?',
        a: 'Prijava je od {in}, odjava do {out}. Drugačije vrijeme možemo dogovoriti na WhatsAppu, zavisno od termina.',
      },
      parking: {
        q: 'Ima li parkinga?',
        a: 'Da, javni parking je u neposrednoj blizini apartmana.',
      },
      lakes: {
        q: 'Koliko je daleko do Panonskih jezera?',
        a: 'Oko {min} minuta hoda od apartmana.',
      },
    },
    book: {
      eyebrow: 'Rezervišite boravak', title: 'Već od 49€ po noći.',
      sub: 'Rezervišite preko platforme koju preferirate — ili nam pišite direktno na WhatsApp za najbolju cijenu.',
      direct: 'Direktno · najbolja cijena', platform: 'Platforma', instant: 'Recenzije i sigurno plaćanje',
      form: 'Radije putem forme?', formLink: 'Pošaljite upit za rezervaciju →',
    },
    footer: { text: 'Moderan apartman u centru Tuzle.', alsoAs: 'Na Booking.comu i Airbnbu: Premium Skver Tuzla - City Center' },
    alt: {
      hero: 'Dnevni boravak i kuhinja apartmana Premium Tuzla u centru Tuzle',
      living3: 'Dnevni boravak s izlazom na balkon',
      kitchen: 'Potpuno opremljena kuhinja apartmana',
      kitchen2: 'Kuhinja s trpezarijskim dijelom',
      queen: 'Spavaća soba s queen krevetom, drugi ugao',
      queen2: 'Spavaća soba s queen krevetom 160×200 cm',
      double: 'Spavaća soba s bračnim krevetom 140×200 cm',
      double2: 'Spavaća soba s bračnim krevetom, drugi ugao',
      living: 'Dnevni boravak s ugaonom garniturom na razvlačenje',
      livingTv: 'Dnevni boravak sa Smart TV-om',
      livingWide: 'Dnevni boravak i kuhinja u jednom prostoru',
      living2: 'Dnevni boravak apartmana',
      bathroom: 'Moderno kupatilo apartmana',
      hallway: 'Hodnik apartmana',
      entrance: 'Ulaz u zgradu i lift',
      buildingNight: 'Zgrada apartmana noću u centru Tuzle',
      building: 'Zgrada u kojoj se nalazi apartman, centar Tuzle',
    },
  },

  // ===========================================================================
  en: {
    htmlLang: 'en',
    meta: {
      title: 'Apartment in Tuzla City Center · Premium Tuzla Apartment',
      description:
        'Modern two-bedroom apartment in the heart of Tuzla, minutes from the Pannonian Lakes. From 49 € per night, book direct on WhatsApp with no booking fees.',
      ogTitle: 'Premium Tuzla Apartment · City Center Stay',
      ogDescription: 'Bright two-bedroom apartment in Tuzla city center. From 49 € per night, no booking fees.',
    },
    langName: 'English',
    switchTo: 'Language',
    nav: {
      about: 'About', rooms: 'Rooms', gallery: 'Gallery', location: 'Location',
      avail: 'Availability', faq: 'FAQ', book: 'Book now', main: 'Main',
    },
    hero: {
      eyebrow: 'Premium Tuzla Apartment · short stay',
      h1: 'Apartment<br />in the heart<br />of Tuzla.',
      sub: 'A bright two-bedroom apartment in the city center — a few minutes’ walk from the Pannonian Lakes, restaurants and shops. Sleeps up to six, book direct with no fees.',
      ctaWhatsapp: 'Book on WhatsApp',
      ctaExplore: 'Explore the apartment',
    },
    price: { from: 'from', per: '/ night', note: '{from}–{to} € depending on the season' },
    facts: {
      bedrooms: 'bedrooms', beds: 'queen & double bed', sofaTitle: 'Sofa bed',
      sofa: 'in the living room', centerTitle: 'Center', center: 'walk to everything',
    },
    about: {
      eyebrow: 'Welcome',
      title: 'Comfort, privacy and a relaxing atmosphere.',
      p1: 'Whether you are visiting Tuzla for business, a short stay, or to explore the city and the famous Pannonian Lakes, our apartment offers everything you need for a pleasant and convenient stay.',
      p2: 'The apartment is fully equipped and thoughtfully prepared — a clean, modern space with reliable Wi-Fi and all the essentials. Ideal for tourists, business travelers and anyone looking for a quiet place close to restaurants, shops and local attractions.',
      sign: 'We look forward to hosting you.',
    },
    rooms: {
      eyebrow: 'The rooms', title: 'Space to rest, space to unwind.',
      queen: {
        title: 'Queen size bedroom',
        text: 'A comfortable 160×200 cm bed for a restful sleep — perfect for couples or business travelers.',
      },
      double: {
        title: 'Double bedroom',
        text: 'A 140×200 cm double bed in a bright room with warm, cozy lighting — ideal for couples or friends.',
      },
      living: {
        title: 'Living room with corner sofa',
        text: 'A spacious corner sofa bed, Smart TV for movies and series, and plenty of daylight — the place to relax after a day in town.',
      },
    },
    chips: { guests2: '2 guests', wifi: 'Fast Wi-Fi', ac: 'Air conditioning', light: 'Natural daylight', sofabed: 'Sofa bed' },
    am: {
      eyebrow: 'Amenities', title: 'Everything you need, nothing you don’t.',
      wifi: { t: 'High-speed Wi-Fi', d: 'Fast and reliable, in every room.' },
      ac: { t: 'Air conditioning', d: 'Heating and cooling all year round.' },
      tv: { t: 'Smart TV', d: 'Channels and streaming services.' },
      kitchen: { t: 'Equipped kitchen', d: 'Cook your own meals like at home.' },
      bath: { t: 'Modern bathroom', d: 'Clean, bright and fresh towels.' },
      light: { t: 'Bright rooms', d: 'Plenty of natural daylight.' },
    },
    gal: { eyebrow: 'Gallery', title: 'Take a look around.' },
    loc: {
      eyebrow: 'Location',
      title: 'In the heart of Tuzla.',
      text: 'Step out of the door into the city center. Everything you need is close by:',
      lakes: 'Pannonian Lakes', lakesWalk: 'Pannonian Lakes — {min} min walk',
      center: 'Old town & city center', centerWalk: 'Freedom Square & old town — {min} min walk',
      food: 'Restaurants, cafés & shops',
      airport: 'Tuzla International Airport', airportKm: 'Tuzla International Airport — {km} km ({min} min by car)',
      directions: 'Open in Google Maps',
      addressTitle: 'Address',
      mapTitle: 'Map showing the apartment location in Tuzla',
    },
    av: {
      eyebrow: 'Availability', title: 'Pick your dates.',
      sub: 'Tap your check-in day, then your check-out day. Your request goes straight to our WhatsApp, with no booking fees.',
      free: 'Available', busy: 'Booked', in: 'Check-in', out: 'Check-out', guests: 'Guests',
      send: 'Send request on WhatsApp', small: 'Direct booking · best price · pay on arrival',
      prev: 'Previous month', next: 'Next month',
    },
    faq: {
      eyebrow: 'FAQ', title: 'Good to know before you arrive.',
      booking: {
        q: 'How do I book without booking fees?',
        a: 'Send us your dates on WhatsApp at {phone}, or use the calendar on this page. Booking direct is the cheapest option because there is no platform commission. If you prefer to book through a platform, the apartment is also listed on Airbnb and Booking.com, where you can read guest reviews.',
      },
      guests: {
        q: 'How many guests does the apartment sleep?',
        a: 'Up to {guests} guests: a 160×200 cm queen bed in one bedroom, a 140×200 cm double bed in the other, and a corner sofa bed in the living room.',
      },
      price: {
        q: 'How much is a night?',
        a: 'From {from} to {to} € per night for the whole apartment, depending on the season. The highest season price is {kmTo} KM.',
      },
      payment: {
        q: 'How do I pay for the stay?',
        a: 'Payment is in cash on arrival, in {currencies}. There are no hidden costs and no booking fee.',
      },
      location: {
        q: 'Where exactly is the apartment?',
        a: 'Right in the center of Tuzla, in the {hood} neighbourhood — the main sights, restaurants and shops are all a short walk away.',
        aStreet: 'At {street}, right in the center of Tuzla ({hood} neighbourhood). Freedom Square is a 2-minute walk, the Pannonian Lakes about 5 minutes, with restaurants and shops all around.',
      },
      checkin: {
        q: 'What are the check-in and check-out times?',
        a: 'Check-in from {in}, check-out by {out}. Other times can be arranged on WhatsApp, depending on the booking.',
      },
      parking: {
        q: 'Is parking available?',
        a: 'Yes, there is public parking right next to the apartment.',
      },
      lakes: {
        q: 'How far are the Pannonian Lakes?',
        a: 'About a {min}-minute walk from the apartment.',
      },
    },
    book: {
      eyebrow: 'Book your stay', title: 'From 49€ per night.',
      sub: 'Book on the platform you prefer — or message us directly on WhatsApp for the best price.',
      direct: 'Direct · best price', platform: 'Platform', instant: 'Reviews & secure payment',
      form: 'Prefer a form?', formLink: 'Send a booking request →',
    },
    footer: { text: 'Modern apartment in Tuzla city center.', alsoAs: 'On Booking.com and Airbnb: Premium Skver Tuzla - City Center' },
    alt: {
      hero: 'Living room and kitchen of Premium Tuzla Apartment in Tuzla city center',
      living3: 'Living room with balcony access',
      kitchen: 'Fully equipped kitchen in the apartment',
      kitchen2: 'Kitchen with dining area',
      queen: 'Queen size bedroom, second view',
      queen2: 'Bedroom with a 160×200 cm queen bed',
      double: 'Bedroom with a 140×200 cm double bed',
      double2: 'Double bedroom, second view',
      living: 'Living room with corner sofa bed',
      livingTv: 'Living room with Smart TV',
      livingWide: 'Open-plan living room and kitchen',
      living2: 'Living room of the apartment',
      bathroom: 'Modern bathroom in the apartment',
      hallway: 'Hallway of the apartment',
      entrance: 'Building entrance and elevator',
      buildingNight: 'The apartment building at night in Tuzla city center',
      building: 'The building housing the apartment, Tuzla city center',
    },
  },

  // ===========================================================================
  de: {
    htmlLang: 'de',
    meta: {
      title: 'Ferienwohnung Tuzla Zentrum · Premium Tuzla Apartment',
      description:
        'Moderne Ferienwohnung mit zwei Schlafzimmern im Zentrum von Tuzla, wenige Minuten von den Pannonischen Seen. Ab 49 € pro Nacht, direkt über WhatsApp ohne Gebühren.',
      ogTitle: 'Premium Tuzla Apartment · Ferienwohnung im Zentrum',
      ogDescription: 'Helle Ferienwohnung mit zwei Schlafzimmern im Zentrum von Tuzla. Ab 49 € pro Nacht, ohne Buchungsgebühren.',
    },
    langName: 'Deutsch',
    switchTo: 'Sprache',
    nav: {
      about: 'Über uns', rooms: 'Zimmer', gallery: 'Galerie', location: 'Lage',
      avail: 'Verfügbarkeit', faq: 'Häufige Fragen', book: 'Jetzt buchen', main: 'Hauptmenü',
    },
    hero: {
      eyebrow: 'Premium Tuzla Apartment · Kurzaufenthalt',
      h1: 'Ferienwohnung<br />im Zentrum<br />von Tuzla.',
      sub: 'Eine helle Wohnung mit zwei Schlafzimmern im Herzen der Stadt — nur wenige Minuten zu Fuß von den Pannonischen Seen, Restaurants und Geschäften. Für bis zu sechs Gäste, direkt buchen ohne Gebühren.',
      ctaWhatsapp: 'Über WhatsApp buchen',
      ctaExplore: 'Wohnung ansehen',
    },
    price: { from: 'ab', per: '/ Nacht', note: '{from}–{to} € je nach Saison' },
    facts: {
      bedrooms: 'Schlafzimmer', beds: 'Queen- & Doppelbett', sofaTitle: 'Schlafsofa',
      sofa: 'im Wohnzimmer', centerTitle: 'Zentrum', center: 'alles zu Fuß erreichbar',
    },
    about: {
      eyebrow: 'Willkommen',
      title: 'Komfort, Privatsphäre und eine entspannte Atmosphäre.',
      p1: 'Ob Sie Tuzla geschäftlich besuchen, einen Kurzurlaub planen oder die Stadt und die berühmten Pannonischen Seen erkunden möchten — unsere Wohnung bietet alles für einen angenehmen und bequemen Aufenthalt.',
      p2: 'Die Wohnung ist voll ausgestattet und liebevoll vorbereitet — ein sauberer, moderner Raum mit zuverlässigem WLAN und allem Nötigen. Ideal für Touristen, Geschäftsreisende und alle, die einen ruhigen Ort in der Nähe von Restaurants, Geschäften und Sehenswürdigkeiten suchen.',
      sign: 'Wir freuen uns auf Ihren Besuch.',
    },
    rooms: {
      eyebrow: 'Die Zimmer', title: 'Raum zum Ausruhen, Raum zum Entspannen.',
      queen: {
        title: 'Schlafzimmer mit Queen-Size-Bett',
        text: 'Ein bequemes Bett (160×200 cm) für erholsamen Schlaf — perfekt für Paare oder Geschäftsreisende.',
      },
      double: {
        title: 'Schlafzimmer mit Doppelbett',
        text: 'Ein Doppelbett (140×200 cm) in einem hellen Zimmer mit warmer, gemütlicher Beleuchtung — ideal für Paare oder Freunde.',
      },
      living: {
        title: 'Wohnzimmer mit Ecksofa',
        text: 'Ein geräumiges Ecksofa mit Schlaffunktion, Smart TV für Filme und Serien und viel Tageslicht — der perfekte Ort nach einem Tag in der Stadt.',
      },
    },
    chips: { guests2: '2 Gäste', wifi: 'Schnelles WLAN', ac: 'Klimaanlage', light: 'Viel Tageslicht', sofabed: 'Schlafsofa' },
    am: {
      eyebrow: 'Ausstattung', title: 'Alles, was Sie brauchen — nichts Überflüssiges.',
      wifi: { t: 'Schnelles WLAN', d: 'Schnell und zuverlässig, in jedem Raum.' },
      ac: { t: 'Klimaanlage', d: 'Heizen und Kühlen das ganze Jahr.' },
      tv: { t: 'Smart TV', d: 'TV-Sender und Streaming-Dienste.' },
      kitchen: { t: 'Ausgestattete Küche', d: 'Kochen wie zu Hause.' },
      bath: { t: 'Modernes Bad', d: 'Sauber, hell, frische Handtücher.' },
      light: { t: 'Helle Räume', d: 'Viel natürliches Tageslicht.' },
    },
    gal: { eyebrow: 'Galerie', title: 'Schauen Sie sich um.' },
    loc: {
      eyebrow: 'Lage',
      title: 'Im Herzen von Tuzla.',
      text: 'Vor der Haustür beginnt das Stadtzentrum. Alles Wichtige ist ganz in der Nähe:',
      lakes: 'Pannonische Seen', lakesWalk: 'Pannonische Seen — {min} Min. zu Fuß',
      center: 'Altstadt & Stadtzentrum', centerWalk: 'Platz der Freiheit & Altstadt — {min} Min. zu Fuß',
      food: 'Restaurants, Cafés & Geschäfte',
      airport: 'Internationaler Flughafen Tuzla', airportKm: 'Internationaler Flughafen Tuzla — {km} km ({min} Min. mit dem Auto)',
      directions: 'In Google Maps öffnen',
      addressTitle: 'Adresse',
      mapTitle: 'Karte mit der Lage der Ferienwohnung in Tuzla',
    },
    av: {
      eyebrow: 'Verfügbarkeit', title: 'Wählen Sie Ihre Daten.',
      sub: 'Tippen Sie auf den Anreisetag und dann auf den Abreisetag. Ihre Anfrage geht direkt an unser WhatsApp, ohne Buchungsgebühren.',
      free: 'Frei', busy: 'Belegt', in: 'Anreise', out: 'Abreise', guests: 'Gäste',
      send: 'Anfrage per WhatsApp senden', small: 'Direkt buchen · bester Preis · Zahlung bei Ankunft',
      prev: 'Voriger Monat', next: 'Nächster Monat',
    },
    faq: {
      eyebrow: 'Häufige Fragen', title: 'Gut zu wissen vor der Anreise.',
      booking: {
        q: 'Wie buche ich ohne Buchungsgebühren?',
        a: 'Schicken Sie uns Ihre Daten per WhatsApp an {phone} oder nutzen Sie den Kalender auf dieser Seite. Direkt zu buchen ist am günstigsten, da keine Plattformprovision anfällt. Wenn Sie lieber über eine Plattform buchen, finden Sie die Wohnung auch auf Airbnb und Booking.com, wo Sie Gästebewertungen lesen können.',
      },
      guests: {
        q: 'Für wie viele Gäste ist die Wohnung geeignet?',
        a: 'Für bis zu {guests} Gäste: ein Queen-Size-Bett (160×200 cm) im einen Schlafzimmer, ein Doppelbett (140×200 cm) im anderen und ein Ecksofa mit Schlaffunktion im Wohnzimmer.',
      },
      price: {
        q: 'Was kostet eine Nacht?',
        a: '{from} bis {to} € pro Nacht für die ganze Wohnung, je nach Saison. Der höchste Saisonpreis beträgt {kmTo} KM.',
      },
      payment: {
        q: 'Wie wird bezahlt?',
        a: 'Die Zahlung erfolgt bei der Ankunft in Bargeld, in {currencies}. Es gibt keine versteckten Kosten und keine Buchungsgebühr.',
      },
      location: {
        q: 'Wo genau liegt die Wohnung?',
        a: 'Direkt im Zentrum von Tuzla, im Viertel {hood} — die wichtigsten Sehenswürdigkeiten, Restaurants und Geschäfte sind zu Fuß erreichbar.',
        aStreet: 'In der {street}, direkt im Zentrum von Tuzla (Viertel {hood}). Zum Platz der Freiheit sind es 2 Minuten zu Fuß, zu den Pannonischen Seen etwa 5 Minuten; Restaurants und Geschäfte liegen gleich um die Ecke.',
      },
      checkin: {
        q: 'Wann sind An- und Abreise möglich?',
        a: 'Anreise ab {in}, Abreise bis {out}. Andere Zeiten können wir je nach Buchung per WhatsApp vereinbaren.',
      },
      parking: {
        q: 'Gibt es Parkplätze?',
        a: 'Ja, ein öffentlicher Parkplatz befindet sich in unmittelbarer Nähe der Wohnung.',
      },
      lakes: {
        q: 'Wie weit sind die Pannonischen Seen?',
        a: 'Etwa {min} Minuten zu Fuß von der Wohnung.',
      },
    },
    book: {
      eyebrow: 'Aufenthalt buchen', title: 'Ab 49€ pro Nacht.',
      sub: 'Buchen Sie über die Plattform Ihrer Wahl — oder schreiben Sie uns direkt auf WhatsApp für den besten Preis.',
      direct: 'Direkt · bester Preis', platform: 'Plattform', instant: 'Bewertungen & sichere Zahlung',
      form: 'Lieber per Formular?', formLink: 'Buchungsanfrage senden →',
    },
    footer: { text: 'Moderne Ferienwohnung im Zentrum von Tuzla.', alsoAs: 'Auf Booking.com und Airbnb: Premium Skver Tuzla - City Center' },
    alt: {
      hero: 'Wohnzimmer und Küche des Premium Tuzla Apartment im Zentrum von Tuzla',
      living3: 'Wohnzimmer mit Balkonzugang',
      kitchen: 'Voll ausgestattete Küche der Ferienwohnung',
      kitchen2: 'Küche mit Essbereich',
      queen: 'Schlafzimmer mit Queen-Size-Bett, zweite Ansicht',
      queen2: 'Schlafzimmer mit Queen-Size-Bett 160×200 cm',
      double: 'Schlafzimmer mit Doppelbett 140×200 cm',
      double2: 'Schlafzimmer mit Doppelbett, zweite Ansicht',
      living: 'Wohnzimmer mit Ecksofa und Schlaffunktion',
      livingTv: 'Wohnzimmer mit Smart TV',
      livingWide: 'Offenes Wohnzimmer mit Küche',
      living2: 'Wohnzimmer der Ferienwohnung',
      bathroom: 'Modernes Bad der Ferienwohnung',
      hallway: 'Flur der Ferienwohnung',
      entrance: 'Hauseingang und Aufzug',
      buildingNight: 'Das Wohnhaus bei Nacht im Zentrum von Tuzla',
      building: 'Das Gebäude der Ferienwohnung im Zentrum von Tuzla',
    },
  },
};

export default dict;
