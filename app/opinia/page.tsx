import type { Metadata } from 'next';
import { config } from '../../lib/config';

// Krótki adres do kodu QR w gabinecie i do e-maila po zakończonej diagnozie.
// Strona nie jest indeksowana ani linkowana z menu (bez próśb o opinie w treści witryny).
export const metadata: Metadata = {
  title: 'Opinia o gabinecie',
  description: 'Jak dodać opinię o gabinecie psychologicznym w Google lub w serwisie ZnanyLekarz.',
  alternates: { canonical: '/opinia/' },
  robots: { index: false, follow: false },
};

export default function ReviewPage() {
  return <main id="tresc" className="reading knowledge-page">
    <h1>Opinia o gabinecie</h1>
    <p>Opinia pomaga innym osobom ocenić, czy ten gabinet może być dla nich odpowiedni. Jej dodanie jest dobrowolne i nie ma wpływu na dalsze spotkania.</p>
    <p><a className="personal-link" href={config.googleReviewUrl} rel="noreferrer">Dodaj opinię w Google</a></p>
    <p>Opinia w Google jest publiczna i podpisana nazwą konta Google. Nie trzeba opisywać powodu wizyty ani żadnych szczegółów zdrowotnych. Wystarczy kilka zdań o tym, jak wyglądał kontakt i organizacja spotkań.</p>
    <p>Można też dodać opinię w serwisie <a href={config.bookingUrl} rel="noreferrer">ZnanyLekarz</a>.</p>
  </main>;
}
