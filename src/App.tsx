import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppHeader } from './components/mobile/AppHeader';
import { BottomNav, type TabId } from './components/mobile/BottomNav';
import { CalendarTab } from './components/mobile/CalendarTab';
import { ContentsTab } from './components/mobile/ContentsTab';
import { HomeTab } from './components/mobile/HomeTab';
import { IdeasTab } from './components/mobile/IdeasTab';
import { OfflineIndicator } from './components/mobile/OfflineIndicator';
import { PostDetailModal } from './components/mobile/PostDetailModal';
import { QuickAddModal } from './components/mobile/QuickAddModal';
import { Toast, type ToastMessage } from './components/mobile/Toast';
import {
  createSeedIdeas,
  createSeedPosts,
  type BrandId,
  type ContentIdea,
  type IdeaCategory,
  type PostChecklist,
  type PostStatus,
  type SocialPost,
} from './data/socialAppData';
import {
  convertIdeaToPost,
  filterIdeasByBrand,
  filterPostsByBrand,
  getTodayIso,
  parseIsoDate,
  safeReadStorage,
  safeWriteStorage,
} from './utils/socialAppLogic';

const STORAGE_KEYS = {
  posts: 'camila_social_posts_v1',
  ideas: 'camila_social_ideas_v1',
  brand: 'camila_social_brand_v1',
  theme: 'camila_social_theme_v1',
};

export default function App() {
  const todayIso = useMemo(() => getTodayIso(), []);
  const todayDate = useMemo(() => parseIsoDate(todayIso), [todayIso]);

  const [posts, setPosts] = useState<SocialPost[]>(() =>
    safeReadStorage<SocialPost[]>(STORAGE_KEYS.posts, createSeedPosts())
  );
  const [ideas, setIdeas] = useState<ContentIdea[]>(() =>
    safeReadStorage<ContentIdea[]>(STORAGE_KEYS.ideas, createSeedIdeas())
  );
  const [selectedBrand, setSelectedBrand] = useState<BrandId>(() =>
    safeReadStorage<BrandId>(STORAGE_KEYS.brand, 'all')
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = safeReadStorage<'light' | 'dark' | null>(STORAGE_KEYS.theme, null);
    if (saved === 'light' || saved === 'dark') return saved;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  const [activeTab, setActiveTab] = useState<TabId>('inicio');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(todayIso);
  const [viewYear, setViewYear] = useState<number>(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(todayDate.getMonth());

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all');
  const [ideaCategory, setIdeaCategory] = useState<IdeaCategory | 'all'>('all');

  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [quickAddMode, setQuickAddMode] = useState<'post' | 'idea'>('post');
  const [quickAddDate, setQuickAddDate] = useState<string>(todayIso);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLElement | null>(null);

  const isDark = theme === 'dark';

  // Persist state in localStorage
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.posts, posts);
  }, [posts]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.ideas, ideas);
  }, [ideas]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.brand, selectedBrand);
  }, [selectedBrand]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.theme, theme);
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#211B1A' : '#C4604F');
    }
  }, [theme, isDark]);

  // Escape key closes active sheet/modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activePostId) setActivePostId(null);
        else if (quickAddOpen) setQuickAddOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePostId, quickAddOpen]);

  // Scroll back to top smoothly when switching main tabs
  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const showToast = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const visiblePosts = useMemo(
    () => filterPostsByBrand(posts, selectedBrand),
    [posts, selectedBrand]
  );

  const visibleIdeas = useMemo(
    () => filterIdeasByBrand(ideas, selectedBrand),
    [ideas, selectedBrand]
  );

  const pendingApprovalCount = useMemo(
    () => visiblePosts.filter((p) => p.status === 'aprovacao').length,
    [visiblePosts]
  );

  const activePost = useMemo(
    () => (activePostId ? posts.find((p) => p.id === activePostId) ?? null : null),
    [posts, activePostId]
  );

  const handleToggleChecklist = (postId: string, key: keyof PostChecklist) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              checklist: {
                ...post.checklist,
                [key]: !post.checklist[key],
              },
            }
          : post
      )
    );
  };

  const handleApprovePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              status: 'agendado',
              approvedAt: todayIso,
              checklist: { ...post.checklist, artApproved: true },
            }
          : post
      )
    );
    showToast('Post aprovado e marcado como Agendado!');
  };

  const handleRequestAdjustment = (postId: string, noteText: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              status: 'producao',
              adjustmentNotes: [
                {
                  id: `note-${Date.now()}`,
                  text: noteText,
                  createdAt: todayIso,
                },
                ...post.adjustmentNotes,
              ],
            }
          : post
      )
    );
    showToast('Ajuste registrado e enviado para Arte/Vídeo.', 'info');
  };

  const handleChangePostStatus = (postId: string, status: PostStatus) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, status } : post))
    );
    showToast('Status atualizado com sucesso.');
  };

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    setActivePostId(null);
    showToast('Post excluído.', 'info');
  };

  const handleAddPost = (newPost: SocialPost) => {
    setPosts((prev) => [newPost, ...prev]);
    setQuickAddOpen(false);
    const parsed = parseIsoDate(newPost.date);
    setSelectedDateIso(newPost.date);
    setViewYear(parsed.getFullYear());
    setViewMonth(parsed.getMonth());
    setActiveTab('calendario');
    showToast('Novo post salvo no calendário!');
  };

  const handleAddIdea = (newIdea: ContentIdea) => {
    setIdeas((prev) => [newIdea, ...prev]);
    setQuickAddOpen(false);
    setActiveTab('ideias');
    showToast('Ideia salva no banco de referências!');
  };

  const handleDeleteIdea = (ideaId: string) => {
    setIdeas((prev) => prev.filter((i) => i.id !== ideaId));
    showToast('Ideia removida.', 'info');
  };

  const handleTransformIdea = (idea: ContentIdea) => {
    const targetIso = selectedDateIso >= todayIso ? selectedDateIso : todayIso;
    const draft = convertIdeaToPost(idea, targetIso);
    setPosts((prev) => [draft, ...prev]);
    setIdeas((prev) => prev.filter((i) => i.id !== idea.id));
    const parsed = parseIsoDate(targetIso);
    setSelectedDateIso(targetIso);
    setViewYear(parsed.getFullYear());
    setViewMonth(parsed.getMonth());
    setActiveTab('calendario');
    showToast('Ideia transformada em rascunho no calendário!');
  };

  const handleGoToContents = (status: PostStatus | 'all' = 'all') => {
    setStatusFilter(status);
    setActiveTab('conteudos');
  };

  const handleGoToCalendar = (dateIso?: string) => {
    if (dateIso) {
      const parsed = parseIsoDate(dateIso);
      setSelectedDateIso(dateIso);
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
    setActiveTab('calendario');
  };

  const openQuickAdd = (mode: 'post' | 'idea' = 'post', dateIso: string = selectedDateIso) => {
    setQuickAddMode(mode);
    setQuickAddDate(dateIso);
    setQuickAddOpen(true);
  };

  return (
    <div
      className={`min-h-[100dvh] w-full overflow-x-clip transition-colors duration-200 sm:flex sm:items-center sm:justify-center sm:p-5 ${
        isDark ? 'studio-backdrop-dark' : 'studio-backdrop-light'
      }`}
    >
      {/* Clean Mobile Frame on Desktop / Fullscreen on Mobile (360px-430px) */}
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#F7F1ED] text-[#3E312F] sm:h-[min(856px,calc(100dvh-2.5rem))] sm:w-[412px] sm:rounded-[40px] sm:border-[8px] sm:border-[#2E2523] sm:shadow-[0_32px_70px_-24px_rgba(38,24,22,0.42)] dark:bg-[#181413] dark:text-[#F6EEE9] sm:dark:border-[#3A302E] sm:dark:shadow-[0_36px_80px_-20px_rgba(0,0,0,0.7)]">
        {/* Top subtle speaker notch on desktop frame only */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden shrink-0 items-center justify-center bg-[#FBF8F5] pt-2 pb-1 sm:flex dark:bg-[#211B1A]"
        >
          <span className="h-1.5 w-16 rounded-full bg-[#DED0C7] dark:bg-[#3F3532]" />
        </div>

        {/* Sticky Top App Header */}
        <AppHeader
          selectedBrand={selectedBrand}
          onChangeBrand={setSelectedBrand}
          isDark={isDark}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onInstalled={() => showToast('App Camila Social instalado!')}
        />

        {/* Offline Banner (only shown when disconnected) */}
        <OfflineIndicator />

        {/* Scrollable Main Content Viewport */}
        <main
          ref={scrollContainerRef}
          className="app-scroll flex-1"
          aria-label="Conteúdo principal"
        >
          {activeTab === 'inicio' && (
            <HomeTab
              posts={visiblePosts}
              selectedBrand={selectedBrand}
              todayIso={todayIso}
              onSelectPost={(post) => setActivePostId(post.id)}
              onGoToContents={handleGoToContents}
              onGoToCalendar={handleGoToCalendar}
            />
          )}

          {activeTab === 'calendario' && (
            <CalendarTab
              posts={visiblePosts}
              todayIso={todayIso}
              selectedDateIso={selectedDateIso}
              viewYear={viewYear}
              viewMonth={viewMonth}
              onChangeMonth={(y, m) => {
                setViewYear(y);
                setViewMonth(m);
              }}
              onSelectDate={setSelectedDateIso}
              onSelectPost={(post) => setActivePostId(post.id)}
              onAddPostForDate={(dateIso) => openQuickAdd('post', dateIso)}
            />
          )}

          {activeTab === 'conteudos' && (
            <ContentsTab
              posts={visiblePosts}
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
              statusFilter={statusFilter}
              onChangeStatusFilter={setStatusFilter}
              onSelectPost={(post) => setActivePostId(post.id)}
            />
          )}

          {activeTab === 'ideias' && (
            <IdeasTab
              ideas={visibleIdeas}
              categoryFilter={ideaCategory}
              onChangeCategory={setIdeaCategory}
              onTransformToPost={handleTransformIdea}
              onDeleteIdea={handleDeleteIdea}
            />
          )}
        </main>

        {/* Sticky Bottom Navigation Bar with + Quick-Add */}
        <BottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onQuickAdd={() => openQuickAdd(activeTab === 'ideias' ? 'idea' : 'post', selectedDateIso)}
          pendingCount={pendingApprovalCount}
        />

        {/* Post Preview / Checklist / Approval Modal */}
        {activePost && (
          <PostDetailModal
            post={activePost}
            todayIso={todayIso}
            onClose={() => setActivePostId(null)}
            onToggleChecklist={handleToggleChecklist}
            onApprove={handleApprovePost}
            onRequestAdjustment={handleRequestAdjustment}
            onChangeStatus={handleChangePostStatus}
            onDelete={handleDeletePost}
            onNotify={showToast}
          />
        )}

        {/* Quick-Add Post / Idea Sheet */}
        {quickAddOpen && (
          <QuickAddModal
            defaultBrand={selectedBrand}
            defaultDateIso={quickAddDate}
            initialMode={quickAddMode}
            onClose={() => setQuickAddOpen(false)}
            onAddPost={handleAddPost}
            onAddIdea={handleAddIdea}
          />
        )}

        {/* Transient Toast inside phone frame */}
        <Toast toast={toast} />
      </div>
    </div>
  );
}
