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

---

## 👨‍💻 Geliştirici

Geliştirici: **[ecakir](https://www.ecakir.dev/)**
