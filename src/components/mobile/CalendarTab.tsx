import { useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
} from 'lucide-react';
import {
  BRAND_MAP,
  STATUS_LIST,
  STATUS_MAP,
  type SocialPost,
} from '../../data/socialAppData';
import {
  MONTH_NAMES_PT,
  WEEKDAYS_SHORT_PT,
  buildMonthGrid,
  formatFullDatePt,
} from '../../utils/socialAppLogic';
import { StatusBadge } from './StatusBadge';

interface CalendarTabProps {
  posts: SocialPost[];
  todayIso: string;
  selectedDateIso: string;
  viewYear: number;
  viewMonth: number;
  onChangeMonth: (year: number, month: number) => void;
  onSelectDate: (iso: string) => void;
  onSelectPost: (post: SocialPost) => void;
  onAddPostForDate: (iso: string) => void;
}

export function CalendarTab({
  posts,
  todayIso,
  selectedDateIso,
  viewYear,
  viewMonth,
  onChangeMonth,
  onSelectDate,
  onSelectPost,
  onAddPostForDate,
}: CalendarTabProps) {
  const cells = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth]);

  const postsByDate = useMemo(() => {
    const map = new Map<string, SocialPost[]>();
    posts.forEach((post) => {
      const list = map.get(post.date) ?? [];
      list.push(post);
      map.set(post.date, list);
    });
    map.forEach((list) => list.sort((a, b) => a.time.localeCompare(b.time)));
    return map;
  }, [posts]);

  const selectedPosts = postsByDate.get(selectedDateIso) ?? [];

  const handlePrevMonth = () => {
    if (viewMonth === 0) onChangeMonth(viewYear - 1, 11);
    else onChangeMonth(viewYear, viewMonth - 1);
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) onChangeMonth(viewYear + 1, 0);
    else onChangeMonth(viewYear, viewMonth + 1);
  };

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      {/* Month Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[20px] font-bold tracking-tight text-[#3E312F] dark:text-[#F6EEE9]">
            {MONTH_NAMES_PT[viewMonth]}{' '}
            <span className="font-serif-accent text-[22px] font-normal text-[#B85445] dark:text-[#EE9481]">
              {viewYear}
            </span>
          </h1>
          <p className="text-[11px] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
            Toque em um dia para ver os posts programados
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Mês anterior"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFCFC6] bg-white text-[#5E4F4D] transition hover:border-[#C4604F]/60 active:scale-[0.94] dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#E5D7D0]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Próximo mês"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFCFC6] bg-white text-[#5E4F4D] transition hover:border-[#C4604F]/60 active:scale-[0.94] dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#E5D7D0]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Calendar Card */}
      <section className="rounded-3xl border border-[#E7DAD2] bg-white p-3 shadow-xs dark:border-[#3A302E] dark:bg-[#221C1B]">
        <div className="mb-2 grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS_SHORT_PT.map((wd) => (
            <span
              key={wd}
              className="py-1 text-[10px] font-bold tracking-wide text-[#8C7974] uppercase dark:text-[#A99B95]"
            >
              {wd}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((cell) => {
            const dayPosts = postsByDate.get(cell.iso) ?? [];
            const isSelected = cell.iso === selectedDateIso;
            const isToday = cell.iso === todayIso;
            return (
              <button
                key={cell.iso}
                type="button"
                onClick={() => onSelectDate(cell.iso)}
                aria-label={`${cell.dayNumber} — ${dayPosts.length} post(s)`}
                aria-pressed={isSelected}
                className={`relative flex min-h-[44px] flex-col items-center justify-between rounded-xl py-1.5 transition active:scale-[0.93] ${
                  isSelected
                    ? 'bg-[#C4604F] text-white shadow-sm shadow-[#C4604F]/30 dark:bg-[#E07D69] dark:text-[#1A1312]'
                    : isToday
                      ? 'border border-[#C4604F]/60 bg-[#C4604F]/8 text-[#B85445] dark:border-[#E07D69]/60 dark:bg-[#E07D69]/12 dark:text-[#F4B4A7]'
                      : cell.inCurrentMonth
                        ? 'text-[#3E312F] hover:bg-[#F7F1ED] dark:text-[#F0E6E1] dark:hover:bg-[#2E2625]'
                        : 'text-[#C2B2AA] dark:text-[#5F524E]'
                }`}
              >
                <span className="text-[12px] leading-none font-semibold tabular-nums">
                  {cell.dayNumber}
                </span>
                <span className="mt-1 flex h-2 items-center justify-center gap-0.5">
                  {dayPosts.slice(0, 3).map((post) => (
                    <span
                      key={post.id}
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-white dark:bg-[#1A1312]' : STATUS_MAP[post.status].dotClass
                      }`}
                    />
                  ))}
                  {dayPosts.length > 3 && (
                    <span
                      className={`h-1 w-1 rounded-full ${
                        isSelected ? 'bg-white/80' : 'bg-[#7C6A67]'
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Status color legend */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-t border-[#F0E5DF] pt-2.5 dark:border-[#342B29]">
          {STATUS_LIST.map((st) => (
            <span
              key={st.id}
              className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6C5C58] dark:text-[#B9ABA4]"
            >
              <span className={`h-2 w-2 rounded-full ${st.dotClass}`} aria-hidden="true" />
              {st.label}
            </span>
          ))}
        </div>
      </section>

      {/* Selected Day's Posts */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
            {formatFullDatePt(selectedDateIso, todayIso)}
          </h2>
          <button
            type="button"
            onClick={() => onAddPostForDate(selectedDateIso)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[#C4604F]/12 px-3 text-[11px] font-semibold text-[#A94B3B] transition hover:bg-[#C4604F]/20 dark:bg-[#E07D69]/18 dark:text-[#F4B4A7]"
          >
            <Plus className="h-3.5 w-3.5" />
            Agendar
          </button>
        </div>

        {selectedPosts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DFCFC6] bg-white/70 p-5 text-center dark:border-[#3A302E] dark:bg-[#221C1B]/60">
            <p className="text-[13px] font-medium text-[#5E4F4D] dark:text-[#D9CBC4]">
              Nenhum post agendado para este dia.
            </p>
            <button
              type="button"
              onClick={() => onAddPostForDate(selectedDateIso)}
              className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#B85445] hover:underline dark:text-[#EE9481]"
            >
              <Plus className="h-3.5 w-3.5" /> Criar post nesta data
            </button>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {selectedPosts.map((post) => {
              const brand = BRAND_MAP[post.brandId];
              return (
                <li key={post.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPost(post)}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#E7DAD2] bg-white p-3 text-left transition hover:border-[#C4604F]/50 active:scale-[0.99] dark:border-[#3A302E] dark:bg-[#221C1B] dark:hover:border-[#E07D69]/50"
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
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7C6A67] tabular-nums dark:text-[#B9ABA4]">
                          <Clock className="h-3 w-3" /> {post.time} · {post.network}
                        </span>
                        <StatusBadge status={post.status} compact />
                      </div>
                      <p className="truncate text-[13.5px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
                        {post.title}
                      </p>
                      <p className="text-[11px] font-medium text-[#7C6A67] dark:text-[#A99B95]">
                        {brand.name} · <span className="font-semibold">{post.format}</span>
                      </p>
                    </div>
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
