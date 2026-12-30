import { Download, Loader2 } from 'lucide-react';
import { HorseEmblem } from './HorseEmblem';

export type AppView = 'editor' | 'formatos' | 'mis-planes' | 'curriculo';

interface TopBarProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  onExportWord: () => void;
  isExporting: boolean;
  savedCount: number;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'editor', label: 'Editor' },
  { id: 'formatos', label: 'Formatos' },
  { id: 'mis-planes', label: 'Mis Planes' },
  { id: 'curriculo', label: 'Currículo CNEB' },
];

export function TopBar({
  activeView,
  onChangeView,
  onExportWord,
  isExporting,
  savedCount,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Brand mark (single line, no descriptors) */}
        <button
          type="button"
          onClick={() => onChangeView('editor')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 rounded-md"
        >
          <HorseEmblem size="sm" />
          <span className="font-semibold text-base tracking-tight text-slate-900">
            Equus Planea
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="flex items-center gap-4 sm:gap-7 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            const suffix =
              item.id === 'mis-planes' && savedCount > 0 ? ` (${savedCount})` : '';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeView(item.id)}
                className={`relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-rose-800 ${
                  isActive
                    ? 'text-slate-900 after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:bg-rose-800'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {suffix && (
                  <span className="ml-1 text-xs text-slate-400 tabular-nums">
                    {suffix}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onExportWord}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-800 hover:bg-rose-900 active:bg-rose-950 disabled:opacity-60 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-rose-800"
          >
            {isExporting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Descargar Word</span>
            <span className="sm:hidden">Word</span>
          </button>
        </div>
      </div>
    </header>
  );
}
