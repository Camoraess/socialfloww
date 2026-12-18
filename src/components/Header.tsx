import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_URL } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'border-b border-[#5E4F4D]/10 bg-[#F7F1ED]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Brand wordmark in italic */}
        <a
          href="#topo"
          className="font-serif-accent text-[1.85rem] leading-none text-[#B85445] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Camila Moraes
        </a>

        {/* Zone 2: Clean navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#5E4F4D]"
        >
          <a
            href="#sobre"
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#B85445] relative after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#B85445] after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Sobre
          </a>
          <a
            href="#trabalhos"
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#B85445] relative after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#B85445] after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Trabalhos
          </a>
          <a
            href="#pacote-mensal"
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#B85445] relative after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#B85445] after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            Pacote mensal
          </a>
        </nav>

        {/* Zone 3: Primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <MagneticButton
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#C4604F] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#B85445]"
          >
            <MessageCircle className="h-4 w-4 stroke-[2]" />
            <span>Falar no WhatsApp</span>
          </MagneticButton>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#5E4F4D]/20 text-[#3E312F] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="menu-mobile"
          className="border-b border-[#5E4F4D]/15 bg-[#F7F1ED] px-6 pb-7 pt-3 md:hidden"
        >
          <nav aria-label="Menu móvel" className="flex flex-col divide-y divide-[#5E4F4D]/10">
            <a
              href="#sobre"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-base font-medium text-[#3E312F]"
            >
              Sobre
            </a>
            <a
              href="#trabalhos"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-base font-medium text-[#3E312F]"
            >
              Trabalhos
            </a>
            <a
              href="#pacote-mensal"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-base font-medium text-[#3E312F]"
            >
              Pacote mensal
            </a>
          </nav>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C4604F] px-6 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
