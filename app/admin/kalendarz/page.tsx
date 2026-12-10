import type { Metadata } from 'next';
import './calendar-admin.css';
import CalendarAdmin from '../../../components/CalendarAdmin';

export const metadata: Metadata = {
  title: 'Panel kalendarza',
  robots: { index: false, follow: false },
};

export default function CalendarAdminPage() {
  return <main id="tresc" className="container section max-w-3xl admin-calendar-page"><div><p className="eyebrow">Panel prywatny</p><h1>Panel kalendarza</h1><p className="page-lead">Dodawaj wolne terminy i zmieniaj ich status po odwołaniu lub zmianie dostępności.</p><CalendarAdmin /></div></main>;
}
