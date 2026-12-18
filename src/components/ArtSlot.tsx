import { Image as ImageIcon } from 'lucide-react';
import type { ArtSlotItem } from '../data/portfolio';

interface ArtSlotProps {
  item: ArtSlotItem;
  onOpen?: (item: ArtSlotItem) => void;
  variant?: 'default' | 'alt' | 'compact';
  className?: string;
}

const THEME_STYLES: Record<
  ArtSlotItem['theme'],
  {
    surface: string;
    border: string;
    accent: string;
    bar: string;
    secondaryBar: string;
  }
> = {
  construart: {
    surface: 'from-[#EFF4FA] via-[#F7F9FC] to-[#E3ECF7]',
    border: 'border-[#204C86]/15',
    accent: 'text-[#1F4A85]',
    bar: 'bg-[#1F4A85]',
    secondaryBar: 'bg-[#F2B705]',
  },
  festa: {
    surface: 'from-[#FDF0EC] via-[#FFF8F6] to-[#F7DCD5]',
    border: 'border-[#C4604F]/18',
    accent: 'text-[#B85445]',
    bar: 'bg-[#E58A82]',
    secondaryBar: 'bg-[#F0A08C]',
  },
  cestas: {
    surface: 'from-[#FAF3EC] via-[#FFFBF7] to-[#F1E2D5]',
    border: 'border-[#9B7257]/18',
    accent: 'text-[#7F5941]',
    bar: 'bg-[#C99B78]',
    secondaryBar: 'bg-[#EED8C5]',
  },
  advocacia: {
    surface: 'from-[#F1EFED] via-[#FAF9F7] to-[#E4DFDB]',
    border: 'border-[#3E312F]/16',
    accent: 'text-[#3E312F]',
    bar: 'bg-[#3E312F]',
    secondaryBar: 'bg-[#9E8B7A]',
  },
  camila: {
    surface: 'from-[#F5E7E1] via-[#FBF6F3] to-[#EAD1C7]',
    border: 'border-[#C4604F]/20',
    accent: 'text-[#B85445]',
    bar: 'bg-[#C4604F]',
    secondaryBar: 'bg-[#F0A08C]',
  },
};

export function ArtSlot({
  item,
  onOpen,
  variant = 'default',
  className = '',
}: ArtSlotProps) {
  const palette = THEME_STYLES[item.theme];
  const hoverClass = variant === 'alt' ? 'art-card art-card-alt' : 'art-card';
  const isContain = item.imageFit === 'contain';

  const content = item.imageUrl ? (
    <div
      className={`group relative h-full w-full overflow-hidden rounded-[24px] border ${palette.border} ${
        isContain ? 'bg-white p-5' : 'bg-white'
      } shadow-[0_18px_40px_-28px_rgba(94,79,77,0.28)] ${className}`}
    >
      <img
        src={item.imageUrl}
        alt={`${item.brand} — ${item.title}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
          isContain ? 'object-contain' : `object-cover ${item.objectPosition ?? 'object-center'}`
        }`}
      />
    </div>
  ) : (
    <div
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] border ${palette.border} bg-gradient-to-br ${palette.surface} p-5 text-left ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-5 top-0 h-1 rounded-b-full ${palette.bar} opacity-75`}
      />
      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-medium text-[#7C6A67]">
        <span className={palette.accent}>
          {item.brand} · {item.slotCode}
        </span>
        <span className="whitespace-nowrap">{item.formatLabel}</span>
      </div>
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-4 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-[#5E4F4D]/30 bg-white/70 text-[#5E4F4D]/75">
          <ImageIcon className="h-5 w-5 stroke-[1.5]" />
        </div>
        <p className="mt-2 max-w-[24ch] text-[13px] font-semibold leading-snug text-[#3E312F]">
          {item.title}
        </p>
      </div>
      <div className="relative z-10 border-t border-[#5E4F4D]/10 pt-3 text-[11px] text-[#7C6A67]">
        Espaço para arte
      </div>
    </div>
  );

  if (!onOpen) {
    return <div className={item.aspectClass}>{content}</div>;
  }

  return (
    <button
      type="button"
      data-cursor="abrir"
      onClick={() => onOpen(item)}
      aria-label={`Abrir detalhes de ${item.brand} — ${item.title}`}
      className={`block w-full rounded-[24px] focus-visible:outline-offset-4 ${item.aspectClass} ${hoverClass}`}
    >
      {content}
    </button>
  );
}
