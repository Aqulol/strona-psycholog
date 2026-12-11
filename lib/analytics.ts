// Google Analytics 4: nic nie ładuje się przed zgodą. Zgoda jest wspólna z opcjonalnym licznikiem
// (lib/conversions.ts), więc na stronie jest jeden wybór „statystyki: tak / nie”.
import {config} from './config';
import {conversionEvents} from './conversion-events.mjs';
import {conversionsEnabled,countConversion,readConversionChoice} from './conversions';

export const gaId = config.ga4Id;
export const gaEnabled = /^G-[A-Z0-9]{6,12}$/.test(gaId);
export const measurementEnabled = gaEnabled || conversionsEnabled;

type Gtag = (...args:unknown[]) => void;
type AnalyticsWindow = Window & {dataLayer?:unknown[]; gtag?:Gtag} & Record<string, unknown>;
let started = false;

export function startAnalytics() {
  if (!gaEnabled || typeof window === 'undefined' || readConversionChoice() !== 'granted') return;
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${gaId}`] = false;
  if (started) { w.gtag?.('consent','update',{analytics_storage:'granted'}); return; }
  started = true;
  w.dataLayer = w.dataLayer || [];
  // gtag wymaga obiektu `arguments`, nie tablicy.
  w.gtag = function gtag() { w.dataLayer!.push(arguments); };
  w.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  w.gtag('js',new Date());
  w.gtag('config',gaId,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.append(script);
}

export function stopAnalytics() {
  if (!gaEnabled || typeof window === 'undefined') return;
  const w = window as unknown as AnalyticsWindow;
  w[`ga-disable-${gaId}`] = true;
  w.gtag?.('consent','update',{analytics_storage:'denied'});
  // Usuń pliki _ga z domeny i subdomeny, w której gtag je zapisał.
  const host = location.hostname, root = host.split('.').slice(-2).join('.');
  for (const name of document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>/^_ga/.test(n)))
    for (const domain of ['',`;domain=${host}`,`;domain=.${root}`]) document.cookie = `${name}=;max-age=0;path=/${domain}`;
}

export function measure(name:string, params:Record<string,string> = {}) {
  if (readConversionChoice() !== 'granted') return;
  if (gaEnabled) (window as unknown as AnalyticsWindow).gtag?.('event',name,params);
  if (conversionEvents.includes(name)) countConversion(name);
}
