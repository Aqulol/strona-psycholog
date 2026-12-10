/** Monogram GP z wizytówki jako wektor dopasowany do siatki 48 px: pion, belka i podstawa leżą na pełnych pikselach,
 *  więc przy 48 px (i jego wielokrotnościach) krawędzie są ostre, bez rozmycia. Kolor dziedziczy z currentColor. */
export function Monogram({className, size = 48}: {className?: string; size?: number}) {
  return <svg className={className} width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" shapeRendering="geometricPrecision" aria-hidden="true" focusable="false">
    <path d="M28.28 5.74A16 16 0 1 0 18 34H36.5a8.5 8.5 0 0 0 0-17H16"/>
    <path d="M28 15V48"/>
  </svg>;
}

/** Sygnet z nazwiskiem jak na wizytówce: monogram, nazwisko wersalikami, rola pod spodem. */
export function BrandLockup({role = 'Psycholog'}: {role?: string}) {
  return <span className="brand-lockup">
    <Monogram className="brand-monogram"/>
    <span className="brand-text"><span className="brand-name">Grzegorz Plebaniak</span><span className="brand-role">{role}</span></span>
  </span>;
}
