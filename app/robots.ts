import type { MetadataRoute } from 'next';
import { domain } from '../lib/site';

export const dynamic = 'force-static';
// Decyzja właściciela (10.12.2026): wszystkie roboty, także AI (wyszukiwanie i trening), mają dostęp do treści publicznych.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ['Googlebot', 'Google-InspectionTool', 'GoogleOther'], allow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: `${domain}/sitemap.xml`,
  };
}
