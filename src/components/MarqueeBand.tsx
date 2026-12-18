import { MARQUEE_ITEMS } from '../data/portfolio';
import { FourPointStar } from './FourPointStar';

export function MarqueeBand() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Serviços oferecidos: Posts de feed, Stories, Catálogos e Identidade visual"
      className="marquee-wrapper overflow-hidden border-y border-[#C4604F]/20 bg-[#F0A08C]/22 py-5"
    >
      <div className="animate-marquee flex w-max items-center will-change-transform">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center">
            <span className="font-display-title whitespace-nowrap px-6 text-[1.05rem] tracking-[0.04em] text-[#B85445] sm:px-8 sm:text-[1.25rem]">
              {label}
            </span>
            <FourPointStar size={14} className="shrink-0 text-[#C4604F]" />
          </div>
        ))}
      </div>
    </div>
  );
}
