export type ProjectCategory =
  | 'Tümü'
  | 'Konut'
  | 'Ticari'
  | 'İç Mimari & Taahhüt'
  | 'Kentsel Dönüşüm'
  | 'Tadilat & Dekorasyon'
  | 'Restorasyon';

export type ProjectStatus = 'Tamamlandı' | 'Devam Ediyor' | 'Planlanan';
export type PublicationStatus = 'published' | 'draft' | 'archived';

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: Exclude<ProjectCategory, 'Tümü'>;
  location: string;
  year: string;
  area: string;
  status: ProjectStatus;
  description: string;
  long_description?: string;
  cover_image: string;
  gallery: string[];
  featured: boolean;
  client?: string;
  architect?: string;
  scope?: string;   // İş Kapsamı
  role?: string;    // Firma Rolü
  created_at?: string;
  publication_status?: PublicationStatus;
  seo_title?: string;
  seo_description?: string;
  og_image?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  badge: string;
  beforeImage: string;
  afterImage: string;
  thumbnail: string;
}

export interface HeroSlide {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  link: string;
  created_at?: string;
  sort_order?: number;
  publication_status?: PublicationStatus;
}

export interface ContactFormData {
  full_name: string;
  email: string;
  phone: string;
  service_type: string;
  message: string;
}

export type ContactRequestStatus = 'Yeni' | 'İnceleniyor' | 'Tamamlandı';

export interface ContactRequest extends ContactFormData {
  id: string;
  status: ContactRequestStatus;
  created_at: string;
  admin_note?: string;
  archived_at?: string | null;
  is_read?: boolean;
}

export interface AuditLog {
  id: number;
  actor_id?: string | null;
  actor_email?: string | null;
  action: 'INSERT' | 'UPDATE' | 'DELETE';
  table_name: string;
  record_id?: string | null;
  old_data?: Record<string, unknown> | null;
  new_data?: Record<string, unknown> | null;
  created_at: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  image: string;
}
