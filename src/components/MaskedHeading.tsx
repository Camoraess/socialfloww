import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MaskedHeadingProps {
  lines: string[];
  accentWord: string;
  accentLineIndex?: number;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  accentClassName?: string;
  immediate?: boolean;
}

export function MaskedHeading({
  lines,
  accentWord,
  accentLineIndex = lines.length - 1,
  as = 'h2',
  className = '',
  accentClassName = '',
  immediate = false,
}: MaskedHeadingProps) {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(immediate || reducedMotion);

  useEffect(() => {
    if (immediate || reducedMotion) {
      setVisible(true);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, reducedMotion]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, index) => {
        const isAccentLine = index === accentLineIndex;
        const delayMs = reducedMotion ? 0 : index * 95;
        return (
          <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.06em]">
            <span
              className="reveal-mask-inner block"
              style={{
                transitionDelay: `${delayMs}ms`,
                transform: visible || reducedMotion ? 'translate3d(0, 0, 0)' : 'translate3d(0, 108%, 0)',
                opacity: visible || reducedMotion ? 1 : 0,
              }}
            >
              {line}
              {isAccentLine && accentWord ? (
                <>
                  {line ? ' ' : null}
                  <span className={`font-serif-accent font-normal inline-block align-baseline text-[1.16em] leading-none ${accentClassName}`}>
                    {accentWord}
                  </span>
                </>
              ) : null}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
