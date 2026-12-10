import ConversionMeasurement from '../components/ConversionMeasurement';
import {entities} from '../lib/entities';
import type {Metadata, Viewport} from 'next';
import './globals.css';
import './editorial.css';
import './twojpsycholog-widget.css';
import {Json, SiteFooter, SiteHeader} from '../components/Site';
import {domain} from '../lib/site';
import {conversionsEnabled} from '../lib/conversions';
export const metadata:Metadata={ metadataBase:new URL(domain), referrer:'no-referrer', title:'Grzegorz Plebaniak', icons:{icon:{url:'/favicon-192.png',sizes:'192x192',type:'image/png'},apple:{url:'/favicon-192.png',sizes:'192x192',type:'image/png'}}, verification:{google:'CzlhzCDS5zGi-A7dtgAl5kU80WTzUisLFFLmqwd5wD4'}, other:{'business-profile-verification':'j8DFt5MSo1GFS_LijrC9yuCNqBgv2RMV8YKqOntP6H8'} };
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#FDF9F3'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pl"><body><Json data={entities}/><a href="#tresc" className="skip-link">Przejdź do treści</a><SiteHeader/>{children}<SiteFooter/>{conversionsEnabled && <ConversionMeasurement/>}</body></html>;}
