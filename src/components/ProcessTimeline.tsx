import { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { computeScrollTimelineProgress } from '../utils/portfolioMath';
import { FourPointStar } from './FourPointStar';
import { MaskedHeading } from './MaskedHeading';

export function ProcessTimeline() {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineProgress, setLineProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setLineProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const next = computeScrollTimelineProgress(
        rect.top,
        rect.height,
        window.innerHeight
      );
      setLineProgress(next);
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

  return (
    <section
      id="como-funciona"
      className="relative bg-[#F7F1ED] pb-24 pt-12 md:pb-32 md:pt-16"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 border-t border-[#5E4F4D]/12 pt-16 lg:grid-cols-12">
          {/* Left Sticky Title */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-2 text-[13px] font-medium text-[#7C6A67]">
                <FourPointStar size={13} className="text-[#C4604F]" />
                <span>Como funciona</span>
              </div>
              <MaskedHeading
                lines={['Um processo', 'leve do início ao']}
                accentWord="feed"
                className="font-display-title text-[clamp(2rem,3.8vw,3.1rem)] text-[#B85445]"
                accentClassName="text-[#C4604F]"
              />
              <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.7] text-[#5E4F4D]">
                Cada etapa foi pensada para facilitar a rotina de quem cuida do negócio o dia inteiro.
              </p>
            </div>
          </div>

          {/* Right Animated Scroll-Drawing Timeline */}
          <div ref={containerRef} className="relative pl-12 sm:pl-16 lg:col-span-7">
            {/* Base hairline guide */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[18px] top-6 w-[2px] bg-[#C4604F]/18 sm:left-[22px]"
            />
            {/* Animated drawing terracotta line */}
            <div
              aria-hidden="true"
              data-testid="timeline-progress-line"
              className="absolute left-[18px] top-6 w-[2px] origin-top bg-[#C4604F] sm:left-[22px]"
              style={{
                height: 'calc(100% - 48px)',
                transform: `scaleY(${lineProgress})`,
              }}
            />

            <ol className="space-y-12 sm:space-y-14">
              {PROCESS_STEPS.map((item, idx) => {
                const threshold = idx / Math.max(1, PROCESS_STEPS.length - 1);
                const active = reducedMotion || lineProgress >= threshold * 0.85;

                return (
                  <li key={item.step} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-12 top-1 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-all duration-300 sm:-left-16 sm:h-11 sm:w-11 sm:text-sm ${
                        active
                          ? 'border-[#C4604F] bg-[#C4604F] text-white scale-100'
                          : 'border-[#C4604F]/35 bg-[#F7F1ED] text-[#B85445] scale-95'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div
                      className={`transition-all duration-500 ${
                        active ? 'opacity-100 translate-y-0' : 'opacity-55 translate-y-2'
                      }`}
                    >
                      <h3 className="font-display-title text-[1.25rem] text-[#3E312F] sm:text-[1.45rem]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-[46ch] text-[15px] leading-[1.7] text-[#5E4F4D]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
