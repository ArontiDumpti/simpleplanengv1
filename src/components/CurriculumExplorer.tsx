import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ENFOQUES_TRANSVERSALES,
  ENGLISH_COMPETENCIES,
} from '../data/cnebSecundaria';
import type { CycleLevel, EnglishCompetencyId } from '../types/lessonPlan';

interface CurriculumExplorerProps {
  onStartWithCompetency: (
    competencyId: EnglishCompetencyId,
    cycle: CycleLevel
  ) => void;
}

export function CurriculumExplorer({
  onStartWithCompetency,
}: CurriculumExplorerProps) {
  const [selectedCycle, setSelectedCycle] = useState<CycleLevel>('Ciclo VI');

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Currículo de Inglés — Nivel Secundaria (CNEB Perú)
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Competencias, capacidades y estándares de aprendizaje oficiales del área de Inglés como Lengua Extranjera (MINEDU). Selecciona el ciclo para ver su estándar oficial o iniciar una sesión.
          </p>
        </div>

        {/* Cycle Toggle */}
        <div
          role="group"
          aria-label="Seleccionar ciclo de secundaria"
          className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start"
        >
          {(['Ciclo VI', 'Ciclo VII'] as CycleLevel[]).map((cycle) => (
            <button
              key={cycle}
              type="button"
              onClick={() => setSelectedCycle(cycle)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedCycle === cycle
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cycle === 'Ciclo VI'
                ? 'Ciclo VI (1° y 2° Sec)'
                : 'Ciclo VII (3°, 4° y 5° Sec)'}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Official English Competencies */}
      <div className="space-y-5">
        {ENGLISH_COMPETENCIES.map((comp, idx) => (
          <article
            key={comp.id}
            className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  Competencia 0{idx + 1} · {comp.shortLabel}
                </span>
                <h2 className="text-lg font-semibold text-slate-900 mt-0.5">
                  {comp.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onStartWithCompetency(comp.id, selectedCycle)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Crear sesión ({selectedCycle})</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-2">
                <h3 className="text-xs font-semibold text-slate-500">
                  Capacidades oficiales ({comp.capacities.length})
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {comp.capacities.map((cap) => (
                    <li key={cap.id} className="flex items-start gap-2">
                      <span className="text-rose-700 font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{cap.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 space-y-2">
                <h3 className="text-xs font-semibold text-slate-500">
                  Estándar de aprendizaje — {selectedCycle}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 border border-slate-200/80 rounded-lg p-3.5">
                  {comp.standards[selectedCycle]}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Enfoques Transversales */}
      <section className="space-y-3 pt-4 border-t border-slate-200">
        <h2 className="text-lg font-bold text-slate-900">
          Enfoques transversales aplicables al aula de Inglés
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ENFOQUES_TRANSVERSALES.map((ap) => (
            <div
              key={ap.id}
              className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-slate-900">{ap.name}</h3>
              <p className="text-xs font-medium text-rose-800">
                Valores: {ap.values.join(' · ')}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {ap.defaultObservable}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
