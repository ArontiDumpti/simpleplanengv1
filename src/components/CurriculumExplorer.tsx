import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  CNEB_AREAS,
  ENFOQUES_TRANSVERSALES,
  TRANSVERSAL_COMPETENCIES,
} from '../data/cnebSecundaria';

interface CurriculumExplorerProps {
  onStartWithCompetency: (areaId: string, competencyId: string) => void;
}

export function CurriculumExplorer({
  onStartWithCompetency,
}: CurriculumExplorerProps) {
  const [selectedAreaId, setSelectedAreaId] = useState<string>(CNEB_AREAS[0].id);
  const [search, setSearch] = useState('');

  const filteredAreas = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return CNEB_AREAS;
    return CNEB_AREAS.filter(
      (area) =>
        area.name.toLowerCase().includes(q) ||
        area.competencies.some(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.capacities.some((cap) => cap.name.toLowerCase().includes(q))
        )
    );
  }, [search]);

  const activeArea =
    filteredAreas.find((a) => a.id === selectedAreaId) ??
    filteredAreas[0] ??
    CNEB_AREAS[0];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Currículo Nacional de Educación Secundaria (EBR)
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Referencia oficial de las 11 áreas curriculares, competencias, capacidades, competencias transversales y enfoques transversales del MINEDU Perú (Ciclo VI: 1°–2° y Ciclo VII: 3°–5°).
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar área o capacidad..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-700 focus:outline-none"
          />
        </div>
      </div>

      {/* Main Split: Areas List + Competencies/Capacities Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
          {filteredAreas.map((area) => {
            const isSelected = area.id === activeArea.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedAreaId(area.id)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-rose-50/70 text-rose-900 font-semibold'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="text-sm leading-snug">{area.name}</span>
                <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                  {area.competencies.length}
                </span>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
            <h2 className="text-xl font-bold text-slate-900">{activeArea.name}</h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {activeArea.competencies.length}{' '}
              {activeArea.competencies.length === 1
                ? 'competencia oficial'
                : 'competencias oficiales'}
            </span>
          </div>

          <div className="space-y-4">
            {activeArea.competencies.map((comp, idx) => (
              <div
                key={comp.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      Competencia {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-base font-semibold text-slate-900 mt-0.5 leading-snug">
                      {comp.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartWithCompetency(activeArea.id, comp.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-rose-800 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Planear sesión</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <span className="block text-xs font-medium text-slate-500 mb-2">
                    Capacidades ({comp.capacities.length})
                  </span>
                  <ul className="space-y-1.5 text-sm text-slate-700">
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
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transversal Competencies & Approaches Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Competencias transversales
          </h2>
          <div className="space-y-3">
            {TRANSVERSAL_COMPETENCIES.map((tc) => (
              <div
                key={tc.id}
                className="bg-white border border-slate-200 rounded-xl p-4 space-y-2"
              >
                <h3 className="text-sm font-semibold text-slate-900">{tc.name}</h3>
                <ul className="space-y-1 text-xs text-slate-600">
                  {tc.capacities.map((c) => (
                    <li key={c.id} className="flex items-start gap-2">
                      <span className="text-rose-700 font-bold">·</span>
                      <span>{c.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Los 7 Enfoques transversales del CNEB
          </h2>
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {ENFOQUES_TRANSVERSALES.map((ap) => (
              <div key={ap.id} className="p-3.5 space-y-1">
                <h3 className="text-sm font-semibold text-slate-900">{ap.name}</h3>
                <p className="text-xs text-slate-500">
                  Valores: {ap.values.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
