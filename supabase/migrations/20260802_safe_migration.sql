-- =========================================================
-- ŞAHİNLİFE İNŞAAT - GÜVENLİ VERİTABANI MİGRASYON BETİĞİ
-- (Mevcut verilerinizi KORUR, sadece yeni özellikleri ekler)
-- =========================================================

-- 1. PROJELER TABLOSUNA EKSİK KOLONLARI EKLEME (Mevcut tabloları sıfırlamaz)
ALTER TABLE public.projects 
ADD COLUMN IF NOT EXISTS gallery TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS client VARCHAR(200),
ADD COLUMN IF NOT EXISTS architect VARCHAR(200);

-- 2. ÖNCE & SONRA DÖNÜŞÜM TABLOSU (Yoksa oluşturur)
CREATE TABLE IF NOT EXISTS public.before_after_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255) NOT NULL,
  location VARCHAR(200) NOT NULL,
  badge VARCHAR(100) NOT NULL,
  before_image TEXT NOT NULL,
  after_image TEXT NOT NULL,
  thumbnail TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. HERO SLIDER TABLOSU (Yoksa oluşturur)
CREATE TABLE IF NOT EXISTS public.hero_slides (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  link VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. ROW LEVEL SECURITY (RLS) POLİTİKALARI (Güvenli ekleme)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.before_after_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

-- Projeler İzinleri
DO $$ BEGIN
  CREATE POLICY "Projects public read" ON public.projects FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Projects public insert" ON public.projects FOR INSERT WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Projects public delete" ON public.projects FOR DELETE USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- İletişim İzinleri
DO $$ BEGIN
  CREATE POLICY "Contact public insert" ON public.contact_requests FOR INSERT WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Önce & Sonra İzinleri
DO $$ BEGIN
  CREATE POLICY "BeforeAfter public read" ON public.before_after_items FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "BeforeAfter public insert" ON public.before_after_items FOR INSERT WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "BeforeAfter public delete" ON public.before_after_items FOR DELETE USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Hero Slayt İzinleri
DO $$ BEGIN
  CREATE POLICY "HeroSlides public read" ON public.hero_slides FOR SELECT USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "HeroSlides public insert" ON public.hero_slides FOR INSERT WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "HeroSlides public delete" ON public.hero_slides FOR DELETE USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- 5. STORAGE BUCKET KURULUMU ('project-images')
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage İzinleri
DO $$ BEGIN
  CREATE POLICY "Public Read Access for Project Images" ON storage.objects FOR SELECT USING (bucket_id = 'project-images');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "Public Upload Access for Project Images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'project-images');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
