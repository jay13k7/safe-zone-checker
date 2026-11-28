import type { Metadata } from 'next';
import type { PageContent } from '@/data/pages';

export function buildMetadata(c: PageContent): Metadata {
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: { canonical: c.path },
    openGraph: { title: c.title, description: c.description, url: c.path, type: 'website' },
    twitter: { card: 'summary_large_image', title: c.title, description: c.description },
  };
}
