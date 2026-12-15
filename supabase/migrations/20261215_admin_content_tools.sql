-- Admin içerik araçları: yayın akışı, hero sıralaması ve talep yönetimi.
-- Mevcut kayıtları korur; mevcut içerikleri yayında kabul eder.

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS publication_status TEXT NOT NULL DEFAULT 'published'
  CHECK (publication_status IN ('published', 'draft', 'archived'));

ALTER TABLE public.hero_slides
  ADD COLUMN IF NOT EXISTS sort_order INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS publication_status TEXT NOT NULL DEFAULT 'published'
  CHECK (publication_status IN ('published', 'draft', 'archived'));

WITH ordered_slides AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY created_at ASC) - 1 AS position
  FROM public.hero_slides
)
UPDATE public.hero_slides AS slide
SET sort_order = ordered_slides.position
FROM ordered_slides
WHERE slide.id = ordered_slides.id;

ALTER TABLE public.contact_requests
  ADD COLUMN IF NOT EXISTS admin_note TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS archived_at TIMESTAMP WITH TIME ZONE,
  ADD COLUMN IF NOT EXISTS is_read BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS projects_publication_status_idx ON public.projects (publication_status);
CREATE INDEX IF NOT EXISTS hero_slides_sort_order_idx ON public.hero_slides (sort_order);
CREATE INDEX IF NOT EXISTS contact_requests_archived_at_idx ON public.contact_requests (archived_at);

DROP POLICY IF EXISTS "Contact admin delete" ON public.contact_requests;
CREATE POLICY "Contact admin delete" ON public.contact_requests FOR DELETE TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
