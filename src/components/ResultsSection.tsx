import { useEffect, useRef, useState } from 'react';
import { Maximize2, RotateCcw } from 'lucide-react';
import { CASE_STUDY, type ArtSlotItem } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  calculateGrowthPercentage,
  clampValue,
  formatFollowerCountPtBr,
} from '../utils/portfolioMath';
import { FourPointStar } from './FourPointStar';
import { MaskedHeading } from './MaskedHeading';

interface ResultsSectionProps {
  onOpenArt: (item: ArtSlotItem) => void;
}

type ProfileView = 'before' | 'after';

export function ResultsSection({ onOpenArt }: ResultsSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const targetPercent = calculateGrowthPercentage(
    CASE_STUDY.beforeFollowers,
    CASE_STUDY.afterFollowers
  );
  const followerDelta = CASE_STUDY.afterFollowers - CASE_STUDY.beforeFollowers;

  const [activeView, setActiveView] = useState<ProfileView>(reducedMotion ? 'after' : 'before');
  const [displayPercent, setDisplayPercent] = useState(reducedMotion ? targetPercent : 0);
  const [chartStarted, setChartStarted] = useState(reducedMotion);
  const [replayNonce, setReplayNonce] = useState(0);

  const userInteractedRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  // Trigger counter, chart draw, and one-time Antes -> Depois reveal on scroll
  useEffect(() => {
    if (reducedMotion) {
      setDisplayPercent(targetPercent);
      setChartStarted(true);
      setActiveView('after');
      return;
    }

    const node = counterRef.current ?? sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplayPercent(targetPercent);
      setChartStarted(true);
      setActiveView('after');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setChartStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, targetPercent]);

  // Animate +208% counter
  useEffect(() => {
    if (!chartStarted || reducedMotion) return;

    let frameId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = clampValue(elapsed / duration, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayPercent(Math.round(targetPercent * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [chartStarted, reducedMotion, targetPercent, replayNonce]);

  // One-time dramatic Antes -> Depois flip once visible
  useEffect(() => {
    if (!chartStarted || reducedMotion || userInteractedRef.current) return;
    const timer = window.setTimeout(() => {
      if (!userInteractedRef.current) {
        setActiveView('after');
      }
    }, 650);
    return () => window.clearTimeout(timer);
  }, [chartStarted, reducedMotion, replayNonce]);

  const handleSelectView = (view: ProfileView) => {
    userInteractedRef.current = true;
    setActiveView(view);
  };

  const handleReplay = () => {
    userInteractedRef.current = false;
    setActiveView('before');
    setDisplayPercent(reducedMotion ? targetPercent : 0);
    setReplayNonce((n) => n + 1);
  };

  const beforeRatio = CASE_STUDY.beforeFollowers / CASE_STUDY.afterFollowers; // ~0.324
  const afterBarHeight = chartStarted ? 84 : 0;
  const beforeBarHeight = chartStarted ? Math.round(84 * beforeRatio) : 0;
  const transitionTiming = reducedMotion
    ? 'none'
    : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, filter 0.45s ease';

  const isAfterActive = activeView === 'after';

  return (
    <section
      id="resultado"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F1ED] py-24 md:py-32"
    >
      {/* Subtle organic salmon blob behind showcase */}
      <div
        aria-hidden="true"
        className="animate-blob-b pointer-events-none absolute -left-24 top-28 h-[340px] w-[340px] rounded-[42%_58%_54%_46%/58%_42%_56%_44%] bg-[#F0A08C]/24"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-[13px] font-medium text-[#7C6A67]">
              <FourPointStar size={13} className="text-[#C4604F]" />
              <span>Resultado real · {CASE_STUDY.brand}</span>
            </div>
            <MaskedHeading
              lines={['Do perfil comum', 'à vitrine da']}
              accentWord="marca"
              className="font-display-title text-[clamp(2rem,4vw,3.4rem)] text-[#B85445]"
              accentClassName="text-[#C4604F]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-[16px] leading-[1.7] text-[#5E4F4D]">
              Um feed organizado vai além da beleza: é uma estratégia que conecta seu público e gera crescimento real.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Full-Frame Before / After Stacked Card Animation */}
          <div className="flex flex-col lg:col-span-7">
            <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#5E4F4D]/14 bg-gradient-to-br from-[#FFF9F6] via-[#FBF1EC] to-[#F4DDD6] px-5 pb-6 pt-6 shadow-[0_28px_60px_-30px_rgba(94,79,77,0.28)] sm:px-8">
              {/* Top control bar: Segmented Antes / Depois switch + Replay */}
              <div className="relative z-30 mb-5 flex w-full max-w-[420px] items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Alternar entre perfil antigo e perfil organizado"
                  className="relative grid flex-1 grid-cols-2 rounded-full border border-[#5E4F4D]/14 bg-white/85 p-1 shadow-[0_6px_18px_-12px_rgba(94,79,77,0.3)]"
                >
                  {/* Animated sliding pill indicator */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-[#C4604F] shadow-[0_6px_14px_-6px_rgba(196,96,79,0.75)]"
                    style={{
                      transform: isAfterActive ? 'translateX(calc(100% + 4px))' : 'translateX(4px)',
                      transition: reducedMotion
                        ? 'none'
                        : 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                  <button
                    type="button"
                    role="tab"
                    data-testid="toggle-before"
                    aria-selected={!isAfterActive}
                    onClick={() => handleSelectView('before')}
                    className={`relative z-10 min-h-[38px] rounded-full px-3 text-xs font-semibold transition-colors sm:text-[13px] ${
                      !isAfterActive ? 'text-white' : 'text-[#5E4F4D] hover:text-[#3E312F]'
                    }`}
                  >
                    Antes · {formatFollowerCountPtBr(CASE_STUDY.beforeFollowers)}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-testid="toggle-after"
                    aria-selected={isAfterActive}
                    onClick={() => handleSelectView('after')}
                    className={`relative z-10 min-h-[38px] rounded-full px-3 text-xs font-semibold transition-colors sm:text-[13px] ${
                      isAfterActive ? 'text-white' : 'text-[#5E4F4D] hover:text-[#3E312F]'
                    }`}
                  >
                    Depois · {formatFollowerCountPtBr(CASE_STUDY.afterFollowers)}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Rever animação de antes e depois"
                  title="Rever transformação"
                  className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-[#5E4F4D]/14 bg-white/85 text-[#5E4F4D] transition-colors hover:border-[#C4604F] hover:text-[#B85445]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              {/* 3D Stacked Full Profile Cards (never sliced in half) */}
              <div
                data-testid="before-after-container"
                className="perspective-1200 relative h-[430px] w-full max-w-[440px] sm:h-[470px]"
              >
                {/* BEFORE Profile Card */}
                <button
                  type="button"
                  data-cursor={!isAfterActive ? 'abrir' : undefined}
                  data-active={!isAfterActive}
                  onClick={() =>
                    isAfterActive
                      ? handleSelectView('before')
                      : onOpenArt(CASE_STUDY.beforeSlot)
                  }
                  aria-label={
                    isAfterActive
                      ? 'Mostrar perfil antigo com 1.760 seguidores'
                      : 'Ampliar print do perfil antigo'
                  }
                  style={{
                    zIndex: isAfterActive ? 10 : 20,
                    transform: isAfterActive
                      ? 'translate3d(calc(-50% - 92px), 26px, -40px) rotateZ(-8deg) scale(0.84)'
                      : 'translate3d(-50%, 0px, 24px) rotateZ(0deg) scale(1)',
                    opacity: isAfterActive ? 0.62 : 1,
                    filter: isAfterActive ? 'saturate(0.75) brightness(0.97)' : 'none',
                    transition: transitionTiming,
                  }}
                  className="group absolute left-1/2 top-0 h-full w-auto max-w-[240px] overflow-hidden rounded-[22px] border border-[#5E4F4D]/20 bg-white shadow-[0_26px_48px_-24px_rgba(62,49,47,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4604F] focus-visible:ring-offset-4 sm:max-w-[255px]"
                >
                  <img
                    src={CASE_STUDY.beforeSlot.imageUrl}
                    alt="Perfil antigo Sua Festa na Caixa com 1.760 seguidores"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain"
                  />
                  {!isAfterActive && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#3E312F]/82 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      <span>Antes · 1.760</span>
                      <Maximize2 className="h-3 w-3 opacity-80" />
                    </span>
                  )}
                </button>

                {/* AFTER Profile Card */}
                <button
                  type="button"
                  data-cursor={isAfterActive ? 'abrir' : undefined}
                  data-active={isAfterActive}
                  onClick={() =>
                    !isAfterActive
                      ? handleSelectView('after')
                      : onOpenArt(CASE_STUDY.afterSlot)
                  }
                  aria-label={
                    !isAfterActive
                      ? 'Mostrar perfil organizado com 5.424 seguidores'
                      : 'Ampliar print do perfil organizado'
                  }
                  style={{
                    zIndex: isAfterActive ? 20 : 10,
                    transform: isAfterActive
                      ? 'translate3d(-50%, 0px, 24px) rotateZ(0deg) scale(1)'
                      : 'translate3d(calc(-50% + 92px), 26px, -40px) rotateZ(8deg) scale(0.84)',
                    opacity: isAfterActive ? 1 : 0.62,
                    filter: isAfterActive ? 'none' : 'saturate(0.85) brightness(0.98)',
                    transition: transitionTiming,
                  }}
                  className="group absolute left-1/2 top-0 h-full w-auto max-w-[240px] overflow-hidden rounded-[22px] border border-[#C4604F]/35 bg-white shadow-[0_32px_58px_-22px_rgba(196,96,79,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4604F] focus-visible:ring-offset-4 sm:max-w-[255px]"
                >
                  <img
                    src={CASE_STUDY.afterSlot.imageUrl}
                    alt="Perfil organizado Sua Festa na Caixa com 5.424 seguidores"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain"
                  />
                  {isAfterActive && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#C4604F]/92 px-3 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
                      <span>Depois · 5.424</span>
                      <Maximize2 className="h-3 w-3 opacity-85" />
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Animated Growth Metric & Mini Chart Column */}
          <div
            ref={counterRef}
            className="flex flex-col justify-between rounded-[28px] border border-[#C4604F]/18 bg-white p-8 shadow-[0_24px_50px_-34px_rgba(94,79,77,0.22)] lg:col-span-5 lg:p-10"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B85445]">
                Crescimento de seguidores
              </p>

              <div
                data-testid="growth-counter"
                className="mt-3 flex items-baseline gap-1 font-display-title tabular-nums text-[clamp(3.6rem,6vw,5.2rem)] leading-none text-[#C4604F]"
              >
                <span>+{displayPercent}%</span>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 border-y border-[#C4604F]/22 py-2.5 text-[13px] font-medium text-[#5E4F4D]">
                <FourPointStar size={12} className="shrink-0 text-[#C4604F]" />
                <span>{CASE_STUDY.badgeText}</span>
              </div>
            </div>

            {/* Mini SVG Growth Chart (honest Antes -> Depois comparison) */}
            <div
              data-testid="growth-mini-chart"
              className="mt-8 rounded-[20px] border border-[#5E4F4D]/10 bg-[#FCF7F4] p-5"
            >
              <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7C6A67]">
                <span>Evolução do perfil</span>
                <span className="tabular-nums text-[#B85445]">
                  +{formatFollowerCountPtBr(followerDelta)} seguidores
                </span>
              </div>

              <svg
                viewBox="0 0 320 132"
                role="img"
                aria-label={`Gráfico de crescimento de ${formatFollowerCountPtBr(CASE_STUDY.beforeFollowers)} para ${formatFollowerCountPtBr(CASE_STUDY.afterFollowers)} seguidores (+${targetPercent}%)`}
                className="h-auto w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="growthBarAfter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C4604F" />
                    <stop offset="100%" stopColor="#F0A08C" />
                  </linearGradient>
                  <linearGradient id="growthAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C4604F" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#C4604F" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Subtle horizontal reference lines */}
                <line x1="16" y1="106" x2="304" y2="106" stroke="#5E4F4D" strokeOpacity="0.16" strokeWidth="1" />
                <line x1="16" y1="64" x2="304" y2="64" stroke="#5E4F4D" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="3 4" />
                <line x1="16" y1="22" x2="304" y2="22" stroke="#5E4F4D" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="3 4" />

                {/* Area under growth curve */}
                <path
                  d="M 78 79 C 145 79, 175 42, 242 22 L 242 106 L 78 106 Z"
                  fill="url(#growthAreaFill)"
                  style={{
                    opacity: chartStarted ? 1 : 0,
                    transition: reducedMotion ? 'none' : 'opacity 0.9s ease 0.25s',
                  }}
                />

                {/* BEFORE bar */}
                <rect
                  x="48"
                  y={106 - beforeBarHeight}
                  width="60"
                  height={beforeBarHeight}
                  rx="10"
                  fill="#B9ABA8"
                  style={{
                    transition: reducedMotion
                      ? 'none'
                      : 'y 0.85s cubic-bezier(0.22, 1, 0.36, 1), height 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
                {/* AFTER bar */}
                <rect
                  x="212"
                  y={106 - afterBarHeight}
                  width="60"
                  height={afterBarHeight}
                  rx="10"
                  fill="url(#growthBarAfter)"
                  style={{
                    transition: reducedMotion
                      ? 'none'
                      : 'y 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.12s, height 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.12s',
                  }}
                />

                {/* Smooth connecting growth curve */}
                <path
                  d="M 78 74 C 145 74, 175 36, 238 18"
                  fill="none"
                  stroke="#B85445"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={chartStarted ? 0 : 100}
                  style={{
                    transition: reducedMotion ? 'none' : 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
                  }}
                />
                {/* Endpoint dot */}
                <circle
                  cx="242"
                  cy="17"
                  r="4.5"
                  fill="#B85445"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  style={{
                    opacity: chartStarted ? 1 : 0,
                    transformOrigin: '242px 17px',
                    transform: chartStarted ? 'scale(1)' : 'scale(0.4)',
                    transition: reducedMotion ? 'none' : 'opacity 0.35s ease 0.9s, transform 0.35s ease 0.9s',
                  }}
                />

                {/* Bar labels */}
                <text
                  x="78"
                  y="124"
                  textAnchor="middle"
                  className="fill-[#7C6A67] text-[11px] font-medium"
                >
                  Antes
                </text>
                <text
                  x="242"
                  y="124"
                  textAnchor="middle"
                  className="fill-[#B85445] text-[11px] font-bold"
                >
                  Depois
                </text>

                {/* Exact counts above bars */}
                <text
                  x="78"
                  y="68"
                  textAnchor="middle"
                  className="fill-[#5E4F4D] text-[12px] font-extrabold tabular-nums"
                  style={{
                    opacity: chartStarted ? 1 : 0,
                    transition: reducedMotion ? 'none' : 'opacity 0.4s ease 0.55s',
                  }}
                >
                  {formatFollowerCountPtBr(CASE_STUDY.beforeFollowers)}
                </text>
                <text
                  x="242"
                  y="10"
                  textAnchor="middle"
                  className="fill-[#B85445] text-[12px] font-extrabold tabular-nums"
                  style={{
                    opacity: chartStarted ? 1 : 0,
                    transition: reducedMotion ? 'none' : 'opacity 0.4s ease 0.85s',
                  }}
                >
                  {formatFollowerCountPtBr(CASE_STUDY.afterFollowers)}
                </text>
              </svg>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-[#5E4F4D]/12 pt-5">
              <div>
                <p className="text-xs text-[#7C6A67]">Perfil antigo</p>
                <p className="mt-1 tabular-nums text-2xl font-extrabold text-[#5E4F4D]">
                  {formatFollowerCountPtBr(CASE_STUDY.beforeFollowers)}
                </p>
                <p className="text-xs text-[#7C6A67]">seguidores</p>
              </div>
              <div>
                <p className="text-xs text-[#B85445]">Perfil organizado</p>
                <p className="mt-1 tabular-nums text-2xl font-extrabold text-[#B85445]">
                  {formatFollowerCountPtBr(CASE_STUDY.afterFollowers)}
                </p>
                <p className="text-xs text-[#7C6A67]">seguidores</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
