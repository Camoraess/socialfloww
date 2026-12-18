import {
  ArrowRight,
  CalendarClock,
  ChevronRight,
  Clock,
  Palette,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_MAP,
  type BrandId,
  type PostStatus,
  type SocialPost,
} from '../../data/socialAppData';
import {
  computeHomeSummary,
  formatFullDatePt,
  formatShortDatePt,
} from '../../utils/socialAppLogic';
import { StatusBadge } from './StatusBadge';

interface HomeTabProps {
  posts: SocialPost[];
  selectedBrand: BrandId;
  todayIso: string;
  onSelectPost: (post: SocialPost) => void;
  onGoToContents: (status?: PostStatus | 'all') => void;
  onGoToCalendar: (dateIso?: string) => void;
}

export function HomeTab({
  posts,
  selectedBrand,
  todayIso,
  onSelectPost,
  onGoToContents,
  onGoToCalendar,
}: HomeTabProps) {
  const summary = computeHomeSummary(posts, todayIso);
  const brandLabel =
    selectedBrand === 'all' ? 'Todas as marcas' : BRAND_MAP[selectedBrand].name;

  return (
    <div className="space-y-5 px-4 py-4 pb-6">
      {/* Greeting / Editorial Context */}
      <section className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold tracking-wider text-[#B85445] uppercase dark:text-[#EE9481]">
            {formatFullDatePt(todayIso)}
          </p>
          <span className="truncate text-[11px] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
            {brandLabel}
          </span>
        </div>
        <h1 className="text-[22px] leading-tight font-bold tracking-tight text-[#3E312F] dark:text-[#F6EEE9]">
          Olá, Camila{' '}
          <span className="font-serif-accent text-[25px] font-normal text-[#B85445] dark:text-[#EE9481]">
            — sua rotina
          </span>
        </h1>
      </section>

      {/* Dynamic Summary KPI Cards */}
      <section aria-label="Resumo de conteúdos" className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => onGoToCalendar(todayIso)}
          className="group flex flex-col items-start gap-3 rounded-2xl border border-[#E7DAD2] bg-white p-3 text-left shadow-xs transition hover:border-[#C4604F]/50 active:scale-[0.98] dark:border-[#3A302E] dark:bg-[#221C1B] dark:hover:border-[#E07D69]/50"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C4604F]/12 text-[#B85445] dark:bg-[#E07D69]/18 dark:text-[#F4A696]">
            <CalendarClock className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[26px] leading-none font-bold text-[#3E312F] tabular-nums dark:text-[#F6EEE9]">
              {summary.todayCount}
            </div>
            <div className="mt-1.5 text-[11px] leading-[1.2] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
              Posts de hoje
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onGoToContents('aprovacao')}
          className="group flex flex-col items-start gap-3 rounded-2xl border border-[#E7DAD2] bg-white p-3 text-left shadow-xs transition hover:border-blue-500/50 active:scale-[0.98] dark:border-[#3A302E] dark:bg-[#221C1B] dark:hover:border-blue-400/50"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/12 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[26px] leading-none font-bold text-[#3E312F] tabular-nums dark:text-[#F6EEE9]">
              {summary.pendingApprovalCount}
            </div>
            <div className="mt-1.5 text-[11px] leading-[1.2] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
              Pendentes de aprovação
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onGoToContents('producao')}
          className="group flex flex-col items-start gap-3 rounded-2xl border border-[#E7DAD2] bg-white p-3 text-left shadow-xs transition hover:border-amber-500/50 active:scale-[0.98] dark:border-[#3A302E] dark:bg-[#221C1B] dark:hover:border-amber-400/50"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/14 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
            <Palette className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[26px] leading-none font-bold text-[#3E312F] tabular-nums dark:text-[#F6EEE9]">
              {summary.inProductionCount}
            </div>
            <div className="mt-1.5 text-[11px] leading-[1.2] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
              Em produção
            </div>
          </div>
        </button>
      </section>

      {/* Priority Banner if there are pending approvals */}
      {summary.pendingApprovalCount > 0 && (
        <button
          type="button"
          onClick={() => onGoToContents('aprovacao')}
          className="flex w-full items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#C4604F] to-[#B05242] p-3.5 text-left text-white shadow-sm shadow-[#C4604F]/20 transition hover:brightness-105 active:scale-[0.99] dark:from-[#9F4839] dark:to-[#7D362A]"
        >
          <div className="min-w-0">
            <p className="text-[13px] font-bold">
              {summary.pendingApprovalCount === 1
                ? '1 conteúdo aguardando aprovação'
                : `${summary.pendingApprovalCount} conteúdos aguardando aprovação`}
            </p>
            <p className="mt-0.5 text-[11px] text-white/85">
              Toque para revisar, aprovar ou pedir ajustes em 1 clique
            </p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20">
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      )}

      {/* Upcoming Scheduled Posts */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
            Próximos posts programados
          </h2>
          <button
            type="button"
            onClick={() => onGoToCalendar(todayIso)}
            className="text-[12px] font-semibold text-[#B85445] hover:underline dark:text-[#EE9481]"
          >
            Ver calendário
          </button>
        </div>

        {summary.upcomingPosts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DFCFC6] bg-white/70 p-6 text-center dark:border-[#3A302E] dark:bg-[#221C1B]/60">
            <p className="text-sm font-medium text-[#5E4F4D] dark:text-[#D9CBC4]">
              Nenhum post futuro encontrado para esta marca.
            </p>
            <p className="mt-1 text-xs text-[#7C6A67] dark:text-[#A99B95]">
              Toque no botão + abaixo para agendar um novo conteúdo.
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {summary.upcomingPosts.map((post) => {
              const brand = BRAND_MAP[post.brandId];
              const isToday = post.date === todayIso;
              return (
                <li key={post.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPost(post)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#E7DAD2] bg-white p-2.5 text-left transition hover:border-[#C4604F]/50 active:scale-[0.99] dark:border-[#3A302E] dark:bg-[#221C1B] dark:hover:border-[#E07D69]/50"
                  >
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#F0E6DF] dark:bg-[#2F2725]">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] font-semibold text-[#7C6A67] dark:text-[#B9ABA4]">
                          {brand.shortName} · {post.format}
                        </span>
                        <StatusBadge status={post.status} compact />
                      </div>
                      <p className="truncate text-[13.5px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
                        {post.title}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] font-medium text-[#7C6A67] tabular-nums dark:text-[#A99B95]">
                        <span
                          className={`inline-flex items-center gap-1 ${
                            isToday ? 'font-bold text-[#B85445] dark:text-[#EE9481]' : ''
                          }`}
                        >
                          <Clock className="h-3 w-3" />
                          {isToday ? 'Hoje' : formatShortDatePt(post.date)} · {post.time}
                        </span>
                        <span className="text-[#C9B9B0] dark:text-[#4D413E]">•</span>
                        <span>{post.network}</span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#B4A39B] dark:text-[#6E5F5A]" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
