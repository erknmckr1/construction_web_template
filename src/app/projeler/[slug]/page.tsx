import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import ProjectDetailClient from './ProjectDetailClient';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return {};

  const client = createClient(url, key);
  const { data: project } = await client
    .from('projects')
    .select('title, description, seo_title, seo_description, og_image, cover_image')
    .eq('slug', slug)
    .eq('publication_status', 'published')
    .maybeSingle();

  if (!project) return { title: 'Proje Bulunamadı | Şahinlife İnşaat' };
  const title = project.seo_title || `${project.title} | Şahinlife İnşaat`;
  const description = project.seo_description || project.description;
  const image = project.og_image || project.cover_image;

  return {
    title,
    description,
    openGraph: { title, description, images: image ? [{ url: image }] : [] },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : [] },
  };
}

export default function ProjectDetailPage() {
  return <ProjectDetailClient />;
}
