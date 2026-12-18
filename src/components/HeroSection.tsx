import React, { useRef, useState } from 'react';
import { ArrowDownRight, Image as ImageIcon, MessageCircle } from 'lucide-react';
import { HERO_CATALOG_CARDS, WHATSAPP_URL } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { computeTilt } from '../utils/portfolioMath';
import { FourPointStar } from './FourPointStar';
import { MagneticButton } from './MagneticButton';
import { MaskedHeading } from './MaskedHeading';

interface HeroSectionProps {
  onSelectCatalogs: (theme: 'construart' | 'festa' | 'cestas') => void;
}

const CARD_PALETTE = {
  construart: {
    bg: 'from-[#EAF1FA] to-[#DCE8F6]',
    bar: 'bg-[#1F4A85]',
    accentBar: 'bg-[#F2B705]',
    text: 'text-[#1F4A85]',
    border: 'border-[#1F4A85]/18',
  },
  festa: {
    bg: 'from-[#FDF0EC] to-[#F7D7CE]',
    bar: 'bg-[#C4604F]',
    accentBar: 'bg-[#F0A08C]',
    text: 'text-[#B85445]',
    border: 'border-[#C4604F]/22',
  },
  cestas: {
    bg: 'from-[#FAF2EA] to-[#EFE0D1]',
    bar: 'bg-[#946B50]',
    accentBar: 'bg-[#D7B293]',
    text: 'text-[#7F5941]',
    border: 'border-[#946B50]/18',
  },
};

export function HeroSection({ onSelectCatalogs }: HeroSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt(computeTilt(nx, ny, 7));
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setHoveredIdx(null);
  };

  const getSlotStyle = (cardIdx: number): React.CSSProperties => {
    const isHovered = hoveredIdx === cardIdx;

    // 0 = Construart (left), 1 = Sua Festa na Caixa (center), 2 = Cestas Julia Gomes (right)
    // Each card stays anchored in its own spot so clicking never misses while hovering.
    if (cardIdx === 1) {
      const transform = reducedMotion
        ? `translate3d(-50%, ${isHovered ? -8 : 0}px, 0) scale(${isHovered ? 1.04 : 1})`
        : `translate3d(-50%, ${isHovered ? -10 : 0}px, 44px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${isHovered ? 1.04 : 1})`;

      return {
        zIndex: isHovered ? 40 : 30,
        transform,
        transition: reducedMotion
          ? 'transform 0.25s ease'
          : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: 1,
      };
    }

    if (cardIdx === 0) {
      const transform = reducedMotion
        ? `translate3d(-112%, ${isHovered ? 18 : 44}px, 0) rotateZ(${isHovered ? -2 : -9}deg) scale(${isHovered ? 0.96 : 0.86})`
        : `translate3d(-112%, ${isHovered ? 16 : 44}px, ${isHovered ? 56 : 0}px) rotateX(${tilt.rotateX * 0.5}deg) rotateY(${tilt.rotateY * 0.5}deg) rotateZ(${isHovered ? -1 : -9}deg) scale(${isHovered ? 0.98 : 0.86})`;

      return {
        zIndex: isHovered ? 40 : 15,
        transform,
        transition: reducedMotion
          ? 'transform 0.25s ease'
          : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: 1,
      };
    }

    // cardIdx === 2 (right)
    const transform = reducedMotion
      ? `translate3d(12%, ${isHovered ? 20 : 48}px, 0) rotateZ(${isHovered ? 2 : 8}deg) scale(${isHovered ? 0.96 : 0.86})`
      : `translate3d(12%, ${isHovered ? 18 : 48}px, ${isHovered ? 56 : 0}px) rotateX(${tilt.rotateX * 0.5}deg) rotateY(${tilt.rotateY * 0.5}deg) rotateZ(${isHovered ? 1 : 8}deg) scale(${isHovered ? 0.98 : 0.86})`;

    return {
      zIndex: isHovered ? 40 : 15,
      transform,
      transition: reducedMotion
        ? 'transform 0.25s ease'
        : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
      opacity: 1,
    };
  };

  return (
    <section
      id="topo"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#F7F1ED] pb-20 pt-28 md:pb-28 md:pt-36 editorial-grain"
    >
      {/* Morphing organic salmon blob */}
      <div
        aria-hidden="true"
        className="animate-blob-a pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-[58%_42%_46%_54%/44%_58%_42%_56%] bg-[#F0A08C]/38 blur-[2px] md:h-[520px] md:w-[520px]"
      />
      <div
        aria-hidden="true"
        className="animate-blob-b pointer-events-none absolute -left-28 bottom-4 h-[260px] w-[260px] rounded-[42%_58%_54%_46%/58%_42%_56%_44%] bg-[#F0A08C]/24 md:h-[360px] md:w-[360px]"
      />

      {/* Fine oval decorative line */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 420"
        fill="none"
        className="pointer-events-none absolute right-[4%] top-[14%] hidden w-[540px] opacity-35 lg:block"
      >
        <ellipse
          cx="300"
          cy="210"
          rx="270"
          ry="150"
          transform="rotate(-14 300 210)"
          stroke="#C4604F"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial typography column */}
        <div className="lg:col-span-6">
          <div className="mb-5 flex items-center gap-2.5 text-[13px] font-medium text-[#7C6A67]">
            <FourPointStar size={14} className="text-[#C4604F]" />
            <span>Portfólio · Social media e design</span>
          </div>

          <MaskedHeading
            as="h1"
            immediate
            lines={['Seu feed', 'organizado,', 'sua marca']}
            accentWord="lembrada"
            accentLineIndex={2}
            className="font-display-title text-[clamp(2.5rem,5.2vw,4.35rem)] text-[#B85445]"
            accentClassName="text-[#C4604F]"
          />

          <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.7] text-[#5E4F4D] md:text-[17px]">
            Posts, stories, catálogos e identidade visual para negócios que querem ser vistos e lembrados no Instagram.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] rounded-full bg-[#C4604F] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(196,96,79,0.7)] transition-colors hover:bg-[#B85445]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Quero organizar meu feed</span>
            </MagneticButton>

            <a
              href="#trabalhos"
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-full border border-[#5E4F4D]/22 bg-white/55 px-6 py-3.5 text-sm font-semibold text-[#3E312F] transition-colors hover:border-[#C4604F] hover:text-[#B85445]"
            >
              <span>Ver trabalhos</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>

          {/* Quiet horizontal editorial divider */}
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#5E4F4D]/12 pt-5 text-xs font-medium text-[#7C6A67]">
            <span>Lojas e comércios locais</span>
            <span aria-hidden="true">·</span>
            <span>Docerias e presentes</span>
            <span aria-hidden="true">·</span>
            <span>Materiais de construção</span>
          </div>
        </div>

        {/* Right interactive 3D floating catalog deck */}
        <div className="relative lg:col-span-6">
          <div className="perspective-1600 relative mx-auto h-[380px] w-full max-w-[560px] sm:h-[465px]">
            {/* Decorative 4-point stars */}
            <FourPointStar
              size={22}
              className="pointer-events-none absolute left-4 top-6 z-40 text-[#C4604F]/80"
            />
            <FourPointStar
              size={14}
              className="pointer-events-none absolute bottom-10 right-6 z-40 text-[#C4604F]"
            />

            {HERO_CATALOG_CARDS.map((card, idx) => {
              const isFeatured = hoveredIdx === idx || (hoveredIdx === null && idx === 1);
              const floatClass =
                idx === 0 ? 'animate-float-b' : idx === 1 ? 'animate-float-a' : 'animate-float-c';

              return (
                <div
                  key={card.id}
                  data-testid={`hero-catalog-slot-${idx}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="absolute left-1/2 top-2 w-[44%] will-change-transform sm:top-4 sm:w-[240px]"
                  style={getSlotStyle(idx)}
                >
                  <button
                    type="button"
                    data-cursor="abrir"
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx(null)}
                    onClick={() => onSelectCatalogs(card.theme)}
                    aria-label={`Ir para a capa do catálogo ${card.brand}`}
                    className={`${floatClass} block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4604F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F1ED] rounded-[20px]`}
                  >
                    <HeroCatalogCard card={card} featured={isFeatured} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroCatalogCard({
  card,
  featured = false,
}: {
  card: (typeof HERO_CATALOG_CARDS)[number];
  featured?: boolean;
}) {
  const style = CARD_PALETTE[card.theme];

  return (
    <div
      className={`relative flex aspect-[376/532] w-full flex-col justify-between overflow-hidden rounded-[20px] border ${style.border} bg-white ${
        featured
          ? 'shadow-[0_32px_60px_-24px_rgba(94,79,77,0.36)]'
          : 'shadow-[0_24px_46px_-22px_rgba(94,79,77,0.24)]'
      }`}
    >
      {card.imageUrl ? (
        <>
          <img
            src={card.imageUrl}
            alt={`Capa do catálogo ${card.brand}`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
          {/* Subtle book spine shadow for 3D catalog realism */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/14 via-black/[0.04] to-transparent"
          />
        </>
      ) : (
        <div className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${style.bg} p-4 sm:p-5`}>
          <div className="relative z-10 flex items-center justify-between text-[10px] font-medium text-[#7C6A67]">
            <span className={style.text}>{card.slotCode}</span>
            <span>Catálogo</span>
          </div>
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#5E4F4D]/30 bg-white/75 text-[#5E4F4D]/70">
              <ImageIcon className="h-4 w-4 stroke-[1.5]" />
            </div>
            <p className={`mt-3 font-serif-accent text-[1.45rem] leading-tight sm:text-[1.7rem] ${style.text}`}>
              {card.brand}
            </p>
          </div>
          <div className="relative z-10 border-t border-[#5E4F4D]/12 pt-2.5 text-center text-[10px] font-medium text-[#7C6A67]">
            Espaço para capa do catálogo
          </div>
        </div>
      )}
    </div>
  );
}
