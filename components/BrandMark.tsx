import LiquidMonogram from './LiquidMonogram';

/** Monogram GP z wizytówki jako wektor dopasowany do siatki 48 px: pion, belka i podstawa leżą na pełnych pikselach,
 *  więc przy 48 px (i jego wielokrotnościach) krawędzie są ostre, bez rozmycia. Kolor dziedziczy z currentColor. */
export function Monogram({className, size = 48}: {className?: string; size?: number}) {
  return <svg className={className} width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" shapeRendering="geometricPrecision" aria-hidden="true" focusable="false">
    <path d="M29.4 8.2A15 15 0 1 0 19 34H35.5a8.5 8.5 0 0 0 0-17H15"/>
    <path d="M28 17V45"/>
  </svg>;
}

/** Sygnet z nazwiskiem jak na wizytówce: monogram, nazwisko wersalikami, rola pod spodem. */
export function BrandLockup({role = 'Psycholog · Psychoterapeuta'}: {role?: string}) {
  return <span className="brand-lockup">
    <LiquidMonogram className="brand-monogram"/>
    <span className="brand-text"><span className="brand-name">Grzegorz Plebaniak</span><span className="brand-role">{role}</span></span>
  </span>;
}
