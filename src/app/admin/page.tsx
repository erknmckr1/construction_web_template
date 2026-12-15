'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { User } from '@supabase/supabase-js';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PlusCircle,
  Trash2,
  Lock,
  LogOut,
  Building,
  Upload,
  CheckCircle2,
  Layers,
  Sparkles,
  AlertCircle,
  Sliders,
  Pencil,
  LayoutDashboard,
  Inbox,
  Mail,
  Phone,
  Clock3,
  Eye,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  GripVertical,
  Archive,
  MessageCircle,
  Save,
  ChevronLeft,
  ChevronRight,
  History,
  Image as ImageIcon,
} from 'lucide-react';
import {
  Project,
  BeforeAfterItem,
  HeroSlide,
  ProjectCategory,
  ProjectStatus,
  ContactRequest,
  ContactRequestStatus,
  PublicationStatus,
  AuditLog,
} from '../../types/project';
import {
  getProjects,
  addProject,
  updateProject,
  deleteProject,
  getBeforeAfterItems,
  addBeforeAfterItem,
  updateBeforeAfterItem,
  deleteBeforeAfterItem,
  getHeroSlides,
  addHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
  uploadImageToSupabase,
  getContactRequests,
  updateContactRequestStatus,
  reorderHeroSlides,
  deleteImageFromSupabase,
  updateContactRequest,
  deleteContactRequest,
  getAuditLogs,
} from '../../services/projectService';
import { supabase, isSupabaseConfigured } from '../../lib/supabase/client';

const hasAdminRole = (user: User | null | undefined) => user?.app_metadata?.role === 'admin';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCategoryFilter, setProjectCategoryFilter] = useState<ProjectCategory>('Tümü');
  const [projectStatusFilter, setProjectStatusFilter] = useState<'Tümü' | ProjectStatus>('Tümü');
  const [projectPublicationFilter, setProjectPublicationFilter] = useState<'all' | PublicationStatus>('all');
  const [projectPage, setProjectPage] = useState(1);
  const [contactSearch, setContactSearch] = useState('');
  const [contactStatusFilter, setContactStatusFilter] = useState<'Tümü' | ContactRequestStatus>('Tümü');
  const [showArchivedContacts, setShowArchivedContacts] = useState(false);
  const [draggedHeroId, setDraggedHeroId] = useState<string | null>(null);
  const [draggedGalleryIndex, setDraggedGalleryIndex] = useState<number | null>(null);
  const [removedImageUrls, setRemovedImageUrls] = useState<string[]>([]);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'projects' | 'before-after' | 'hero' | 'contacts' | 'audit'>('dashboard');

  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [beforeAfterItems, setBeforeAfterItems] = useState<BeforeAfterItem[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [contactRequests, setContactRequests] = useState<ContactRequest[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [previewContent, setPreviewContent] = useState<{ type: 'project'; data: Project } | { type: 'hero'; data: HeroSlide } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);

  // Edit Mode states
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [editingBeforeAfterId, setEditingBeforeAfterId] = useState<string | null>(null);
  const [editingHeroId, setEditingHeroId] = useState<string | null>(null);

  // Modal states
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);
  const [isAddBeforeAfterModalOpen, setIsAddBeforeAfterModalOpen] = useState(false);
  const [isAddHeroModalOpen, setIsAddHeroModalOpen] = useState(false);

  // New/Edit Project Form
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
    client: '',
    architect: '',
    scope: '',
    role: '',
    long_description: '',
    publication_status: 'published' as PublicationStatus,
    seo_title: '',
    seo_description: '',
    og_image: '',
  });

  // New/Edit Before/After Form
  const [beforeAfterForm, setBeforeAfterForm] = useState({
    title: '',
    subtitle: '',
    location: '',
    badge: 'Sismik İzolatörlü',
    beforeImage: '',
    afterImage: '',
    thumbnail: '',
  });

  // New/Edit Hero Slide Form
  const [heroForm, setHeroForm] = useState({
    category: 'KENTSEL DÖNÜŞÜM',
    title: '',
    description: '',
    image: '',
    link: '/hizmetler#kentsel-donusum',
    publication_status: 'published' as PublicationStatus,
    sort_order: 0,
  });

  const filteredProjects = useMemo(() => {
    const needle = projectSearch.trim().toLocaleLowerCase('tr-TR');
    return projects.filter((project) => {
      const matchesSearch = !needle || [project.title, project.location, project.year]
        .some((value) => value?.toLocaleLowerCase('tr-TR').includes(needle));
      const matchesCategory = projectCategoryFilter === 'Tümü' || project.category === projectCategoryFilter;
      const matchesStatus = projectStatusFilter === 'Tümü' || project.status === projectStatusFilter;
      const matchesPublication = projectPublicationFilter === 'all' || (project.publication_status || 'published') === projectPublicationFilter;
      return matchesSearch && matchesCategory && matchesStatus && matchesPublication;
    });
  }, [projects, projectSearch, projectCategoryFilter, projectStatusFilter, projectPublicationFilter]);

  const projectsPerPage = 8;
  const projectPageCount = Math.max(1, Math.ceil(filteredProjects.length / projectsPerPage));
  const paginatedProjects = filteredProjects.slice((projectPage - 1) * projectsPerPage, projectPage * projectsPerPage);

  const filteredContacts = useMemo(() => {
    const needle = contactSearch.trim().toLocaleLowerCase('tr-TR');
    return contactRequests.filter((request) => {
      const matchesSearch = !needle || [request.full_name, request.email, request.phone, request.service_type, request.message]
        .some((value) => value?.toLocaleLowerCase('tr-TR').includes(needle));
      const matchesStatus = contactStatusFilter === 'Tümü' || request.status === contactStatusFilter;
      const matchesArchive = showArchivedContacts ? Boolean(request.archived_at) : !request.archived_at;
      return matchesSearch && matchesStatus && matchesArchive;
    });
  }, [contactRequests, contactSearch, contactStatusFilter, showArchivedContacts]);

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
      slug: editingProjectId ? prev.slug : generatedSlug,
    }));
  };

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  // Check Supabase Auth Session
  useEffect(() => {
    const checkSession = async () => {
      if (!isSupabaseConfigured || !supabase) {
        setAuthError('Supabase bağlantısı yapılandırılmamış. .env.local dosyasını kontrol edin.');
        setIsCheckingAuth(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      const isAdmin = hasAdminRole(data.session?.user);
      setIsAuthenticated(isAdmin);
      if (data.session?.user && !isAdmin) {
        await supabase.auth.signOut();
        setAuthError('Bu hesabın yönetici yetkisi bulunmuyor.');
      }
      setIsCheckingAuth(false);
    };

    checkSession();

    if (isSupabaseConfigured && supabase) {
      const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
        setIsAuthenticated(hasAdminRole(session?.user));
        if (event === 'SIGNED_OUT') setActiveTab('dashboard');
      });

      return () => {
        authListener.subscription.unsubscribe();
      };
    }
  }, []);

  // Fetch Data Function
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [pData, baData, heroData, contactData, auditData] = await Promise.all([
        getProjects('Tümü', true),
        getBeforeAfterItems(),
        getHeroSlides(true),
        getContactRequests(),
        getAuditLogs(),
      ]);
      setProjects(pData);
      setBeforeAfterItems(baData);
      setHeroSlides(heroData);
      setContactRequests(contactData);
      setAuditLogs(auditData);
    } catch (error) {
      console.error('Admin verileri yüklenemedi:', error);
      showToast('Bazı yönetim verileri yüklenemedi. Yetkileri kontrol edin.');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (isAuthenticated) {
      const timer = window.setTimeout(() => void loadData(), 0);
      return () => window.clearTimeout(timer);
    }
  }, [isAuthenticated, loadData]);

  // Clean Login Handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSubmittingAuth(true);

    const cleanEmail = emailInput.trim();
    const cleanPassword = passwordInput.trim();

    if (!cleanEmail || !cleanPassword) {
      setAuthError('Lütfen e-posta adresi ve şifrenizi giriniz.');
      setIsSubmittingAuth(false);
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setAuthError('Supabase bağlantısı yapılandırılmamış.');
      setIsSubmittingAuth(false);
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: cleanPassword,
    });

    if (error || !data.session) {
      setAuthError('E-posta veya şifre hatalı. Yalnızca kayıtlı yöneticiler giriş yapabilir.');
      setIsSubmittingAuth(false);
      return;
    }

    if (!hasAdminRole(data.user)) {
      await supabase.auth.signOut();
      setAuthError('Bu hesabın yönetici yetkisi bulunmuyor.');
      setIsSubmittingAuth(false);
      return;
    }

    setIsAuthenticated(true);
    showToast('Yönetici paneline başarıyla giriş yapıldı!');
    setIsSubmittingAuth(false);
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setIsAuthenticated(false);
  };

  const handleContactStatusChange = async (id: string, status: ContactRequestStatus) => {
    try {
      await updateContactRequestStatus(id, status);
      setContactRequests((current) =>
        current.map((request) => (request.id === id ? { ...request, status } : request))
      );
      showToast('Talep durumu güncellendi.');
    } catch (error) {
      console.error('Talep durumu güncellenemedi:', error);
      showToast('Talep durumu güncellenemedi.');
    }
  };

  const patchContact = async (
    id: string,
    changes: Partial<Pick<ContactRequest, 'admin_note' | 'archived_at' | 'is_read'>>,
    successMessage: string
  ) => {
    try {
      await updateContactRequest(id, changes);
      setContactRequests((current) => current.map((request) => request.id === id ? { ...request, ...changes } : request));
      showToast(successMessage);
    } catch (error) {
      console.error(error);
      showToast('Talep güncellenemedi.');
    }
  };

  const handleDeleteContact = async (request: ContactRequest) => {
    if (!confirm(`${request.full_name} tarafından gönderilen talep kalıcı olarak silinsin mi?`)) return;
    try {
      await deleteContactRequest(request.id);
      setContactRequests((current) => current.filter((item) => item.id !== request.id));
      showToast('Talep silindi.');
    } catch (error) {
      console.error(error);
      showToast('Talep silinemedi.');
    }
  };

  // Project Open for Add vs Edit
  const openNewProjectModal = () => {
    setEditingProjectId(null);
    setModalError(null);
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
      client: '',
      architect: '',
      scope: '',
      role: '',
      long_description: '',
      publication_status: 'published',
      seo_title: '',
      seo_description: '',
      og_image: '',
    });
    setRemovedImageUrls([]);
    setIsAddProjectModalOpen(true);
  };

  const openEditProjectModal = (p: Project) => {
    setEditingProjectId(p.id);
    setModalError(null);
    setProjectForm({
      title: p.title,
      slug: p.slug,
      category: p.category as Exclude<ProjectCategory, 'Tümü'>,
      location: p.location,
      year: p.year,
      area: p.area,
      status: p.status,
      description: p.description,
      cover_image: p.cover_image,
      gallery: p.gallery || [],
      featured: p.featured,
      client: p.client || '',
      architect: p.architect || '',
      scope: p.scope || '',
      role: p.role || '',
      long_description: p.long_description || '',
      publication_status: p.publication_status || 'published',
      seo_title: p.seo_title || '',
      seo_description: p.seo_description || '',
      og_image: p.og_image || '',
    });
    setRemovedImageUrls([]);
    setIsAddProjectModalOpen(true);
  };

  // Project Submit (Create or Update)
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);
    if (!projectForm.title || !projectForm.cover_image) {
      setModalError('Lütfen proje başlığını ve kapak görselini giriniz!');
      return;
    }

    if (editingProjectId) {
      await updateProject(editingProjectId, projectForm);
      await Promise.all(removedImageUrls.map((url) => deleteImageFromSupabase(url)));
      showToast(`"${projectForm.title}" projesi başarıyla güncellendi!`);
      setIsAddProjectModalOpen(false);
      setEditingProjectId(null);
      loadData();
    } else {
      const result = await addProject(projectForm);
      if (!result.success) {
        setModalError(`Kayıt hatası: ${result.error}`);
        return;
      }
      showToast(`"${projectForm.title}" projesi başarıyla eklendi!`);
      setIsAddProjectModalOpen(false);
      setEditingProjectId(null);
      loadData();
    }
  };

  const handleDeleteProject = async (id: string, title: string) => {
    if (confirm(`"${title}" projesini silmek istediğinize emin misiniz?`)) {
      const project = projects.find((item) => item.id === id);
      await deleteProject(id);
      if (project) {
        await Promise.allSettled([project.cover_image, ...(project.gallery || [])].map((url) => deleteImageFromSupabase(url)));
      }
      showToast(`"${title}" projesi silindi.`);
      loadData();
    }
  };

  // Before/After Open for Add vs Edit
  const openNewBeforeAfterModal = () => {
    setEditingBeforeAfterId(null);
    setBeforeAfterForm({
      title: '',
      subtitle: '',
      location: '',
      badge: 'Sismik İzolatörlü',
      beforeImage: '',
      afterImage: '',
      thumbnail: '',
    });
    setIsAddBeforeAfterModalOpen(true);
  };

  const openEditBeforeAfterModal = (item: BeforeAfterItem) => {
    setEditingBeforeAfterId(item.id);
    setBeforeAfterForm({
      title: item.title,
      subtitle: item.subtitle,
      location: item.location,
      badge: item.badge,
      beforeImage: item.beforeImage,
      afterImage: item.afterImage,
      thumbnail: item.thumbnail,
    });
    setIsAddBeforeAfterModalOpen(true);
  };

  const handleBeforeAfterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!beforeAfterForm.title || !beforeAfterForm.beforeImage || !beforeAfterForm.afterImage) {
      alert('Lütfen başlık, Önceki ve Sonraki görsellerini eksiksiz yükleyin!');
      return;
    }

    const payload = {
      ...beforeAfterForm,
      thumbnail: beforeAfterForm.afterImage,
    };

    if (editingBeforeAfterId) {
      await updateBeforeAfterItem(editingBeforeAfterId, payload);
      showToast(`"${beforeAfterForm.title}" dönüşüm kaydı başarıyla güncellendi!`);
    } else {
      await addBeforeAfterItem(payload);
      showToast(`"${beforeAfterForm.title}" dönüşüm kaydı başarıyla eklendi!`);
    }

    setIsAddBeforeAfterModalOpen(false);
    setEditingBeforeAfterId(null);
    loadData();
  };

  const handleDeleteBeforeAfter = async (id: string, title: string) => {
    if (confirm(`"${title}" dönüşüm kaydını silmek istediğinize emin misiniz?`)) {
      const item = beforeAfterItems.find((record) => record.id === id);
      await deleteBeforeAfterItem(id);
      if (item) await Promise.allSettled([item.beforeImage, item.afterImage, item.thumbnail].map((url) => deleteImageFromSupabase(url)));
      showToast(`"${title}" dönüşüm kaydı silindi.`);
      loadData();
    }
  };

  // Hero Open for Add vs Edit
  const openNewHeroModal = () => {
    setEditingHeroId(null);
    setHeroForm({
      category: 'KENTSEL DÖNÜŞÜM',
      title: '',
      description: '',
      image: '',
      link: '/hizmetler#kentsel-donusum',
      publication_status: 'published',
      sort_order: heroSlides.length,
    });
    setIsAddHeroModalOpen(true);
  };

  const openEditHeroModal = (slide: HeroSlide) => {
    setEditingHeroId(slide.id);
    setHeroForm({
      category: slide.category,
      title: slide.title,
      description: slide.description,
      image: slide.image,
      link: slide.link,
      publication_status: slide.publication_status || 'published',
      sort_order: slide.sort_order || 0,
    });
    setIsAddHeroModalOpen(true);
  };

  const handleHeroSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.title || !heroForm.image) {
      alert('Lütfen slayt başlığı ve görselini eksiksiz giriniz!');
      return;
    }

    if (editingHeroId) {
      await updateHeroSlide(editingHeroId, heroForm);
      showToast(`"${heroForm.title}" Hero slaytı başarıyla güncellendi!`);
    } else {
      await addHeroSlide(heroForm);
      showToast(`"${heroForm.title}" Hero slaytı başarıyla eklendi!`);
    }

    setIsAddHeroModalOpen(false);
    setEditingHeroId(null);
    loadData();
  };

  const handleDeleteHeroSlide = async (id: string, title: string) => {
    if (confirm(`"${title}" slaytını silmek istediğinize emin misiniz?`)) {
      const slide = heroSlides.find((item) => item.id === id);
      await deleteHeroSlide(id);
      if (slide) await deleteImageFromSupabase(slide.image).catch(() => undefined);
      showToast(`"${title}" slaytı silindi.`);
      loadData();
    }
  };

  const handleHeroDrop = async (targetId: string) => {
    if (!draggedHeroId || draggedHeroId === targetId) return;
    const sourceIndex = heroSlides.findIndex((slide) => slide.id === draggedHeroId);
    const targetIndex = heroSlides.findIndex((slide) => slide.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0) return;
    const reordered = [...heroSlides];
    const [moved] = reordered.splice(sourceIndex, 1);
    reordered.splice(targetIndex, 0, moved);
    setHeroSlides(reordered.map((slide, index) => ({ ...slide, sort_order: index })));
    setDraggedHeroId(null);
    try {
      await reorderHeroSlides(reordered);
      showToast('Hero sıralaması güncellendi.');
    } catch (error) {
      console.error(error);
      showToast('Hero sıralaması kaydedilemedi.');
      loadData();
    }
  };

  // Image Upload Helper Handler
  const uploadFile = async (file: File | undefined, onSuccess: (url: string) => void) => {
    if (!file) return;

    setIsUploading(true);
    const res = await uploadImageToSupabase(file);
    setIsUploading(false);

    if (res.success && res.url) {
      onSuccess(res.url);
      showToast('Görsel başarıyla yüklendi!');
    } else {
      alert('Görsel yüklenirken bir hata oluştu!');
    }
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (url: string) => void
  ) => uploadFile(e.target.files?.[0], onSuccess);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center text-sm">
        Oturum kontrol ediliyor...
      </div>
    );
  }

  // Login Screen Render
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-12 pb-12 bg-slate-950 text-slate-100 flex items-center justify-center px-4 font-sans transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-none shadow-2xl space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-none bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">Yönetici Paneli Girişi</h1>
            <p className="text-xs text-slate-400">
              Şahinlife İnşaat içerik yönetim sistemine erişmek için giriş yapın.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-none bg-red-950 border border-red-500/40 text-red-300 text-xs flex items-center gap-2 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-700 dark:text-slate-300 font-bold block">E-Posta Adresi *</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="yonetici@firma.com"
                className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-700 dark:text-slate-300 font-bold block">Şifre *</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full py-3.5 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs tracking-wider uppercase transition-colors cursor-pointer shadow-md disabled:opacity-50"
            >
              {isSubmittingAuth ? 'GİRİŞ YAPILIYOR...' : 'GİRİŞ YAP'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="admin-shell h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans transition-colors duration-300">
      
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-6 z-50 bg-emerald-950 border border-emerald-500/40 text-emerald-300 px-5 py-3 rounded-none shadow-2xl flex items-center gap-3 text-xs font-bold"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1600px] mx-auto lg:flex h-screen overflow-hidden">
        {isMobileSidebarOpen && (
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 h-screen overflow-y-auto bg-slate-900 border-r border-slate-800 p-4 flex flex-col gap-3 transition-all duration-300 lg:sticky lg:top-0 lg:self-start lg:z-20 ${
            isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } ${isSidebarExpanded ? 'lg:w-72 lg:p-6' : 'lg:w-20 lg:px-3 lg:py-6'}`}
        >
          <div className={`flex items-center gap-3 pb-6 mb-2 border-b border-slate-800 ${!isSidebarExpanded ? 'lg:justify-center' : ''}`}>
            <div className={`w-11 h-11 bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 ${!isSidebarExpanded ? 'lg:hidden' : ''}`}>
              <Building className="w-6 h-6" />
            </div>
            <div className={!isSidebarExpanded ? 'lg:hidden' : ''}>
              <span className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.2em]">Şahinlife</span>
              <p className="font-black text-white">Yönetim Paneli</p>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(false)}
              className="ml-auto w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white lg:hidden"
              aria-label="Menüyü kapat"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsSidebarExpanded((current) => !current)}
              className={`hidden lg:flex w-10 h-10 items-center justify-center text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer ${isSidebarExpanded ? 'ml-auto' : ''}`}
              aria-label={isSidebarExpanded ? 'Menüyü daralt' : 'Menüyü genişlet'}
              title={isSidebarExpanded ? 'Menüyü daralt' : 'Menüyü genişlet'}
            >
              {isSidebarExpanded ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
          </div>

          {[
            { id: 'dashboard' as const, label: 'Genel Bakış', icon: LayoutDashboard },
            { id: 'projects' as const, label: 'Projeler', icon: Layers, count: projects.length },
            { id: 'hero' as const, label: 'Hero Slider', icon: Sliders, count: heroSlides.length },
            { id: 'before-after' as const, label: 'Önce & Sonra', icon: Sparkles, count: beforeAfterItems.length },
            { id: 'contacts' as const, label: 'İletişim Talepleri', icon: Inbox, count: contactRequests.filter((item) => !item.is_read && !item.archived_at).length },
            { id: 'audit' as const, label: 'İşlem Geçmişi', icon: History },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileSidebarOpen(false);
                  if (item.id === 'audit') void loadData();
                }}
                title={!isSidebarExpanded ? item.label : undefined}
                className={`w-full min-h-12 px-4 text-xs font-bold flex items-center gap-3 transition-colors cursor-pointer ${!isSidebarExpanded ? 'lg:justify-center lg:px-2' : ''} ${
                  activeTab === item.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="w-5 h-5 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <span className={!isSidebarExpanded ? 'lg:hidden' : ''}>{item.label}</span>
                {item.count !== undefined && (
                  <span className={`admin-sidebar-count ml-auto px-2 py-0.5 text-[10px] ${!isSidebarExpanded ? 'lg:hidden' : ''} ${activeTab === item.id ? 'admin-sidebar-count-active bg-slate-950/15' : 'bg-slate-800'}`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            title={!isSidebarExpanded ? 'Siteyi Görüntüle' : undefined}
            className={`w-full min-h-12 px-4 text-xs font-bold flex items-center gap-3 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors mt-auto ${!isSidebarExpanded ? 'lg:justify-center lg:px-2' : ''}`}
          >
            <span className="w-5 h-5 flex items-center justify-center shrink-0"><Eye className="w-4 h-4" /></span>
            <span className={!isSidebarExpanded ? 'lg:hidden' : ''}>Siteyi Görüntüle</span>
          </a>
          <button
            onClick={handleLogout}
            title={!isSidebarExpanded ? 'Çıkış Yap' : undefined}
            className={`w-full min-h-12 px-4 text-xs font-bold flex items-center gap-3 text-red-400 hover:bg-red-950/50 transition-colors cursor-pointer ${!isSidebarExpanded ? 'lg:justify-center lg:px-2' : ''}`}
          >
            <span className="w-5 h-5 flex items-center justify-center shrink-0"><LogOut className="w-4 h-4" /></span>
            <span className={!isSidebarExpanded ? 'lg:hidden' : ''}>Çıkış Yap</span>
          </button>
        </aside>

        <main className="flex-1 min-w-0 h-screen overflow-hidden px-4 py-6 sm:px-6 lg:px-10 lg:py-8 flex flex-col gap-6 lg:gap-8">
        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(true)}
          className="lg:hidden w-11 h-11 bg-slate-900 border border-slate-800 text-slate-200 flex items-center justify-center"
          aria-label="Yönetim menüsünü aç"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-none bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block">Yönetim Paneli</span>
              <h1 className="text-xl sm:text-2xl font-black text-white">
                {activeTab === 'dashboard' && 'Genel Bakış'}
                {activeTab === 'projects' && 'Projeler'}
                {activeTab === 'before-after' && 'Önce & Sonra'}
                {activeTab === 'hero' && 'Hero Slider'}
                {activeTab === 'contacts' && 'İletişim Talepleri'}
                {activeTab === 'audit' && 'İşlem Geçmişi'}
              </h1>
            </div>
          </div>

          {(activeTab === 'dashboard' || activeTab === 'contacts' || activeTab === 'audit') && (
            <span className="text-xs text-slate-400">İçeriklerinizi ve müşteri taleplerini buradan yönetin.</span>
          )}
          {activeTab === 'projects' && (
            <button
              onClick={openNewProjectModal}
              className="px-5 py-3 rounded-none bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>YENİ PROJE EKLE</span>
            </button>
          )}

          {activeTab === 'before-after' && (
            <button
              onClick={openNewBeforeAfterModal}
              className="px-5 py-3 rounded-none bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>YENİ DÖNÜŞÜM EKLE</span>
            </button>
          )}

          {activeTab === 'hero' && (
            <button
              onClick={openNewHeroModal}
              className="px-5 py-3 rounded-none bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>YENİ SLAYT EKLE</span>
            </button>
          )}
        </div>

        <div className="flex-1 min-h-0 overflow-hidden">
        {activeTab === 'dashboard' && (
          <div className="h-full overflow-y-auto pr-1 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {[
                { label: 'Toplam Proje', value: projects.length, icon: Layers, color: 'text-blue-400' },
                { label: 'Devam Eden', value: projects.filter((item) => item.status === 'Devam Ediyor').length, icon: Building, color: 'text-amber-400' },
                { label: 'Hero Slaytı', value: heroSlides.length, icon: Sliders, color: 'text-violet-400' },
                { label: 'Okunmamış Talep', value: contactRequests.filter((item) => !item.is_read && !item.archived_at).length, icon: Inbox, color: 'text-emerald-400' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-slate-900 border border-slate-800 p-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400 mb-2">{stat.label}</p>
                      <p className="text-3xl font-black text-white">{stat.value}</p>
                    </div>
                    <div className="w-11 h-11 bg-slate-950 border border-slate-800 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <section className="bg-slate-900 border border-slate-800">
                <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                  <h2 className="font-bold text-white">Son Eklenen Projeler</h2>
                  <button onClick={() => setActiveTab('projects')} className="text-xs text-amber-400 hover:text-amber-300 cursor-pointer">Tümünü gör</button>
                </div>
                <div className="divide-y divide-slate-800">
                  {projects.slice(0, 5).map((project) => (
                    <div key={project.id} className="p-4 flex items-center gap-3">
                      <img src={project.cover_image} alt="" className="w-12 h-10 object-cover bg-slate-950" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-white truncate">{project.title}</p>
                        <p className="text-xs text-slate-500">{project.location} · {project.year}</p>
                      </div>
                      <span className="text-[10px] text-slate-400">{project.status}</span>
                    </div>
                  ))}
                  {!isLoading && projects.length === 0 && <p className="p-6 text-xs text-slate-500">Henüz proje bulunmuyor.</p>}
                </div>
              </section>

              <section className="bg-slate-900 border border-slate-800">
                <div className="p-5 border-b border-slate-800 flex items-center justify-between">
                  <h2 className="font-bold text-white">Son İletişim Talepleri</h2>
                  <button onClick={() => setActiveTab('contacts')} className="text-xs text-amber-400 hover:text-amber-300 cursor-pointer">Tümünü gör</button>
                </div>
                <div className="divide-y divide-slate-800">
                  {contactRequests.slice(0, 5).map((request) => (
                    <div key={request.id} className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4 text-amber-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-white truncate">{request.full_name}</p>
                        <p className="text-xs text-slate-500 truncate">{request.service_type}</p>
                      </div>
                      <span className="text-[10px] text-slate-500">{new Date(request.created_at).toLocaleDateString('tr-TR')}</span>
                    </div>
                  ))}
                  {!isLoading && contactRequests.length === 0 && <p className="p-6 text-xs text-slate-500">Henüz iletişim talebi bulunmuyor.</p>}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* Tab Content 1: Projects List Table */}
        {activeTab === 'projects' && (
          <div className="h-full min-h-0 flex flex-col gap-4">
            <div className="shrink-0 bg-slate-900 border border-slate-800 p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
              <label className="xl:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input value={projectSearch} onChange={(event) => { setProjectSearch(event.target.value); setProjectPage(1); }} placeholder="Proje, konum veya yıl ara..." className="w-full bg-slate-950 border border-slate-700 pl-10 pr-3 py-2.5 text-xs focus:outline-none focus:border-amber-500" />
              </label>
              <select value={projectCategoryFilter} onChange={(event) => { setProjectCategoryFilter(event.target.value as ProjectCategory); setProjectPage(1); }} className="bg-slate-950 border border-slate-700 px-3 py-2.5 text-xs">
                <option value="Tümü">Tüm Kategoriler</option><option value="Konut">Konut</option><option value="Ticari">Ticari</option><option value="İç Mimari & Taahhüt">İç Mimari & Taahhüt</option><option value="Kentsel Dönüşüm">Kentsel Dönüşüm</option><option value="Tadilat & Dekorasyon">Tadilat & Dekorasyon</option><option value="Restorasyon">Restorasyon</option>
              </select>
              <select value={projectStatusFilter} onChange={(event) => { setProjectStatusFilter(event.target.value as 'Tümü' | ProjectStatus); setProjectPage(1); }} className="bg-slate-950 border border-slate-700 px-3 py-2.5 text-xs">
                <option value="Tümü">Tüm Proje Durumları</option><option value="Tamamlandı">Tamamlandı</option><option value="Devam Ediyor">Devam Ediyor</option><option value="Planlanan">Planlanan</option>
              </select>
              <select value={projectPublicationFilter} onChange={(event) => { setProjectPublicationFilter(event.target.value as 'all' | PublicationStatus); setProjectPage(1); }} className="bg-slate-950 border border-slate-700 px-3 py-2.5 text-xs">
                <option value="all">Tüm Yayın Durumları</option><option value="published">Yayında</option><option value="draft">Taslak</option><option value="archived">Arşivde</option>
              </select>
            </div>
            <div className="flex-1 min-h-0 bg-slate-900 border border-slate-800 rounded-none overflow-hidden shadow-2xl flex flex-col">
            {isLoading ? (
              <div className="p-12 text-center text-xs text-slate-400">Yükleniyor...</div>
            ) : filteredProjects.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Filtrelere uygun proje bulunmuyor.</div>
            ) : (
              <div className="flex-1 min-h-0 overflow-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 z-10 bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
                    <tr>
                      <th className="p-4 pl-6">Kapak</th>
                      <th className="p-4">Proje Başlığı</th>
                      <th className="p-4">Kategori</th>
                      <th className="p-4">Lokasyon</th>
                      <th className="p-4">Yıl</th>
                      <th className="p-4">Durum</th>
                      <th className="p-4">Yayın</th>
                      <th className="p-4 pr-6 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {paginatedProjects.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4 pl-6">
                          <img
                            src={p.cover_image}
                            alt={p.title}
                            className="w-14 h-10 rounded-none object-cover border border-slate-800"
                          />
                        </td>
                        <td className="p-4 font-bold text-white max-w-xs truncate">{p.title}</td>
                        <td className="p-4 text-slate-300">{p.category}</td>
                        <td className="p-4 text-slate-400">{p.location}</td>
                        <td className="p-4 text-slate-400">{p.year}</td>
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-none text-[10px] font-bold ${
                              p.status === 'Tamamlandı'
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                                : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 text-[10px] font-bold border ${(p.publication_status || 'published') === 'published' ? 'text-emerald-300 border-emerald-500/30 bg-emerald-950' : (p.publication_status || 'published') === 'draft' ? 'text-amber-300 border-amber-500/30 bg-amber-950' : 'text-slate-400 border-slate-700 bg-slate-950'}`}>
                            {(p.publication_status || 'published') === 'published' ? 'Yayında' : (p.publication_status || 'published') === 'draft' ? 'Taslak' : 'Arşivde'}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right space-x-2">
                          <button
                            onClick={() => setPreviewContent({ type: 'project', data: p })}
                            className="p-2 bg-blue-950/60 border border-blue-500/30 text-blue-400 hover:bg-blue-900 transition-colors cursor-pointer inline-flex items-center"
                            title="Önizle"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openEditProjectModal(p)}
                            className="p-2 rounded-none bg-amber-950/60 border border-amber-500/30 text-amber-400 hover:bg-amber-900 transition-colors cursor-pointer inline-flex items-center gap-1"
                            title="Düzenle"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p.id, p.title)}
                            className="p-2 rounded-none bg-red-950/60 border border-red-500/30 text-red-400 hover:bg-red-900 transition-colors cursor-pointer inline-flex items-center gap-1"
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
            {filteredProjects.length > projectsPerPage && (
              <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>{filteredProjects.length} kayıttan {(projectPage - 1) * projectsPerPage + 1}-{Math.min(projectPage * projectsPerPage, filteredProjects.length)}</span>
                <div className="flex items-center gap-2">
                  <button disabled={projectPage === 1} onClick={() => setProjectPage((page) => Math.max(1, page - 1))} className="w-9 h-9 border border-slate-700 inline-flex items-center justify-center disabled:opacity-30"><ChevronLeft className="w-4 h-4" /></button>
                  <span>{projectPage} / {projectPageCount}</span>
                  <button disabled={projectPage === projectPageCount} onClick={() => setProjectPage((page) => Math.min(projectPageCount, page + 1))} className="w-9 h-9 border border-slate-700 inline-flex items-center justify-center disabled:opacity-30"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
            )}
            </div>
          </div>
        )}

        {/* Tab Content 2: Before/After List Table */}
        {activeTab === 'before-after' && (
          <div className="h-full min-h-0 bg-slate-900 border border-slate-800 rounded-none overflow-hidden shadow-2xl flex flex-col">
            {isLoading ? (
              <div className="p-12 text-center text-xs text-slate-400">Yükleniyor...</div>
            ) : beforeAfterItems.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Henüz Önce & Sonra kaydı bulunmuyor.</div>
            ) : (
              <div className="flex-1 min-h-0 overflow-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 z-10 bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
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
                              className="w-12 h-9 rounded-none object-cover border border-slate-800"
                              title="Önceki Hali"
                            />
                            <span className="text-slate-500 font-bold">→</span>
                            <img
                              src={item.afterImage}
                              alt="Sonra"
                              className="w-12 h-9 rounded-none object-cover border border-amber-500/40"
                              title="Sonraki Hali"
                            />
                          </div>
                        </td>
                        <td className="p-4 font-bold text-white">{item.title}</td>
                        <td className="p-4 text-slate-300 max-w-xs truncate">{item.subtitle}</td>
                        <td className="p-4 text-slate-400">{item.location}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-none bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                            {item.badge}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right space-x-2">
                          <button
                            onClick={() => openEditBeforeAfterModal(item)}
                            className="p-2 rounded-none bg-amber-950/60 border border-amber-500/30 text-amber-400 hover:bg-amber-900 transition-colors cursor-pointer inline-flex items-center gap-1"
                            title="Düzenle"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBeforeAfter(item.id, item.title)}
                            className="p-2 rounded-none bg-red-950/60 border border-red-500/30 text-red-400 hover:bg-red-900 transition-colors cursor-pointer inline-flex items-center gap-1"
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
          <div className="h-full min-h-0 bg-slate-900 border border-slate-800 rounded-none overflow-hidden shadow-2xl flex flex-col">
            {isLoading ? (
              <div className="p-12 text-center text-xs text-slate-400">Yükleniyor...</div>
            ) : heroSlides.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Henüz Hero slayt bulunmuyor.</div>
            ) : (
              <div className="flex-1 min-h-0 overflow-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 z-10 bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
                    <tr>
                      <th className="p-4 w-12" title="Sürükleyerek sırala">Sıra</th>
                      <th className="p-4 pl-6">Arka Plan Görseli</th>
                      <th className="p-4">Kategori Rozeti</th>
                      <th className="p-4">Ana Başlık</th>
                      <th className="p-4">Açıklama</th>
                      <th className="p-4">Hedef Link</th>
                      <th className="p-4">Yayın</th>
                      <th className="p-4 pr-6 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {heroSlides.map((slide) => (
                      <tr
                        key={slide.id}
                        draggable
                        onDragStart={() => setDraggedHeroId(slide.id)}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={() => handleHeroDrop(slide.id)}
                        className={`hover:bg-slate-800/30 transition-colors ${draggedHeroId === slide.id ? 'opacity-40' : ''}`}
                      >
                        <td className="p-4 text-slate-500 cursor-grab"><GripVertical className="w-4 h-4" /></td>
                        <td className="p-4 pl-6">
                          <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-16 h-10 rounded-none object-cover border border-slate-800"
                          />
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-none bg-amber-500/10 text-amber-400 text-[10px] font-bold border border-amber-500/30">
                            {slide.category}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-white max-w-xs truncate">{slide.title}</td>
                        <td className="p-4 text-slate-300 max-w-xs truncate">{slide.description}</td>
                        <td className="p-4 text-slate-400 font-mono">{slide.link}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 text-[10px] font-bold border ${(slide.publication_status || 'published') === 'published' ? 'text-emerald-300 border-emerald-500/30 bg-emerald-950' : (slide.publication_status || 'published') === 'draft' ? 'text-amber-300 border-amber-500/30 bg-amber-950' : 'text-slate-400 border-slate-700 bg-slate-950'}`}>
                            {(slide.publication_status || 'published') === 'published' ? 'Yayında' : (slide.publication_status || 'published') === 'draft' ? 'Taslak' : 'Arşivde'}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right whitespace-nowrap">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              onClick={() => setPreviewContent({ type: 'hero', data: slide })}
                              className="w-10 h-10 bg-blue-950/60 border border-blue-500/30 text-blue-400 hover:bg-blue-900 transition-colors cursor-pointer inline-flex items-center justify-center"
                              title="Önizle"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => openEditHeroModal(slide)}
                              className="w-10 h-10 bg-amber-950/60 border border-amber-500/30 text-amber-400 hover:bg-amber-900 transition-colors cursor-pointer inline-flex items-center justify-center"
                              title="Düzenle"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteHeroSlide(slide.id, slide.title)}
                              className="w-10 h-10 bg-red-950/60 border border-red-500/30 text-red-400 hover:bg-red-900 transition-colors cursor-pointer inline-flex items-center justify-center"
                              title="Sil"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'contacts' && (
          <div className="h-full min-h-0 flex flex-col gap-4">
            <div className="shrink-0 bg-slate-900 border border-slate-800 p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input value={contactSearch} onChange={(event) => setContactSearch(event.target.value)} placeholder="Ad, e-posta, telefon veya mesaj ara..." className="w-full bg-slate-950 border border-slate-700 pl-10 pr-3 py-2.5 text-xs focus:outline-none focus:border-amber-500" />
              </label>
              <select value={contactStatusFilter} onChange={(event) => setContactStatusFilter(event.target.value as 'Tümü' | ContactRequestStatus)} className="bg-slate-950 border border-slate-700 px-3 py-2.5 text-xs">
                <option value="Tümü">Tüm Durumlar</option><option value="Yeni">Yeni</option><option value="İnceleniyor">İnceleniyor</option><option value="Tamamlandı">Tamamlandı</option>
              </select>
              <button onClick={() => setShowArchivedContacts((current) => !current)} className={`px-4 py-2.5 border text-xs font-bold flex items-center justify-center gap-2 ${showArchivedContacts ? 'border-amber-500/50 bg-amber-500/10 text-amber-400' : 'border-slate-700 bg-slate-950 text-slate-400'}`}>
                <Archive className="w-4 h-4" /> {showArchivedContacts ? 'Aktif Taleplere Dön' : 'Arşivi Göster'}
              </button>
            </div>
            <div className="flex-1 min-h-0 bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl flex flex-col">
            {isLoading ? (
              <div className="p-12 text-center text-xs text-slate-400">Yükleniyor...</div>
            ) : filteredContacts.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Filtrelere uygun iletişim talebi bulunmuyor.</div>
            ) : (
              <div className="flex-1 min-h-0 overflow-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 z-10 bg-slate-950 text-slate-400 border-b border-slate-800 uppercase tracking-wider">
                    <tr>
                      <th className="p-4 pl-6">Gönderen</th>
                      <th className="p-4">İletişim</th>
                      <th className="p-4">Hizmet</th>
                      <th className="p-4 min-w-72">Mesaj</th>
                      <th className="p-4 min-w-64">Yönetici Notu</th>
                      <th className="p-4">Tarih</th>
                      <th className="p-4">Durum</th>
                      <th className="p-4 pr-6 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredContacts.map((request) => (
                      <tr key={request.id} className={`align-top hover:bg-slate-800/30 ${!request.is_read ? 'bg-amber-500/[0.03]' : ''}`}>
                        <td className="p-4 pl-6 font-bold text-white">
                          <div className="flex items-center gap-2">{!request.is_read && <span className="w-2 h-2 rounded-full bg-amber-400" />}{request.full_name}</div>
                          {!request.is_read && <button onClick={() => patchContact(request.id, { is_read: true }, 'Talep okundu olarak işaretlendi.')} className="mt-2 text-[10px] text-amber-400">Okundu işaretle</button>}
                        </td>
                        <td className="p-4 space-y-2">
                          <a href={`mailto:${request.email}`} className="flex items-center gap-2 text-amber-400 hover:text-amber-300">
                            <Mail className="w-3.5 h-3.5" /> {request.email}
                          </a>
                          {request.phone && (
                            <>
                              <a href={`tel:${request.phone}`} className="flex items-center gap-2 text-slate-400 hover:text-white"><Phone className="w-3.5 h-3.5" /> {request.phone}</a>
                              <a href={`https://wa.me/${request.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300"><MessageCircle className="w-3.5 h-3.5" /> WhatsApp</a>
                            </>
                          )}
                        </td>
                        <td className="p-4 text-slate-300">{request.service_type}</td>
                        <td className="p-4 text-slate-400 leading-relaxed whitespace-pre-wrap">{request.message}</td>
                        <td className="p-4">
                          <textarea value={request.admin_note || ''} onChange={(event) => setContactRequests((current) => current.map((item) => item.id === request.id ? { ...item, admin_note: event.target.value } : item))} rows={3} placeholder="Bu taleple ilgili özel not..." className="w-full bg-slate-950 border border-slate-700 p-2 text-xs focus:outline-none focus:border-amber-500" />
                          <button onClick={() => patchContact(request.id, { admin_note: request.admin_note || '' }, 'Yönetici notu kaydedildi.')} className="mt-2 inline-flex items-center gap-1 text-[10px] text-amber-400"><Save className="w-3 h-3" /> Notu Kaydet</button>
                        </td>
                        <td className="p-4 text-slate-500 whitespace-nowrap">
                          <span className="flex items-center gap-2"><Clock3 className="w-3.5 h-3.5" />{new Date(request.created_at).toLocaleString('tr-TR')}</span>
                        </td>
                        <td className="p-4">
                          <select
                            value={request.status}
                            onChange={(event) => handleContactStatusChange(request.id, event.target.value as ContactRequestStatus)}
                            className="bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                          >
                            <option value="Yeni">Yeni</option>
                            <option value="İnceleniyor">İnceleniyor</option>
                            <option value="Tamamlandı">Tamamlandı</option>
                          </select>
                        </td>
                        <td className="p-4 pr-6 text-right whitespace-nowrap">
                          <button onClick={() => patchContact(request.id, { archived_at: request.archived_at ? null : new Date().toISOString() }, request.archived_at ? 'Talep arşivden çıkarıldı.' : 'Talep arşivlendi.')} className="w-9 h-9 border border-slate-700 text-slate-400 hover:text-amber-400 inline-flex items-center justify-center mr-2" title={request.archived_at ? 'Arşivden çıkar' : 'Arşivle'}><Archive className="w-4 h-4" /></button>
                          <button onClick={() => handleDeleteContact(request)} className="w-9 h-9 border border-red-500/30 text-red-400 hover:bg-red-950 inline-flex items-center justify-center" title="Kalıcı sil"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="h-full min-h-0 bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl flex flex-col">
            {auditLogs.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-400">Henüz işlem geçmişi bulunmuyor. Audit migration&apos;ını çalıştırdıktan sonraki işlemler burada görünür.</div>
            ) : (
              <div className="flex-1 min-h-0 overflow-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 z-10 bg-slate-950 text-slate-400 uppercase tracking-wider">
                    <tr><th className="p-4 pl-6">Tarih</th><th className="p-4">Yönetici</th><th className="p-4">İşlem</th><th className="p-4">Bölüm</th><th className="p-4">Kayıt</th><th className="p-4 pr-6">Kimlik</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {auditLogs.map((log) => {
                      const record = (log.new_data || log.old_data || {}) as Record<string, unknown>;
                      const recordLabel = String(record.title || record.full_name || record.category || '—');
                      const tableLabels: Record<string, string> = { projects: 'Projeler', hero_slides: 'Hero Slider', before_after_items: 'Önce & Sonra', contact_requests: 'İletişim Talepleri' };
                      return (
                        <tr key={log.id} className="hover:bg-slate-800/30">
                          <td className="p-4 pl-6 text-slate-500 whitespace-nowrap">{new Date(log.created_at).toLocaleString('tr-TR')}</td>
                          <td className="p-4 text-slate-300">{log.actor_email || 'Sistem'}</td>
                          <td className="p-4"><span className={`px-2 py-1 border text-[10px] font-bold ${log.action === 'INSERT' ? 'border-emerald-500/30 text-emerald-300 bg-emerald-950' : log.action === 'DELETE' ? 'border-red-500/30 text-red-300 bg-red-950' : 'border-amber-500/30 text-amber-300 bg-amber-950'}`}>{log.action === 'INSERT' ? 'EKLENDİ' : log.action === 'DELETE' ? 'SİLİNDİ' : 'GÜNCELLENDİ'}</span></td>
                          <td className="p-4 text-slate-300">{tableLabels[log.table_name] || log.table_name}</td>
                          <td className="p-4 font-bold text-white max-w-xs truncate">{recordLabel}</td>
                          <td className="p-4 pr-6 text-slate-600 font-mono">{log.record_id || '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        </div>

        </main>
      </div>

      {/* Modal 1: Add or Edit Project */}
      {isAddProjectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-none p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-white">
                {editingProjectId ? 'Proje Bilgilerini Düzenle' : 'Yeni Proje Ekle'}
              </h2>
              <button
                onClick={() => setIsAddProjectModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleProjectSubmit} className="space-y-4 text-xs">
              {modalError && (
                <div className="p-3 rounded-none bg-red-950 border border-red-500/40 text-red-300 text-xs flex items-start gap-2 leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{modalError}</span>
                </div>
              )}

              {/* Row 1: Title + Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Proje Adı *</label>
                  <input type="text" required value={projectForm.title} onChange={handleTitleChange}
                    placeholder="Aura Residence"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Slug URL *</label>
                  <input type="text" required value={projectForm.slug}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, slug: e.target.value }))}
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 font-mono focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
              </div>

              {/* Row 2: Category + Location + Year */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Kategori</label>
                  <select value={projectForm.category}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, category: e.target.value as Exclude<ProjectCategory, 'Tümü'> }))}
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-amber-500 transition-colors">
                    <option value="Kentsel Dönüşüm">Kentsel Dönüşüm</option>
                    <option value="Konut">Konut</option>
                    <option value="Tadilat & Dekorasyon">Tadilat & Dekorasyon</option>
                    <option value="Restorasyon">Restorasyon</option>
                    <option value="İç Mimari & Taahhüt">İç Mimari & Taahhüt</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Lokasyon</label>
                  <input type="text" value={projectForm.location}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, location: e.target.value }))}
                    placeholder="Bahçelievler, İstanbul"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Yıl</label>
                  <input type="text" value={projectForm.year}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, year: e.target.value }))}
                    placeholder="2025"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
              </div>

              {/* Row 3: Area + Status + Featured + Publication */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Toplam Alan (m²)</label>
                  <input type="text" value={projectForm.area}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, area: e.target.value }))}
                    placeholder="1.200 m²"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Durum</label>
                  <select value={projectForm.status}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, status: e.target.value as ProjectStatus }))}
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-amber-500 transition-colors">
                    <option value="Tamamlandı">Tamamlandı</option>
                    <option value="Devam Ediyor">Devam Ediyor</option>
                    <option value="Planlanan">Planlanan</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Öne Çıkar</label>
                  <select value={projectForm.featured ? 'true' : 'false'}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, featured: e.target.value === 'true' }))}
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-amber-500 transition-colors">
                    <option value="true">Evet</option>
                    <option value="false">Hayır</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Yayın Durumu</label>
                  <select value={projectForm.publication_status} onChange={(e) => setProjectForm((prev) => ({ ...prev, publication_status: e.target.value as PublicationStatus }))} className="w-full px-4 py-3 bg-slate-950 border border-slate-700 text-slate-100 focus:outline-none focus:border-amber-500">
                    <option value="published">Yayında</option><option value="draft">Taslak</option><option value="archived">Arşivde</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Client + Architect + Scope + Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">İşveren</label>
                  <input type="text" value={projectForm.client}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, client: e.target.value }))}
                    placeholder="Şahinlife Gayrimenkul"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Mimari Ofis</label>
                  <input type="text" value={projectForm.architect}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, architect: e.target.value }))}
                    placeholder="Şahinlife Mimarlık"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">İş Kapsamı</label>
                  <input type="text" value={projectForm.scope}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, scope: e.target.value }))}
                    placeholder="Proje Uygulama & Taahhüt"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Firma Rolü</label>
                  <input type="text" value={projectForm.role}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, role: e.target.value }))}
                    placeholder="Ana Yüklenici"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
              </div>

              {/* Kapak Görseli */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">Kapak Görseli *</label>
                <div className="flex gap-2">
                  <input type="text" required value={projectForm.cover_image}
                    onChange={(e) => setProjectForm((prev) => ({ ...prev, cover_image: e.target.value }))}
                    placeholder="https://... ya da yükle"
                    className="flex-1 px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 font-mono placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <label className="px-4 py-2.5 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center gap-2 cursor-pointer shrink-0">
                    {isUploading ? <span className="animate-spin">↻</span> : <Upload className="w-4 h-4" />}
                    <span>Yükle</span>
                    <input type="file" accept="image/*" className="hidden"
                      onChange={(e) => handleFileUpload(e, (url) => setProjectForm((prev) => ({ ...prev, cover_image: url })))} />
                  </label>
                </div>
                {projectForm.cover_image && (
                  <img src={projectForm.cover_image} alt="kapak önizleme" className="mt-2 h-24 w-auto object-cover rounded border border-slate-700" />
                )}
              </div>

              {/* Galeri Görselleri */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-slate-300 font-bold block">Galeri Görselleri</label>
                  <label className="px-3 py-1.5 rounded-none bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold flex items-center gap-1.5 cursor-pointer text-[11px]">
                    <Upload className="w-3 h-3" />
                    <span>Görsel Ekle</span>
                    <input type="file" accept="image/*" multiple className="hidden"
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []);
                        for (const file of files) {
                          await uploadFile(file, (url) =>
                            setProjectForm((prev) => ({ ...prev, gallery: [...prev.gallery, url] }))
                          );
                        }
                        e.target.value = '';
                      }} />
                  </label>
                </div>
                {projectForm.gallery.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {projectForm.gallery.map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        draggable
                        onDragStart={() => setDraggedGalleryIndex(idx)}
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={() => {
                          if (draggedGalleryIndex === null || draggedGalleryIndex === idx) return;
                          setProjectForm((prev) => {
                            const gallery = [...prev.gallery];
                            const [moved] = gallery.splice(draggedGalleryIndex, 1);
                            gallery.splice(idx, 0, moved);
                            return { ...prev, gallery };
                          });
                          setDraggedGalleryIndex(null);
                        }}
                        className={`relative group aspect-video bg-slate-800 rounded overflow-hidden cursor-grab ${draggedGalleryIndex === idx ? 'opacity-40' : ''}`}
                      >
                        <img src={url} alt={`galeri-${idx}`} className="w-full h-full object-cover" />
                        <span className="absolute left-1 top-1 w-5 h-5 bg-slate-950/80 text-white flex items-center justify-center"><GripVertical className="w-3 h-3" /></span>
                        <button type="button"
                          onClick={() => {
                            setRemovedImageUrls((current) => [...current, url]);
                            setProjectForm((prev) => ({ ...prev, gallery: prev.gallery.filter((_, i) => i !== idx) }));
                          }}
                          className="absolute top-1 right-1 w-5 h-5 bg-red-600 hover:bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-[11px] py-3 text-center border border-dashed border-slate-700 rounded">
                    Henüz galeri görseli eklenmedi
                  </p>
                )}
                <p className="text-slate-500 text-[10px]">JPG/PNG/WebP, en fazla 10 MB. Görseller otomatik WebP&apos;ye çevrilir; sıralamak için sürükleyin.</p>
              </div>

              {/* Kısa Açıklama */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">Kısa Açıklama (Kart & Hero)</label>
                <textarea rows={3} value={projectForm.description}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Kısa tanıtım cümlesi..."
                  className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
              </div>

              {/* Uzun Açıklama */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">Detay Açıklama (Proje Sayfası)</label>
                <textarea rows={5} value={projectForm.long_description}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, long_description: e.target.value }))}
                  placeholder="Projenin kapsamlı açıklaması, kullanılan malzemeler, teknik detaylar..."
                  className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
              </div>

              <div className="border border-slate-700 bg-slate-950/50 p-4 space-y-4">
                <div>
                  <h3 className="font-bold text-white">SEO ve Sosyal Medya</h3>
                  <p className="text-[10px] text-slate-500 mt-1">Boş bırakırsanız proje başlığı, açıklaması ve kapak görseli kullanılır.</p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between"><label className="text-slate-300 font-bold">Meta Başlık</label><span className="text-[10px] text-slate-500">{projectForm.seo_title.length}/70</span></div>
                  <input maxLength={70} value={projectForm.seo_title} onChange={(e) => setProjectForm((prev) => ({ ...prev, seo_title: e.target.value }))} placeholder={projectForm.title || 'Proje başlığı'} className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:outline-none focus:border-amber-500" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between"><label className="text-slate-300 font-bold">Meta Açıklama</label><span className="text-[10px] text-slate-500">{projectForm.seo_description.length}/170</span></div>
                  <textarea maxLength={170} rows={3} value={projectForm.seo_description} onChange={(e) => setProjectForm((prev) => ({ ...prev, seo_description: e.target.value }))} placeholder={projectForm.description || 'Google sonuçlarında görünecek kısa açıklama'} className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:outline-none focus:border-amber-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold">Sosyal Medya Kapak Görseli</label>
                  <input value={projectForm.og_image} onChange={(e) => setProjectForm((prev) => ({ ...prev, og_image: e.target.value }))} placeholder={projectForm.cover_image || 'https://...'} className="w-full px-4 py-3 bg-slate-950 border border-slate-700 font-mono focus:outline-none focus:border-amber-500" />
                </div>
                <div className="bg-white p-4 text-slate-900">
                  <p className="text-[11px] text-emerald-700 truncate">sahinlife.com/projeler/{projectForm.slug || 'proje-url'}</p>
                  <p className="text-lg text-blue-800 leading-tight mt-1 truncate">{projectForm.seo_title || projectForm.title || 'Proje başlığı'}</p>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{projectForm.seo_description || projectForm.description || 'Projenizin Google arama sonuçlarında görünecek açıklaması.'}</p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => setPreviewContent({ type: 'project', data: { id: editingProjectId || 'preview', ...projectForm } as Project })} className="px-6 py-3 border border-blue-500/30 text-blue-400 font-bold inline-flex items-center gap-2"><Eye className="w-4 h-4" /> Önizle</button>
                <button type="button" onClick={() => setIsAddProjectModalOpen(false)}
                  className="px-6 py-3 rounded-none border border-slate-700 text-slate-300 font-bold cursor-pointer hover:border-slate-500 transition-colors">
                  İptal
                </button>
                <button type="submit"
                  className="px-6 py-3 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer transition-colors">
                  {editingProjectId ? 'GÜNCELLE' : 'KAYDET'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Add or Edit Before/After */}
      {isAddBeforeAfterModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-none p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-white">
                {editingBeforeAfterId ? 'Dönüşüm Kaydını Düzenle' : 'Yeni Önce & Sonra Dönüşüm Kaydı Ekle'}
              </h2>
              <button
                onClick={() => setIsAddBeforeAfterModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleBeforeAfterSubmit} className="space-y-4 text-xs">

              {/* Başlık + Alt Başlık */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">Başlık *</label>
                <input type="text" required value={beforeAfterForm.title}
                  onChange={(e) => setBeforeAfterForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Kentsel Dönüşüm Projesi"
                  className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">Alt Başlık / Dönüşüm Detayı</label>
                <input type="text" value={beforeAfterForm.subtitle}
                  onChange={(e) => setBeforeAfterForm((prev) => ({ ...prev, subtitle: e.target.value }))}
                  placeholder="Eski Yapı → Sismik İzolatörlü Şahinlife Binası"
                  className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Lokasyon</label>
                  <input type="text" value={beforeAfterForm.location}
                    onChange={(e) => setBeforeAfterForm((prev) => ({ ...prev, location: e.target.value }))}
                    placeholder="Kadıköy, İstanbul"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">Rozet / Özellik</label>
                  <input type="text" value={beforeAfterForm.badge}
                    onChange={(e) => setBeforeAfterForm((prev) => ({ ...prev, badge: e.target.value }))}
                    placeholder="Deprem Dayanımlı C50 Beton"
                    className="w-full px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                </div>
              </div>

              {/* ÖNCE Görseli */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">ÖNCE Görseli *</label>
                <div className="flex gap-2">
                  <input type="text" required value={beforeAfterForm.beforeImage}
                    onChange={(e) => setBeforeAfterForm((prev) => ({ ...prev, beforeImage: e.target.value }))}
                    placeholder="https://... ya da yükle"
                    className="flex-1 px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 font-mono placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <label className="px-4 py-2.5 rounded-none bg-slate-700 hover:bg-slate-600 text-slate-100 font-extrabold flex items-center gap-2 cursor-pointer shrink-0 border border-slate-600">
                    {isUploading ? <span className="animate-spin">↻</span> : <Upload className="w-4 h-4" />}
                    <span>Yükle</span>
                    <input type="file" accept="image/*" className="hidden"
                      onChange={(e) => handleFileUpload(e, (url) => setBeforeAfterForm((prev) => ({ ...prev, beforeImage: url })))} />
                  </label>
                </div>
                {beforeAfterForm.beforeImage && (
                  <div className="relative mt-2">
                    <span className="absolute top-2 left-2 bg-slate-950/80 text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded">ÖNCE</span>
                    <img src={beforeAfterForm.beforeImage} alt="önce önizleme" className="h-32 w-full object-cover rounded border border-slate-700" />
                  </div>
                )}
              </div>

              {/* SONRA Görseli */}
              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">SONRA Görseli *</label>
                <div className="flex gap-2">
                  <input type="text" required value={beforeAfterForm.afterImage}
                    onChange={(e) => setBeforeAfterForm((prev) => ({
                      ...prev,
                      afterImage: e.target.value,
                      thumbnail: e.target.value, // thumbnail = afterImage otomatik
                    }))}
                    placeholder="https://... ya da yükle"
                    className="flex-1 px-4 py-3 rounded-none bg-slate-950 border border-slate-700 text-slate-100 font-mono placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors" />
                  <label className="px-4 py-2.5 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center gap-2 cursor-pointer shrink-0">
                    {isUploading ? <span className="animate-spin">↻</span> : <Upload className="w-4 h-4" />}
                    <span>Yükle</span>
                    <input type="file" accept="image/*" className="hidden"
                      onChange={(e) => handleFileUpload(e, (url) => setBeforeAfterForm((prev) => ({
                        ...prev,
                        afterImage: url,
                        thumbnail: url, // thumbnail = afterImage otomatik
                      })))} />
                  </label>
                </div>
                {beforeAfterForm.afterImage && (
                  <div className="relative mt-2">
                    <span className="absolute top-2 left-2 bg-amber-500/90 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded">SONRA</span>
                    <img src={beforeAfterForm.afterImage} alt="sonra önizleme" className="h-32 w-full object-cover rounded border border-amber-500/40" />
                  </div>
                )}
                <p className="text-slate-500 text-[11px]">💡 Küçük resim (thumbnail) otomatik olarak SONRA görselinden alınır.</p>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => setIsAddBeforeAfterModalOpen(false)}
                  className="px-6 py-3 rounded-none border border-slate-700 text-slate-300 font-bold cursor-pointer hover:border-slate-500 transition-colors">
                  İptal
                </button>
                <button type="submit"
                  className="px-6 py-3 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer transition-colors">
                  {editingBeforeAfterId ? 'GÜNCELLE' : 'KAYDET'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 3: Add or Edit Hero Slide */}
      {isAddHeroModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-none p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-xl font-bold text-white">
                {editingHeroId ? 'Hero Slaytını Düzenle' : 'Yeni Hero Slayt Ekle'}
              </h2>
              <button
                onClick={() => setIsAddHeroModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleHeroSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-700 dark:text-slate-300 font-bold block">Kategori Rozeti</label>
                  <input
                    type="text"
                    required
                    value={heroForm.category}
                    onChange={(e) => setHeroForm((prev) => ({ ...prev, category: e.target.value }))}
                    placeholder="KENTSEL DÖNÜŞÜM"
                    className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500 uppercase transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-700 dark:text-slate-300 font-bold block">Hedef Link</label>
                  <input
                    type="text"
                    value={heroForm.link}
                    onChange={(e) => setHeroForm((prev) => ({ ...prev, link: e.target.value }))}
                    placeholder="/hizmetler#kentsel-donusum"
                    className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 font-mono focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 dark:text-slate-300 font-bold block">Ana Başlık *</label>
                <input
                  type="text"
                  required
                  value={heroForm.title}
                  onChange={(e) => setHeroForm((prev) => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 uppercase font-bold focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-300 font-bold block">Yayın Durumu</label>
                <select value={heroForm.publication_status} onChange={(e) => setHeroForm((prev) => ({ ...prev, publication_status: e.target.value as PublicationStatus }))} className="w-full px-4 py-3 bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-amber-500">
                  <option value="published">Yayında</option><option value="draft">Taslak</option><option value="archived">Arşivde</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 dark:text-slate-300 font-bold block">Açıklama</label>
                <textarea
                  rows={3}
                  value={heroForm.description}
                  onChange={(e) => setHeroForm((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-700 dark:text-slate-300 font-bold block">Arka Plan Görsel URL *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={heroForm.image}
                    onChange={(e) => setHeroForm((prev) => ({ ...prev, image: e.target.value }))}
                    placeholder="https://..."
                    className="flex-1 px-4 py-3 rounded-none bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 font-mono focus:outline-none focus:border-amber-500 transition-colors"
                  />
                  <label className="px-4 py-2.5 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 cursor-pointer shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>Yükle</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e, (url) => setHeroForm((prev) => ({ ...prev, image: url })))
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setPreviewContent({ type: 'hero', data: { id: editingHeroId || 'preview', ...heroForm } })} className="px-6 py-3 border border-blue-500/30 text-blue-400 font-bold inline-flex items-center gap-2"><Eye className="w-4 h-4" /> Önizle</button>
                <button
                  type="button"
                  onClick={() => setIsAddHeroModalOpen(false)}
                  className="px-6 py-3 rounded-none border border-slate-700 text-slate-300 font-bold cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer"
                >
                  {editingHeroId ? 'GÜNCELLE' : 'KAYDET'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {previewContent && (
        <div className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm p-4 sm:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto bg-slate-950 border border-slate-700 shadow-2xl">
            <div className="sticky top-0 z-20 bg-slate-900 border-b border-slate-700 px-5 py-4 flex items-center justify-between">
              <div><span className="text-[10px] text-amber-400 font-bold tracking-widest">YAYIN ÖNCESİ</span><h2 className="font-black text-white">İçerik Önizlemesi</h2></div>
              <button onClick={() => setPreviewContent(null)} className="w-10 h-10 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center"><X className="w-5 h-5" /></button>
            </div>
            {previewContent.type === 'project' ? (
              <div>
                <section className="relative h-[55vh] min-h-96">
                  {previewContent.data.cover_image ? (
                    <img src={previewContent.data.cover_image} alt={previewContent.data.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 bg-slate-900 flex items-center justify-center text-slate-600">
                      <div className="text-center"><ImageIcon className="w-12 h-12 mx-auto mb-3" /><span className="text-xs">Kapak görseli henüz eklenmedi</span></div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/20" />
                  <div className="absolute inset-x-0 bottom-0 p-8 sm:p-12">
                    <span className="text-xs font-bold text-amber-400 tracking-widest">{previewContent.data.category}</span>
                    <h1 className="text-3xl sm:text-5xl font-black text-white mt-3 max-w-4xl">{previewContent.data.title}</h1>
                    <p className="text-slate-300 mt-4 max-w-2xl">{previewContent.data.description}</p>
                  </div>
                </section>
                <div className="p-8 sm:p-12 grid md:grid-cols-3 gap-8">
                  <div><span className="text-xs text-slate-500">LOKASYON</span><p className="text-xl text-white mt-2">{previewContent.data.location}</p></div>
                  <div><span className="text-xs text-slate-500">YIL</span><p className="text-xl text-white mt-2">{previewContent.data.year}</p></div>
                  <div><span className="text-xs text-slate-500">DURUM</span><p className="text-xl text-white mt-2">{previewContent.data.status}</p></div>
                  <p className="md:col-span-3 text-slate-300 leading-7 whitespace-pre-wrap">{previewContent.data.long_description || previewContent.data.description}</p>
                </div>
              </div>
            ) : (
              <section className="relative h-[70vh] min-h-[520px]">
                {previewContent.data.image ? (
                  <img src={previewContent.data.image} alt={previewContent.data.title} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-slate-900 flex items-center justify-center text-slate-600">
                    <div className="text-center"><ImageIcon className="w-12 h-12 mx-auto mb-3" /><span className="text-xs">Hero görseli henüz eklenmedi</span></div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-black/30" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 p-8 sm:p-16 max-w-4xl">
                  <span className="inline-block px-3 py-1 border border-amber-500/40 bg-amber-500/20 text-amber-400 text-xs font-bold tracking-widest">{previewContent.data.category}</span>
                  <h1 className="text-3xl sm:text-6xl font-black text-white mt-5 leading-tight">{previewContent.data.title}</h1>
                  <p className="text-slate-200 mt-5 max-w-2xl text-lg">{previewContent.data.description}</p>
                  <span className="inline-flex mt-6 text-amber-400 text-sm font-bold">DETAYLI İNCELE →</span>
                </div>
              </section>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
