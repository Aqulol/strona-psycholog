import {professionalProfiles,socialProfiles} from './professional-profiles';
import { config } from './config';
import { domain, paths } from './site';

export const personId = `${domain}/#osoba`;
export const officeId = `${domain}/#gabinet`;
export const websiteId = `${domain}/#witryna`;
// Zakres usług z oferty gabinetu (bez terapii par, leczenia uzależnień i coachingu).
const practiceTopics = ['Konsultacja psychologiczna', 'Diagnoza psychologiczna', 'Diagnoza ADHD', 'Diagnoza osobowości', 'Poradnictwo psychologiczne', 'Psychoterapia indywidualna', 'Psychoterapia psychodynamiczna', 'Psychoterapia skoncentrowana na przeniesieniu (TFP, Transference-Focused Psychotherapy)'];
const wroclaw = { '@type': 'City', name: 'Wrocław', sameAs: 'https://www.wikidata.org/wiki/Q1799' };

export const entities = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': websiteId, url: `${domain}/`, name: config.siteName, alternateName: ['Grzegorz Plebaniak – psycholog', 'psychologplebaniak.pl'], inLanguage: 'pl', publisher: { '@id': personId } },
    { '@type': 'Person', '@id': personId, name: config.name, jobTitle: 'Psycholog, psychoterapeuta', url: domain + paths.about, image: `${domain}/images/portret2.webp`, alumniOf: { '@type': 'CollegeOrUniversity', name: 'Uniwersytet Wrocławski' }, workLocation: { '@id': officeId }, worksFor: { '@id': officeId }, knowsAbout: practiceTopics, knowsLanguage: 'pl', sameAs: [...professionalProfiles,...socialProfiles].map(({href}) => href) },
    { '@type': 'LocalBusiness', '@id': officeId, name: config.siteName, alternateName: `Gabinet psychologiczny ${config.name}`, url: `${domain}/`, image: `${domain}/images/portret2.webp`, priceRange: '200 zł / 50 min', telephone: config.phoneInternational, email: config.email, hasMap: config.googleBusinessUrl, sameAs: [config.googleBusinessUrl], openingHoursSpecification: config.openingHours.ranges.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: config.openingHours.days.map(day => `https://schema.org/${day}`), opens, closes })), logo: `${domain}/logo.png`, founder: { '@id': personId }, employee: { '@id': personId }, areaServed: wroclaw, knowsAbout: practiceTopics, knowsLanguage: 'pl', geo: { '@type': 'GeoCoordinates', ...config.geo }, address: { '@type': 'PostalAddress', streetAddress: config.streetAddress, postalCode: config.postal, addressLocality: 'Wrocław', addressRegion: 'dolnośląskie', addressCountry: 'PL' } },
  ],
};

export function webPage(path: string, name: string, description: string, serviceName?: string, rate?: {price:number; duration:string; description?:string}) {
  const url = domain + path;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage', '@id': `${url}#strona`, url, name, description, inLanguage: 'pl', isPartOf: { '@id': websiteId },
    ...(serviceName ? { mainEntity: { '@type': 'Service', '@id': `${url}#usluga`, name: serviceName, url, provider: { '@id': officeId }, ...(rate ? {offers:{'@type':'Offer',price:rate.price,priceCurrency:'PLN',url,description:rate.description ?? `Spotkanie: ${rate.duration}`}} : {}) } } : {}),
  };
}
