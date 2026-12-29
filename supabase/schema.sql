-- =========================================================
-- ŞAHİNLİFE İNŞAAT - SUPABASE VERİTABANI VE STORAGE BETİĞİ
-- =========================================================

-- 1. PROJELER TABLOSU (projects)
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(100) NOT NULL,
  location VARCHAR(200) NOT NULL,
  year VARCHAR(10) NOT NULL,
  area VARCHAR(100) NOT NULL DEFAULT '',
  status VARCHAR(50) DEFAULT 'Tamamlandı' CHECK (status IN ('Tamamlandı', 'Devam Ediyor', 'Planlanan')),
  description TEXT NOT NULL DEFAULT '',
  long_description TEXT,
  cover_image TEXT NOT NULL,
  gallery TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT false,
  client VARCHAR(200),
  architect VARCHAR(200),
  scope VARCHAR(200),
  role VARCHAR(200),
  publication_status TEXT NOT NULL DEFAULT 'published' CHECK (publication_status IN ('published', 'draft', 'archived')),
  seo_title VARCHAR(70) NOT NULL DEFAULT '',
  seo_description VARCHAR(170) NOT NULL DEFAULT '',
  og_image TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. İLETİŞİM VE TEKLİF TALEPLERİ TABLOSU (contact_requests)
CREATE TABLE IF NOT EXISTS public.contact_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name VARCHAR(200) NOT NULL,
  email VARCHAR(200) NOT NULL,
  phone VARCHAR(50),
  service_type VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'Yeni' CHECK (status IN ('Yeni', 'İnceleniyor', 'Tamamlandı')),
  admin_note TEXT NOT NULL DEFAULT '',
  archived_at TIMESTAMP WITH TIME ZONE,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. ÖNCE & SONRA DÖNÜŞÜM TABLOSU (before_after_items)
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

-- 4. HERO SLIDER TABLOSU (hero_slides)
CREATE TABLE IF NOT EXISTS public.hero_slides (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  link VARCHAR(255) NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  publication_status TEXT NOT NULL DEFAULT 'published' CHECK (publication_status IN ('published', 'draft', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. ROW LEVEL SECURITY (RLS) POLİTİKALARI
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.before_after_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

-- Projects Policies
CREATE POLICY "Projects public read" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Projects admin insert" ON public.projects FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Projects admin update" ON public.projects FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Projects admin delete" ON public.projects FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Contact Requests Policies
-- Talepler yalnızca sunucudan (/api/contact, SUPABASE_SECRET_KEY) eklenir; herkese açık INSERT politikası yoktur.
CREATE POLICY "Contact admin read" ON public.contact_requests FOR SELECT TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Contact admin update" ON public.contact_requests FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Contact admin delete" ON public.contact_requests FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Before After Policies
CREATE POLICY "BeforeAfter public read" ON public.before_after_items FOR SELECT USING (true);
CREATE POLICY "BeforeAfter admin insert" ON public.before_after_items FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "BeforeAfter admin update" ON public.before_after_items FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "BeforeAfter admin delete" ON public.before_after_items FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Hero Slides Policies
CREATE POLICY "HeroSlides public read" ON public.hero_slides FOR SELECT USING (true);
CREATE POLICY "HeroSlides admin insert" ON public.hero_slides FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "HeroSlides admin update" ON public.hero_slides FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "HeroSlides admin delete" ON public.hero_slides FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');


-- 6. SUPABASE STORAGE BUCKET KURULUMU ('project-images')
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies
CREATE POLICY "Public Read Access for Project Images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'project-images');

CREATE POLICY "Admin Upload Project Images"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
