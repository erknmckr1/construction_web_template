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
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. ROW LEVEL SECURITY (RLS) POLİTİKALARI
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.before_after_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

-- Projects Policies
CREATE POLICY "Projects public read" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Projects public insert" ON public.projects FOR INSERT WITH CHECK (true);
CREATE POLICY "Projects public update" ON public.projects FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Projects public delete" ON public.projects FOR DELETE USING (true);

-- Contact Requests Policies
CREATE POLICY "Contact public insert" ON public.contact_requests FOR INSERT WITH CHECK (true);

-- Before After Policies
CREATE POLICY "BeforeAfter public read" ON public.before_after_items FOR SELECT USING (true);
CREATE POLICY "BeforeAfter public insert" ON public.before_after_items FOR INSERT WITH CHECK (true);
CREATE POLICY "BeforeAfter public update" ON public.before_after_items FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "BeforeAfter public delete" ON public.before_after_items FOR DELETE USING (true);

-- Hero Slides Policies
CREATE POLICY "HeroSlides public read" ON public.hero_slides FOR SELECT USING (true);
CREATE POLICY "HeroSlides public insert" ON public.hero_slides FOR INSERT WITH CHECK (true);
CREATE POLICY "HeroSlides public update" ON public.hero_slides FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "HeroSlides public delete" ON public.hero_slides FOR DELETE USING (true);


-- 6. SUPABASE STORAGE BUCKET KURULUMU ('project-images')
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-images', 'project-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies
CREATE POLICY "Public Read Access for Project Images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'project-images');

CREATE POLICY "Public Upload Access for Project Images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'project-images');
