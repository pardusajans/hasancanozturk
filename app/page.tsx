import Link from 'next/link';
import Image from 'next/image';
import { POSTS, SITE_NAME, formatDate } from '@/lib/posts';

export default function HomePage() {
  const years: { year: string; posts: typeof POSTS }[] = [];
  for (const post of POSTS) {
    const year = post.date.slice(0, 4);
    const last = years[years.length - 1];
    if (last && last.year === year) last.posts.push(post);
    else years.push({ year, posts: [post] });
  }

  return (
    <>
      <section className="hero">
        <Image
          src="/assets/portrait.jpg"
          alt={SITE_NAME}
          width={72}
          height={72}
          className="hero-avatar"
          unoptimized
        />
        <div>
          <h1>Merhaba, ben {SITE_NAME}.</h1>
          <p>
            Reklamcılık ile mühendisliğin kesiştiği noktada — yenilikçilik, teknoloji
            notları ve şiirler.
          </p>
        </div>
      </section>

      {years.map((group) => (
        <section key={group.year}>
          <h2 className="year-label">{group.year}</h2>
          <ul className="post-list">
            {group.posts.map((post) => (
              <li key={post.slug}>
                <span className="post-date">{formatDate(post.date)}</span>
                <h3 className="post-title">
                  <Link href={`/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="post-excerpt">{post.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
