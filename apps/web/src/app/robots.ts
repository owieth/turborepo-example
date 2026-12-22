import type { MetadataRoute } from 'next';

import { APP_URL } from '../lib/app-url';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', APP_URL).href,
  };
}
