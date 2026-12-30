import {
  BookOpen,
  Columns2,
  Eye,
  FilePlus2,
  FileText,
  Printer,
  Save,
} from 'lucide-react';
import { FORMAT_TEMPLATES, PRESET_EXAMPLES } from '../data/templates';
import type { FormatTemplateId } from '../types/lessonPlan';

export type WorkspaceLayout = 'form' | 'split' | 'preview';

interface EditorToolbarProps {
  formatId: FormatTemplateId;
  onSelectFormat: (formatId: FormatTemplateId) => void;
  onLoadExample: (exampleId: string) => void;
  onSavePlan: () => void;
  onNewPlan: () => void;
  onPrintPreview: () => void;
  layout: WorkspaceLayout;
  onChangeLayout: (layout: WorkspaceLayout) => void;
  totalMinutes: number;
  selectedCapacitiesCount: number;
  justSaved: boolean;
}

export function EditorToolbar({
  formatId,
  onSelectFormat,
  onLoadExample,
  onSavePlan,
  onNewPlan,
  onPrintPreview,
  layout,
  onChangeLayout,
  totalMinutes,
  selectedCapacitiesCount,
  justSaved,
}: EditorToolbarProps) {
  return (
    <div className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left group: Format selector & Example quick loader */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <label
              htmlFor="toolbar-format-select"
              className="text-xs font-medium text-slate-600 whitespace-nowrap"
            >
              Formato tipo
            </label>
            <select
              id="toolbar-format-select"
              value={formatId}
              onChange={(e) => onSelectFormat(e.target.value as FormatTemplateId)}
              className="h-9 rounded-lg border border-slate-300 bg-white px-3 pr-8 text-xs sm:text-sm font-medium text-slate-800 hover:border-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15"
            >
              {FORMAT_TEMPLATES.map((fmt) => (
                <option key={fmt.id} value={fmt.id}>
                  {fmt.shortLabel} — {fmt.name.split('(')[0].trim()}
                </option>
              ))}
            </select>
          </div>

          <div className="h-5 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-rose-700 shrink-0 hidden sm:block" />
            <select
              aria-label="Cargar ejemplo CNEB"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  onLoadExample(e.target.value);
                  e.target.value = '';
                }
              }}
              className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs sm:text-sm text-slate-700 hover:border-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15"
            >
              <option value="" disabled>
                Cargar ejemplo rápido...
              </option>
              {PRESET_EXAMPLES.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.areaName} ({ex.grade}) — {ex.title}
                </option>
              ))}
            </select>
          </div>

          <div className="h-5 w-px bg-slate-200 hidden lg:block" aria-hidden="true" />

          {/* Action buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onSavePlan}
              className="h-9 inline-flex items-center gap-1.5 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-medium text-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5 text-slate-600" />
              <span>{justSaved ? 'Guardado' : 'Guardar'}</span>
            </button>

            <button
              type="button"
              onClick={onNewPlan}
              className="h-9 inline-flex items-center gap-1.5 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-medium text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FilePlus2 className="h-3.5 w-3.5 text-slate-500" />
              <span>Nuevo</span>
            </button>

            <button
              type="button"
              onClick={onPrintPreview}
              title="Imprimir vista previa"
              className="h-9 inline-flex items-center gap-1.5 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-medium text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer hidden xl:inline-flex"
            >
              <Printer className="h-3.5 w-3.5 text-slate-500" />
              <span>Imprimir</span>
            </button>
          </div>
        </div>

        {/* Right group: Live unboxed summary + View toggle */}
        <div className="flex items-center gap-4 ml-auto">
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 tabular-nums whitespace-nowrap">
            <span>{totalMinutes} min</span>
            <span aria-hidden="true">·</span>
            <span>
              {selectedCapacitiesCount}{' '}
              {selectedCapacitiesCount === 1 ? 'capacidad' : 'capacidades'}
            </span>
          </div>

          <div
            role="group"
            aria-label="Modo de visualización"
            className="flex items-center gap-0.5 p-1 bg-slate-200/75 rounded-lg"
          >
            <button
              type="button"
              onClick={() => onChangeLayout('form')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layout === 'form'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Formulario</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLayout('split')}
              className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layout === 'split'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>Dividida</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLayout('preview')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layout === 'preview'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Vista Word</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
