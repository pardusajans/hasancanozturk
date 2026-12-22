import type { Metadata } from 'next';
import { getPage, SOCIALS } from '@/lib/posts';
import SocialIcon from '@/components/SocialIcons';

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'Hasan Can Öztürk ile iletişime geçin — e-posta ve sosyal hesaplar.',
};

export default function IletisimPage() {
  const page = getPage('iletisim');
  return (
    <article>
      <header className="post-header">
        <h1>İletişim</h1>
      </header>
      {page && <div className="prose" dangerouslySetInnerHTML={{ __html: page.contentHtml }} />}

      <section className="contact-card">
        <h2>Bana ulaşın</h2>
        <ul className="social-row">
          <li>
            <a href="mailto:ozturk@hermesreklam.com">
              <SocialIcon name="mail" />
              ozturk@hermesreklam.com
            </a>
          </li>
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                <SocialIcon name={s.icon} />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
