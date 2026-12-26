/**
 * Latvian is the master dictionary. en.ts and ru.ts must have exactly the same keys,
 * and "npm run check" fails if one is missing.
 */
export const lv = {
  languageName: 'Latviešu',
  skipToContent: 'Pāriet uz saturu',
  nav: { label: 'Galvenā izvēlne', rooms: 'Numuri', events: 'Pasākumi', legend: 'Leģenda', contact: 'Kontakti' },
  languageLabel: 'Valoda',
  book: 'Rezervēt Booking.com',
  bookShort: 'Rezervēt',
  opensInNewTab: 'atveras jaunā cilnē',
  tagline: 'Boutique viesnīca Jūrmalā',

  home: {
    title: 'Boutique viesnīca Majoros, Jūrmalā',
    description: 'MaMa ir ģimenes boutique viesnīca 1910. gada koka namā Majoros, Jūrmalā: septiņi numuri, 600 m līdz jūrai, mājdzīvnieki laipni gaidīti.',
    heading: 'Vieta, kur dzīvo laimīgu cilvēku sapņi',
    intro: 'Laipni lūgti ģimenes dizaina viesnīcā pašā Jūrmalas sirdī, kur vēsturiskais koka arhitektūras šarms satiekas ar mūsdienu komfortu un personisku viesmīlību.',
    heroAlt: 'Viesnīcas MaMa izgaismotā koka fasāde naktī, virs tās mēness starp mākoņiem',
    highlights: [
      { title: 'Autentiska koka arhitektūra', text: 'Ēka celta 1910. gadā un ar mīlestību atjaunota 2007. gadā.' },
      { title: 'Lieliska atrašanās vieta', text: '150 m no Jomas gājēju ielas, 600 m no pludmales, netālu no gleznainās Lielupes.' },
      { title: 'À la carte brokastis', text: '8 gardi brokastu komplekti pēc izvēles, katru dienu no plkst. 9.00 līdz 12.00.' },
    ],
    roomsHeading: 'Septiņi numuri, katrs ar savu stāstu',
    eventsHeading: 'Telpas jūsu svinībām',
    eventsText: 'Privātiem pasākumiem piedāvājam divas telpas: restorānu ar kristāla lustru un lobiju ar violetiem dīvāniem un televizoru.',
    eventsLink: 'Par pasākumu telpām',
    practicalHeading: 'Labi zināt',
    closing: 'MaMa - vieta, kur katrai viesošanās reizei ir savs stāsts ♡',
  },

  legend: {
    heading: 'Leģenda',
    paragraphs: [
      'To, ka Viņa ir Vīrieša dzīves svarīgākā sieviete, Viņa zināja jau brīdī, kad abi iepazinās. Viņš vēl nebija uzbūvējis māju, un bērni tos vēl tikai izvēlējās debesīs.',
      'Viņš gribēja Viņai nopirkt māju Elizejas laukos un vīna dārzu Toskānas dienvidos, bet Viņa ar sev raksturīgo eleganto ironiju iebilda, ka abu suņukam nepatiks, ja nevarēs izskraidīties rīta saules pielietajā priežu mežā un parušināties iemīļotajās Jūrmalas kāpu smiltīs.',
      'Vīrietis izlasīja kaudzēm grāmatu par dzīvi un iemācījās būvēt mājas.',
      'Viņš uzcēla nelielu viesnīcu un restorānu, kur dažādu arhitektūras stilu un dizaina formu saspēlē dzīvotu Viņu sapņi par laimīgu dzīvi, kur māte ir noteicēja, bērni un dzīvnieki tiek lutināti, bet Vīrietis gādā par to, lai šī idille nekad nebeigtos.',
    ],
    closing: '„MaMa” – tā Viņš un bērni mēdza saukt Viņu.',
    dogAlt: 'Suns sēž zeltainā baroka stila krēslā',
  },

  practical: {
    breakfastTitle: 'Brokastis',
    breakfast: 'À la carte brokastis ar 8 komplektiem, ko izvēlēties, katru dienu 9.00–12.00.',
    petsTitle: 'Mājdzīvnieki',
    pets: 'Laipni gaidīti bez maksas. Lūdzam par tiem paziņot iepriekš.',
    checkInTitle: 'Patstāvīga reģistrācija',
    checkIn: 'Iespējama ārpus recepcijas darba laika, iepriekš vienojoties un samaksājot.',
    locationTitle: 'Atrašanās vieta',
    location: '150 m līdz Jomas ielai, 600 m līdz pludmalei, netālu no Lielupes.',
    breakfastAlt: 'Brokastu galds ar kruasāniem, sieru, ievārījumu un tēju',
    terraceAlt: 'Jumta terase saulrietā ar skatu uz Lielupi',
  },

  rooms: {
    description: 'Septiņi viesnīcas MaMa numuri Majoros, Jūrmalā. Aplūkojiet katru numuru un rezervējiet Booking.com.',
    name: (id: string) => id,
    /** Browser tab and search results, where the number alone says too little. */
    tabTitle: (id: string) => `Numurs ${id}`,
    photoSoon: 'Foto drīzumā',
    summarySoon: 'Apraksts drīzumā',
    descriptionSoon: 'Šī numura aprakstu vēl gatavojam. Ja vēlaties uzzināt vairāk, zvaniet vai rakstiet mums.',
    amenitiesHeading: 'Numurā',
    maxGuests: (count: number) => `Viesu skaits: līdz ${count}`,
    photoAlt: (id: string, n: number) => `Numurs ${id}, ${n}. attēls`,
    previous: 'Iepriekšējais',
    next: 'Nākamais',
    pager: 'Citi numuri',
    enlarge: 'Palielināt attēlu',
    close: 'Aizvērt',
    viewer: 'Foto skatītājs',
  },

  amenities: {
    doubleBed: 'Divguļamā gulta',
    desk: 'Rakstāmgalds',
    tv: 'Televizors',
    wifi: 'Wi-Fi',
    airConditioning: 'Gaisa kondicionētājs',
    safe: 'Seifs',
    minibar: 'Minibārs',
    heatedFloor: 'Apsildāma vannas istabas grīda',
    hairdryer: 'Matu fēns',
    bathtub: 'Vanna',
    kitchen: 'Virtuve',
    balcony: 'Balkons',
    riverView: 'Skats uz upi',
    courtyardView: 'Skats uz pagalmu',
  },

  events: {
    title: 'Pasākumu telpas un nama vēsture',
    description:
      'Divas telpas privātiem pasākumiem viesnīcā MaMa Majoros, Jūrmalā. Nosūtiet pieprasījumu kāzām, svinībām, vakariņām vai sanāksmei 1910. gada koka namā.',
    heading: 'Pasākumu telpas',
    intro:
      'Restorāns un lobijs ir pieejami kāzām, ģimenes svinībām un citiem privātiem pasākumiem.',
    hallAlt: 'Restorāns ar klātiem galdiem, kristāla lustru un spoguļiem pie griestiem',
    lobbyAlt: 'Lobijs ar violetu dīvānu, pufiem un polsterētu sienu',
    applesAlt: 'Sarkani āboli uz sudraba statīviem un rozes pie lobija sienas',
    celebrationAlt: 'Svinībām klāts galds ar baloniem',
    mirrorsAlt: 'Klāts galds un lustra atspīd griestu spoguļos',
    restaurantName: 'Restorāns',
    restaurantText: 'Gaiša zāle ar kristāla lustru, spoguļiem pie griestiem un krēsliem ar suņu portretiem. Ietilpību, laiku un cenu saskaņosim atbilstoši jūsu iecerei.',
    lobbyName: 'Lobijs',
    lobbyText: 'Atpūtas telpa ar violetiem dīvāniem, polsterētu sienu un televizoru. Pie sienas rozes un sarkanie āboli, kas ir viens no MaMa simboliem.',
    heritageHeading: 'Koka nams kopš 1910. gada',
    heritage: [
      'Nams celts 1910. gadā un ar mīlestību atjaunots 2007. gadā. Kokgriezumu mežģīnes zem jumta, balkona margas un slēģi ir Jūrmalas vasarnīcu arhitektūras rokraksts.',
      'Aiz vēsturiskās fasādes slēpjas pavisam cita pasaule: mūsdienīgs dizains, baroka mēbeles un viegla ironija.',
    ],
    exteriorAlt: 'Viesnīcas MaMa koka fasāde ar balkonu dienas gaismā',
    streetAlt: 'Viesnīcas MaMa sarkanā koka siena ar apgleznotiem slēģiem un galdiņiem pie ieejas',
    form: {
      heading: 'Pieprasīt telpas pasākumam',
      intro: 'Aizpildiet laukus, un jūsu e-pasta programmā atvērsies gatava vēstule. Šī lapa neko nesaglabā.',
      name: 'Vārds',
      type: 'Pasākuma veids',
      types: ['Kāzas', 'Ģimenes svinības', 'Vakariņas', 'Sanāksme', 'Cits'],
      date: 'Vēlamais datums',
      guests: 'Viesu skaits',
      message: 'Jūsu iecere',
      submit: 'Atvērt e-pasta vēstuli',
      subject: 'Pasākuma pieprasījums',
      alternative: 'Vai arī sazinieties tieši:',
    },
  },

  contact: {
    title: 'Kontakti un atrašanās vieta',
    description: 'Viesnīca MaMa: Tirgoņu iela 22, Majori, Jūrmala. Tālrunis, e-pasts un ceļš līdz mums.',
    heading: 'Kontakti',
    intro: 'Zvaniet, rakstiet vai vienkārši atbrauciet ciemos.',
    phone: 'Tālrunis',
    email: 'E-pasts',
    address: 'Adrese',
    copy: 'Kopēt',
    copied: 'Nokopēts',
    map: 'Atvērt kartē',
    follow: 'Sekojiet mums',
  },

  privacy: {
    title: 'Privātums un sīkdatnes',
    description: 'Kā viesnīcas MaMa mājaslapa apietas ar personas datiem un sīkdatnēm.',
    draft: 'Melnraksts. Pirms publicēšanas šis teksts jāpārbauda viesnīcas īpašniekam.',
    sections: [
      { heading: 'Pārzinis', text: 'Par personas datu apstrādi atbild viesnīcas MaMa uzturētājs. Jautājumus par datiem sūtiet uz norādīto e-pastu.' },
      { heading: 'Kādus datus saņemam', text: 'Ja zvanāt vai rakstāt mums, izmantojam jūsu norādīto informāciju tikai, lai atbildētu un sagatavotu jūsu uzturēšanos vai pasākumu. Pasākuma veidlapa datus nesaglabā: tā tikai sagatavo vēstuli jūsu e-pasta programmā.' },
      { heading: 'Rezervācijas', text: 'Rezervācijas notiek Booking.com, un tur ir spēkā Booking.com privātuma noteikumi.' },
      { heading: 'Sīkdatnes', text: 'Šī mājaslapa neizmanto analītikas vai reklāmas sīkdatnes. Mitināšanas pakalpojumu sniedzējs Cloudflare var apstrādāt tehniskos datus, piemēram, IP adresi, lai lapa darbotos droši.' },
      { heading: 'Jūsu tiesības', text: 'Jums ir tiesības piekļūt saviem datiem, tos labot, dzēst vai iebilst pret to apstrādi, kā arī iesniegt sūdzību Datu valsts inspekcijā.' },
    ],
  },

  footer: { rights: 'Visas tiesības aizsargātas.' },
};

export type Dictionary = typeof lv;
