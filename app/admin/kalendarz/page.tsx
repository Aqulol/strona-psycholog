import type { Metadata } from 'next';
import CalendarAdmin from '../../../components/CalendarAdmin';

export const metadata: Metadata = {
  title: 'Panel kalendarza',
  robots: { index: false, follow: false },
};

export default function CalendarAdminPage() {
  return <main id="tresc" className="editorial-page admin-calendar-page"><div className="page-shell narrow-shell"><p className="eyebrow">Panel prywatny</p><h1>Panel kalendarza</h1><p className="page-lead">Dodawaj wolne terminy i zmieniaj ich status po odwołaniu lub zmianie dostępności.</p><CalendarAdmin /></div></main>;
}
