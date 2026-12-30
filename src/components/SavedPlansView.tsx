import { useMemo, useState } from 'react';
import {
  Copy,
  Download,
  FilePlus2,
  FolderOpen,
  Search,
  Trash2,
} from 'lucide-react';
import {
  ENGLISH_COMPETENCIES,
  GRADE_LEVELS,
  findEnglishCompetency,
} from '../data/cnebSecundaria';
import { findFormatById } from '../data/templates';
import type { LessonPlan } from '../types/lessonPlan';

interface SavedPlansViewProps {
  plans: LessonPlan[];
  activePlanId: string;
  onOpenPlan: (plan: LessonPlan) => void;
  onDuplicatePlan: (plan: LessonPlan) => void;
  onDeletePlan: (planId: string) => void;
  onExportPlan: (plan: LessonPlan) => void;
  onCreateNew: () => void;
}

export function SavedPlansView({
  plans,
  activePlanId,
  onOpenPlan,
  onDuplicatePlan,
  onDeletePlan,
  onExportPlan,
  onCreateNew,
}: SavedPlansViewProps) {
  const [query, setQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [compFilter, setCompFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return plans.filter((p) => {
      if (gradeFilter !== 'all' && p.grade !== gradeFilter) return false;
      if (compFilter !== 'all' && p.competencyId !== compFilter) return false;
      if (!q) return true;
      return (
        p.sessionTitle.toLowerCase().includes(q) ||
        p.sessionNumber.toLowerCase().includes(q) ||
        p.teacherName.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q)
      );
    });
  }, [plans, query, gradeFilter, compFilter]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Mis sesiones de Inglés guardadas
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Conserva tus planeaciones por grado y competencia para duplicarlas, ajustarlas rápidamente o descargar su archivo Word (.docx).
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FilePlus2 className="h-4 w-4" />
          <span>Nueva sesión</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por tema, N° de sesión, docente o grado..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15"
          />
        </div>

        <select
          aria-label="Filtrar por grado"
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
          className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus:border-rose-700 focus:outline-none"
        >
          <option value="all">Todos los grados</option>
          {GRADE_LEVELS.map((g) => (
            <option key={g.grade} value={g.grade}>
              {g.grade}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar por competencia de inglés"
          value={compFilter}
          onChange={(e) => setCompFilter(e.target.value)}
          className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus:border-rose-700 focus:outline-none"
        >
          <option value="all">Todas las competencias</option>
          {ENGLISH_COMPETENCIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.shortLabel}
            </option>
          ))}
        </select>
      </div>

      {/* List or Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <div className="mx-auto h-11 w-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
            <FolderOpen className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-slate-900">
            {plans.length === 0
              ? 'Aún no has guardado sesiones de inglés'
              : 'No se encontraron coincidencias'}
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {plans.length === 0
              ? 'Haz clic en "Guardar" en la barra superior del editor para conservar tus sesiones y reutilizar la lista de estudiantes o el formato.'
              : 'Prueba con otro texto de búsqueda o limpia los filtros.'}
          </p>
          {plans.length === 0 && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onCreateNew}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-800 hover:bg-rose-900 text-white text-sm font-medium cursor-pointer"
              >
                <FilePlus2 className="h-4 w-4" />
                <span>Crear mi primera sesión</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
          {filtered.map((plan) => {
            const comp = findEnglishCompetency(plan.competencyId);
            const format = findFormatById(plan.formatId);
            const isCurrent = plan.id === activePlanId;
            const updatedLabel = new Date(plan.updatedAt).toLocaleDateString(
              'es-PE',
              { day: '2-digit', month: 'short', year: 'numeric' }
            );

            return (
              <div
                key={plan.id}
                className="p-4 sm:px-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-rose-800">
                      {comp.shortLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {plan.grade} &ldquo;{plan.section || 'A'}&rdquo;
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{format.shortLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      Unidad {plan.unitNumber || '—'} · {updatedLabel}
                    </span>
                    {isCurrent && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-900">
                          Abierto ahora
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 truncate">
                    Sesión N°{plan.sessionNumber || '01'}:{' '}
                    {plan.sessionTitle || 'Sin título'}
                  </h3>
                  {plan.bookPages && (
                    <p className="text-xs text-slate-500 truncate">
                      {plan.bookPages}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenPlan(plan)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-medium text-slate-800 cursor-pointer"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => onExportPlan(plan)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-800 hover:bg-rose-900 text-white text-xs font-medium cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Word</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicatePlan(plan)}
                    title="Duplicar sesión"
                    aria-label="Duplicar sesión"
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePlan(plan.id)}
                    title="Eliminar sesión"
                    aria-label="Eliminar sesión"
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-700 hover:border-rose-200 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
