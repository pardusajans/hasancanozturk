# hasancanozturk

Canlı: https://hasancanozturk.vercel.app

Hasan Can Öztürk'ün eski WordPress sitesinin (hatancan.com / "Benim Blog") **Next.js 16 + React 19 + TypeScript** ile yeniden yazılmış hâlidir.

## İçerik

- 12 yazı (`data/posts.json`) — eski WordPress veritabanı yedeğinden (`wp_posts`) çıkarıldı
- Hakkında ve İletişim sayfaları (`data/pages.json`)
- Yazı görselleri `public/wp-content/uploads/` altında orijinal yollarıyla korundu
- Portre fotoğrafı: `public/assets/portrait.jpg`

İçerikleri değiştirmek için `data/*.json` dosyalarını düzenlemeniz yeterli; yeniden build almak yeterlidir.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # üretim build'i
```

## Vercel'e Dağıtım

Deploy otomatiktir: `main` branch'ine her push, GitHub Actions (`vercel` CLI) ile production'a yayınlanır. Vercel projesi `hasancanozturk` adıyla bağlıdır; `VERCEL_TOKEN` Actions secret'ı olarak saklanır.

Site `https://hasancanozturk.vercel.app` adresinde yayınlanır ve `SITE_URL` varsayılan olarak budur (canonical, sitemap, RSS ve OG etiketleri bu adresi kullanır).

İleride özel bir alan adı alınırsa: Vercel → Settings → Domains'e ekleyin, ardından Vercel ortam değişkeni olarak `NEXT_PUBLIC_SITE_URL=https://yeni-domain.com` tanımlayıp yeniden deploy alın.

Not: Yorum sistemi, eski sitede hiç kullanılmadığı (0 yorum) için taşınmadı. İletişim formu (Contact Form 7) yerine statik e-posta + sosyal bağlantılar kullanılmaktadır.

## Yapı

```
app/            App Router sayfaları (yazılar, hakkında, iletişim, feed, sitemap, robots)
components/     Header, footer, sosyal ikonlar
data/           WordPress yedeğinden üretilen JSON içerikler
lib/posts.ts    Veri erişimi + site sabitleri
public/         Görseller (wp-content/uploads orijinal yollarıyla)
```
