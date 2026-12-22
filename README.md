# hasancanozturk.com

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

Proje sıfır yapılandırma ile Vercel'de çalışır:

1. Bu repo'yu (private) Vercel hesabınıza bağlayın (`Import Project`).
2. Framework otomatik olarak **Next.js** olarak algılanır; Build/Run ayarlarına dokunmanıza gerek yok.
3. Alan adı olarak `hasancanozturk.com` ekleyin ve DNS'i Vercel'e yönlendirin (A kaydı `76.76.21.21`, CNAME `cname.vercel-dns.com`).
4. Domain Vercel'de kesinleşince ortam değişkeni olarak `NEXT_PUBLIC_SITE_URL=https://hasancanozturk.com` tanımlayın (SEO/canonical için; tanımlanmazsa zaten bu değer varsayılır).

Not: Yorum sistemi, eski sitede hiç kullanılmadığı (0 yorum) için taşınmadı. İletişim formu (Contact Form 7) yerine statik e-posta + sosyal bağlantılar kullanılmaktadır.

## Yapı

```
app/            App Router sayfaları (yazılar, hakkında, iletişim, feed, sitemap, robots)
components/     Header, footer, sosyal ikonlar
data/           WordPress yedeğinden üretilen JSON içerikler
lib/posts.ts    Veri erişimi + site sabitleri
public/         Görseller (wp-content/uploads orijinal yollarıyla)
```
