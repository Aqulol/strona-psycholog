import type { Metadata } from 'next';
import AvailabilityCalendar from '../../components/AvailabilityCalendar';

export const metadata: Metadata = {
  title: 'Wybierz termin konsultacji | Grzegorz Plebaniak',
  description: 'Sprawdź dostępne terminy konsultacji psychologicznej we Wrocławiu lub online.',
  alternates: { canonical: '/rezerwacja/' },
  openGraph: {
    title: 'Wybierz termin konsultacji | Grzegorz Plebaniak',
    description: 'Sprawdź dostępne terminy konsultacji psychologicznej we Wrocławiu lub online.',
    url: '/rezerwacja/',
    locale: 'pl_PL',
    siteName: 'Grzegorz Plebaniak',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Grzegorz Plebaniak – psycholog we Wrocławiu' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wybierz termin konsultacji | Grzegorz Plebaniak',
    description: 'Sprawdź dostępne terminy konsultacji psychologicznej we Wrocławiu lub online.',
    images: [{ url: '/og-image.png', alt: 'Grzegorz Plebaniak – psycholog we Wrocławiu' }],
  },
};

export default function ReservationPage() {
  return <main id="tresc" className="editorial-page reservation-page"><div className="page-shell narrow-shell"><p className="eyebrow">Pierwszy krok</p><h1>Umów termin konsultacji</h1><p className="page-lead">Wybierz dogodny termin.</p><AvailabilityCalendar /></div></main>;
}
