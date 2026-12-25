import { config, consultationRate } from '../config';

export type BookingService = 'konsultacja' | 'rozmowa';
export type BookingPlace = 'gabinet' | 'online';

/** Rodzaje spotkań do wyboru w kalendarzu. Bezpłatna rozmowa zajmuje ten sam wolny termin co konsultacja. */
export const bookingServices: Record<BookingService, { label: string; duration: string; price: string; place: string }> = {
  konsultacja: { label: 'Konsultacja wstępna', duration: consultationRate.duration, price: `${consultationRate.price} zł`, place: 'Stacjonarnie we Wrocławiu lub online' },
  rozmowa: { label: 'Bezpłatna rozmowa', duration: '15 min', price: 'bezpłatnie', place: `Telefonicznie, bez zobowiązań. Zadzwonię z numeru ${config.phone.replace(/ /g, '\u00a0')}.` },
};
