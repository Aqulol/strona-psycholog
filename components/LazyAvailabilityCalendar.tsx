'use client';

import { useEffect, useRef, useState } from 'react';

type CalendarComponent = React.ComponentType;

/**
 * The public calendar loads Firebase only when a visitor gets close to it.
 * This keeps the first viewport free of the booking SDK and its auth iframe.
 */
export default function LazyAvailabilityCalendar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [Calendar, setCalendar] = useState<CalendarComponent | null>(null);

  useEffect(() => {
    let cancelled = false;
    let observer: IntersectionObserver | undefined;

    const loadCalendar = () => {
      void import('./AvailabilityCalendar')
        .then(module => {
          if (!cancelled) setCalendar(() => module.default);
        })
        .catch(() => {
          // The static fallback remains visible if the optional calendar chunk fails.
        });
    };

    const node = containerRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      loadCalendar();
    } else {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer?.disconnect();
          loadCalendar();
        }
      }, { rootMargin: '600px 0px' });
      observer.observe(node);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="availability-calendar-placeholder" aria-busy={!Calendar}>
      {Calendar ? <Calendar /> : <p role="status">Kalendarz rezerwacji ładuje się, gdy będzie potrzebny.</p>}
    </div>
  );
}
