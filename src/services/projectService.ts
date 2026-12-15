import { supabase, isSupabaseConfigured } from '../lib/supabase/client';
import { MOCK_PROJECTS } from './mockData';
import {
  Project,
  ProjectCategory,
  ContactFormData,
  ContactRequest,
  ContactRequestStatus,
  BeforeAfterItem,
  HeroSlide,
  AuditLog,
} from '../types/project';

type BeforeAfterRow = Omit<BeforeAfterItem, 'beforeImage' | 'afterImage'> & {
  before_image?: string;
  after_image?: string;
  beforeImage?: string;
  afterImage?: string;
};

const DEFAULT_BEFORE_AFTER: BeforeAfterItem[] = [
  {
    id: '1',
    title: 'Kentsel Dönüşüm Projesi',
    subtitle: '1998 Yapımı Riskli Yapı → 2025 Sismik İzolatörlü Şahinlife Binası',
    location: 'Kadıköy, İstanbul',
    badge: 'Deprem Dayanımlı C50 Beton',
    beforeImage: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '2',
    title: 'Daire & İç Dekorasyon',
    subtitle: 'Eski Mutfak & Salon → Lüks İç Mimari & Özel Mobilya İmalatı',
    location: 'Etiler, İstanbul',
    badge: 'Özel İmalat Fit-Out',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: '3',
    title: 'Tarihi Eser Restorasyonu',
    subtitle: 'Tescilli Yapı Hasarlı Hali → Aslına Uygun Taş & Ahşap Konsolidasyonu',
    location: 'Beyoğlu, İstanbul',
    badge: 'Anıtlar Kurulu Onaylı',
    beforeImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=150&q=80',
  },
];

const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: '1',
    category: 'KENTSEL DÖNÜŞÜM',
    title: 'DEPREME DAYANIKLI VE GELECEĞE DEĞER KATAN YAPILAR',
    description:
      'Riskli binalarınızı sismik izolasyonlu, C40/C50 beton mukavemetli ve modern mimariye sahip güvenli yaşam alanlarına dönüştürüyoruz.',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=80',
    link: '/hizmetler#kentsel-donusum',
  },
  {
    id: '2',
    category: 'TADİLAT & DEKORASYON',
    title: 'ESTETİK İÇ MİMARİ VE ANAHTAR TESLİM UYGULAMALAR',
    description:
      'Konut, villa ve ticari mekanlarda fonksiyonel alan kurgusu, özel imalat mobilyalar ve yüksek işçilik kalitesi.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80',
    link: '/hizmetler#tadilat-dekorasyon',
  },
  {
    id: '3',
    category: 'RESTORASYON',
    title: 'TARİHİ ESER VE TESCİLLİ YAPILARIN ASLINA UYGUN RESTORASYONU',
    description:
      'Tarihi tescilli yapıların uzman restorasyon teknikleriyle taş ve ahşap konsolidasyonu ve aslına uygun yenilenmesi.',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=2000&q=80',
    link: '/hizmetler#restorasyon',
  },
  {
    id: '4',
    category: 'KONUT PROJELERİ',
    title: 'PRESTİJLİ REZİDANS VE LÜKS YAŞAM ALANLARI',
    description:
      'Akıllı ev otomasyonuna ve geniş peyzaj alanlarına sahip 50+ aileye teslim ettiğimiz güvenli konutlar.',
    image:
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2000&q=80',
    link: '/hizmetler#konut-projeleri',
  },
];

// Helper to upload image file to Supabase Storage bucket 'project-images'
export async function uploadImageToSupabase(file: File): Promise<{ success: boolean; url: string }> {
  if (isSupabaseConfigured && supabase) {
    try {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        throw new Error('Yalnızca JPG, PNG veya WebP görseller yüklenebilir.');
      }
      if (file.size > 10 * 1024 * 1024) {
        throw new Error('Görsel boyutu 10 MB sınırını aşamaz.');
      }

      const optimizedFile = await optimizeImageForUpload(file);
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}.webp`;
      const filePath = `uploads/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(filePath, optimizedFile, { cacheControl: '3600', upsert: true, contentType: 'image/webp' });

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicUrlData } = supabase.storage
        .from('project-images')
        .getPublicUrl(filePath);

      return { success: true, url: publicUrlData.publicUrl };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Yükleme hatası';
      console.error('Supabase Storage upload error:', msg);
      return { success: false, url: '' };
    }
  }

  // Fallback to local Object URL for demo
  const mockUrl = URL.createObjectURL(file);
  return { success: true, url: mockUrl };
}

async function optimizeImageForUpload(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const maxDimension = 2400;
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Görsel işlenemedi.');
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.84));
  if (!blob) throw new Error('WebP dönüşümü başarısız oldu.');
  return new File([blob], `${file.name.replace(/\.[^.]+$/, '')}.webp`, { type: 'image/webp' });
}

export async function deleteImageFromSupabase(publicUrl: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase || !publicUrl.includes('/project-images/')) return;
  const encodedPath = publicUrl.split('/project-images/')[1]?.split('?')[0];
  if (!encodedPath) return;
  const { error } = await supabase.storage.from('project-images').remove([decodeURIComponent(encodedPath)]);
  if (error) throw error;
}

export async function getProjects(category: ProjectCategory = 'Tümü', includeUnpublished = false): Promise<Project[]> {
  let projects: Project[] = [];

  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (!includeUnpublished) query = query.eq('publication_status', 'published');
      if (category !== 'Tümü') {
        query = query.eq('category', category);
      }
      const { data, error } = await query;
      if (!error && data) {
        return data as Project[];
      }
    } catch (err) {
      console.warn('Supabase fetch error, falling back:', err);
    }
  }

  // Fallback to LocalStorage + Mock Data
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('sahinlife_custom_projects');
    if (saved) {
      try {
        const customProjects = JSON.parse(saved) as Project[];
        projects = [...customProjects, ...MOCK_PROJECTS];
      } catch {
        projects = MOCK_PROJECTS;
      }
    } else {
      projects = MOCK_PROJECTS;
    }
  } else {
    projects = MOCK_PROJECTS;
  }

  if (category === 'Tümü') {
    return projects;
  }
  return projects.filter((p) => p.category === category);
}

export async function addProject(project: Omit<Project, 'id' | 'created_at'>): Promise<{ success: boolean; error?: string }> {
  // Supabase generates id (UUID) and created_at automatically
  const payload = { ...project };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.from('projects').insert([payload]).select().single();
    if (error) {
      console.error('Supabase insert project error:', error);
      return { success: false, error: `${error.message}${error.hint ? ' | İpucu: ' + error.hint : ''}${error.details ? ' | Detay: ' + error.details : ''}` };
    }
    if (data) {
      return { success: true };
    }
  }

  // Fallback: Supabase not configured — save to localStorage
  const newProject: Project = {
    ...project,
    id: Date.now().toString(),
    created_at: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('sahinlife_custom_projects');
    const existing = saved ? JSON.parse(saved) : [];
    localStorage.setItem('sahinlife_custom_projects', JSON.stringify([newProject, ...existing]));
  }
  return { success: true };
}


export async function updateProject(id: string, project: Partial<Project>): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('projects').update(project).eq('id', id);
    } catch (err) {
      console.warn('Supabase update project error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('sahinlife_custom_projects');
    if (saved) {
      try {
        const existing = JSON.parse(saved) as Project[];
        const index = existing.findIndex((p) => p.id === id);
        if (index !== -1) {
          existing[index] = { ...existing[index], ...project };
          localStorage.setItem('sahinlife_custom_projects', JSON.stringify(existing));
          return true;
        }
      } catch (e) {
        console.warn('Failed to parse local projects:', e);
      }
    }
  }
  return true;
}

export async function deleteProject(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('projects').delete().eq('id', id);
    } catch (err) {
      console.warn('Supabase delete error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('sahinlife_custom_projects');
    if (saved) {
      const existing = JSON.parse(saved) as Project[];
      const updated = existing.filter((p) => p.id !== id);
      localStorage.setItem('sahinlife_custom_projects', JSON.stringify(updated));
    }
  }

  return true;
}

export async function getBeforeAfterItems(): Promise<BeforeAfterItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('before_after_items').select('*').order('created_at', { ascending: false });
      if (!error && data) {
        // Eğer veritabanından başarılı yanıt geldiyse (0 kayıt olsa bile) bunu dön, 
        // böylece mock (sahte) dataya düşmesin.
        return (data as BeforeAfterRow[]).map((d) => ({
          ...d,
          beforeImage: d.before_image || d.beforeImage,
          afterImage: d.after_image || d.afterImage
        })) as BeforeAfterItem[];
      }
    } catch (err) {
      console.warn('Supabase fetch before/after error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('sahinlife_before_after');
    if (saved) {
      try {
        return JSON.parse(saved) as BeforeAfterItem[];
      } catch {
        return DEFAULT_BEFORE_AFTER;
      }
    }
  }
  return DEFAULT_BEFORE_AFTER;
}

export async function addBeforeAfterItem(item: Omit<BeforeAfterItem, 'id'>): Promise<BeforeAfterItem> {
  // Map to DB columns
  const payload = {
    title: item.title,
    subtitle: item.subtitle,
    location: item.location,
    badge: item.badge,
    thumbnail: item.thumbnail,
    before_image: item.beforeImage,
    after_image: item.afterImage,
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('before_after_items').insert([payload]).select().single();
      if (error) {
        console.error('Supabase insert before/after error:', error.message, error.details, error.hint);
      }
      if (!error && data) {
        return {
          ...data,
          beforeImage: data.before_image,
          afterImage: data.after_image
        } as BeforeAfterItem;
      }
    } catch (err) {
      console.error('Supabase insert before/after exception:', err);
    }
  }

  // Fallback: save to localStorage
  const newItem: BeforeAfterItem = { ...item, id: Date.now().toString() };
  if (typeof window !== 'undefined') {
    const current = await getBeforeAfterItems();
    const updated = [newItem, ...current];
    localStorage.setItem('sahinlife_before_after', JSON.stringify(updated));
  }

  return newItem;
}

export async function updateBeforeAfterItem(id: string, item: Partial<BeforeAfterItem>): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      const payload: Record<string, unknown> = { ...item };
      if (payload.beforeImage !== undefined) {
        payload.before_image = payload.beforeImage;
        delete payload.beforeImage;
      }
      if (payload.afterImage !== undefined) {
        payload.after_image = payload.afterImage;
        delete payload.afterImage;
      }
      await supabase.from('before_after_items').update(payload).eq('id', id);
    } catch (err) {
      console.warn('Supabase update before/after error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const current = await getBeforeAfterItems();
    const index = current.findIndex((i) => i.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...item };
      localStorage.setItem('sahinlife_before_after', JSON.stringify(current));
    }
  }
  return true;
}

export async function deleteBeforeAfterItem(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('before_after_items').delete().eq('id', id);
    } catch (err) {
      console.warn('Supabase delete before/after error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const current = await getBeforeAfterItems();
    const updated = current.filter((item) => item.id !== id);
    localStorage.setItem('sahinlife_before_after', JSON.stringify(updated));
  }
  return true;
}

// Hero Slider Functions
export async function getHeroSlides(includeUnpublished = false): Promise<HeroSlide[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase.from('hero_slides').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true });
      if (!includeUnpublished) query = query.eq('publication_status', 'published');
      const { data, error } = await query;
      if (!error && data) {
        return data as HeroSlide[];
      }
    } catch (err) {
      console.warn('Supabase fetch hero slides error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('sahinlife_hero_slides');
    if (saved) {
      try {
        return JSON.parse(saved) as HeroSlide[];
      } catch {
        return DEFAULT_HERO_SLIDES;
      }
    }
  }
  return DEFAULT_HERO_SLIDES;
}

export async function addHeroSlide(slide: Omit<HeroSlide, 'id'>): Promise<HeroSlide> {
  // Supabase generates id automatically
  const payload = { ...slide };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('hero_slides').insert([payload]).select().single();
      if (error) {
        console.error('Supabase insert hero slide error:', error.message, error.details, error.hint);
      }
      if (!error && data) {
        return data as HeroSlide;
      }
    } catch (err) {
      console.error('Supabase insert hero slide exception:', err);
    }
  }

  // Fallback: save to localStorage
  const newSlide: HeroSlide = { ...slide, id: Date.now().toString() };
  if (typeof window !== 'undefined') {
    const current = await getHeroSlides(true);
    const updated = [...current, newSlide];
    localStorage.setItem('sahinlife_hero_slides', JSON.stringify(updated));
  }

  return newSlide;
}

export async function updateHeroSlide(id: string, slide: Partial<HeroSlide>): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('hero_slides').update(slide).eq('id', id);
    } catch (err) {
      console.warn('Supabase update hero slide error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const current = await getHeroSlides(true);
    const index = current.findIndex((s) => s.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...slide };
      localStorage.setItem('sahinlife_hero_slides', JSON.stringify(current));
    }
  }
  return true;
}

export async function deleteHeroSlide(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('hero_slides').delete().eq('id', id);
    } catch (err) {
      console.warn('Supabase delete hero slide error:', err);
    }
  }

  if (typeof window !== 'undefined') {
    const current = await getHeroSlides(true);
    const updated = current.filter((item) => item.id !== id);
    localStorage.setItem('sahinlife_hero_slides', JSON.stringify(updated));
  }
  return true;
}

export async function reorderHeroSlides(slides: HeroSlide[]): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const client = supabase;
  const updates = slides.map((slide, index) =>
    client.from('hero_slides').update({ sort_order: index }).eq('id', slide.id)
  );
  const results = await Promise.all(updates);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw failed.error;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects('Tümü');
  return projects.find((p) => p.slug === slug) || null;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects('Tümü');
  return projects.filter((p) => p.featured);
}

export async function submitContactForm(formData: ContactFormData): Promise<{ success: boolean; message: string }> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from('contact_requests').insert([
        {
          full_name: formData.full_name,
          email: formData.email,
          phone: formData.phone,
          service_type: formData.service_type,
          message: formData.message,
        },
      ]);
      if (error) throw error;
      void fetch('/api/contact-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      }).catch((notificationError) => console.warn('E-posta bildirimi gönderilemedi:', notificationError));
      return { success: true, message: 'Talebiniz Supabase veritabanına kaydedildi!' };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Bilinmeyen bir hata';
      return { success: false, message: `Gönderim hatası: ${errorMessage}` };
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 600));
  return {
    success: true,
    message: 'Talebiniz alındı! (Demo modunda kaydedildi.)',
  };
}

export async function getContactRequests(): Promise<ContactRequest[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  const { data, error } = await supabase
    .from('contact_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error?.code === '42P01') return [];
  if (error) throw error;
  return (data || []) as ContactRequest[];
}

export async function updateContactRequestStatus(
  id: string,
  status: ContactRequestStatus
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase bağlantısı yapılandırılmamış.');
  }

  const { error } = await supabase.from('contact_requests').update({ status }).eq('id', id);
  if (error) throw error;
}

export async function updateContactRequest(
  id: string,
  changes: Partial<Pick<ContactRequest, 'status' | 'admin_note' | 'archived_at' | 'is_read'>>
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase bağlantısı yapılandırılmamış.');
  const { error } = await supabase.from('contact_requests').update(changes).eq('id', id);
  if (error) throw error;
}

export async function deleteContactRequest(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase bağlantısı yapılandırılmamış.');
  const { error } = await supabase.from('contact_requests').delete().eq('id', id);
  if (error) throw error;
}

export async function getAuditLogs(limit = 200): Promise<AuditLog[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('admin_audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error?.code === '42P01') return [];
  if (error) throw error;
  return (data || []) as AuditLog[];
}
