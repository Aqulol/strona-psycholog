// Te same reguły co contact-worker/index.mjs (MAILBOX, validPhone, FIELDS). Worker jest źródłem prawdy:
// rezerwacja odrzucona przez Worker nie wysyła e-maila do terapeuty. Kontrakt: contact-worker/booking-contract.test.mjs.
const MAILBOX = /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

export function validBookingContact({ name, email, phone }) {
  return name.length >= 2 && name.length <= 80 && !/[\u0000-\u001f\u007f]/.test(name)
    && email.length <= 160 && MAILBOX.test(email)
    && phone.length <= 24 && /^\+?[0-9 ()-]+$/.test(phone) && /^\d{7,15}$/.test(phone.replace(/\D/g, ''));
}
