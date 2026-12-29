-- DİKKAT: Yalnızca yeni sürüm yayına alındıktan ve Vercel'e SUPABASE_SECRET_KEY
-- eklendikten sonra çalıştırın. Aksi halde iletişim formu kayıt yapamaz.
--
-- İletişim taleplerinin tarayıcıdaki açık anahtarla doğrudan eklenmesini engeller ve
-- okuma/güncelleme/silme iznini yöneticiyle sınırlar. Mevcut verileri değiştirmez.
-- 20260802_safe_migration.sql veya 20261215_secure_admin.sql yeniden çalıştırılırsa
-- bu dosya da tekrar çalıştırılmalıdır.

BEGIN;

ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Contact public insert" ON public.contact_requests;
DROP POLICY IF EXISTS "Anyone can submit contact request" ON public.contact_requests;

DROP POLICY IF EXISTS "Contact admin read" ON public.contact_requests;
CREATE POLICY "Contact admin read" ON public.contact_requests FOR SELECT TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Contact admin update" ON public.contact_requests;
CREATE POLICY "Contact admin update" ON public.contact_requests FOR UPDATE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Contact admin delete" ON public.contact_requests;
CREATE POLICY "Contact admin delete" ON public.contact_requests FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

COMMIT;
