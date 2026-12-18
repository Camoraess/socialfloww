import { useEffect, useRef, useState } from 'react';
import { Camera, MessageCircle } from 'lucide-react';
import {
  MONTHLY_PACKAGE_ITEMS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { computeBackgroundBlend, interpolateColor } from '../utils/portfolioMath';
import { FourPointStar } from './FourPointStar';
import { MagneticButton } from './MagneticButton';
import { MaskedHeading } from './MaskedHeading';

export function PackageAndCtaSection() {
  const reducedMotion = usePrefersReducedMotion();
  const packageWrapperRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const [blend, setBlend] = useState(1);
  const [cardsVisible, setCardsVisible] = useState(reducedMotion);

  // Smooth cream -> terracotta scroll blend for Pacote mensal
  useEffect(() => {
    if (reducedMotion) {
      setBlend(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      const node = packageWrapperRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const next = computeBackgroundBlend(rect.top, window.innerHeight);
      setBlend(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  // Staggered card entrance animation when Pacote mensal enters viewport
  useEffect(() => {
    if (reducedMotion) {
      setCardsVisible(true);
      return;
    }
    const node = cardsGridRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setCardsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCardsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const packageBg = reducedMotion
    ? '#C4604F'
    : interpolateColor('#F7F1ED', '#C4604F', blend);

  return (
    <div>
      {/* Section 7: Pacote mensal — Warm Terracotta with staggered horizontal slide-up cards */}
      <div
        ref={packageWrapperRef}
        style={{ backgroundColor: packageBg }}
        className="on-terracotta relative overflow-hidden transition-colors duration-200"
      >
        <div
          aria-hidden="true"
          className="animate-blob-b pointer-events-none absolute -right-28 top-12 h-[400px] w-[400px] rounded-[42%_58%_54%_46%/58%_42%_56%_44%] bg-[#F0A08C]/24"
        />

        <section
          id="pacote-mensal"
          className="relative z-10 mx-auto max-w-[1280px] px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-32"
        >
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-2 text-[13px] font-medium text-white/85">
                <FourPointStar size={13} className="text-[#F6C5B8]" />
                <span>Pacote mensal · Acompanhamento contínuo</span>
              </div>
              <MaskedHeading
                lines={['Presença constante', 'no seu']}
                accentWord="Instagram"
                className="font-display-title text-[clamp(2rem,4.2vw,3.4rem)] text-white"
                accentClassName="text-[#F6C5B8]"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[42ch] text-[15px] leading-[1.7] text-white/90">
                Ideal para negócios que querem manter o feed organizado toda semana, com planejamento e criação pensados para a sua marca.
              </p>
            </div>
          </div>

          {/* 4-item staggered sliding cards */}
          <div
            ref={cardsGridRef}
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {MONTHLY_PACKAGE_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                style={{
                  transitionDelay: reducedMotion ? '0ms' : `${idx * 95}ms`,
                  transform: cardsVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
                  opacity: cardsVisible ? 1 : 0,
                }}
                className="group relative flex flex-col justify-start gap-4 overflow-hidden rounded-[24px] border border-white/24 bg-white/10 p-7 backdrop-blur-[2px] transition-[transform,opacity,background-color,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-white/45 hover:bg-white/[0.15]"
              >
                {/* Subtle sweeping top accent on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#F6C5B8] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div>
                  <p className="font-display-title tabular-nums text-[2.4rem] leading-none text-[#F6C5B8]">
                    {item.quantity}
                  </p>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                    {item.label}
                  </h3>
                </div>
                <p className="text-[14px] leading-relaxed text-white/85">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Optional photography/video day note */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] border border-white/22 bg-white/[0.08] px-7 py-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5 sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white">
                <Camera className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Opcional: 1 dia de captação por mês
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-white/85">
                  3 horas de fotos e vídeos com celular no negócio (deslocamento à parte).
                </p>
              </div>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-white underline decoration-[#F6C5B8] underline-offset-4 transition-opacity hover:opacity-80"
            >
              Consultar disponibilidade
            </a>
          </div>
        </section>

        {/* Clean curved transition wave into the soft blush-cream finale */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-[42px] w-full sm:h-[64px]"
        >
          <path
            d="M0,44 C360,84 1080,-8 1440,36 L1440,72 L0,72 Z"
            fill="#FDEEE8"
          />
        </svg>
      </div>

      {/* Section 8: Chamada Final — Distinct Soft Blush-Cream Surface (#FDEEE8 -> #FFF8F5) matching the feminine brand palette */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#FDEEE8] via-[#FCF2EE] to-[#F7F1ED] text-[#5E4F4D]">
        {/* Breathing warm salmon halo centered behind CTA */}
        <div
          aria-hidden="true"
          className="animate-halo-breathe pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] rounded-full bg-[#F0A08C]/42 blur-[84px] sm:h-[480px] sm:w-[480px]"
        />

        {/* Slowly orbiting fine oval ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 flex h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-[540px] sm:w-[540px]"
        >
          <svg
            viewBox="0 0 540 540"
            fill="none"
            className="animate-orbit-slow h-full w-full opacity-35"
          >
            <ellipse
              cx="270"
              cy="270"
              rx="252"
              ry="188"
              stroke="#C4604F"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
          </svg>
        </div>

        {/* Softly twinkling decorative 4-point stars */}
        <FourPointStar
          size={18}
          className="animate-star-twinkle pointer-events-none absolute left-[14%] top-[24%] hidden text-[#C4604F]/80 sm:block"
        />
        <FourPointStar
          size={12}
          className="animate-star-twinkle-delay pointer-events-none absolute right-[16%] top-[32%] hidden text-[#E08A77] sm:block"
        />
        <FourPointStar
          size={15}
          className="animate-star-twinkle pointer-events-none absolute bottom-[28%] right-[20%] hidden text-[#C4604F]/70 md:block"
        />

        <section
          id="contato"
          className="relative z-10 mx-auto max-w-[1280px] px-6 pb-24 pt-20 text-center md:px-10 md:pb-28 md:pt-24"
        >
          <div className="mb-6 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#B85445]">
            <FourPointStar size={12} className="text-[#C4604F]" />
            <span>Próximo passo</span>
            <FourPointStar size={12} className="text-[#C4604F]" />
          </div>

          <MaskedHeading
            lines={['Vamos organizar', 'o seu']}
            accentWord="feed?"
            className="mx-auto max-w-[18ch] font-display-title text-[clamp(2.35rem,5.2vw,4.35rem)] text-[#B85445]"
            accentClassName="text-[#C4604F]"
          />

          <p className="mx-auto mt-6 max-w-[44ch] text-[16px] leading-[1.7] text-[#5E4F4D] md:text-[17px]">
            Uma conversa sem compromisso para olhar o seu perfil juntos.
          </p>

          <div className="mt-11 flex justify-center">
            <div className="relative inline-flex">
              {/* Gentle expanding pulse ring behind primary button */}
              <span
                aria-hidden="true"
                className="animate-cta-pulse pointer-events-none absolute inset-0 rounded-full border border-[#C4604F]/55"
              />
              <MagneticButton
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative min-h-[58px] rounded-full bg-[#C4604F] px-9 py-4 text-[15px] font-bold text-white shadow-[0_22px_44px_-16px_rgba(196,96,79,0.55)] transition-colors hover:bg-[#B85445]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </MagneticButton>
            </div>
          </div>
        </section>

        {/* Quiet Editorial Footer matching brand palette */}
        <footer className="relative z-10 border-t border-[#C4604F]/16">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#7C6A67] sm:flex-row md:px-10">
            <span className="font-serif-accent text-xl leading-none text-[#B85445]">
              Camila Moraes
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a href="#sobre" className="transition-colors hover:text-[#B85445]">
                Sobre
              </a>
              <a href="#trabalhos" className="transition-colors hover:text-[#B85445]">
                Trabalhos
              </a>
              <a href="#pacote-mensal" className="transition-colors hover:text-[#B85445]">
                Pacote mensal
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#B85445]"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
            <span>Social media e design</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
