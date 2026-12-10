/** Monogram GP z wizytówki, odrysowany jako jedna linia o stałej grubości. Kolor dziedziczy z currentColor. */
export function Monogram({className, size}: {className?: string; size?: number}) {
  return <svg className={className} width={size} height={size} viewBox="0 0 248 248" fill="none" stroke="currentColor" strokeWidth="20" aria-hidden="true" focusable="false">
    <path d="M150.5 29.6A81.5 81.5 0 1 0 94.5 178H190a44.5 44.5 0 0 0 0-89H81"/>
    <path d="M143 79V243"/>
  </svg>;
}

/** Sygnet z nazwiskiem jak na wizytówce: monogram, nazwisko wersalikami, rola pod spodem. */
export function BrandLockup({role = 'Psycholog · Wrocław'}: {role?: string}) {
  return <span className="brand-lockup">
    <Monogram className="brand-monogram"/>
    <span className="brand-text"><span className="brand-name">Grzegorz Plebaniak</span><span className="brand-role">{role}</span></span>
  </span>;
}
