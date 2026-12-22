import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Aradığınız sayfa bulunamadı ya da taşınmış olabilir.</p>
      <p>
        <Link href="/">← Ana sayfaya dön</Link>
      </p>
    </div>
  );
}
