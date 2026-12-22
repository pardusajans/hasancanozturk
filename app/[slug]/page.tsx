import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS, SITE_URL, SITE_NAME, formatDate, getAdjacent, getPost } from '@/lib/posts';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${SITE_URL}/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url,
      publishedTime: post.datetime,
      siteName: SITE_NAME,
      images: [{ url: '/assets/portrait.jpg', width: 500, height: 500 }],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacent(post.slug);

  return (
    <article>
      <header className="post-header">
        <Link href="/" className="back-link">
          ← Tüm yazılar
        </Link>
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.minutes} dk okuma</span>
        </div>
      </header>

      <div className="prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

      <nav className="post-nav" aria-label="Yazı gezmeleri">
        {prev ? (
          <Link href={`/${prev.slug}`} className="prev">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/${next.slug}`} className="next">
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
