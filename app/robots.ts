import type { MetadataRoute } from 'next';
import { domain } from '../lib/site';

export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ['Googlebot', 'Google-InspectionTool', 'GoogleOther'], allow: '/' },
      { userAgent: '*', allow: '/' },
      { userAgent: ['GPTBot', 'ClaudeBot'], disallow: '/' },
    ],
    sitemap: `${domain}/sitemap.xml`,
  };
}
