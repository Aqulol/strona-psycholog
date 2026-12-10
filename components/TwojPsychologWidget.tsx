import Script from 'next/script';
import { config } from '../lib/config';

export default function TwojPsychologWidget() {
  return <div className="twojpsycholog-widget-shell">
    <div
      id="twoj-psycholog-widget"
      data-twoj-psycholog-therapist-id="11609"
      data-twoj-psycholog-variant="simple"
      data-twoj-psycholog-return-url="psychologplebaniak.pl"
      data-twoj-psycholog-button-background="#19672c"
      data-twoj-psycholog-button-text-color="#ffffff"
    />
    <Script
      id="twoj-psycholog-widget-script"
      src="https://twojpsycholog.pl/static/widget/static/js/twoj-psycholog-widget.js"
      strategy="afterInteractive"
    />
    <p className="twojpsycholog-widget-fallback">Jeśli widget się nie wyświetli, <a href={config.twojPsychologUrl} rel="noreferrer">otwórz profil rezerwacji w TwojPsycholog</a>.</p>
  </div>;
}
