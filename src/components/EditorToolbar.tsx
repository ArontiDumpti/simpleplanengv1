import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Columns2,
  Eye,
  FilePlus2,
  FileText,
  ImagePlus,
  PanelTop,
  Printer,
  Save,
  X,
} from 'lucide-react';
import { FORMAT_TEMPLATES, PRESET_EXAMPLES } from '../data/templates';
import type { FormatTemplateId, LessonPlan } from '../types/lessonPlan';
import { HorseEmblem } from './HorseEmblem';

export type WorkspaceLayout = 'form' | 'split' | 'preview';

export interface WordHeaderConfig {
  headerSchoolName: string;
  headerSubtitle: string;
  headerIconMode: 'horse' | 'custom' | 'none';
  headerCustomIconDataUrl: string | null;
  headerIconPosition: 'right' | 'left';
  headerRuleColor: string;
}

const RULE_COLOR_OPTIONS = [
  { hex: '#E69F5C', label: 'Ámbar' },
  { hex: '#9F1239', label: 'Carmín' },
  { hex: '#1E3A8A', label: 'Azul' },
  { hex: '#64748B', label: 'Gris' },
];

interface EditorToolbarProps {
  plan: LessonPlan;
  onUpdateHeader: (patch: Partial<WordHeaderConfig>) => void;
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
  plan,
  onUpdateHeader,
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
  const [headerOpen, setHeaderOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setHeaderOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHeaderOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [headerOpen]);

  const handleCustomLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : null;
      if (dataUrl) {
        onUpdateHeader({
          headerIconMode: 'custom',
          headerCustomIconDataUrl: dataUrl,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const iconMode =
    plan.headerIconMode ?? (plan.includeHorseEmblem ? 'horse' : 'none');
  const iconPosition = plan.headerIconPosition ?? 'right';
  const ruleColor = plan.headerRuleColor || '#E69F5C';

  return (
    <div className="bg-slate-50 border-b border-slate-200 relative z-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left group: Format selector, Example loader & Header editor */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <label
              htmlFor="toolbar-format-select"
              className="text-xs font-medium text-slate-600 whitespace-nowrap"
            >
              Formato
            </label>
            <select
              id="toolbar-format-select"
              value={plan.formatId}
              onChange={(e) => onSelectFormat(e.target.value as FormatTemplateId)}
              className="h-9 rounded-lg border border-slate-300 bg-white px-3 pr-8 text-xs sm:text-sm font-medium text-slate-800 hover:border-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15"
            >
              {FORMAT_TEMPLATES.map((fmt) => (
                <option key={fmt.id} value={fmt.id}>
                  {fmt.shortLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="h-5 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-rose-700 shrink-0 hidden sm:block" />
            <select
              aria-label="Cargar sesión modelo de inglés"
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
                Ejemplos de inglés...
              </option>
              {PRESET_EXAMPLES.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.grade} · {ex.title}
                </option>
              ))}
            </select>
          </div>

          <div className="h-5 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

          {/* Word Header Editor Popover Trigger */}
          <div className="relative" ref={popoverRef}>
            <button
              type="button"
              onClick={() => setHeaderOpen((v) => !v)}
              aria-expanded={headerOpen}
              className={`h-9 inline-flex items-center gap-1.5 px-3 rounded-lg border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                headerOpen
                  ? 'border-rose-700 bg-rose-50 text-rose-900'
                  : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-800'
              }`}
            >
              <PanelTop className="h-3.5 w-3.5 text-rose-700 shrink-0" />
              <span>Encabezado Word</span>
            </button>

            {headerOpen && (
              <div
                role="dialog"
                aria-label="Editar encabezado del documento Word"
                className="absolute left-0 mt-2 w-[340px] sm:w-[390px] rounded-xl border border-slate-200 bg-white shadow-xl p-4 space-y-4 z-40"
              >
                <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Encabezado del Word
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Se repite en la parte superior de todas las páginas.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHeaderOpen(false)}
                    aria-label="Cerrar panel de encabezado"
                    className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Mini live preview strip */}
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5">
                  <div
                    className="flex items-center justify-between gap-2.5 pb-1.5 border-b"
                    style={{ borderColor: ruleColor }}
                  >
                    {iconPosition === 'left' && iconMode === 'horse' && (
                      <HorseEmblem size="sm" />
                    )}
                    {iconPosition === 'left' &&
                      iconMode === 'custom' &&
                      plan.headerCustomIconDataUrl && (
                        <img
                          src={plan.headerCustomIconDataUrl}
                          alt="Logo del colegio"
                          className="h-8 w-8 object-contain rounded shrink-0"
                        />
                      )}

                    <div
                      className={`min-w-0 flex-1 ${
                        iconPosition === 'left' && iconMode !== 'none'
                          ? 'text-right'
                          : 'text-left'
                      }`}
                    >
                      <div className="text-xs font-semibold text-slate-900 truncate">
                        {plan.headerSchoolName || 'Sin nombre de colegio'}
                      </div>
                      {plan.headerSubtitle && (
                        <div className="text-[11px] italic text-slate-500 truncate">
                          {plan.headerSubtitle}
                        </div>
                      )}
                    </div>

                    {iconPosition === 'right' && iconMode === 'horse' && (
                      <HorseEmblem size="sm" />
                    )}
                    {iconPosition === 'right' &&
                      iconMode === 'custom' &&
                      plan.headerCustomIconDataUrl && (
                        <img
                          src={plan.headerCustomIconDataUrl}
                          alt="Logo del colegio"
                          className="h-8 w-8 object-contain rounded shrink-0"
                        />
                      )}
                  </div>
                </div>

                {/* School name & subtitle */}
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="header-school-name"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Nombre del colegio / Institución
                    </label>
                    <input
                      id="header-school-name"
                      type="text"
                      value={plan.headerSchoolName}
                      onChange={(e) =>
                        onUpdateHeader({ headerSchoolName: e.target.value })
                      }
                      placeholder='Ej. I.E.P. "San Martín de Porres"'
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="header-subtitle"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Subtítulo / Lema o área (opcional)
                    </label>
                    <input
                      id="header-subtitle"
                      type="text"
                      value={plan.headerSubtitle}
                      onChange={(e) =>
                        onUpdateHeader({ headerSubtitle: e.target.value })
                      }
                      placeholder="Ej. Área de Inglés · Nivel Secundaria"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15"
                    />
                  </div>
                </div>

                {/* Icon selector */}
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-slate-700">
                    Ícono / Escudo del colegio
                  </span>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                    {(
                      [
                        { id: 'horse', label: 'Caballo' },
                        { id: 'custom', label: 'Subir logo' },
                        { id: 'none', label: 'Sin ícono' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onUpdateHeader({ headerIconMode: opt.id })
                        }
                        className={`py-1.5 px-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          iconMode === opt.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {iconMode === 'custom' && (
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800 cursor-pointer">
                        <ImagePlus className="h-3.5 w-3.5 text-rose-700" />
                        <span>
                          {plan.headerCustomIconDataUrl
                            ? 'Cambiar insignia'
                            : 'Seleccionar imagen'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCustomLogoUpload}
                          className="sr-only"
                        />
                      </label>
                      {plan.headerCustomIconDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateHeader({
                              headerCustomIconDataUrl: null,
                              headerIconMode: 'horse',
                            })
                          }
                          className="text-xs text-slate-500 hover:text-rose-700 cursor-pointer"
                        >
                          Quitar logo
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Position & Accent Rule Color */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {iconMode !== 'none' && (
                    <div>
                      <span className="block text-xs font-medium text-slate-700 mb-1.5">
                        Posición del ícono
                      </span>
                      <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateHeader({ headerIconPosition: 'left' })
                          }
                          className={`py-1 rounded-md text-xs font-medium cursor-pointer ${
                            iconPosition === 'left'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600'
                          }`}
                        >
                          Izquierda
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateHeader({ headerIconPosition: 'right' })
                          }
                          className={`py-1 rounded-md text-xs font-medium cursor-pointer ${
                            iconPosition === 'right'
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600'
                          }`}
                        >
                          Derecha
                        </button>
                      </div>
                    </div>
                  )}

                  <div className={iconMode === 'none' ? 'col-span-2' : ''}>
                    <span className="block text-xs font-medium text-slate-700 mb-1.5">
                      Color de línea
                    </span>
                    <div className="flex items-center gap-2 pt-0.5">
                      {RULE_COLOR_OPTIONS.map((c) => {
                        const active =
                          ruleColor.toUpperCase() === c.hex.toUpperCase();
                        return (
                          <button
                            key={c.hex}
                            type="button"
                            title={c.label}
                            aria-label={`Color de línea ${c.label}`}
                            onClick={() =>
                              onUpdateHeader({ headerRuleColor: c.hex })
                            }
                            className={`h-6 w-6 rounded-full cursor-pointer transition-transform ${
                              active
                                ? 'ring-2 ring-offset-2 ring-slate-900 scale-105'
                                : 'opacity-80 hover:opacity-100'
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setHeaderOpen(false)}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
                  >
                    Listo
                  </button>
                </div>
              </div>
            )}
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
          <div className="hidden xl:flex items-center gap-2 text-xs text-slate-500 tabular-nums whitespace-nowrap">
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
