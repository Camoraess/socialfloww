import { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<'default' | 'abrir' | 'link'>('default');
  const dotRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100, tx: -100, ty: -100 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => {
      const ok = finePointer.matches;
      setEnabled(ok);
      document.body.classList.toggle('has-custom-cursor', ok);
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="abrir"]')) {
        setMode('abrir');
      } else if (target?.closest('a, button, [role="slider"]')) {
        setMode('link');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    const tick = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.28;
      p.y += (p.ty - p.y) * 0.28;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  const sizeClass =
    mode === 'abrir'
      ? 'h-9 w-9 border border-[#C4604F]/60 bg-white/55 text-[#B85445] shadow-[0_6px_18px_-8px_rgba(62,49,47,0.35)] backdrop-blur-[2px]'
      : mode === 'link'
      ? 'h-6 w-6 border border-[#C4604F]/45 bg-[#F0A08C]/15 text-transparent'
      : 'h-2.5 w-2.5 bg-[#C4604F]/75 text-transparent';

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full transition-[width,height,background-color,opacity,border-color] duration-200 ease-out ${sizeClass} ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Plus
        className={`h-3.5 w-3.5 stroke-[1.75] transition-opacity duration-150 ${
          mode === 'abrir' ? 'opacity-90' : 'opacity-0'
        }`}
      />
    </div>
  );
}
