const streetAddress = 'Zygmunta Krasińskiego 13';
const postal = '50-449';
const address = `${streetAddress}, ${postal} Wrocław`;
const phone = '693 087 574';
const googleCid = '16343293861462547648';

export const consultationRate = { key: 'konsultacja', name: 'Konsultacja psychologiczna', price: 200, duration: '50 min' };
export const therapyRate = { key: 'psychoterapia', name: 'Psychoterapia', price: 200, duration: '50 min' };
export const visitRatesText = `Konsultacja psychologiczna: ${consultationRate.price} zł / ${consultationRate.duration}. Sesja psychoterapii: ${therapyRate.price} zł / ${therapyRate.duration}.`;

export const config = {
  name: 'Grzegorz Plebaniak',
  /** Nazwa witryny dla Google (wiersz nad adresem w wynikach): ta sama w WebSite schema i og:site_name. */
  siteName: 'Psycholog Grzegorz Plebaniak',
  title: 'Psycholog, psychoterapeuta',
  phone,
  phoneInternational: `+48${phone.replace(/\s/g, '')}`,
  email: 'gpplebaniak@gmail.com',
  streetAddress,
  address,
  postal,
  bookingUrl: 'https://www.znanylekarz.pl/grzegorz-plebaniak/psycholog/wroclaw',
  officeUrl: 'https://centrumrownowagi.com/',
  // Mapa i link prowadzą do wizytówki gabinetu (CID), nie do wyszukiwania adresu, które pokazywało Centrum Równowagi.
  mapsUrl: `https://www.google.com/maps?cid=${googleCid}&output=embed`,
  mapsLink: `https://maps.google.com/?cid=${googleCid}`,

  // Wizytówka Google (stały adres po identyfikatorze CID).
  googleBusinessUrl: `https://maps.google.com/?cid=${googleCid}`,
  // Formularz opinii w tej samej wizytówce (Place ID odpowiadający CID). Używa go strona /opinia/: link do kodu QR w gabinecie i do e-maila po diagnozie.
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJvRxHC01Jqa0RwBxMMC0Lz-I',
  // Godziny przyjęć: wtorek–czwartek.
  openingHours: { days: ['Tuesday', 'Wednesday', 'Thursday'], ranges: [['10:00', '14:00'], ['16:00', '20:00']] },
  // Współrzędne budynku Krasińskiego 13 (OpenStreetMap, węzeł 1200250501). Pinezka w wizytówce Google powinna stać w tym samym miejscu.
  geo: { latitude: 51.1066977, longitude: 17.0429464 },
  openingHoursText: 'wtorek–czwartek, 10:00–14:00 i 16:00–20:00 oraz w wybrane weekendy',

  booksyUrl: 'https://booksy.com/pl-pl/357056_psycholog-grzegorz-plebaniak_psychoterapia_13750_wroclaw',
  twojPsychologUrl: 'https://twojpsycholog.pl/profil-psychologa/grzegorz-plebaniak-11609',

  // Google Analytics 4 (strumień „strona-psycholog”). Ładuje się dopiero po zgodzie w banerze. Pusty tekst = wyłączone.
  ga4Id: 'G-5YF0L6DJ1X',

  // ===== Cennik - edytuj TU ręcznie (zgodnie z aktualną ofertą gabinetu) =====
  prices: [consultationRate, therapyRate],


};
