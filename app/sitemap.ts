import type { MetadataRoute } from 'next';
import { POSTS, PAGES, SITE_URL } from '@/lib/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const statics: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'weekly', priority: 1 },
    ...PAGES.map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
  const posts: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${SITE_URL}/${p.slug}`,
    lastModified: new Date(`${p.date}T12:00:00Z`),
    changeFrequency: 'yearly',
    priority: 0.8,
  }));
  return [...statics, ...posts];
}
