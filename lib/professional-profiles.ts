import {config} from './config';

export const professionalProfiles = [
  {label:'Booksy', icon:'booksy.png', href:config.booksyUrl},
  {label:'ZnanyLekarz', icon:'znanylekarz.png', href:config.bookingUrl},
  {label:'TwójPsycholog', icon:'twojpsycholog.ico', href:'https://twojpsycholog.pl/profil-psychologa/grzegorz-plebaniak-11609'},
  {label:'Psycheo', icon:'psycheo.png', href:'https://psycheo.pl/1181/psycholog/grzegorz-plebaniak/'},
  {label:'Zaufany Psycholog', icon:'https://www.zaufany-psycholog.pl/wp-content/uploads/2024/07/zaufany-psycholog-logo.webp', href:'https://www.zaufany-psycholog.pl/specjalista/grzegorz-plebaniak/'},
] as const;
export const socialProfiles = [
  {label:'Facebook', icon:'facebook.svg', href:'https://www.facebook.com/p/Psycholog-Grzegorz-Plebaniak-61591979872386/'},
  {label:'Instagram', icon:'instagram.svg', href:'https://www.instagram.com/psycholog.plebaniak/'},
] as const;
