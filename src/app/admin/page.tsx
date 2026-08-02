'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderPlus,
  PlusCircle,
  Trash2,
  Lock,
  LogOut,
  Building,
  Upload,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  AlertCircle,
  Database,
  Image as ImageIcon,
  Sliders,
} from 'lucide-react';
import { Project, BeforeAfterItem, HeroSlide, ProjectCategory, ProjectStatus } from '../../types/project';
import {
  getProjects,
  addProject,
  deleteProject,
  getBeforeAfterItems,
  addBeforeAfterItem,
  deleteBeforeAfterItem,
  getHeroSlides,
  addHeroSlide,
  deleteHeroSlide,
  uploadImageToSupabase,
} from '../../services/projectService';
import { supabase, isSupabaseConfigured } from '../../lib/supabase/client';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'projects' | 'before-after' | 'hero'>('projects');

  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [beforeAfterItems, setBeforeAfterItems] = useState<BeforeAfterItem[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal states
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const [isAddBeforeAfterModalOpen, setIsAddBeforeAfterModalOpen] = useState(false);
  const [isAddHeroModalOpen, setIsAddHeroModalOpen] = useState(false);

  // New Project Form
  const [projectForm, setProjectForm] = useState({
    title: '',
    slug: '',
    category: 'Kentsel Dönüşüm' as Exclude<ProjectCategory, 'Tümü'>,
    location: '',
    year: '2025',
    area: '',
    status: 'Tamamlandı' as ProjectStatus,
    description: '',
    cover_image: '',
    gallery: [] as string[],
    featured: true,
    client: 'Şahinlife Gayrimenkul',
    architect: 'Şahinlife Mimarlık',
  });

  // New Before/After Form
  const [beforeAfterForm, setBeforeAfterForm] = useState({
    title: '',
    subtitle: '',
    location: '',
    badge: 'Sismik İzolatörlü',
    beforeImage: '',
    afterImage: '',
    thumbnail: '',
  });

  // New Hero Slide Form
  const [heroForm, setHeroForm] = useState({
    category: 'KENTSEL DÖNÜŞÜM',
    title: '',
    description: '',
    image: '',
    link: '/hizmetler#kentsel-donusum',
  });

  // Auto-fill slug from title
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const generatedSlug = val
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    setProjectForm((prev) => ({
      ...prev,
      title: val,
      slug: generatedSlug,
    }));
  };

  useEffect(() => {
    async function checkAuth() {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          setIsAuthenticated(true);
          return;
        }
      }

      const authSaved = localStorage.getItem('sahinlife_admin_authed');
      if (authSaved === 'true') {
        setIsAuthenticated(true);
      }
    }

    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  async function loadAllData() {
    setIsLoading(true);
    const pData = await getProjects('Tümü');
    const baData = await getBeforeAfterItems();
    const hData = await getHeroSlides();
    setProjects(pData);
    setBeforeAfterItems(baData);
    setHeroSlides(hData);
    setIsLoading(false);
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Real Supabase Auth Login with Demo Fallback
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.signInWithPassword({
          email: emailInput,
          password: passwordInput,
        });

        if (error) {
          setAuthError(`Supabase Giriş Hatası: ${error.message}`);
          return;
        }

        setIsAuthenticated(true);
        return;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Giriş hatası';
        setAuthError(msg);
        return;
      }
    }

    if (passwordInput === 'admin123' || passwordInput === '123456') {
      setIsAuthenticated(true);
      localStorage.setItem('sahinlife_admin_authed', 'true');
      setAuthError(null);
    } else {
      setAuthError('Hatalı şifre! (Demo şifre: admin123)');
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setIsAuthenticated(false);
    localStorage.removeItem('sahinlife_admin_authed');
  };

  // Single Image File Upload Helper
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (url: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const res = await uploadImageToSupabase(file);
    setIsUploading(false);

    if (res.success && res.url) {
      onSuccess(res.url);
      showToast('Görsel başarıyla yüklendi!');
    } else {
      alert('Görsel yüklenirken bir hata oluştu.');
    }
  };

  // Multi-Gallery File Upload Helper
  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const res = await uploadImageToSupabase(files[i]);
      if (res.success && res.url) {
        uploadedUrls.push(res.url);
      }
    }

    setIsUploading(false);
    if (uploadedUrls.length > 0) {
      setProjectForm((prev) => ({
        ...prev,
        gallery: [...prev.gallery, ...uploadedUrls],
      }));
      showToast(`${uploadedUrls.length} galeri fotoğrafı yüklendi!`);
    }
  };

  // Add Project Submit
  const handleAddProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.cover_image) {
      alert('Lütfen proje başlığı ve kapak görselini doldurun.');
      return;
    }

    const finalGallery = projectForm.gallery.length > 0 ? projectForm.gallery : [projectForm.cover_image];

    await addProject({
      ...projectForm,
      gallery: finalGallery,
    });

    setIsAddProjectModalOpen(false);
    setProjectForm({
      title: '',
      slug: '',
      category: 'Kentsel Dönüşüm',
      location: '',
      year: '2025',
      area: '',
      status: 'Tamamlandı',
      description: '',
      cover_image: '',
      gallery: [],
      featured: true,
      client: 'Şahinlife Gayrimenkul',
      architect: 'Şahinlife Mimarlık',
    });
    showToast('Yeni proje ve galerisi başarıyla eklendi!');
    loadAllData();
  };

  // Delete Project
  const handleDeleteProject = async (id: string, title: string) => {
    if (confirm(`"${title}" projesini silmek istediğinize emin misiniz?`)) {
      await deleteProject(id);
      showToast('Proje başarıyla silindi.');
      loadAllData();
    }
  };

  // Add Before/After Submit
  const handleAddBeforeAfterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!beforeAfterForm.title || !beforeAfterForm.beforeImage || !beforeAfterForm.afterImage) {
      alert('Lütfen başlık, Önce Görseli ve Sonra Görselini doldurun.');
      return;
    }

    await addBeforeAfterItem({
      ...beforeAfterForm,
      thumbnail: beforeAfterForm.thumbnail || beforeAfterForm.afterImage,
    });

    setIsAddBeforeAfterModalOpen(false);
    setBeforeAfterForm({
      title: '',
      subtitle: '',
      location: '',
      badge: 'Sismik İzolatörlü',
      beforeImage: '',
      afterImage: '',
      thumbnail: '',
    });
    showToast('Yeni Önce & Sonra dönüşüm kaydı eklendi!');
    loadAllData();
  };

  // Delete Before/After Item
  const handleDeleteBeforeAfter = async (id: string, title: string) => {
    if (confirm(`"${title}" Önce & Sonra kaydını silmek istediğinize emin misiniz?`)) {
      await deleteBeforeAfterItem(id);
      showToast('Önce & Sonra kaydı silindi.');
      loadAllData();
    }
  };

  // Add Hero Slide Submit
  const handleAddHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.title || !heroForm.image) {
      alert('Lütfen başlık ve slider arka plan fotoğrafını doldurun.');
      return;
    }

    await addHeroSlide(heroForm);

    setIsAddHeroModalOpen(false);
    setHeroForm({
      category: 'KENTSEL DÖNÜŞÜM',
      title: '',
      description: '',
      image: '',
      link: '/hizmetler#kentsel-donusum',
    });
    showToast('Yeni Hero Slayt başarıyla eklendi!');
    loadAllData();
  };

  // Delete Hero Slide
  const handleDeleteHeroSlide = async (id: string, title: string) => {
    if (confirm(`"${title}" slaytını silmek istediğinize emin misiniz?`)) {
      await deleteHeroSlide(id);
      showToast('Hero slayt silindi.');
      loadAllData();
    }
  };

  // 1. Password Protection & Supabase Auth Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-slate-950 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl space-y-6"
        >
          {/* Connection Status Badge */}
          <div className="flex items-center justify-center">
            {isSupabaseConfigured ? (
              <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-[11px] font-bold flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                <span>Supabase Canlı DB Aktif</span>
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-amber-950 border border-amber-500/40 text-amber-400 text-[11px] font-bold flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" />
                <span>Demo Modu (Şifre: admin123)</span>
              </span>
            )}
          </div>

          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-white">Yönetici Paneli Girişi</h1>
            <p className="text-xs text-slate-400">
              {isSupabaseConfigured
                ? 'Supabase Authentication veritabanınızda oluşturduğunuz yetkili e-posta ve şifrenizi girin.'
                : 'Şahinlife Yönetim Paneline erişmek için giriş yapın.'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">E-Posta Adresi</label>
              <input
                type="email"
                required={isSupabaseConfigured}
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@sahinlifeinsaat.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">Şifre</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-red-950 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs tracking-wider uppercase transition-colors cursor-pointer"
            >
              GİRİŞ YAP
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // 2. Main Admin Dashboard
  return (
    <div className="min-h-screen pt-28 pb-20 bg-slate-950 text-slate-100">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-6 z-50 bg-emerald-950 border border-emerald-500/40 text-emerald-300 px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-bold"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-8">
        
        {/* Top Header & Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-900">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block">
              YÖNETİCİ KONTROL PANELİ
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">İçerik Yönetimi</h1>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Siteye Git</span>
            </a>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-xl bg-red-950/60 border border-red-500/30 text-red-400 hover:bg-red-900/60 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Çıkış</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs & Action Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>Projeler ({projects.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('before-after')}
              className={`px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === 'before-after'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Önce & Sonra ({beforeAfterItems.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('hero')}
              className={`px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === 'hero'
                  ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Hero Slider ({heroSlides.length})</span>
            </button>
          </div>

          {activeTab === 'projects' && (
            <button
              onClick={() => setIsAddProjectModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4.5 h-4.5" />
              <span>YENİ PROJE EKLE</span>
            </button>
          )}

          {activeTab === 'before-after' && (
            <button
              onClick={() => setIsAddBeforeAfterModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4.5 h-4.5" />
              <span>YENİ ÖNCE & SONRA EKLE</span>
            </button>
          )}

          {activeTab === 'hero' && (
            <button
              onClick={() => setIsAddHeroModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-colors cursor-pointer"
            >
              <Sliders className="w-4.5 h-4.5" />
              <span>YENİ HERO SLAYT EKLE</span>
            </button>
          )}

        </div>

        {/* Tab Content 1: Projects Table */}
        {activeTab === 'projects' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            {isLoading ? (
              <div className="p-12 text-center text-xs text-slate-400">Yükleniyor...</div>
            ) : projects.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Henüz eklenmiş proje bulunmuyor.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
                    <tr>
                      <th className="p-4 pl-6">Görsel</th>
                      <th className="p-4">Proje Adı</th>
                      <th className="p-4">Kategori</th>
                      <th className="p-4">Lokasyon</th>
                      <th className="p-4">Galeri Sayısı</th>
                      <th className="p-4">Durum</th>
                      <th className="p-4 pr-6 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {projects.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 pl-6">
                          <img
                            src={p.cover_image}
                            alt={p.title}
                            className="w-14 h-10 rounded-lg object-cover border border-slate-800"
                          />
                        </td>
                        <td className="p-4 font-bold text-white max-w-xs truncate">{p.title}</td>
                        <td className="p-4 text-amber-400 font-medium">{p.category}</td>
                        <td className="p-4 text-slate-300">{p.location}</td>
                        <td className="p-4 text-slate-300">
                          <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-[10px] font-bold">
                            📷 {p.gallery?.length || 1} Fotoğraf
                          </span>
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${
                              p.status === 'Tamamlandı'
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                                : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <button
                            onClick={() => handleDeleteProject(p.id, p.title)}
                            className="p-2 rounded-lg bg-red-950/60 border border-red-500/30 text-red-400 hover:bg-red-900 transition-colors cursor-pointer"
                            title="Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab Content 2: Before/After List Table */}
        {activeTab === 'before-after' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            {isLoading ? (
              <div className="p-12 text-center text-xs text-slate-400">Yükleniyor...</div>
            ) : beforeAfterItems.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Henüz Önce & Sonra kaydı bulunmuyor.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
                    <tr>
                      <th className="p-4 pl-6">Önce / Sonra Görselleri</th>
                      <th className="p-4">Proje Başlığı</th>
                      <th className="p-4">Açıklama / Alt Başlık</th>
                      <th className="p-4">Lokasyon</th>
                      <th className="p-4">Rozet</th>
                      <th className="p-4 pr-6 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {beforeAfterItems.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 pl-6">
                          <div className="flex items-center gap-2">
                            <img
                              src={item.beforeImage}
                              alt="Önce"
                              className="w-12 h-9 rounded-md object-cover border border-slate-800"
                              title="Önceki Hali"
                            />
                            <span className="text-slate-500 font-bold">→</span>
                            <img
                              src={item.afterImage}
                              alt="Sonra"
                              className="w-12 h-9 rounded-md object-cover border border-amber-500/40"
                              title="Sonraki Hali"
                            />
                          </div>
                        </td>
                        <td className="p-4 font-bold text-white">{item.title}</td>
                        <td className="p-4 text-slate-300 max-w-xs truncate">{item.subtitle}</td>
                        <td className="p-4 text-slate-400">{item.location}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                            {item.badge}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <button
                            onClick={() => handleDeleteBeforeAfter(item.id, item.title)}
                            className="p-2 rounded-lg bg-red-950/60 border border-red-500/30 text-red-400 hover:bg-red-900 transition-colors cursor-pointer"
                            title="Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab Content 3: Hero Slider List Table */}
        {activeTab === 'hero' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            {isLoading ? (
              <div className="p-12 text-center text-xs text-slate-400">Yükleniyor...</div>
            ) : heroSlides.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Henüz Hero slayt bulunmuyor.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
                    <tr>
                      <th className="p-4 pl-6">Arka Plan Görseli</th>
                      <th className="p-4">Kategori Rozeti</th>
                      <th className="p-4">Ana Başlık</th>
                      <th className="p-4">Açıklama</th>
                      <th className="p-4">Hedef Link</th>
                      <th className="p-4 pr-6 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {heroSlides.map((slide) => (
                      <tr key={slide.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 pl-6">
                          <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-16 h-10 rounded-lg object-cover border border-slate-800"
                          />
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                            {slide.category}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-white max-w-xs truncate">{slide.title}</td>
                        <td className="p-4 text-slate-300 max-w-xs truncate">{slide.description}</td>
                        <td className="p-4 text-slate-400 font-mono">{slide.link}</td>
                        <td className="p-4 pr-6 text-right">
                          <button
                            onClick={() => handleDeleteHeroSlide(slide.id, slide.title)}
                            className="p-2 rounded-lg bg-red-950/60 border border-red-500/30 text-red-400 hover:bg-red-900 transition-colors cursor-pointer"
                            title="Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Modal 1: Add New Project with Multi-Photo Gallery Support */}
      <AnimatePresence>
        {isAddProjectModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <FolderPlus className="w-5 h-5 text-amber-400" />
                  <span>Yeni Proje Ekle</span>
                </h3>
                <button
                  onClick={() => setIsAddProjectModalOpen(false)}
                  className="text-slate-400 hover:text-white font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddProjectSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Proje Adı *</label>
                    <input
                      type="text"
                      required
                      value={projectForm.title}
                      onChange={handleTitleChange}
                      placeholder="Örn: Bahçelievler Kentsel Dönüşüm Konutları"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Slug (URL)</label>
                    <input
                      type="text"
                      required
                      value={projectForm.slug}
                      onChange={(e) => setProjectForm((p) => ({ ...p, slug: e.target.value }))}
                      placeholder="bahcelievler-kentsel-donusum-konutlari"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Kategori *</label>
                    <select
                      value={projectForm.category}
                      onChange={(e) =>
                        setProjectForm((p) => ({
                          ...p,
                          category: e.target.value as Exclude<ProjectCategory, 'Tümü'>,
                        }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                    >
                      <option value="Kentsel Dönüşüm">Kentsel Dönüşüm</option>
                      <option value="Konut">Konut</option>
                      <option value="Ticari">Ticari</option>
                      <option value="İç Mimari & Taahhüt">İç Mimari & Taahhüt</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Lokasyon *</label>
                    <input
                      type="text"
                      required
                      value={projectForm.location}
                      onChange={(e) => setProjectForm((p) => ({ ...p, location: e.target.value }))}
                      placeholder="Bahçelievler, İstanbul"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Yapım Yılı</label>
                    <input
                      type="text"
                      value={projectForm.year}
                      onChange={(e) => setProjectForm((p) => ({ ...p, year: e.target.value }))}
                      placeholder="2025"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Main Cover Image */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Kapak Görseli (Ana Fotoğraf) *</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      required
                      value={projectForm.cover_image}
                      onChange={(e) => setProjectForm((p) => ({ ...p, cover_image: e.target.value }))}
                      placeholder="https://..."
                      className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500 font-mono"
                    />
                    <label className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold flex items-center justify-center gap-2 cursor-pointer shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>{isUploading ? 'Yükleniyor...' : 'Kapak Yükle'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, (url) => setProjectForm((p) => ({ ...p, cover_image: url })))}
                      />
                    </label>
                  </div>
                </div>

                {/* Multi-Photo Gallery Upload */}
                <div className="space-y-2 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white block">Proje Galeri Fotoğrafları (Çoklu Yükleme)</span>
                      <span className="text-[11px] text-slate-400">Proje detay sayfasında sergilenecek tüm fotoğraflar.</span>
                    </div>

                    <label className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 cursor-pointer shrink-0">
                      <ImageIcon className="w-4 h-4" />
                      <span>+ ÇOKLU FOTOĞRAF YÜKLE</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={handleGalleryUpload}
                      />
                    </label>
                  </div>

                  {projectForm.gallery.length > 0 && (
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-2">
                      {projectForm.gallery.map((gUrl, gIdx) => (
                        <div key={gIdx} className="relative group rounded-lg overflow-hidden border border-slate-800 aspect-square">
                          <img src={gUrl} alt={`Galeri ${gIdx}`} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() =>
                              setProjectForm((p) => ({
                                ...p,
                                gallery: p.gallery.filter((_, i) => i !== gIdx),
                              }))
                            }
                            className="absolute inset-0 bg-red-950/80 text-white font-bold text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Sil
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Kısa Açıklama *</label>
                  <textarea
                    rows={3}
                    required
                    value={projectForm.description}
                    onChange={(e) => setProjectForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Projenin mimari detayları ve sunduğu yaşam alanı hakkında bilgi..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsAddProjectModalOpen(false)}
                    className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white font-bold"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold"
                  >
                    PROJEYİ VE GALERİYİ KAYDET
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal 2: Add New Before/After Item */}
      <AnimatePresence>
        {isAddBeforeAfterModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>Yeni Önce & Sonra Dönüşüm Kaydı</span>
                </h3>
                <button
                  onClick={() => setIsAddBeforeAfterModalOpen(false)}
                  className="text-slate-400 hover:text-white font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddBeforeAfterSubmit} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Proje Başlığı *</label>
                  <input
                    type="text"
                    required
                    value={beforeAfterForm.title}
                    onChange={(e) => setBeforeAfterForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Örn: Kadıköy Kentsel Dönüşüm Projesi"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Açıklama / Alt Başlık *</label>
                  <input
                    type="text"
                    required
                    value={beforeAfterForm.subtitle}
                    onChange={(e) => setBeforeAfterForm((p) => ({ ...p, subtitle: e.target.value }))}
                    placeholder="Örn: 1998 Yapımı Riskli Yapı → 2025 Sismik İzolatörlü Şahinlife Binası"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Lokasyon *</label>
                    <input
                      type="text"
                      required
                      value={beforeAfterForm.location}
                      onChange={(e) => setBeforeAfterForm((p) => ({ ...p, location: e.target.value }))}
                      placeholder="Kadıköy, İstanbul"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Başarı Rozeti</label>
                    <input
                      type="text"
                      value={beforeAfterForm.badge}
                      onChange={(e) => setBeforeAfterForm((p) => ({ ...p, badge: e.target.value }))}
                      placeholder="Deprem Dayanımlı C50 Beton"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Önceki Hali Fotoğrafı (Dosya Yükle veya URL) *</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      required
                      value={beforeAfterForm.beforeImage}
                      onChange={(e) => setBeforeAfterForm((p) => ({ ...p, beforeImage: e.target.value }))}
                      placeholder="https://..."
                      className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500 font-mono"
                    />
                    <label className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold flex items-center justify-center gap-2 cursor-pointer shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>{isUploading ? 'Yükleniyor...' : 'Önce Görseli Yükle'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, (url) => setBeforeAfterForm((p) => ({ ...p, beforeImage: url })))}
                      />
                    </label>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Sonraki Hali Fotoğrafı (Dosya Yükle veya URL) *</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      required
                      value={beforeAfterForm.afterImage}
                      onChange={(e) => setBeforeAfterForm((p) => ({ ...p, afterImage: e.target.value }))}
                      placeholder="https://..."
                      className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500 font-mono"
                    />
                    <label className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold flex items-center justify-center gap-2 cursor-pointer shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>{isUploading ? 'Yükleniyor...' : 'Sonra Görseli Yükle'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, (url) => setBeforeAfterForm((p) => ({ ...p, afterImage: url, thumbnail: url })))}
                      />
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsAddBeforeAfterModalOpen(false)}
                    className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white font-bold"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold"
                  >
                    DÖNÜŞÜM KAYDINI EKLE
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal 3: Add New Hero Slide */}
      <AnimatePresence>
        {isAddHeroModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-amber-400" />
                  <span>Yeni Hero Slayt Ekle</span>
                </h3>
                <button
                  onClick={() => setIsAddHeroModalOpen(false)}
                  className="text-slate-400 hover:text-white font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddHeroSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Kategori Rozet Metni *</label>
                    <input
                      type="text"
                      required
                      value={heroForm.category}
                      onChange={(e) => setHeroForm((p) => ({ ...p, category: e.target.value }))}
                      placeholder="Örn: KENTSEL DÖNÜŞÜM"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500 uppercase"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-semibold block">Hedef Link *</label>
                    <input
                      type="text"
                      required
                      value={heroForm.link}
                      onChange={(e) => setHeroForm((p) => ({ ...p, link: e.target.value }))}
                      placeholder="/hizmetler#kentsel-donusum veya /projeler"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Slayt Ana Başlık *</label>
                  <input
                    type="text"
                    required
                    value={heroForm.title}
                    onChange={(e) => setHeroForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Örn: DEPREME DAYANIKLI VE GELECEĞE DEĞER KATAN YAPILAR"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500 uppercase font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Slayt Açıklama Metni *</label>
                  <textarea
                    rows={3}
                    required
                    value={heroForm.description}
                    onChange={(e) => setHeroForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Riskli binalarınızı sismik izolasyonlu ve modern mimariye sahip alanlara dönüştürüyoruz..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">Arka Plan Fotoğrafı (Dosya Yükle veya URL) *</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      required
                      value={heroForm.image}
                      onChange={(e) => setHeroForm((p) => ({ ...p, image: e.target.value }))}
                      placeholder="https://..."
                      className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-amber-500 font-mono"
                    />
                    <label className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold flex items-center justify-center gap-2 cursor-pointer shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>{isUploading ? 'Yükleniyor...' : 'Slayt Görseli Yükle'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e, (url) => setHeroForm((p) => ({ ...p, image: url })))}
                      />
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsAddHeroModalOpen(false)}
                    className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white font-bold"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold"
                  >
                    HERO SLAYTINI KAYDET
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
