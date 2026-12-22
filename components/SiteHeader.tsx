import Link from 'next/link';
import { SITE_NAME } from '@/lib/posts';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="site-brand">
          {SITE_NAME}
        </Link>
        <nav className="site-nav" aria-label="Ana menü">
          <Link href="/">Yazılar</Link>
          <Link href="/hakkinda">Hakkında</Link>
          <Link href="/iletisim">İletişim</Link>
          <Link href="/feed" aria-label="RSS beslemesi">
            RSS
          </Link>
        </nav>
      </div>
    </header>
  );
}
