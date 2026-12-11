'use client';

import { Icon } from './icons/Icon';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

export default function MobileNavigation({children}: {children:ReactNode}) {
  const id = useId();
  const [open,setOpen] = useState(false);
  const disclosure = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (disclosure.current?.open && !disclosure.current.contains(event.target as Node)) disclosure.current.open = false;
    };
    // Escape zamyka menu także wtedy, gdy fokus jest już poza panelem.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !disclosure.current?.open) return;
      const focusInside = disclosure.current.contains(document.activeElement);
      disclosure.current.open = false;
      if (focusInside) disclosure.current.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, []);
  return <details ref={disclosure} className="site-menu" onToggle={event => setOpen(event.currentTarget.open)} onBlur={event => {
    // Panel zasłania stronę: gdy Tab wyprowadzi fokus poza menu, zamknij je (WCAG 2.4.11).
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next)) event.currentTarget.open = false;
  }}>
    <summary aria-label="Menu główne" aria-controls={id} aria-expanded={open}>
      <Icon name="menu" className="menu-open-icon" size={24}/><Icon name="close" className="menu-close-icon" size={24}/>
    </summary>
    <nav id={id} className="mobile-menu-panel" aria-label="Menu główne"><div className="shell">{children}</div></nav>
  </details>;
}
