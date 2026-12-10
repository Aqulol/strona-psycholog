'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from './icons/Icon';
import type { MenuItem, NavigationGroup } from '../lib/navigation';

function ServiceLinks({ items }: {items: readonly MenuItem[]}) {
  return <ul role="list">{items.map(({href,name}) =>
    <li key={href}><a href={href}>{name}</a></li>
  )}</ul>;
}

export default function MainNavigation({ entries, desktop = false }: {entries: readonly NavigationGroup[];desktop?:boolean}) {
  const id = useId();
  const menu = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (!menu.current?.contains(event.target as Node)) setOpen(null); };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);
  const renderGroup = (group:NavigationGroup,index:number) => {
      const {label,href}=group;
      if(group.kind==='link') return <li key={href}><a href={href}>{label}</a></li>;
      const submenu = `${id}-${index}`;
      return <li className={group.kind === 'mega' ? "nav-group nav-mega" : "nav-group"} key={href}
        onBlur={event => { if (open === index && !event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}
        onKeyDown={event => {
          if (event.key === 'Escape' && open === index) {
            event.stopPropagation();
            setOpen(null);
            event.currentTarget.querySelector('button')?.focus();
          }
        }}>
        <div className="nav-parent"><a href={href}>{label}</a><button type="button" aria-label={`Podmenu: ${label}`} aria-expanded={open === index} aria-controls={submenu} onClick={() => setOpen(open === index ? null : index)}><Icon name="chevron-down" size={16}/></button></div>
        <div className="nav-submenu" id={submenu} hidden={open !== index}>
          {group.kind === 'mega' ? <div className="nav-mega-grid">{group.columns.map(({label,href,items}) => desktop
            ? <div className="nav-mega-column" key={label}><a className="menu-category-link" href={href}>{label}</a><ServiceLinks items={items}/></div>
            : <details key={label}><summary>{label}</summary><a className="menu-category-link" href={href}>{label}: przegląd</a><ServiceLinks items={items}/></details>)}</div> : <ServiceLinks items={group.items}/>}
        </div>
      </li>;
  };
  return <ul className="nav-items" role="list" ref={menu}>
    {entries.map(renderGroup)}
  </ul>;
}
