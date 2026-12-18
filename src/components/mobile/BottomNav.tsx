import { CalendarDays, Home, LayoutGrid, Lightbulb, Plus } from 'lucide-react';

export type TabId = 'inicio' | 'calendario' | 'conteudos' | 'ideias';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onQuickAdd: () => void;
  pendingCount: number;
}

const LEFT_TABS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'calendario', label: 'Calendário', icon: CalendarDays },
];

const RIGHT_TABS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'conteudos', label: 'Conteúdos', icon: LayoutGrid },
  { id: 'ideias', label: 'Ideias', icon: Lightbulb },
];

export function BottomNav({ activeTab, onSelectTab, onQuickAdd, pendingCount }: BottomNavProps) {
  const renderTab = (tab: { id: TabId; label: string; icon: typeof Home }) => {
    const Icon = tab.icon;
    const isActive = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        type="button"
        onClick={() => onSelectTab(tab.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 transition active:scale-[0.95] ${
          isActive
            ? 'text-[#B85445] dark:text-[#EE9481]'
            : 'text-[#7C6A67] hover:text-[#3E312F] dark:text-[#A99B95] dark:hover:text-[#F6EEE9]'
        }`}
      >
        <span className="relative flex h-6 w-6 items-center justify-center">
          <Icon className="h-[21px] w-[21px]" strokeWidth={isActive ? 2.4 : 1.9} />
          {tab.id === 'conteudos' && pendingCount > 0 && (
            <span
              className="absolute -top-1 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-blue-600 px-1 text-[9px] font-bold text-white"
              aria-label={`${pendingCount} pendentes de aprovação`}
            >
              {pendingCount > 9 ? '9+' : pendingCount}
            </span>
          )}
        </span>
        <span className={`text-[10px] leading-tight tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
          {tab.label}
        </span>
        {isActive && (
          <span className="h-1 w-4 rounded-full bg-[#C4604F] dark:bg-[#E07D69]" aria-hidden="true" />
        )}
      </button>
    );
  };

  return (
    <nav
      aria-label="Navegação principal"
      className="shrink-0 border-t border-[#E7DAD2] bg-[#FBF8F5]/95 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md dark:border-[#352C2A] dark:bg-[#211B1A]/95"
    >
      <div className="grid grid-cols-5 items-center">
        {LEFT_TABS.map(renderTab)}

        {/* Prominent Center Quick-Add + Button */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={onQuickAdd}
            aria-label="Adicionar novo post ou ideia"
            className="-mt-6 flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-[#C96857] to-[#A94B3B] text-white shadow-lg shadow-[#C4604F]/35 ring-4 ring-[#FBF8F5] transition hover:brightness-105 active:scale-[0.94] dark:from-[#E07D69] dark:to-[#C4604F] dark:ring-[#211B1A]"
          >
            <Plus className="h-6 w-6" strokeWidth={2.6} />
          </button>
        </div>

        {RIGHT_TABS.map(renderTab)}
      </div>
    </nav>
  );
}
