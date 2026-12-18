/** Monogram GP z wizytówki (odświeżony 2026-12, kierunek A): ten sam układ, kreska 3 px zamiast 2,5, żeby znak nie znikał
 *  w małych rozmiarach. Siatka 48 px: pion, belka i podstawa leżą na pełnych pikselach (kreska nieparzysta na osi x.5),
 *  więc przy 48 px (i wielokrotnościach) krawędzie są ostre. Kolor dziedziczy z currentColor.
 *  pathLength=1 służy tylko jednorazowemu rysowaniu znaku w nagłówku (editorial.css, .brand-monogram). */
export function Monogram({className, size = 48}: {className?: string; size?: number}) {
  return <svg className={className} width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" shapeRendering="geometricPrecision" aria-hidden="true" focusable="false">
    <path pathLength="1" d="M29.22 10.5A14 14 0 1 0 18.5 33.5H36a7.5 7.5 0 0 0 0-15H18"/>
    <path pathLength="1" d="M26.5 18.5V46"/>
  </svg>;
}

/** Sygnet z nazwiskiem jak na wizytówce: monogram, nazwisko wersalikami, rola pod spodem. */
export function BrandLockup({role = 'Psycholog, psychoterapeuta'}: {role?: string}) {
  return <span className="brand-lockup">
    <Monogram className="brand-monogram"/>
    <span className="brand-text"><span className="brand-name">Grzegorz Plebaniak</span><span className="brand-role">{role}</span></span>
  </span>;
}
