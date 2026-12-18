import { CheckCircle2, Info } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-pop pointer-events-none fixed bottom-24 left-1/2 z-50 flex w-max max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-[#3E312F]/15 bg-[#3E312F] px-4 py-2.5 text-xs font-medium text-[#FBF8F5] shadow-lg dark:border-white/15 dark:bg-[#F5ECE7] dark:text-[#211B1A]"
    >
      {toast.tone === 'info' ? (
        <Info className="h-4 w-4 shrink-0 text-[#F0A08C] dark:text-[#C4604F]" />
      ) : (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 dark:text-emerald-600" />
      )}
      <span className="truncate">{toast.text}</span>
    </div>
  );
}
