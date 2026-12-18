import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import {
  CATALOGS,
  CONSTRUART_POSTS,
  FESTA_POSTS,
  IDENTITY_LOGOS,
  type ArtSlotItem,
  type CatalogItem,
} from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  clampValue,
  nextCatalogPage,
  prevCatalogPage,
} from '../utils/portfolioMath';
import { ArtSlot } from './ArtSlot';
import { BrandPostsRow } from './BrandPostsRow';
import { FourPointStar } from './FourPointStar';
import { MaskedHeading } from './MaskedHeading';

interface WorksSectionProps {
  onOpenArt: (item: ArtSlotItem) => void;
  onOpenCatalog: (catalog: CatalogItem, initialPageIndex: number) => void;
  focusedCatalog?: { theme: CatalogItem['theme']; nonce: number } | null;
}

const CATALOG_THEME = {
  construart: {
    bar: 'bg-[#1F4A85]',
    bg: 'from-[#EFF4FA] to-[#E1EBF7]',
    text: 'text-[#1F4A85]',
    border: 'border-[#1F4A85]/18',
    sheet: 'border-[#1F4A85]/12 bg-[#F4F8FC]',
  },
  festa: {
    bar: 'bg-[#C4604F]',
    bg: 'from-[#FDF0EC] to-[#F6DBD4]',
    text: 'text-[#B85445]',
    border: 'border-[#C4604F]/22',
    sheet: 'border-[#C4604F]/14 bg-[#FDF4F1]',
  },
  cestas: {
    bar: 'bg-[#946B50]',
    bg: 'from-[#FAF2EA] to-[#EFE1D3]',
    text: 'text-[#7F5941]',
    border: 'border-[#946B50]/18',
    sheet: 'border-[#946B50]/14 bg-[#F9F3EC]',
  },
};

export function WorksSection({
  onOpenArt,
  onOpenCatalog,
  focusedCatalog = null,
}: WorksSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [activePages, setActivePages] = useState<Record<string, number>>(() =>
    Object.fromEntries(CATALOGS.map((c) => [c.id, 0]))
  );
  const [pageDirections, setPageDirections] = useState<Record<string, 'next' | 'prev'>>({});
  const [pageTurnCount, setPageTurnCount] = useState<Record<string, number>>({});
  const [highlightedTheme, setHighlightedTheme] = useState<CatalogItem['theme'] | null>(null);
  const swipeStartRef = useRef<Record<string, number | null>>({});

  useEffect(() => {
    if (!focusedCatalog) return;
    const match = CATALOGS.find((c) => c.theme === focusedCatalog.theme);
    if (match) {
      setActivePages((prev) => ({ ...prev, [match.id]: 0 }));
      setPageDirections((prev) => ({ ...prev, [match.id]: 'prev' }));
    }
    setHighlightedTheme(focusedCatalog.theme);
    const timer = window.setTimeout(() => {
      setHighlightedTheme(null);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [focusedCatalog]);

  const handleCatalogFlip = (catalog: CatalogItem, direction: 'prev' | 'next') => {
    setPageDirections((prev) => ({ ...prev, [catalog.id]: direction }));
    setPageTurnCount((prev) => ({ ...prev, [catalog.id]: (prev[catalog.id] ?? 0) + 1 }));
    setActivePages((prev) => {
      const current = prev[catalog.id] ?? 0;
      const updated =
        direction === 'next'
          ? nextCatalogPage(current, catalog.pages.length)
          : prevCatalogPage(current, catalog.pages.length);
      return { ...prev, [catalog.id]: updated };
    });
  };

  const handleCatalogJump = (catalog: CatalogItem, targetIndex: number) => {
    const current = activePages[catalog.id] ?? 0;
    if (targetIndex === current) return;
    setPageDirections((prev) => ({
      ...prev,
      [catalog.id]: targetIndex > current ? 'next' : 'prev',
    }));
    setPageTurnCount((prev) => ({ ...prev, [catalog.id]: (prev[catalog.id] ?? 0) + 1 }));
    setActivePages((prev) => ({ ...prev, [catalog.id]: targetIndex }));
  };

  const handleCatalogProgressClick = (
    catalog: CatalogItem,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = clampValue((e.clientX - rect.left) / rect.width, 0, 1);
    const targetIndex = Math.round(ratio * (catalog.pages.length - 1));
    handleCatalogJump(catalog, targetIndex);
  };

  const handleCatalogPointerDown = (catalogId: string, clientX: number) => {
    swipeStartRef.current[catalogId] = clientX;
  };

  const handleCatalogPointerUp = (
    catalog: CatalogItem,
    clientX: number
  ): boolean => {
    const startX = swipeStartRef.current[catalog.id];
    swipeStartRef.current[catalog.id] = null;
    if (startX === null || startX === undefined) return false;
    const dx = clientX - startX;
    if (Math.abs(dx) >= 44) {
      handleCatalogFlip(catalog, dx < 0 ? 'next' : 'prev');
      return true;
    }
    return false;
  };

  return (
    <section id="trabalhos" className="relative bg-[#F7F1ED]">
      {/* Section Header */}
      <div className="mx-auto max-w-[1280px] px-6 pt-20 md:px-10 md:pt-28">
        <div className="flex flex-col justify-between gap-6 border-t border-[#5E4F4D]/12 pt-12 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[13px] font-medium text-[#7C6A67]">
              <FourPointStar size={13} className="text-[#C4604F]" />
              <span>Trabalhos selecionados · Social media e design</span>
            </div>
            <MaskedHeading
              lines={['Feeds pensados', 'para destacar sua']}
              accentWord="marca"
              className="font-display-title text-[clamp(2rem,4.2vw,3.5rem)] text-[#B85445]"
              accentClassName="text-[#C4604F]"
            />
          </div>
          <p className="max-w-[40ch] text-[15px] leading-[1.7] text-[#5E4F4D]">
            Posts separados por cliente, organizados com a identidade visual de cada marca.
          </p>
        </div>
      </div>

      {/* Section 01: Construart Posts */}
      <BrandPostsRow
        id="posts-construart"
        indexLabel="01"
        categoryLabel="Material de construção"
        brand="Construart"
        description="Um padrão de cores e logo fixo em todos os posts: azul e amarelo da marca, preço em destaque e WhatsApp sempre à vista."
        posts={CONSTRUART_POSTS}
        accentColor="#1F4A85"
        dotColors={['#1F4A85', '#F2B705']}
        onOpenArt={onOpenArt}
      />

      {/* Section 02: Sua Festa na Caixa Posts */}
      <BrandPostsRow
        id="posts-sua-festa"
        indexLabel="02"
        categoryLabel="Caixas de presente"
        brand="Sua Festa na Caixa"
        description="Tons de rosa e coral em todos os posts: vitrine dos produtos, preço em destaque e chamada para o catálogo."
        posts={FESTA_POSTS}
        accentColor="#B85445"
        dotColors={['#E58A82', '#F0A08C']}
        onOpenArt={onOpenArt}
      />

      {/* Digital Catalogs — Standardized Straight Presentation & Full-Catalog Zoom */}
      <div
        id="catalogos"
        className="relative mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28"
      >
        <div className="flex flex-col justify-between gap-6 border-t border-[#5E4F4D]/12 pt-14 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[13px] font-medium text-[#7C6A67]">
              <FourPointStar size={13} className="text-[#C4604F]" />
              <span>Catálogos digitais interativos</span>
            </div>
            <MaskedHeading
              lines={['Catálogos feitos', 'para']}
              accentWord="folhear"
              className="font-display-title text-[clamp(1.95rem,3.8vw,3.1rem)] text-[#B85445]"
              accentClassName="text-[#C4604F]"
            />
          </div>
          <p className="max-w-[40ch] text-[15px] leading-[1.7] text-[#5E4F4D]">
            Catálogos digitais criados para apresentar produtos e serviços com clareza no celular e no WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {CATALOGS.map((catalog) => {
            const pageIndex = activePages[catalog.id] ?? 0;
            const currentPage = catalog.pages[pageIndex] ?? catalog.pages[0];
            const theme = CATALOG_THEME[catalog.theme];
            const total = catalog.pages.length;
            const direction = pageDirections[catalog.id] ?? 'next';
            const turnCount = pageTurnCount[catalog.id] ?? 0;
            const pageAnimClass =
              turnCount === 0
                ? ''
                : direction === 'next'
                ? 'animate-catalog-next'
                : 'animate-catalog-prev';
            const progressPercent = total > 1 ? Math.round((pageIndex / (total - 1)) * 100) : 100;

            const isHighlighted = highlightedTheme === catalog.theme;

            return (
              <div
                key={catalog.id}
                id={`catalogos-${catalog.theme}`}
                className={`flex scroll-mt-24 flex-col justify-between rounded-[28px] border bg-white p-6 shadow-[0_20px_48px_-34px_rgba(94,79,77,0.22)] transition-[border-color,box-shadow] duration-500 ${
                  isHighlighted
                    ? 'border-[#C4604F]/65 ring-2 ring-[#C4604F]/28 shadow-[0_28px_56px_-26px_rgba(196,96,79,0.34)]'
                    : 'border-[#5E4F4D]/12'
                }`}
              >
                <div>
                  <div className="mb-5 flex items-baseline justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#3E312F]">
                        {catalog.brand}
                      </h3>
                      <p className="text-xs text-[#7C6A67]">{catalog.subtitle}</p>
                    </div>
                    <span
                      data-testid={`catalog-page-indicator-${catalog.id}`}
                      className="tabular-nums text-xs font-semibold text-[#B85445]"
                    >
                      {pageIndex + 1} / {total}
                    </span>
                  </div>

                  {/* Straight Layered Magazine Stage (supports click-to-zoom all + swipe to turn) */}
                  <div
                    className="relative mx-auto aspect-[376/532] w-full pb-2.5 pr-2.5"
                    onPointerDown={(e) => handleCatalogPointerDown(catalog.id, e.clientX)}
                    onPointerUp={(e) => {
                      const swiped = handleCatalogPointerUp(catalog, e.clientX);
                      if (swiped) {
                        e.stopPropagation();
                      }
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute bottom-0 left-3 right-0 top-3 rounded-[18px] border ${theme.sheet}`}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute bottom-1 left-1.5 right-1 top-1.5 rounded-[18px] border ${theme.border} bg-white/90`}
                    />

                    <button
                      type="button"
                      data-cursor="abrir"
                      onClick={() => onOpenCatalog(catalog, pageIndex)}
                      aria-label={`Abrir catálogo completo ${catalog.brand} (${total} páginas)`}
                      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[18px] border ${theme.border} bg-white text-left shadow-[0_18px_36px_-20px_rgba(94,79,77,0.28)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_48px_-22px_rgba(94,79,77,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4604F] focus-visible:ring-offset-4`}
                    >
                      {currentPage.imageUrl ? (
                        <>
                          <div
                            key={`${catalog.id}-${pageIndex}-${turnCount}`}
                            className={`relative h-full w-full ${pageAnimClass}`}
                          >
                            <img
                              src={currentPage.imageUrl}
                              alt={`${catalog.brand} — ${currentPage.label}`}
                              draggable={false}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                            />
                            {turnCount > 0 && !reducedMotion && (
                              <span
                                aria-hidden="true"
                                className="animate-catalog-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                              />
                            )}
                          </div>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/10 via-black/[0.03] to-transparent"
                          />
                        </>
                      ) : (
                        <div className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${theme.bg} p-5`}>
                          <div className="flex items-center justify-between text-[11px] text-[#7C6A67]">
                            <span className={`font-semibold ${theme.text}`}>
                              {currentPage.formatLabel}
                            </span>
                            <span className="tabular-nums">Pág. {currentPage.pageNumber}</span>
                          </div>
                          <div className="my-auto flex flex-col items-center py-4 text-center">
                            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#5E4F4D]/30 bg-white/80 text-[#5E4F4D]/75">
                              <ImageIcon className="h-4 w-4 stroke-[1.5]" />
                            </div>
                            <p className={`mt-3 font-serif-accent text-2xl leading-tight ${theme.text}`}>
                              {currentPage.label}
                            </p>
                          </div>
                          <div className="border-t border-[#5E4F4D]/12 pt-3 text-[11px] text-[#7C6A67]">
                            {catalog.brand}
                          </div>
                        </div>
                      )}
                    </button>
                  </div>
                </div>

                {/* Standardized Catalog Description & Controls (identical on all 3 catalogs) */}
                <div className="mt-5">
                  <p className="text-[13px] leading-relaxed text-[#5E4F4D]">
                    {catalog.description}
                  </p>
                  <div className="mt-4 flex items-center gap-3 border-t border-[#5E4F4D]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => handleCatalogFlip(catalog, 'prev')}
                      disabled={pageIndex === 0}
                      aria-label={`Página anterior do catálogo ${catalog.brand}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#5E4F4D]/18 text-[#3E312F] transition-colors hover:border-[#C4604F] hover:text-[#B85445] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      data-testid={`catalog-progress-${catalog.id}`}
                      onClick={(e) => handleCatalogProgressClick(catalog, e)}
                      aria-label={`Escolher página do catálogo ${catalog.brand}`}
                      className="flex h-6 flex-1 cursor-pointer items-center"
                    >
                      <span className="block h-1.5 w-full overflow-hidden rounded-full bg-[#5E4F4D]/15">
                        <span
                          className={`block h-full rounded-full transition-all duration-300 ${theme.bar}`}
                          style={{ width: `${Math.max(10, progressPercent)}%` }}
                        />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCatalogFlip(catalog, 'next')}
                      disabled={pageIndex === total - 1}
                      aria-label={`Próxima página do catálogo ${catalog.brand}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#5E4F4D]/18 text-[#3E312F] transition-colors hover:border-[#C4604F] hover:text-[#B85445] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Identity Logos Section */}
      <div
        id="identidade-visual"
        className="relative mx-auto max-w-[1280px] px-6 pb-24 pt-6 md:px-10 md:pb-32"
      >
        <div className="border-t border-[#5E4F4D]/12 pt-14">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-2 text-[13px] font-medium text-[#7C6A67]">
                <FourPointStar size={13} className="text-[#C4604F]" />
                <span>Identidade visual</span>
              </div>
              <MaskedHeading
                lines={['Logos que dizem', 'quem você']}
                accentWord="é"
                className="font-display-title text-[clamp(1.95rem,3.8vw,3.1rem)] text-[#B85445]"
                accentClassName="text-[#C4604F]"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-[46ch] text-[15px] leading-[1.7] text-[#5E4F4D]">
                Do sóbrio ao afetivo: uma marca elegante para advocacia e marcas leves e carinhosas para presentes.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {IDENTITY_LOGOS.map((logo, idx) => (
              <div key={logo.id}>
                <ArtSlot
                  item={logo}
                  onOpen={onOpenArt}
                  variant={idx === 1 ? 'alt' : 'default'}
                />
                <div className="mt-4 px-1">
                  <p className="text-sm font-bold text-[#3E312F]">{logo.brand}</p>
                  <p className="mt-0.5 text-xs text-[#7C6A67]">{logo.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
