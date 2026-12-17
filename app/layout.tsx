import ConversionMeasurement from '../components/ConversionMeasurement';
import MotionReveal from '../components/MotionReveal';
import KeepFocusVisible from '../components/KeepFocusVisible';
import {entities} from '../lib/entities';
import type {Metadata, Viewport} from 'next';
import './globals.css';
import './editorial.css';
import './design-system.css';
import './motion.css';
import './twojpsycholog-widget.css';
import './redesign.css';
import {Json, SiteFooter, SiteHeader} from '../components/Site';
import {domain} from '../lib/site';
import {measurementEnabled} from '../lib/analytics';
export const metadata:Metadata={ metadataBase:new URL(domain), referrer:'no-referrer', title:'Grzegorz Plebaniak', icons:{icon:[{url:'/favicon.ico',sizes:'16x16 32x32 48x48'},{url:'/favicon.svg',type:'image/svg+xml'},{url:'/favicon-48.png',sizes:'48x48',type:'image/png'},{url:'/favicon-96.png',sizes:'96x96',type:'image/png'},{url:'/favicon-192.png',sizes:'192x192',type:'image/png'}],apple:{url:'/apple-touch-icon.png',sizes:'180x180',type:'image/png'}}, verification:{google:'CzlhzCDS5zGi-A7dtgAl5kU80WTzUisLFFLmqwd5wD4'}, other:{'business-profile-verification':'j8DFt5MSo1GFS_LijrC9yuCNqBgv2RMV8YKqOntP6H8'} };
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#1C2034',colorScheme:'dark'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pl"><head>{['lato-latin-400-normal','lato-latin-ext-400-normal','lato-latin-700-normal','lato-latin-ext-700-normal','cormorant-garamond-latin-wght-normal','cormorant-polish-normal'].map(f=><link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous"/>)}</head><body><Json data={entities}/><div className="scroll-progress" aria-hidden="true"/><a href="#tresc" className="skip-link">Przejdź do treści</a><SiteHeader/>{children}<SiteFooter/><MotionReveal/><KeepFocusVisible/>{measurementEnabled && <ConversionMeasurement/>}</body></html>;}
