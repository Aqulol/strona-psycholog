import { knowledgePath, knowledgeLinks } from './knowledge';
import { categoryNames, offerPath, psychologyGroups, services, therapyKeys, type ServiceKey } from './services';
import { paths } from './site';
import { servicePaths } from './service-paths';

const menuItems = (keys:readonly ServiceKey[]) => keys.map(key => {
  const {href,name,status} = services[key];
  return { href, name, guide:status !== 'provided' };
});
export type MenuItem = {href:string;name:string;guide:boolean};
const item = (name:string, href:string):MenuItem => ({name,href,guide:false});
type Column = {label:string;href:string;items:MenuItem[]};
export type NavigationGroup = {label:string;href:string} & (
  {kind:'link'} | {kind:'list';items:MenuItem[]} | {kind:'mega';columns:Column[]}
);
const [support, diagnosis, education] = psychologyGroups.map(({category,keys}) => ({
  label:categoryNames[category],href:`${servicePaths.psychologist}#oferta-${category}`,items:menuItems(keys),
}));
export const navigation = { entries: [
  {kind:'link',label:'O mnie',href:paths.about},
  {kind:'link',label:'W czym pomagam?',href:paths.signs},
  {kind:'mega',label:'Oferta',href:offerPath,columns:[
    {...support,label:'Psycholog',href:servicePaths.psychologist},
    {label:'Diagnostyka i psychoedukacja',href:diagnosis.href,items:[...diagnosis.items,...education.items]},
    {label:'Psychoterapia',href:servicePaths.therapist,items:[...menuItems(['individual',...therapyKeys]),item('Dorośli',paths.adults),item('Młodzież od 15. roku życia',paths.youth)]},
  ]},
  {kind:'link',label:'Cennik',href:'/cennik/'},
  {kind:'list',label:'Baza wiedzy',href:knowledgePath,items:[...knowledgeLinks,item('Najczęstsze pytania',paths.faq)]},
  {kind:'link',label:'Kontakt',href:paths.contact},
] satisfies NavigationGroup[] };
