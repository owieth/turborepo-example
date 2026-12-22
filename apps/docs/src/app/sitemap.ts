import type { MetadataRoute } from 'next';
import { generateStaticParamsFor } from 'nextra/pages';

import { SITE_URL } from '../lib/site-url';

const getPages = generateStaticParamsFor('mdxPath');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getPages();

  return pages.map(({ mdxPath }) => ({
    url: new URL([mdxPath].flat().join('/'), SITE_URL).href,
  }));
}
