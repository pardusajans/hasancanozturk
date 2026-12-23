import postsData from '@/data/posts.json';
import pagesData from '@/data/pages.json';

export type Post = {
  id: number;
  slug: string;
  title: string;
  date: string;
  datetime: string;
  excerpt: string;
  contentHtml: string;
  minutes: number;
};

export type Page = {
  slug: string;
  title: string;
  contentHtml: string;
};

export const POSTS = postsData as Post[];
export const PAGES = pagesData as Page[];

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hasancanozturk.vercel.app';
export const SITE_NAME = 'Hasan Can Öztürk';
export const SITE_DESCRIPTION =
  'Hasan Can Öztürk’ün kişisel sitesi — teknoloji notları, denemeler ve şiirler.';

export const SOCIALS: { label: string; href: string; icon: string }[] = [
  { label: 'X', href: 'https://twitter.com/delizambak', icon: 'x' },
  { label: 'Instagram', href: 'https://www.instagram.com/delizambak/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/hatancanozturk', icon: 'facebook' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hasan-can-%C3%B6zt%C3%BCrk-1179373b',
    icon: 'linkedin',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UClLx5OuwdGHVYW2czpNmXjg',
    icon: 'youtube',
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getPage(slug: string): Page | undefined {
  return PAGES.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string): { prev?: Post; next?: Post } {
  const i = POSTS.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  // POSTS en yeniden eskiye sıralı: prev = daha yeni, next = daha eski
  return { prev: POSTS[i - 1], next: POSTS[i + 1] };
}

export function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00Z`);
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}
