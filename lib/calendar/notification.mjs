export function reservationMessage(slot, details, service = 'konsultacja') {
  return [
    service === 'rozmowa' ? 'Rodzaj: bezpłatna rozmowa telefoniczna (15 min). Proszę zadzwonić o godzinie rozpoczęcia terminu.' : 'Rodzaj: konsultacja wstępna',
    `Termin: ${slot.start} – ${slot.end}`,
    `Imię: ${details.name}`,
    `E-mail: ${details.email}`,
    details.phone ? `Telefon: ${details.phone}` : 'Telefon: nie podano',
    '',
    'Rezerwacja została utworzona w kalendarzu strony. Nie zawiera opisu trudności ani danych medycznych.',
  ].join('\n');
}
