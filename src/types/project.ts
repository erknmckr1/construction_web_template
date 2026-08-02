export type ProjectCategory = 'Tümü' | 'Konut' | 'Ticari' | 'İç Mimari & Taahhüt' | 'Kentsel Dönüşüm';

export type ProjectStatus = 'Tamamlandı' | 'Devam Ediyor' | 'Planlanan';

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
}

export interface ContactFormData {
  full_name: string;
  email: string;
  phone: string;
  service_type: string;
  message: string;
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
