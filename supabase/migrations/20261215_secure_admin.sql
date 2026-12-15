-- Yönetici yazma işlemlerini yalnızca app_metadata.role = 'admin' olan
-- Supabase Auth kullanıcılarıyla sınırlar. Mevcut verileri değiştirmez.

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.before_after_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_slides ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Projects public read" ON public.projects;
DROP POLICY IF EXISTS "Projects public insert" ON public.projects;
DROP POLICY IF EXISTS "Projects public update" ON public.projects;
DROP POLICY IF EXISTS "Projects public delete" ON public.projects;
CREATE POLICY "Projects public read" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Projects admin insert" ON public.projects FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Projects admin update" ON public.projects FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Projects admin delete" ON public.projects FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "BeforeAfter public read" ON public.before_after_items;
DROP POLICY IF EXISTS "BeforeAfter public insert" ON public.before_after_items;
DROP POLICY IF EXISTS "BeforeAfter public update" ON public.before_after_items;
DROP POLICY IF EXISTS "BeforeAfter public delete" ON public.before_after_items;
CREATE POLICY "BeforeAfter public read" ON public.before_after_items FOR SELECT USING (true);
CREATE POLICY "BeforeAfter admin insert" ON public.before_after_items FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "BeforeAfter admin update" ON public.before_after_items FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "BeforeAfter admin delete" ON public.before_after_items FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "HeroSlides public read" ON public.hero_slides;
DROP POLICY IF EXISTS "HeroSlides public insert" ON public.hero_slides;
DROP POLICY IF EXISTS "HeroSlides public update" ON public.hero_slides;
DROP POLICY IF EXISTS "HeroSlides public delete" ON public.hero_slides;
CREATE POLICY "HeroSlides public read" ON public.hero_slides FOR SELECT USING (true);
CREATE POLICY "HeroSlides admin insert" ON public.hero_slides FOR INSERT TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "HeroSlides admin update" ON public.hero_slides FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "HeroSlides admin delete" ON public.hero_slides FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Contact public insert" ON public.contact_requests;
DROP POLICY IF EXISTS "Contact admin read" ON public.contact_requests;
DROP POLICY IF EXISTS "Contact admin update" ON public.contact_requests;
CREATE POLICY "Contact public insert" ON public.contact_requests FOR INSERT TO anon, authenticated
  WITH CHECK (true);
CREATE POLICY "Contact admin read" ON public.contact_requests FOR SELECT TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Contact admin update" ON public.contact_requests FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Public Read Access for Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload Access for Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Admin Upload Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Admin Update Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Admin Delete Project Images" ON storage.objects;
CREATE POLICY "Public Read Access for Project Images" ON storage.objects FOR SELECT
  USING (bucket_id = 'project-images');
CREATE POLICY "Admin Upload Project Images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin Update Project Images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'project-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin Delete Project Images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'project-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Bir kullanıcıya yönetici rolü vermek için USER_EMAIL alanını değiştirip çalıştırın:
-- UPDATE auth.users
-- SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
-- WHERE email = 'USER_EMAIL';
