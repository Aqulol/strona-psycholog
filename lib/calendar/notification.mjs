const date = new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Warsaw' });
const time = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });

export function reservationMessage(slot, details, service = 'konsultacja') {
  const start = new Date(slot.start);
  return [
    service === 'rozmowa' ? 'Rodzaj: bezpłatna rozmowa telefoniczna (15 min). Proszę zadzwonić o godzinie rozpoczęcia terminu.' : 'Rodzaj: konsultacja wstępna',
    // Czas polski: slot.start jest w UTC.
    `Termin: ${date.format(start)}, ${time.format(start)}${service === 'rozmowa' ? '' : `–${time.format(new Date(slot.end))}`}`,
    service === 'rozmowa' ? null : `Miejsce: ${details.place === 'online' ? 'online' : 'gabinet we Wrocławiu'}`,
    `Imię: ${details.name}`,
    `E-mail: ${details.email}`,
    details.phone ? `Telefon: ${details.phone}` : 'Telefon: nie podano',
    '',
    'Rezerwacja została utworzona w kalendarzu strony. Nie zawiera opisu trudności ani danych medycznych.',
  ].filter(line => line !== null).join('\n');
}
