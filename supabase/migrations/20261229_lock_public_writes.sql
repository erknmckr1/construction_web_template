-- Projeler, hero slaytları, önce/sonra kayıtları ve proje görsellerinde herkese açık
-- yazma izinlerini kaldırır. Okuma herkese açık kalır, yazma yalnızca yöneticiye verilir.
-- Mevcut kayıtları ve görselleri değiştirmez. Tekrar çalıştırılabilir.
-- app_metadata.role = 'admin' olan kullanıcı yoksa hiçbir şeyi değiştirmeden durur.

BEGIN;

DO $$
DECLARE
  t TEXT;
  p RECORD;
  is_admin CONSTANT TEXT := '((auth.jwt() -> ''app_metadata'' ->> ''role'') = ''admin'')';
BEGIN
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE raw_app_meta_data ->> 'role' = 'admin') THEN
    RAISE EXCEPTION 'Yönetici rolü olan kullanıcı yok. Önce yönetici rolünü verin; hiçbir şey değiştirilmedi.';
  END IF;

  FOREACH t IN ARRAY ARRAY['projects', 'hero_slides', 'before_after_items'] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    -- Farklı adla eklenmiş eski kurallar da dahil tüm politikalar kaldırılır.
    FOR p IN SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = t LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, t);
    END LOOP;
    EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT USING (true)', t || ' public read', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK (%s)', t || ' admin insert', t, is_admin);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING (%s) WITH CHECK (%s)', t || ' admin update', t, is_admin, is_admin);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING (%s)', t || ' admin delete', t, is_admin);
  END LOOP;
END $$;

DROP POLICY IF EXISTS "Public Upload Access for Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Admin Upload Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Admin Update Project Images" ON storage.objects;
DROP POLICY IF EXISTS "Admin Delete Project Images" ON storage.objects;
CREATE POLICY "Admin Upload Project Images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin Update Project Images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'project-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY "Admin Delete Project Images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'project-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

COMMIT;
