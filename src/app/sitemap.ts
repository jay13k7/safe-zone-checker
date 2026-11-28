import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';
import { PAGES } from '@/data/pages';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).map((p) => ({
    url: `${SITE_URL}${p.path === '/' ? '' : p.path}`,
    changeFrequency: 'monthly',
    priority: p.path === '/' ? 1 : 0.8,
  }));
}
