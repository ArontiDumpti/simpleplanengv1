import { ArrowRight, Check, Clock, FileText } from 'lucide-react';
import { FORMAT_TEMPLATES, PRESET_EXAMPLES } from '../data/templates';
import type { FormatTemplateId } from '../types/lessonPlan';

interface TemplatesGalleryProps {
  currentFormatId: FormatTemplateId;
  onUseFormat: (formatId: FormatTemplateId) => void;
  onUseExample: (exampleId: string) => void;
}

export function TemplatesGallery({
  currentFormatId,
  onUseFormat,
  onUseExample,
}: TemplatesGalleryProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Section 1: Formatos Tipo para Inglés */}
      <section className="space-y-5">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Formatos tipo para clases de Inglés (Secundaria)
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Elige el enfoque metodológico de tu sesión (Speaking PPP, Reading, Writing, Grammar o Express) y genera el documento Word completo con Rúbrica, Bibliografía y Anexos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FORMAT_TEMPLATES.map((fmt) => {
            const isCurrent = fmt.id === currentFormatId;
            return (
              <article
                key={fmt.id}
                className={`flex flex-col justify-between bg-white rounded-xl border p-5 transition-colors ${
                  isCurrent
                    ? 'border-rose-700 ring-1 ring-rose-700/15'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {fmt.durationMinutes} min
                    </span>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 font-medium text-rose-800">
                        <Check className="h-3.5 w-3.5" />
                        Formato activo
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-base font-semibold text-slate-900 leading-snug">
                      {fmt.name}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">{fmt.idealFor}</p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {fmt.description}
                  </p>

                  <ul className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                    {fmt.highlights.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="text-rose-700 font-bold" aria-hidden="true">
                          ·
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5">
                  <button
                    type="button"
                    onClick={() => onUseFormat(fmt.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-rose-800 hover:bg-rose-900 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>Usar este formato</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Sesiones modelo de Inglés */}
      <section className="space-y-5 pt-4 border-t border-slate-200">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Sesiones modelo de Inglés listas para adaptar
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Incluye el modelo base “Help doctor” (Speaking Role-Play), además de sesiones completas de Reading y Writing para Secundaria.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
          {PRESET_EXAMPLES.map((ex) => {
            const totalMin =
              ex.plan.inicio.minutes +
              ex.plan.proceso.minutes +
              ex.plan.cierre.minutes;
            return (
              <div
                key={ex.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-rose-800">
                      {ex.competencyLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ex.grade}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{totalMin} min</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                    {ex.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">{ex.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onUseExample(ex.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-xs sm:text-sm font-medium text-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-4 w-4" />
                  <span>Abrir en editor</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
