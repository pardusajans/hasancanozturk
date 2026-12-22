import type { Metadata } from 'next';
import { getPage } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Hakkında',
  description:
    'Hasan Can Öztürk — reklamcılık ve mühendislik kesişiminde yenilikçilik üzerine çalışan Hasan Can’ın kendini anlattığı sayfa.',
};

export default function HakkindaPage() {
  const page = getPage('hakkinda');
  if (!page) return null;
  return (
    <article>
      <header className="post-header">
        <h1>{page.title}</h1>
      </header>
      <div className="prose" dangerouslySetInnerHTML={{ __html: page.contentHtml }} />
    </article>
  );
}
