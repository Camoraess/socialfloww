import { ChevronDown, Moon, Sparkles, Sun } from 'lucide-react';
import { BRANDS, type BrandId } from '../../data/socialAppData';
import { PWAInstallButton } from './PWAInstallButton';

interface AppHeaderProps {
  selectedBrand: BrandId;
  onChangeBrand: (brand: BrandId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onInstalled?: () => void;
}

export function AppHeader({
  selectedBrand,
  onChangeBrand,
  isDark,
  onToggleTheme,
  onInstalled,
}: AppHeaderProps) {
  return (
    <header className="shrink-0 border-b border-[#E7DAD2] bg-[#FBF8F5]/95 px-3.5 py-2 backdrop-blur-md dark:border-[#352C2A] dark:bg-[#211B1A]/95">
      <div className="flex items-center justify-between gap-2">
        {/* App Logo + Name */}
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C96857] to-[#A84A3B] text-[#FBF7F4] shadow-sm shadow-[#C4604F]/25">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0 leading-none">
            <div className="font-display-brand truncate text-[13px] text-[#3E312F] dark:text-[#F6EEE9]">
              Camila <span className="font-serif-accent text-[16px] font-normal text-[#B85445] dark:text-[#EE9481]">Social</span>
            </div>
          </div>
        </div>

        {/* Brand Selector + Actions */}
        <div className="flex shrink-0 items-center gap-1.5">
          <div className="relative">
            <label htmlFor="brand-filter-select" className="sr-only">
              Selecionar marca ou cliente
            </label>
            <select
              id="brand-filter-select"
              value={selectedBrand}
              onChange={(e) => onChangeBrand(e.target.value as BrandId)}
              className="h-9 max-w-[138px] appearance-none rounded-xl border border-[#DFCFC6] bg-white py-0 pr-7 pl-2.5 text-[12px] font-semibold text-[#3E312F] transition hover:border-[#C4604F]/60 focus:border-[#C4604F] dark:border-[#433735] dark:bg-[#2C2423] dark:text-[#F6EEE9] dark:hover:border-[#E07D69]/60"
            >
              <option value="all">Todas as marcas</option>
              {BRANDS.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.shortName}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-[#7C6A67] dark:text-[#B9ABA4]"
              aria-hidden="true"
            />
          </div>

          <PWAInstallButton onInstalled={onInstalled} />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Modo claro' : 'Modo escuro'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFCFC6] bg-white text-[#5E4F4D] transition hover:border-[#C4604F]/60 hover:text-[#B85445] active:scale-[0.95] dark:border-[#433735] dark:bg-[#2C2423] dark:text-[#F0D9C8] dark:hover:border-[#E07D69]/60"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
