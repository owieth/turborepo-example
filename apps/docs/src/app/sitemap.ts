import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/lib/site-url';
import { source } from '@/lib/source';

export default function sitemap(): MetadataRoute.Sitemap {
  return source.getPages().map(({ url }) => ({
    url: new URL(url, SITE_URL).href,
  }));
}
