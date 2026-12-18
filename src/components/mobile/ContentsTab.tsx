import { CheckSquare, MessageSquareWarning, Search, X } from 'lucide-react';
import {
  BRAND_MAP,
  STATUS_LIST,
  type PostStatus,
  type SocialPost,
} from '../../data/socialAppData';
import {
  countChecklistDone,
  formatShortDatePt,
  searchAndFilterPosts,
} from '../../utils/socialAppLogic';
import { StatusBadge } from './StatusBadge';

interface ContentsTabProps {
  posts: SocialPost[];
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  statusFilter: PostStatus | 'all';
  onChangeStatusFilter: (status: PostStatus | 'all') => void;
  onSelectPost: (post: SocialPost) => void;
}

export function ContentsTab({
  posts,
  searchQuery,
  onChangeSearch,
  statusFilter,
  onChangeStatusFilter,
  onSelectPost,
}: ContentsTabProps) {
  const filtered = searchAndFilterPosts(posts, searchQuery, statusFilter);

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div>
        <h1 className="text-[20px] font-bold tracking-tight text-[#3E312F] dark:text-[#F6EEE9]">
          Conteúdos{' '}
          <span className="font-serif-accent text-[22px] font-normal text-[#B85445] dark:text-[#EE9481]">
            &amp; aprovação
          </span>
        </h1>
        <p className="text-[11px] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
          Toque em um post para ver o mockup, checklist e aprovar
        </p>
      </div>

      {/* Keyword Search */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C7974] dark:text-[#A99B95]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onChangeSearch(e.target.value)}
          placeholder="Buscar por título, legenda ou #hashtag..."
          aria-label="Buscar conteúdos"
          className="h-11 w-full rounded-2xl border border-[#DFCFC6] bg-white pr-9 pl-9 text-[13px] text-[#3E312F] placeholder:text-[#9D8B85] focus:border-[#C4604F] dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#F6EEE9] dark:placeholder:text-[#837570]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onChangeSearch('')}
            aria-label="Limpar busca"
            className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#7C6A67] hover:bg-[#F3E9E2] dark:text-[#B9ABA4] dark:hover:bg-[#322A28]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Status Filter Row */}
      <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-0.5">
        <button
          type="button"
          onClick={() => onChangeStatusFilter('all')}
          className={`min-h-[34px] shrink-0 rounded-full border px-3 text-[11px] font-semibold transition ${
            statusFilter === 'all'
              ? 'border-[#C4604F] bg-[#C4604F] text-white dark:border-[#E07D69] dark:bg-[#E07D69] dark:text-[#1A1312]'
              : 'border-[#DFCFC6] bg-white text-[#5E4F4D] hover:border-[#C4604F]/60 dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#D9CBC4]'
          }`}
        >
          Todos ({posts.length})
        </button>
        {STATUS_LIST.map((st) => {
          const count = posts.filter((p) => p.status === st.id).length;
          const active = statusFilter === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => onChangeStatusFilter(st.id)}
              className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition ${
                active
                  ? 'border-[#C4604F] bg-[#C4604F] text-white dark:border-[#E07D69] dark:bg-[#E07D69] dark:text-[#1A1312]'
                  : 'border-[#DFCFC6] bg-white text-[#5E4F4D] hover:border-[#C4604F]/60 dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#D9CBC4]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-white dark:bg-[#1A1312]' : st.dotClass}`}
                aria-hidden="true"
              />
              {st.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Posts List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DFCFC6] bg-white/70 p-6 text-center dark:border-[#3A302E] dark:bg-[#221C1B]/60">
          <p className="text-sm font-semibold text-[#5E4F4D] dark:text-[#D9CBC4]">
            Nenhum conteúdo encontrado.
          </p>
          <p className="mt-1 text-xs text-[#7C6A67] dark:text-[#A99B95]">
            Tente mudar o filtro de status ou limpar a busca.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((post) => {
            const brand = BRAND_MAP[post.brandId];
            const { done, total } = countChecklistDone(post.checklist);
            const hasAdjustments = post.adjustmentNotes.length > 0;
            return (
              <li key={post.id}>
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="w-full overflow-hidden rounded-2xl border border-[#E7DAD2] bg-white text-left shadow-xs transition hover:border-[#C4604F]/55 active:scale-[0.99] dark:border-[#3A302E] dark:bg-[#221C1B] dark:hover:border-[#E07D69]/55"
                >
                  <div className="flex gap-3 p-3">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F0E6DF] dark:bg-[#2F2725]">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full ${post.imageFit === 'contain' ? 'object-contain bg-white p-0.5' : 'object-cover'}`}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <span className="truncate text-[11px] font-semibold text-[#7C6A67] dark:text-[#B9ABA4]">
                          {brand.shortName} · {formatShortDatePt(post.date)} {post.time}
                        </span>
                        <StatusBadge status={post.status} compact />
                      </div>
                      <h3 className="line-clamp-1 text-[14px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
                        {post.title}
                      </h3>
                      <p className="line-clamp-1 text-[11.5px] text-[#7C6A67] dark:text-[#A99B95]">
                        {post.caption}
                      </p>
                      <div className="flex items-center gap-2.5 text-[11px] font-medium text-[#6C5C58] dark:text-[#C4B6B0]">
                        <span>{post.format}</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <CheckSquare className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          {done}/{total}
                        </span>
                        {hasAdjustments && (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
                            <MessageSquareWarning className="h-3.5 w-3.5" />
                            {post.adjustmentNotes.length} ajuste
                            {post.adjustmentNotes.length > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
