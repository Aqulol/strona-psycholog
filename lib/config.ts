const streetAddress = 'Zygmunta Krasińskiego 13A Oficyna';
const postal = '50-449';
const address = `${streetAddress}, ${postal} Wrocław`;
const mapQuery = encodeURIComponent(address);
const phone = '693 087 574';

export const consultationRate = { key: 'konsultacja', name: 'Konsultacja psychologiczna', price: 200, duration: '50 min' };
export const therapyRate = { key: 'psychoterapia', name: 'Psychoterapia', price: 200, duration: '50 min' };
export const visitRatesText = `Konsultacja psychologiczna: ${consultationRate.price} zł / ${consultationRate.duration}. Sesja psychoterapii: ${therapyRate.price} zł / ${therapyRate.duration}.`;

export const config = {
  name: 'Grzegorz Plebaniak',
  title: 'Psycholog, psychoterapeuta (w trakcie szkolenia)',
  phone,
  phoneInternational: `+48${phone.replace(/\s/g, '')}`,
  email: 'gpplebaniak@gmail.com',
  streetAddress,
  address,
  postal,
  bookingUrl: 'https://www.znanylekarz.pl/grzegorz-plebaniak/psycholog/wroclaw',
  officeUrl: 'https://centrumrownowagi.com/',
  mapsUrl: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
  mapsLink: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,

  booksyUrl: 'https://booksy.com/pl-pl/357056_psycholog-grzegorz-plebaniak_psychoterapia_13750_wroclaw',
  twojPsychologUrl: 'https://twojpsycholog.pl/profil-psychologa/grzegorz-plebaniak-11609',

  // ===== Cennik - edytuj TU ręcznie (zgodnie z aktualną ofertą gabinetu) =====
  prices: [consultationRate, therapyRate],


};
