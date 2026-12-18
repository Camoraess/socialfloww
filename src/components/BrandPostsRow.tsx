import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ArtSlotItem } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { clampValue } from '../utils/portfolioMath';
import { ArtSlot } from './ArtSlot';

interface BrandPostsRowProps {
  id: string;
  indexLabel: string;
  categoryLabel: string;
  brand: string;
  description: string;
  posts: ArtSlotItem[];
  accentColor: string;
  dotColors: [string, string];
  onOpenArt: (item: ArtSlotItem) => void;
}

export function BrandPostsRow({
  id,
  indexLabel,
  categoryLabel,
  brand,
  description,
  posts,
  accentColor,
  dotColors,
  onOpenArt,
}: BrandPostsRowProps) {
  const reducedMotion = usePrefersReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setIsScrollable(maxScroll > 4);
    setProgress(maxScroll > 0 ? clampValue(el.scrollLeft / maxScroll, 0, 1) : 0);
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    updateState();
    window.addEventListener('resize', updateState);
    return () => window.removeEventListener('resize', updateState);
  }, [updateState]);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = clampValue((e.clientX - rect.left) / rect.width, 0, 1);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({
      left: maxScroll * ratio,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrollable || e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = scrollRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = dragRef.current;
    const el = scrollRef.current;
    if (!s.active || !el) return;
    const dx = e.clientX - s.startX;
    if (Math.abs(dx) > 6) {
      s.moved = true;
      setIsDragging(true);
    }
    if (s.moved) {
      el.scrollLeft = s.startScrollLeft - dx * 1.15;
    }
  };

  const endDrag = () => {
    if (dragRef.current.active) {
      dragRef.current.active = false;
      setIsDragging(false);
    }
  };

  const handleArtOpen = useCallback(
    (item: ArtSlotItem) => {
      if (dragRef.current.moved) {
        dragRef.current.moved = false;
        return;
      }
      onOpenArt(item);
    },
    [onOpenArt]
  );

  return (
    <div id={id} className="relative pt-14 first:pt-12">
      {/* Brand Section Header */}
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-5 border-t border-[#5E4F4D]/12 pt-10 md:flex-row md:items-end">
          <div className="max-w-[54ch]">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.08em]" style={{ color: accentColor }}>
              <span>{indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
              <span className="ml-1 inline-flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dotColors[0] }} />
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dotColors[1] }} />
              </span>
            </div>
            <h3 className="mt-2 font-display-title text-[clamp(1.65rem,3vw,2.35rem)]" style={{ color: accentColor }}>
              {brand}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#5E4F4D]">
              {description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#7C6A67]">
              {posts.length} posts de feed
            </span>
            {isScrollable && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByStep('prev')}
                  disabled={!canScrollLeft}
                  aria-label={`Voltar posts de ${brand}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#5E4F4D]/20 bg-white text-[#3E312F] shadow-sm transition-colors hover:border-[#C4604F] hover:text-[#B85445] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByStep('next')}
                  disabled={!canScrollRight}
                  aria-label={`Avançar posts de ${brand}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#5E4F4D]/20 bg-white text-[#3E312F] shadow-sm transition-colors hover:border-[#C4604F] hover:text-[#B85445] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Independent Horizontal Posts Track */}
      <div className="relative mt-6">
        <div
          ref={scrollRef}
          data-testid={`posts-scroll-${id}`}
          onScroll={updateState}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          className={`gallery-scroll overflow-x-auto pb-4 pt-2 ${
            isScrollable
              ? isDragging
                ? 'cursor-grabbing select-none'
                : 'snap-x snap-mandatory cursor-grab'
              : ''
          }`}
        >
          <div className="mx-auto flex w-max items-start gap-6 px-6 md:gap-7 md:px-10">
            {posts.map((post, idx) => (
              <div key={post.id} className="w-[270px] shrink-0 snap-start sm:w-[308px]">
                <ArtSlot
                  item={post}
                  onOpen={handleArtOpen}
                  variant={idx % 2 === 1 ? 'alt' : 'default'}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Standardized Clickable Progress Rail (shown only when row overflows) */}
        {isScrollable && (
          <div className="mx-auto mt-3 flex max-w-[1280px] items-center gap-4 px-6 md:px-10">
            <button
              type="button"
              onClick={handleProgressClick}
              aria-label={`Navegar nos posts de ${brand}`}
              className="flex h-6 flex-1 cursor-pointer items-center"
            >
              <span className="block h-[3px] w-full overflow-hidden rounded-full bg-[#5E4F4D]/14">
                <span
                  className="block h-full rounded-full transition-[width] duration-150"
                  style={{
                    width: `${Math.max(12, Math.round(progress * 100))}%`,
                    backgroundColor: accentColor,
                  }}
                />
              </span>
            </button>
            <span className="tabular-nums text-xs font-semibold" style={{ color: accentColor }}>
              {Math.round(progress * 100)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
