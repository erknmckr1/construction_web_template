-- DİKKAT: Yalnızca yeni sürüm yayına alındıktan ve Vercel'e SUPABASE_SECRET_KEY
-- eklendikten sonra çalıştırın. Aksi halde iletişim formu kayıt yapamaz.
--
-- İletişim taleplerinin tarayıcıdaki açık anahtarla doğrudan eklenmesini engeller.
-- Talepler yalnızca sunucudaki /api/contact üzerinden kaydedilir. Mevcut verileri değiştirmez.
-- 20260802_safe_migration.sql veya 20261215_secure_admin.sql yeniden çalıştırılırsa
-- bu dosya da tekrar çalıştırılmalıdır.

DROP POLICY IF EXISTS "Contact public insert" ON public.contact_requests;
