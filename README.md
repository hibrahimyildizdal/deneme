# askane. — Koyu Editoryal Stüdyo Vitrini & Supabase CMS

`askane.agency` tasarım ve etkileşim dilinden esinlenerek hazırlanmış, **Next.js App Router + Supabase (PostgreSQL + Auth + Storage)** tabanlı tam yığın vitrin sitesi ve yönetim paneli.

## Özellikler

### Ana Vitrin (`/`)
- Cam efektli sabit üst menü (`is-solid` scroll geçişi + mobil menü)
- Hero: özel mermer büst görseli + etkileşimli Canvas nokta/halftone alanı ve altın oran (`φ 1.618`) optik mercek
- `6×2` müşteri logoları ızgarası
- Kaydırma ile kelime kelime bulanıklıktan nete açılan **Manifesto**
- **Projeler:** fareyi takip eden yuvarlak renkli önizleme merceği (lens) ve `/projeler/[slug]` detay sayfaları
- **Hizmetler:** masaüstünde kaydırmaya kilitli yatay kart akışı ve **canlı Brief Oluşturucu** yüzer çubuğu
- **Metot & Garantiler:** 3 süreç maketi, animasyonlu Lighthouse skor halkaları, sınırsız revizyon ve memnuniyet sayacı
- **Ekip & Yorumlar:** fare takipli ışık maskeli dev arka plan yazısı + bento müşteri yorumları
- **İletişim, Randevu & Referans:** özel koyu takvim/saat seçici (`/api/bookings`), iletişim formu (`/api/inquiries`) ve `%10` referans modu
- **Footer:** fare takipli ışık maskeli dev marka logosu ve `/yasal` dinamik sayfası

### Yönetim Paneli (`/admin`)
- Supabase Auth korumalı giriş ekranı (`/admin/login`)
- **Genel & Vitrin Ayarları:** marka adı, SEO, Hero, Manifesto, Lighthouse skorları, referans metni ve görseller
- **Tam CRUD + Storage Yükleme:** Müşteri Logoları, Projeler, Hizmetler, Metot Adımları, Ekip, Yorumlar
- **Özel Bölümler (`custom_sections`):** gelecekte ekleyeceğiniz her yeni ön yüz sayfası/bölümü için dinamik JSONB CMS alanı
- **Randevular & İletişim Talepleri:** durum güncelleme (`pending/confirmed/cancelled`, `new/contacted/archived`)

## Supabase Kurulumu

1. [Supabase](https://supabase.com) üzerinde yeni bir proje oluşturun.
2. **SQL Editor** bölümünde sırasıyla şu dosyaları çalıştırın:
   - `supabase/migrations/001_init.sql` (tüm tablolar, RLS kuralları ve `media` Storage bucket)
   - `supabase/seed.sql` (başlangıç Türkçe içerikleri)
3. **Authentication → Users** bölümünden bir admin kullanıcısı (e-posta + parola) oluşturun.
4. `.env.example` dosyasını `.env.local` olarak kopyalayıp değerleri doldurun:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://PROJE_ID.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=SUPABASE_ANON_KEY
   ```
5. Vercel'de yayınlarken aynı iki ortam değişkenini **Project Settings → Environment Variables** altına ekleyin.

> Supabase ortam değişkenleri henüz tanımlı değilse site otomatik olarak yerleşik demo verileriyle sorunsuz çalışır; `/admin` paneli de önizleme modunda incelenebilir.

## Yerel Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi:

```bash
npm run build
npm start
```
