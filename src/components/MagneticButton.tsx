import React, { useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { computeMagneticOffset } from '../utils/portfolioMath';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  ariaLabel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  href,
  target,
  rel,
  onClick,
  ariaLabel,
  strength = 0.24,
}: MagneticButtonProps) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset(computeMagneticOffset(dx, dy, strength, 9));
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style: React.CSSProperties = reducedMotion
    ? {}
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 0.14s ease-out',
      };

  const commonClass = `inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 will-change-transform ${className}`;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={style}
        className={commonClass}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={style}
      className={commonClass}
    >
      {children}
    </button>
  );
}
