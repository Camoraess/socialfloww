import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  LayoutGrid,
  Maximize2,
  X,
} from 'lucide-react';
import type { ArtSlotItem, CatalogItem } from '../data/portfolio';

export interface ZoomCatalogPayload {
  catalog: CatalogItem;
  initialPageIndex: number;
}

interface ArtLightboxModalProps {
  item: ArtSlotItem | null;
  catalogZoom?: ZoomCatalogPayload | null;
  onClose: () => void;
}

export function ArtLightboxModal({
  item,
  catalogZoom = null,
  onClose,
}: ArtLightboxModalProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');
  const activeThumbRef = useRef<HTMLButtonElement>(null);

  const isCatalogOpen = Boolean(catalogZoom);
  const isOpen = Boolean(item || catalogZoom);

  useEffect(() => {
    if (catalogZoom) {
      setPageIndex(catalogZoom.initialPageIndex);
      setViewMode('single');
    }
  }, [catalogZoom]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (catalogZoom && viewMode === 'single') {
        const total = catalogZoom.catalog.pages.length;
        if (e.key === 'ArrowRight') {
          setPageIndex((p) => Math.min(total - 1, p + 1));
        } else if (e.key === 'ArrowLeft') {
          setPageIndex((p) => Math.max(0, p - 1));
        }
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, catalogZoom, viewMode]);

  useEffect(() => {
    if (isCatalogOpen && viewMode === 'single' && activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [pageIndex, isCatalogOpen, viewMode]);

  if (!isOpen) return null;

  // FULL CATALOG ZOOM MODE (shows all pages via thumbnail strip + toggleable grid)
  if (catalogZoom) {
    const { catalog } = catalogZoom;
    const total = catalog.pages.length;
    const current = catalog.pages[pageIndex] ?? catalog.pages[0];

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="catalog-modal-title"
        onClick={onClose}
        className="fixed inset-0 z-[90] flex items-center justify-center bg-[#3E312F]/76 p-3 backdrop-blur-sm sm:p-6"
      >
        <div
          data-testid="catalog-zoom-modal"
          onClick={(e) => e.stopPropagation()}
          className="relative flex max-h-[94vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-[28px] bg-[#F7F1ED] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.55)]"
        >
          {/* Modal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#5E4F4D]/12 bg-white px-5 py-4 sm:px-7">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B85445]">
                {catalog.subtitle} · {total} páginas
              </p>
              <h3
                id="catalog-modal-title"
                className="truncate font-display-title text-lg text-[#3E312F] sm:text-xl"
              >
                {catalog.brand}
              </h3>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                data-testid="catalog-zoom-toggle-grid"
                onClick={() => setViewMode((m) => (m === 'single' ? 'grid' : 'single'))}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#5E4F4D]/18 bg-[#F7F1ED] px-4 py-2 text-xs font-semibold text-[#3E312F] transition-colors hover:border-[#C4604F] hover:text-[#B85445]"
              >
                {viewMode === 'single' ? (
                  <>
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span>Ver todas ({total})</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Voltar ao zoom</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar visualização"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#5E4F4D]/20 bg-white text-[#3E312F] transition-colors hover:border-[#C4604F] hover:text-[#B85445]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            /* ALL PAGES GRID VIEW */
            <div
              data-testid="catalog-zoom-grid"
              className="flex-1 overflow-y-auto p-5 sm:p-7"
            >
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-5">
                {catalog.pages.map((p, idx) => {
                  const isActive = idx === pageIndex;
                  return (
                    <button
                      key={p.pageNumber}
                      type="button"
                      onClick={() => {
                        setPageIndex(idx);
                        setViewMode('single');
                      }}
                      className={`group flex flex-col overflow-hidden rounded-[18px] border bg-white text-left shadow-sm transition-[transform,border-color,box-shadow] hover:-translate-y-1 hover:shadow-md ${
                        isActive
                          ? 'border-[#C4604F] ring-2 ring-[#C4604F]/30'
                          : 'border-[#5E4F4D]/14 hover:border-[#C4604F]/60'
                      }`}
                    >
                      <div className="aspect-[376/532] w-full overflow-hidden bg-white">
                        {p.imageUrl ? (
                          <img
                            src={p.imageUrl}
                            alt={`${catalog.brand} — ${p.label}`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-[#F7F1ED]">
                            <ImageIcon className="h-6 w-6 text-[#7C6A67]" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#5E4F4D]/10 px-3 py-2">
                        <span className="truncate text-[11px] font-semibold text-[#3E312F]">
                          {p.label}
                        </span>
                        <span className="shrink-0 tabular-nums text-[11px] font-bold text-[#B85445]">
                          {String(p.pageNumber).padStart(2, '0')}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* SINGLE FOCUSED ZOOM + ALL-PAGES THUMBNAIL STRIP */
            <>
              <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
                <div className="relative flex min-h-[300px] items-center justify-center bg-white p-4 sm:p-6 md:col-span-8">
                  <button
                    type="button"
                    onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                    disabled={pageIndex === 0}
                    aria-label="Página anterior no zoom"
                    className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#5E4F4D]/18 bg-white/95 text-[#3E312F] shadow-md transition-colors hover:border-[#C4604F] hover:text-[#B85445] disabled:cursor-not-allowed disabled:opacity-30 sm:left-5 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  {current.imageUrl ? (
                    <img
                      key={`${catalog.id}-zoom-${current.pageNumber}`}
                      src={current.imageUrl}
                      alt={`${catalog.brand} — ${current.label}`}
                      referrerPolicy="no-referrer"
                      className="max-h-[58vh] w-full rounded-[14px] object-contain"
                    />
                  ) : (
                    <div className="flex h-64 w-full items-center justify-center rounded-[18px] border border-dashed border-[#C4604F]/35 bg-[#F7F1ED]">
                      <ImageIcon className="h-8 w-8 text-[#B85445]" />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setPageIndex((p) => Math.min(total - 1, p + 1))}
                    disabled={pageIndex === total - 1}
                    aria-label="Próxima página no zoom"
                    className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#5E4F4D]/18 bg-white/95 text-[#3E312F] shadow-md transition-colors hover:border-[#C4604F] hover:text-[#B85445] disabled:cursor-not-allowed disabled:opacity-30 sm:right-5 sm:h-11 sm:w-11"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex flex-col justify-between border-t border-[#5E4F4D]/10 p-6 md:col-span-4 md:border-l md:border-t-0 md:p-7">
                  <div>
                    <p
                      data-testid="catalog-zoom-counter"
                      className="tabular-nums text-xs font-bold uppercase tracking-[0.08em] text-[#B85445]"
                    >
                      Página {pageIndex + 1} de {total}
                    </p>
                    <h4 className="mt-2 font-display-title text-lg leading-tight text-[#3E312F]">
                      {current.label}
                    </h4>
                    <p className="mt-3 text-sm leading-[1.7] text-[#5E4F4D]">
                      {current.caption}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#5E4F4D]/12 pt-4 text-xs text-[#7C6A67]">
                    <p>
                      Formato: <span className="font-semibold text-[#3E312F]">{current.formatLabel}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Scrollable Thumbnail Strip of ALL Catalog Pages */}
              <div className="border-t border-[#5E4F4D]/12 bg-white px-4 py-3 sm:px-6">
                <div
                  data-testid="catalog-zoom-thumbnails"
                  className="gallery-scroll flex items-center gap-2.5 overflow-x-auto pb-1"
                >
                  {catalog.pages.map((p, idx) => {
                    const isActive = idx === pageIndex;
                    return (
                      <button
                        key={p.pageNumber}
                        ref={isActive ? activeThumbRef : null}
                        type="button"
                        onClick={() => setPageIndex(idx)}
                        aria-label={`Ver página ${idx + 1} de ${catalog.brand}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`relative h-[68px] w-[48px] shrink-0 overflow-hidden rounded-[8px] border-2 bg-[#F7F1ED] transition-all sm:h-[76px] sm:w-[54px] ${
                          isActive
                            ? 'scale-105 border-[#C4604F] shadow-md'
                            : 'border-transparent opacity-65 hover:opacity-100 hover:border-[#5E4F4D]/30'
                        }`}
                      >
                        {p.imageUrl ? (
                          <img
                            src={p.imageUrl}
                            alt={`Miniatura página ${idx + 1}`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain"
                          />
                        ) : null}
                        <span
                          className={`absolute bottom-0.5 right-0.5 rounded px-1 text-[9px] font-bold tabular-nums leading-tight ${
                            isActive
                              ? 'bg-[#C4604F] text-white'
                              : 'bg-[#3E312F]/70 text-white'
                          }`}
                        >
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // SINGLE ART ITEM MODAL (Posts, Logos, Before/After, Portrait)
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="art-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#3E312F]/68 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[780px] overflow-hidden rounded-[28px] bg-[#F7F1ED] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.5)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#5E4F4D]/20 bg-white text-[#3E312F] transition-colors hover:border-[#C4604F] hover:text-[#B85445]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12">
          <div className="flex min-h-[280px] flex-col items-center justify-center bg-white p-6 text-center sm:col-span-7 sm:min-h-[420px]">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={`${item.brand} — ${item.title}`}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full rounded-[16px] object-contain"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[20px] border border-dashed border-[#C4604F]/35 bg-[#F7F1ED] p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#B85445] shadow-sm">
                  <ImageIcon className="h-6 w-6 stroke-[1.5]" />
                </div>
                <p className="text-xs font-medium text-[#B85445]">
                  {item.brand} · {item.slotCode}
                </p>
                <p className="mt-2 font-serif-accent text-2xl leading-tight text-[#3E312F]">
                  Espaço reservado
                </p>
                <p className="mt-2 text-xs text-[#7C6A67]">{item.formatLabel}</p>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-7 sm:col-span-5 sm:p-9">
            <div>
              <p className="text-xs font-medium text-[#B85445]">
                {item.brand} · {item.category}
              </p>
              <h3
                id="art-modal-title"
                className="mt-3 font-display-title text-[1.35rem] leading-tight text-[#3E312F]"
              >
                {item.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.7] text-[#5E4F4D]">
                {item.caption}
              </p>
            </div>

            <div className="mt-8 border-t border-[#5E4F4D]/12 pt-4 text-xs text-[#7C6A67]">
              <p>
                Formato: <span className="font-semibold text-[#3E312F]">{item.formatLabel}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
