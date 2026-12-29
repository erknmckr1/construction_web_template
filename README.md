# Şahinlife İnşaat - Kurumsal Web Uygulaması & Yönetim Paneli 🏗️

**Şahinlife İnşaat A.Ş.** için geliştirilmiş; kentsel dönüşüm, tadilat & dekorasyon, restorasyon ve lüks konut projelerini sergileyen modern, dinamik ve çift tema destekli kurumsal web uygulaması.

---

## 🌟 Öne Çıkan Özellikler

- **📱 Tam Duyarlı & Modern Tasarım**: Next.js 16 App Router ve Tailwind CSS v4 ile inşa edilmiş arayüz.
- **🎨 Çift Tema Desteği (Açık / Koyu Mod)**: Varsayılan olarak Açık (Light) mod, istenildiğinde Koyu (Dark) mod geçişi.
- **🔐 Yetkili Yönetici Paneli (`/admin`)**: Supabase Authentication (E-Posta & Şifre) doğrulamalı içerik yönetim paneli.
- **🖼️ Dinamik Hero Slider Yönetimi**: Anasayfadaki dev manzara slaytlarını ve başlıklarını yönetim panelinden canlı ekleme/silme.
- **📷 Çoklu Fotoğraf Yükleme & Galeri**: Projeler için bilgisayardan tek tıkla çoklu fotoğraf yükleme (Supabase Storage `project-images` bucket) ve Lightbox görsel büyütme modu.
- **🔄 İnteraktif Önce & Sonra Slider'ı**: Kentsel dönüşüm ve tadilat projelerinde eski vs. yeni halini kaydırmalı slider ile karşılaştırma.
- **📬 İletişim & Teklif Formu**: Müşteri proje teklif taleplerini doğrudan Supabase veritabanına kaydetme altyapısı.

---

## 🛠️ Teknoloji Yığını

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Veritabanı & Auth & Storage**: Supabase (PostgreSQL, Supabase Auth, Storage Buckets)
- **Stil & Animasyon**: Tailwind CSS v4, Framer Motion, Lucide React Icons
- **State & Data Fetching**: TanStack Query (React Query)
- **Dil**: TypeScript

---

## 🚀 Hızlı Kurulum

```bash
# 1. Depoyu klonlayın
git clone https://github.com/KULLANICI_ADI/sahinlife-insaat.git
cd sahinlife-insaat

# 2. Bağımlılıkları yükleyin
npm install

# 3. Ortam değişkenlerini ayarlayın (.env.local)
cp .env.example .env.local

# 4. Geliştirme sunucusunu başlatın
npm run dev
```

## 🔐 Yönetici Yetkilendirmesi

1. Supabase SQL Editor içinde `supabase/migrations/20261215_secure_admin.sql` dosyasını çalıştırın.
2. Authentication > Users bölümünden yönetici kullanıcısını oluşturun.
3. SQL Editor içinde e-posta adresini değiştirerek kullanıcıya yönetici rolü verin:

```sql
UPDATE auth.users
SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
WHERE email = 'yonetici@firma.com';
```

Rol değişikliğinden sonra kullanıcı yeniden giriş yapmalıdır. `service_role` veya secret key istemci ortam değişkenlerine eklenmemelidir.

İçerik yayın durumları, Hero sıralaması ve gelişmiş iletişim talebi alanları için SQL Editor'da ayrıca
`supabase/migrations/20261215_admin_content_tools.sql` dosyasını çalıştırın.

Yeni iletişim taleplerinde e-posta bildirimi almak isterseniz `.env.local` dosyasına bir Resend anahtarı ve hedef adres ekleyin:

```env
RESEND_API_KEY=re_...
CONTACT_NOTIFICATION_EMAIL=iletisim@firma.com
CONTACT_FROM_EMAIL=Web Sitesi <bildirim@firma.com>
```

`CONTACT_FROM_EMAIL` için Resend üzerinde doğrulanmış bir alan adı kullanılmalıdır. Üç değer de dolu değilse talep
kaydedilir ancak e-posta gönderilmez. Canlı ortamda aynı değerleri Vercel ortam değişkenlerine ekleyip yeniden yayınlayın.

Form bot koruması için Cloudflare Turnstile anahtarlarını (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`) ve
sunucu kaydı için `SUPABASE_SECRET_KEY` değerini ekleyin. Yeni sürüm yayına girip form denendikten sonra
`supabase/migrations/20261229_contact_server_only_insert.sql` dosyasını çalıştırın. `SUPABASE_SECRET_KEY` yalnızca
sunucuda kullanılır; `NEXT_PUBLIC_` öneki eklenmemelidir.

Proje SEO alanları ve otomatik işlem geçmişi için SQL Editor'da
`supabase/migrations/20261215_seo_audit.sql` dosyasını da bir kez çalıştırın.

---

## 👨‍💻 Geliştirici

Geliştirici: **[ecakir](https://www.ecakir.dev/)**
