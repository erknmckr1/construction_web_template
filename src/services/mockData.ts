import { Project, ServiceItem } from '../types/project';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Aura Residence & Suites',
    slug: 'aura-residence-suites',
    category: 'Konut',
    location: 'Karaköy, İstanbul',
    year: '2025',
    area: '45.000 m²',
    status: 'Tamamlandı',
    description: 'İstanbul Boğazı manzaralı, akıllı ev otomasyonuna sahip 34 katlı ultra lüks konut kulesi.',
    long_description: 'Aura Residence, sürdürülebilir yeşil bina mimarisi (LEED Gold sertifikalı) ile İstanbul siluetine modern bir dokunuş kazandırmaktadır. İç mekanda doğal mermer, özel bronz kaplamalar ve akustik cam giydirme cephe kullanılmıştır.',
    cover_image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    client: 'Aura Gayrimenkul A.Ş.',
    architect: 'Studio Architectural Design'
  },
  {
    id: '2',
    title: 'Grand Pera Palas Restorasyonu',
    slug: 'grand-pera-palas-restorasyon',
    category: 'İç Mimari & Taahhüt',
    location: 'Beyoğlu, İstanbul',
    year: '2024',
    area: '12.500 m²',
    status: 'Tamamlandı',
    description: 'Tarihi 19. yüzyıl tescilli yapısının özgün mimarisini koruyarak yapılan anahtar teslim restorasyon.',
    long_description: 'Tarihi eser tescilli yapıda aslına uygun taş konsolidasyonu, ahşap karkas güçlendirme ve modern otel otomasyon entegrasyonu başarıyla tamamlanmıştır.',
    cover_image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    client: 'Kültür Varlıkları Vakfı',
    architect: 'Restorasyon Mimarlık İnisiyatifi'
  },
  {
    id: '3',
    title: 'Vadi Kentsel Dönüşüm Evleri',
    slug: 'vadi-kentsel-donusum',
    category: 'Kentsel Dönüşüm',
    location: 'Kadıköy, İstanbul',
    year: '2026',
    area: '65.000 m²',
    status: 'Devam Ediyor',
    description: 'Depreme dayanıklı radye jenerel temel ve fore kazık sistemli 480 dairelik güvenli yaşam alanı.',
    long_description: 'Eski yapı stokunun yıkılarak C40 beton sınıfı, sismik izolatörler ve çevre dostu peyzaj mimarisiyle yeniden inşa edildiği dönüştürücü proje.',
    cover_image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    client: 'Vadi Konut Yapı Kooperatifi',
    architect: 'Urban Concept Design'
  },
  {
    id: '4',
    title: 'Nispetiye Lüks Daire Dekorasyonu',
    slug: 'nispetiye-daire-dekorasyon',
    category: 'İç Mimari & Taahhüt',
    location: 'Etiler, İstanbul',
    year: '2025',
    area: '380 m²',
    status: 'Tamamlandı',
    description: 'Özel imalat mobilya, doğal mermer ve akıllı aydınlatma entegrasyonlu anahtar teslim tadilat.',
    long_description: 'Mekansal akışın yeniden kurgulandığı, ithal ahşap ve pirinç detayların tercih edildiği konsept dekorasyon uygulaması.',
    cover_image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: false,
    client: 'Özel Müşteri',
    architect: 'VERTEX Interior Studio'
  },
  {
    id: '5',
    title: 'Horizon Waterfront Villaları',
    slug: 'horizon-waterfront-villalari',
    category: 'Konut',
    location: 'Bodrum, Muğla',
    year: '2025',
    area: '18.000 m²',
    status: 'Tamamlandı',
    description: 'Özel marinaya sahip, panoramik deniz manzaralı 12 adet müstakil lüks akıllı villa.',
    long_description: 'Taş ve brüt beton mimarisinin Ege estetiği ile buluştuğu Horizon Villaları; güneş enerjisi panelleri ve sonsuzluk havuzlarına sahiptir.',
    cover_image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    featured: true,
    client: 'Aegean Development',
    architect: 'Bodrum Design Studio'
  }
];

export const MOCK_SERVICES: ServiceItem[] = [
  {
    id: 'kentsel-donusum',
    title: 'Kentsel Dönüşüm',
    shortDesc: 'Eski ve riskli yapı stokunun deprem yönetmeliğine uygun, sismik izolatörlü modern binalara dönüştürülmesi.',
    fullDesc: 'Riskli yapı tespiti, hak sahipleriyle uzlaşma yönetimi, ruhsatlandırma, mimari proje geliştirme ve yüksek güvenlikli bina inşası.',
    iconName: 'ShieldCheck',
    features: ['Deprem Dayanımı & Sismik Güvenlik', 'Hak Sahipliği & Süreç Yönetimi', 'C40/C50 Yüksek Dayanımlı Beton', 'Enerji Verimli Yeşil Binalar'],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'tadilat-dekorasyon',
    title: 'Tadilat & Dekorasyon',
    shortDesc: 'Konut, ofis ve ticari mekanlar için anahtar teslim iç mimari uygulama ve özel imalat çözümleri.',
    fullDesc: 'Mekan alanlarının yeniden kurgulanması, elektrik-mekanik altyapı yenileme, doğal mermer ve ahşap imalatı ile konsept iç dekorasyon.',
    iconName: 'Compass',
    features: ['3D İç Mimari Görselleştirme', 'Özel İmalat Mobilya & Fit-Out', 'Akustik & Aydınlatma Tasarımı', 'Anahtar Teslim İnce Yapı'],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'restorasyon',
    title: 'Restorasyon',
    shortDesc: 'Tarihi tescilli yapıların aslına uygun malzeme ve yöntemlerle geleceğe aktarılması.',
    fullDesc: 'Tarihi eser tescilli konak, yalı ve yapılarda taş konsolidasyonu, ahşap karkas güçlendirme ve modern otomasyon entegrasyonu.',
    iconName: 'Building2',
    features: ['Tarihi Eser Konsolidasyonu', 'Aslına Uygun Taş & Ahşap İşçiliği', 'Anıtlar Kurulu Onaylı Proje', 'Statik Güçlendirme'],
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'konut-projeleri',
    title: 'Konut Projeleri',
    shortDesc: 'Lüks konut kuleleri, villa siteleri ve akıllı ev otomasyonuna sahip konsept yaşam alanları.',
    fullDesc: 'Arsa seçiminden teslim sonrasına kadar yüksek yaşam kalitesi sunan konsept konut ve rezidans projelerinin inşası.',
    iconName: 'TrendingUp',
    features: ['Lüks Rezidans & Villa Siteleri', 'Akıllı Ev Otomasyonu', 'Peyzaj & Sosyal Donatı Tasarımı', 'Sürdürülebilir Yeşil Mimari'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
  }
];
