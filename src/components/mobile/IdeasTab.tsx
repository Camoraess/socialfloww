import { ArrowUpRight, CalendarPlus, Link2, Music2, Trash2 } from 'lucide-react';
import {
  BRAND_MAP,
  IDEA_CATEGORIES,
  type ContentIdea,
  type IdeaCategory,
} from '../../data/socialAppData';

interface IdeasTabProps {
  ideas: ContentIdea[];
  categoryFilter: IdeaCategory | 'all';
  onChangeCategory: (category: IdeaCategory | 'all') => void;
  onTransformToPost: (idea: ContentIdea) => void;
  onDeleteIdea: (ideaId: string) => void;
}

const CATEGORY_BADGE_MAP: Record<IdeaCategory, string> = {
  Educativo:
    'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200',
  'Venda/Oferta':
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200',
  Bastidores:
    'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200',
  Engajamento:
    'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-200',
};

export function IdeasTab({
  ideas,
  categoryFilter,
  onChangeCategory,
  onTransformToPost,
  onDeleteIdea,
}: IdeasTabProps) {
  const filtered =
    categoryFilter === 'all'
      ? ideas
      : ideas.filter((idea) => idea.category === categoryFilter);

  return (
    <div className="space-y-4 px-4 py-4 pb-6">
      <div>
        <h1 className="text-[20px] font-bold tracking-tight text-[#3E312F] dark:text-[#F6EEE9]">
          Banco de{' '}
          <span className="font-serif-accent text-[22px] font-normal text-[#B85445] dark:text-[#EE9481]">
            ideias
          </span>
        </h1>
        <p className="text-[11px] font-medium text-[#7C6A67] dark:text-[#B9ABA4]">
          Salve ganchos, áudios e referências para transformar em post
        </p>
      </div>

      {/* Category Filter Row */}
      <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-0.5">
        <button
          type="button"
          onClick={() => onChangeCategory('all')}
          className={`min-h-[34px] shrink-0 rounded-full border px-3 text-[11px] font-semibold transition ${
            categoryFilter === 'all'
              ? 'border-[#C4604F] bg-[#C4604F] text-white dark:border-[#E07D69] dark:bg-[#E07D69] dark:text-[#1A1312]'
              : 'border-[#DFCFC6] bg-white text-[#5E4F4D] hover:border-[#C4604F]/60 dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#D9CBC4]'
          }`}
        >
          Todas ({ideas.length})
        </button>
        {IDEA_CATEGORIES.map((category) => {
          const count = ideas.filter((i) => i.category === category).length;
          const active = categoryFilter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onChangeCategory(category)}
              className={`min-h-[34px] shrink-0 rounded-full border px-3 text-[11px] font-semibold transition ${
                active
                  ? 'border-[#C4604F] bg-[#C4604F] text-white dark:border-[#E07D69] dark:bg-[#E07D69] dark:text-[#1A1312]'
                  : 'border-[#DFCFC6] bg-white text-[#5E4F4D] hover:border-[#C4604F]/60 dark:border-[#3A302E] dark:bg-[#221C1B] dark:text-[#D9CBC4]'
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Notepad Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DFCFC6] bg-white/70 p-6 text-center dark:border-[#3A302E] dark:bg-[#221C1B]/60">
          <p className="text-sm font-semibold text-[#5E4F4D] dark:text-[#D9CBC4]">
            Nenhuma ideia nesta categoria.
          </p>
          <p className="mt-1 text-xs text-[#7C6A67] dark:text-[#A99B95]">
            Use o botão + para anotar um novo gancho ou áudio em alta.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((idea) => {
            const brand = BRAND_MAP[idea.brandId];
            return (
              <li
                key={idea.id}
                className="space-y-2.5 rounded-2xl border border-[#E7DAD2] bg-white p-3.5 shadow-xs dark:border-[#3A302E] dark:bg-[#221C1B]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${CATEGORY_BADGE_MAP[idea.category]}`}
                    >
                      {idea.category}
                    </span>
                    <span className="text-[11px] font-semibold text-[#7C6A67] dark:text-[#B9ABA4]">
                      {brand.shortName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteIdea(idea.id)}
                    aria-label={`Excluir ideia ${idea.title}`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#9D8B85] transition hover:bg-red-50 hover:text-red-600 dark:text-[#8E7F79] dark:hover:bg-red-500/15 dark:hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div>
                  <h3 className="text-[14px] font-bold text-[#3E312F] dark:text-[#F6EEE9]">
                    {idea.title}
                  </h3>
                  <p className="mt-1 border-l-2 border-[#F0A08C] pl-2.5 text-[12.5px] leading-relaxed text-[#5E4F4D] italic dark:border-[#C4604F] dark:text-[#D5C7C0]">
                    {idea.hook}
                  </p>
                </div>

                {(idea.audioNote || idea.referenceUrl) && (
                  <div className="space-y-1 text-[11.5px] text-[#7C6A67] dark:text-[#B9ABA4]">
                    {idea.audioNote && (
                      <div className="flex items-center gap-1.5">
                        <Music2 className="h-3.5 w-3.5 shrink-0 text-[#C4604F] dark:text-[#EE9481]" />
                        <span className="truncate">{idea.audioNote}</span>
                      </div>
                    )}
                    {idea.referenceUrl && (
                      <a
                        href={idea.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex max-w-full items-center gap-1.5 font-medium text-[#B85445] hover:underline dark:text-[#EE9481]"
                      >
                        <Link2 className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">Ver referência</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" />
                      </a>
                    )}
                  </div>
                )}

                <div className="border-t border-[#F0E5DF] pt-2.5 dark:border-[#342B29]">
                  <button
                    type="button"
                    onClick={() => onTransformToPost(idea)}
                    className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#C4604F]/10 px-3 text-[12.5px] font-bold text-[#A94B3B] transition hover:bg-[#C4604F]/18 active:scale-[0.98] dark:bg-[#E07D69]/18 dark:text-[#F4B4A7] dark:hover:bg-[#E07D69]/28"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    Transformar em post
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
