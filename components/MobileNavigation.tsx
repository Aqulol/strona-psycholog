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
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);
  return <details ref={disclosure} className="site-menu" onToggle={event => setOpen(event.currentTarget.open)} onKeyDown={event => {
    if (event.key !== 'Escape' || !event.currentTarget.open) return;
    event.preventDefault();
    event.currentTarget.open = false;
    event.currentTarget.querySelector('summary')?.focus();
  }}>
    <summary aria-label="Menu główne" aria-controls={id} aria-expanded={open}>
      <Icon name="menu" className="menu-open-icon" size={24}/><Icon name="close" className="menu-close-icon" size={24}/>
    </summary>
    <nav id={id} className="mobile-menu-panel" aria-label="Menu główne"><div className="shell">{children}</div></nav>
  </details>;
}
