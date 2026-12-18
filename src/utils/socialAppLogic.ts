import {
  BRAND_IMAGE_LIBRARY,
  BRAND_MAP,
  CHECKLIST_LABELS,
  STATUS_MAP,
  type BrandId,
  type ContentIdea,
  type PostChecklist,
  type PostStatus,
  type SocialPost,
} from '../data/socialAppData.ts';

export const MONTH_NAMES_PT = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

export const WEEKDAYS_SHORT_PT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayIso(now: Date = new Date()): string {
  return toIsoDate(now);
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map((v) => Number(v));
  return new Date(y || 2026, (m || 1) - 1, d || 1);
}

export function formatShortDatePt(iso: string): string {
  const date = parseIsoDate(iso);
  const day = String(date.getDate()).padStart(2, '0');
  const month = MONTH_NAMES_PT[date.getMonth()].slice(0, 3).toLowerCase();
  return `${day} ${month}`;
}

export function formatFullDatePt(iso: string, todayIso?: string): string {
  if (todayIso && iso === todayIso) {
    return `Hoje · ${formatShortDatePt(iso)}`;
  }
  const date = parseIsoDate(iso);
  const weekday = WEEKDAYS_SHORT_PT[date.getDay()];
  const day = date.getDate();
  const month = MONTH_NAMES_PT[date.getMonth()];
  return `${weekday}, ${day} de ${month}`;
}

export interface CalendarCell {
  iso: string;
  dayNumber: number;
  inCurrentMonth: boolean;
}

export function buildMonthGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstDay = new Date(year, monthIndex, 1);
  const startWeekday = firstDay.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, monthIndex, 0).getDate();

  const cells: CalendarCell[] = [];

  for (let i = startWeekday - 1; i >= 0; i -= 1) {
    const d = new Date(year, monthIndex - 1, daysInPrevMonth - i);
    cells.push({ iso: toIsoDate(d), dayNumber: d.getDate(), inCurrentMonth: false });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const d = new Date(year, monthIndex, day);
    cells.push({ iso: toIsoDate(d), dayNumber: day, inCurrentMonth: true });
  }

  const remainder = cells.length % 7;
  const trailing = remainder === 0 ? 0 : 7 - remainder;
  for (let day = 1; day <= trailing; day += 1) {
    const d = new Date(year, monthIndex + 1, day);
    cells.push({ iso: toIsoDate(d), dayNumber: day, inCurrentMonth: false });
  }

  return cells;
}

export function filterPostsByBrand(posts: SocialPost[], brandId: BrandId): SocialPost[] {
  if (brandId === 'all') return posts;
  return posts.filter((p) => p.brandId === brandId);
}

export function filterIdeasByBrand(ideas: ContentIdea[], brandId: BrandId): ContentIdea[] {
  if (brandId === 'all') return ideas;
  return ideas.filter((idea) => idea.brandId === brandId);
}

export interface HomeSummary {
  todayCount: number;
  pendingApprovalCount: number;
  inProductionCount: number;
  upcomingPosts: SocialPost[];
}

export function computeHomeSummary(posts: SocialPost[], todayIso: string): HomeSummary {
  const todayCount = posts.filter((p) => p.date === todayIso).length;
  const pendingApprovalCount = posts.filter((p) => p.status === 'aprovacao').length;
  const inProductionCount = posts.filter((p) => p.status === 'producao').length;

  const upcomingPosts = posts
    .filter((p) => p.status !== 'publicado' && p.date >= todayIso)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    })
    .slice(0, 6);

  return {
    todayCount,
    pendingApprovalCount,
    inProductionCount,
    upcomingPosts,
  };
}

export function searchAndFilterPosts(
  posts: SocialPost[],
  query: string,
  statusFilter: PostStatus | 'all'
): SocialPost[] {
  const normalized = query.trim().toLowerCase();
  return posts
    .filter((post) => {
      if (statusFilter !== 'all' && post.status !== statusFilter) return false;
      if (!normalized) return true;
      const brandName = BRAND_MAP[post.brandId].name.toLowerCase();
      return (
        post.title.toLowerCase().includes(normalized) ||
        post.caption.toLowerCase().includes(normalized) ||
        post.hashtags.toLowerCase().includes(normalized) ||
        post.format.toLowerCase().includes(normalized) ||
        brandName.includes(normalized)
      );
    })
    .sort((a, b) => {
      const aPublished = a.status === 'publicado' ? 1 : 0;
      const bPublished = b.status === 'publicado' ? 1 : 0;
      if (aPublished !== bPublished) return aPublished - bPublished;
      if (aPublished === 0) {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return a.time.localeCompare(b.time);
      }
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.time.localeCompare(a.time);
    });
}

export function countChecklistDone(checklist: PostChecklist): { done: number; total: number } {
  const total = CHECKLIST_LABELS.length;
  const done = CHECKLIST_LABELS.reduce((acc, item) => acc + (checklist[item.key] ? 1 : 0), 0);
  return { done, total };
}

export function convertIdeaToPost(idea: ContentIdea, targetDate: string): SocialPost {
  const fallbackImage = BRAND_IMAGE_LIBRARY[idea.brandId][0]?.url ?? '/assets/aistudio/1_a5ccb4b6.png';
  const format =
    idea.category === 'Bastidores'
      ? 'Reels'
      : idea.category === 'Educativo'
        ? 'Carrossel'
        : idea.category === 'Engajamento'
          ? 'Stories'
          : 'Post único';

  const brand = BRAND_MAP[idea.brandId];
  return {
    id: `post-from-idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    brandId: idea.brandId,
    title: idea.title,
    date: targetDate,
    time: '18:00',
    network: format === 'Stories' ? 'Stories' : 'Instagram',
    format,
    status: 'ideia',
    caption: `${idea.hook}${idea.audioNote ? `\n\nÁudio sugerido: ${idea.audioNote}` : ''}${idea.referenceUrl ? `\nReferência: ${idea.referenceUrl}` : ''}`,
    hashtags: `#${brand.name.replace(/\s+/g, '')} #${idea.category.replace(/\//g, '')} #ConteudoEstrategico`,
    imageUrl: fallbackImage,
    checklist: {
      artApproved: false,
      captionReviewed: false,
      bioLinkOk: false,
      timeChecked: false,
    },
    adjustmentNotes: [],
  };
}

export function buildPostShareSummary(post: SocialPost): string {
  const brand = BRAND_MAP[post.brandId];
  const status = STATUS_MAP[post.status];
  const { done, total } = countChecklistDone(post.checklist);
  return [
    `*${post.title}*`,
    `Marca: ${brand.name} (${brand.handle})`,
    `Data: ${formatShortDatePt(post.date)} às ${post.time}`,
    `Formato: ${post.format} · ${post.network}`,
    `Status: ${status.label} | Checklist: ${done}/${total}`,
    '',
    'Legenda:',
    post.caption,
    '',
    post.hashtags,
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}

export function buildWhatsAppShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or privacy mode errors cleanly
  }
}
