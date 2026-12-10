import {Icon, type IconName} from './icons/Icon';
import PrivacyPreferences from './PrivacyPreferences';
import {knowledgePath,glossaryPath,patientPath,crisisPath} from '../lib/knowledge';
import { navigation } from '../lib/navigation';
import { services } from '../lib/services';
import MainNavigation from './MainNavigation';
import MobileNavigation from './MobileNavigation';
import { servicePaths } from '../lib/service-paths';
import { BrandLockup, Monogram } from './BrandMark';
import { config } from '../lib/config';
import { calendarPath, domain, paths } from '../lib/site';
export function Json({data}:{data:object}) {return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g,'\\u003c')}}/>;}
export function Booking(){return <a className="booking" href={calendarPath}>Umów konsultację</a>;}
export function SiteHeader(){return <header className="site-header"><div className="shell mast">
  <a href="/" className="header-brand" aria-label="Grzegorz Plebaniak, psycholog, psychoterapeuta – strona główna"><BrandLockup/></a>
  <nav className="desktop-menu" aria-label="Menu główne"><MainNavigation {...navigation} desktop/></nav>
  <div className="mast-actions"><Booking/><MobileNavigation><MainNavigation {...navigation}/></MobileNavigation></div>
  </div></header>;}
export function ContactLinks() {
  return <div className="contact-links">
    <a href={`tel:${config.phoneInternational}`}><Icon name="phone" size={18}/>{config.phone}</a>
    <a href={`mailto:${config.email}`}><Icon name="mail" size={18}/>{config.email}</a>
  </div>;
}
export function SiteFooter(){return <footer className="site-footer"><div className="shell">
 <div className="footer-closing tone-light"><div><p className="footer-closing-title">Umów konsultację</p><p className="footer-closing-copy">Dla dorosłych i młodzieży od 15. roku życia. We Wrocławiu i online.</p></div><div className="footer-closing-actions"><a className="booking" href={calendarPath}>Sprawdź dostępne terminy</a><a href={`tel:${config.phoneInternational}`}>{config.phone}</a></div></div>
 <div className="footer-grid"><div><Monogram className="footer-monogram"/><p className="footer-name">Grzegorz Plebaniak</p><p>Psycholog, psychoterapeuta (w trakcie szkolenia)</p><p>{config.address}</p><ContactLinks/></div>
 <nav className="footer-menu" aria-label="Informacje dodatkowe"><div><p>Gabinet</p>{' '}<a href={paths.about}>O mnie</a>{' '}<a href={paths.office}>Adres i dojazd</a>{' '}<a href={paths.contact}>Kontakt</a>{' '}<a href="/cennik/">Cennik</a></div>{' '}<div><p>Pomoc</p>{' '}<a href="/oferta/">Oferta</a>{' '}<a href={paths.consult}>Konsultacje</a>{' '}<a href={services.general.href}>Diagnoza psychologiczna</a>{' '}<a href={services.individual.href}>Psychoterapia indywidualna</a>{' '}<a href={paths.online}>Psychoterapia online</a></div>{' '}<div><p>Czytelnia</p>{' '}<a href={knowledgePath}>Baza wiedzy</a>{' '}<a href={paths.signs}>W czym pomagam?</a>{' '}<a href="/blog/">Blog</a>{' '}<a href={patientPath}>Informacje dla pacjentów</a>{' '}<a href={glossaryPath}>Słownik</a>{' '}<a href={paths.faq}>FAQ</a></div></nav></div>
 <div className="footer-bottom"><p>Treści mają charakter informacyjny i nie zastępują konsultacji. W nagłym zagrożeniu proszę dzwonić pod <a href="tel:112">112</a>. Całodobowe wsparcie: dla dorosłych <a href="tel:116123">116 123</a>, dla dzieci i młodzieży <a href="tel:116111">116 111</a>.</p><div className="footer-utility"><a href={crisisPath}>Pilna pomoc</a>{' '}<a href="/polityka-prywatnosci/">Polityka prywatności i cookies</a>{' '}<PrivacyPreferences/></div></div>
 </div></footer>;}
export type Related = [string,string];
const relatedIcons: Partial<Record<string, IconName>> = {
  [paths.office]: 'pin',
  '/cennik/': 'clock',
  [paths.contact]: 'mail',
};
const serviceParents = Object.fromEntries(Object.values(services).map(service => {
 const therapy = service.category === 'therapy' || service.href === paths.online;
 return [service.href, therapy ? [servicePaths.therapist, 'Psychoterapeuta'] : [servicePaths.psychologist, 'Psycholog']];
}));
export function Crumbs({path,title}:{path:string,title:string}){const items = [['/','Strona główna'],...((path.startsWith('/blog/') || path.startsWith(glossaryPath) || path === patientPath) ? [[knowledgePath,'Baza wiedzy']] : []),...(path.startsWith(glossaryPath) && path !== glossaryPath ? [[glossaryPath,'Słownik psychologiczny']] : []),...(path.startsWith('/blog/') && path !== '/blog/' ? [['/blog/','Blog']] : []),...(path.startsWith('/w-czym-pomagam/') ? [[paths.signs,'W czym pomagam?']] : []),...(serviceParents[path] ? [serviceParents[path]] : []),[path,title]];return <><nav className="crumbs" aria-label="Ścieżka nawigacji"><ol>{items.map(([href,label],i)=><li key={href}>{i===items.length-1?<span aria-current="page">{label}</span>:<a href={href}>{label}</a>}</li>)}</ol></nav><Json data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map(([href,name],i)=>({'@type':'ListItem',position:i+1,name,item:domain+href}))}}/></>;}
export function SeeAlso({links, currentPath}: {links: Related[]; currentPath: string}) {
  const destinations = new Set([currentPath]);
  const relatedLinks: Related[] = [...links, [paths.contact, 'Dane kontaktowe']];
  const visibleLinks = relatedLinks.filter(([url]) => {
    if (destinations.has(url)) return false;
    destinations.add(url);
    return true;
  });

  if (!visibleLinks.length) return null;

  return <nav className="see-also" aria-label="Zobacz także">
    <h2>Zobacz także</h2>
    <ul role="list">{visibleLinks.map(([url, label]) => {
      const icon = relatedIcons[url];
      return <li key={url}><a href={url}>{icon && <Icon name={icon} size={16}/>}{label}</a></li>;
    })}</ul>
  </nav>;
}
export function Questions({items}:{items:string[][]}){return <div className="questions">{items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<Json data={{'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}}/></div>;}
