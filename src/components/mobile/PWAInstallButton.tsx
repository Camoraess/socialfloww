import { Download } from 'lucide-react';
import { usePWAInstall } from './hooks/usePWAInstall';

interface PWAInstallButtonProps {
  onInstalled?: () => void;
}

export function PWAInstallButton({ onInstalled }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, promptInstall } = usePWAInstall();
  if (!isInstallable || isInstalled) return null;

  const handleClick = async () => {
    const accepted = await promptInstall();
    if (accepted && onInstalled) onInstalled();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Instalar aplicativo Camila Social"
      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full bg-[#C4604F]/12 px-2.5 text-[11px] font-semibold text-[#A94B3B] transition hover:bg-[#C4604F]/20 active:scale-[0.97] dark:bg-[#E07D69]/18 dark:text-[#F4B4A7] dark:hover:bg-[#E07D69]/28"
    >
      <Download className="h-3.5 w-3.5" />
      <span>Instalar</span>
    </button>
  );
}
