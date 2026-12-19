import path from "path";
import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import firebase from './firebase.json';
import {validateContactHosting} from './lib/contact-endpoint.mjs';

/**
 * Konfiguracja Next.js 16 - eksport statyczny (output: "export").
 * Gotowy build trafia do katalogu `out/` jako czyste pliki HTML/CSS/JS,
 * które wgrywa się na Firebase Hosting (firebase deploy --only hosting).
 */
const nextConfig: NextConfig = {
  output: "export",
  // Workspace root wprost wskazany - zapobiega warningowi
  // "Next.js inferred your workspace root" u wlasciciela (Windows:
  // package-lock.json lezy tez w katalogu domowym, Next myli root).
  outputFileTracingRoot: path.join(__dirname),
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // Podgląd na żywo w Arena działa pod hostem *.e2b.app (reverse proxy na
  // port deweloperski). Bez tej listy Next.js ostrzega o "cross origin
  // request detected from ...e2b.app" - zablokuj dokładnie ten przypadek.
  allowedDevOrigins: ['*.e2b.app'],
  // Build produkcyjny bez trwalego cache bundlera. Za webpacka (Next 15)
  // na Windows cache .next/cache/webpack psul sie miedzy buildami i `npm run build` padal
  // z "WasmHash._updateWithBuffer ... reading 'length'" (FileSystemInfo
  // czytal z cache wpis bez hasha). Strona jest mala, pelny build trwa
  // tyle samo, a kazdy build startuje od czystego stanu. Next 16 buduje
  // Turbopackiem; odpowiednik to wylaczony cache .next/cache/turbopack.
  experimental: { cpus: 1, turbopackFileSystemCacheForBuild: false },
};

export default function configForPhase(phase: string) {
  if (phase === PHASE_PRODUCTION_BUILD) validateContactHosting(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT, firebase.hosting, process.env.NEXT_PUBLIC_CONVERSION_ENDPOINT);
  return nextConfig;
}
