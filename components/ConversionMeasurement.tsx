'use client';

import {useEffect} from 'react';
import {config} from '../lib/config';
import {calendarPath} from '../lib/site';
import {measure,startAnalytics,stopAnalytics} from '../lib/analytics';
import {readConversionChoice,subscribeConversionChoice} from '../lib/conversions';

// Gdzie na stronie kliknięto: nagłówek, menu, stopka albo nagłówek sekcji treści.
function area(element:Element) {
  if (element.closest('.site-header')) return 'naglowek';
  if (element.closest('.site-footer')) return 'stopka';
  if (element.closest('nav')) return 'menu';
  const heading = element.closest('section,article,aside')?.querySelector('h1,h2');
  return heading?.textContent?.trim().slice(0,60) || 'tresc';
}

function bookingMethod(link:HTMLAnchorElement, href:string) {
  if (href === calendarPath || (link.origin === location.origin && link.pathname === calendarPath)) return 'kalendarz';
  if (href === config.twojPsychologUrl) return 'twojpsycholog';
  if (href === config.bookingUrl) return 'znanylekarz';
  if (href === config.booksyUrl) return 'booksy';
  return '';
}

export default function ConversionMeasurement() {
  useEffect(() => {
    const apply = () => readConversionChoice() === 'granted' ? startAnalytics() : stopAnalytics();
    apply();
    const unsubscribe = subscribeConversionChoice(apply);
    function click(event:MouseEvent) {
      // Klawiatura też wywołuje click. Jeden nasłuch na całą stronę.
      if (!event.isTrusted || event.button !== 0 || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.closest('.privacy-preferences')) return;
      const href = link.getAttribute('href') ?? '';
      const where = area(link), label = link.textContent?.trim().replace(/\s+/g,' ').slice(0,80) ?? '';
      const method = bookingMethod(link, href);
      if (method) measure('booking_click',{method,location:where,label});
      else if (href.startsWith('tel:') && href.slice(4).replace(/[ ()-]/g,'') === config.phoneInternational) measure('phone_click',{location:where});
      else if (href.toLowerCase() === `mailto:${config.email.toLowerCase()}`) measure('email_click',{location:where});
      else if (link.origin === location.origin && link.pathname === '/cennik/' && location.pathname !== '/cennik/') measure('pricing_click',{location:where});
      else if (link.matches('.booking,.button-secondary,.help-cta-button')) measure('cta_click',{label,location:where,target:link.origin === location.origin ? link.pathname : link.hostname});
    }
    document.addEventListener('click',click,true);
    return () => { unsubscribe(); document.removeEventListener('click',click,true); };
  }, []);
  return null;
}
