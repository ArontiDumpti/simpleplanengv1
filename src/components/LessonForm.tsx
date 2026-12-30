import { type ChangeEvent, useState } from 'react';
import {
  Check,
  ChevronRight,
  ImagePlus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  ENFOQUES_TRANSVERSALES,
  ENGLISH_COMPETENCIES,
  EVALUATION_INSTRUMENTS,
  GRADE_LEVELS,
  INTERCURRICULAR_COMPETENCIES,
  MOTIVATION_PRESETS,
  QUICK_EFL_SNIPPETS,
  findApproachById,
  findEnglishCompetency,
  getCycleForGrade,
} from '../data/cnebSecundaria';
import type {
  EnglishCompetencyId,
  GradeLevel,
  LessonPlan,
} from '../types/lessonPlan';

type FormSection = 'datos' | 'propositos' | 'secuencia' | 'anexos' | 'rubrica';

interface LessonFormProps {
  plan: LessonPlan;
  onChange: (updater: (prev: LessonPlan) => LessonPlan) => void;
}

const SECTIONS: { id: FormSection; number: string; label: string }[] = [
  { id: 'datos', number: '01', label: 'Datos' },
  { id: 'propositos', number: '02', label: 'Propósitos' },
  { id: 'secuencia', number: '03', label: 'Secuencia' },
  { id: 'anexos', number: '04', label: 'Anexos' },
  { id: 'rubrica', number: '05', label: 'Rúbrica' },
];

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15 transition-colors';

const LABEL_CLASS = 'block text-xs font-medium text-slate-700 mb-1.5';

export function LessonForm({ plan, onChange }: LessonFormProps) {
  const [activeSection, setActiveSection] = useState<FormSection>('datos');

  const currentComp = findEnglishCompetency(plan.competencyId);
  const currentApproach = findApproachById(plan.transversalApproachId);

  const totalMinutes =
    (Number(plan.inicio.minutes) || 0) +
    (Number(plan.proceso.minutes) || 0) +
    (Number(plan.cierre.minutes) || 0);

  const updateField = <K extends keyof LessonPlan>(
    field: K,
    value: LessonPlan[K]
  ) => {
    onChange((prev) => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleGradeChange = (grade: GradeLevel) => {
    const newCycle = getCycleForGrade(grade);
    const comp = findEnglishCompetency(plan.competencyId);
    onChange((prev) => ({
      ...prev,
      grade,
      cycle: newCycle,
      standardText: comp.standards[newCycle],
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleCompetencyChange = (newCompId: EnglishCompetencyId) => {
    const comp = findEnglishCompetency(newCompId);
    onChange((prev) => ({
      ...prev,
      competencyId: comp.id,
      standardText: comp.standards[prev.cycle],
      selectedCapacityIds: comp.capacities.slice(0, 2).map((c) => c.id),
      rubricDescriptors: { ...comp.defaultRubric },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleApproachChange = (newApproachId: string) => {
    const ap = findApproachById(newApproachId);
    onChange((prev) => ({
      ...prev,
      transversalApproachId: ap.id,
      transversalValues: ap.values[0],
      transversalObservable: ap.defaultObservable,
      updatedAt: new Date().toISOString(),
    }));
  };

  const toggleCapacity = (capId: string) => {
    onChange((prev) => {
      const exists = prev.selectedCapacityIds.includes(capId);
      const next = exists
        ? prev.selectedCapacityIds.filter((id) => id !== capId)
        : [...prev.selectedCapacityIds, capId];
      return {
        ...prev,
        selectedCapacityIds: next,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const toggleAllCapacities = () => {
    const allIds = currentComp.capacities.map((c) => c.id);
    const allSelected = allIds.every((id) =>
      plan.selectedCapacityIds.includes(id)
    );
    updateField('selectedCapacityIds', allSelected ? [] : allIds);
  };

  const appendInicioSnippet = (
    field: keyof Omit<LessonPlan['inicio'], 'minutes'>,
    snippet: string
  ) => {
    onChange((prev) => {
      const current = prev.inicio[field].trim();
      return {
        ...prev,
        inicio: {
          ...prev.inicio,
          [field]: current ? `${current}\n${snippet}` : snippet,
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const appendProcesoSnippet = (
    field: keyof Omit<LessonPlan['proceso'], 'minutes'>,
    snippet: string
  ) => {
    onChange((prev) => {
      const current = prev.proceso[field].trim();
      return {
        ...prev,
        proceso: {
          ...prev.proceso,
          [field]: current ? `${current}\n${snippet}` : snippet,
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const appendCierreSnippet = (
    field: keyof Omit<LessonPlan['cierre'], 'minutes'>,
    snippet: string
  ) => {
    onChange((prev) => {
      const current = prev.cierre[field].trim();
      return {
        ...prev,
        cierre: {
          ...prev.cierre,
          [field]: current ? `${current}\n${snippet}` : snippet,
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleBookImagesUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files)
      .slice(0, 4)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = typeof reader.result === 'string' ? reader.result : '';
          if (!dataUrl) return;
          onChange((prev) => ({
            ...prev,
            bookPageImages: [
              ...prev.bookPageImages,
              {
                id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                name: file.name,
                dataUrl,
              },
            ],
            updatedAt: new Date().toISOString(),
          }));
        };
        reader.readAsDataURL(file);
      });
    e.target.value = '';
  };

  const removeBookImage = (id: string) => {
    onChange((prev) => ({
      ...prev,
      bookPageImages: prev.bookPageImages.filter((img) => img.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  };

  const updateAnexo = (idx: number, val: string) => {
    onChange((prev) => {
      const next = [...prev.anexos];
      next[idx] = val;
      return { ...prev, anexos: next, updatedAt: new Date().toISOString() };
    });
  };

  const goNextSection = () => {
    const idx = SECTIONS.findIndex((s) => s.id === activeSection);
    if (idx < SECTIONS.length - 1) {
      setActiveSection(SECTIONS[idx + 1].id);
    }
  };

  const studentCount = plan.studentsText
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean).length;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Horizontal Section Tabs */}
      <div
        role="tablist"
        aria-label="Secciones de la sesión de inglés"
        className="grid grid-cols-5 border-b border-slate-200 bg-slate-50/70"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveSection(sec.id)}
              className={`px-2.5 py-3 text-left transition-colors border-b-2 cursor-pointer focus-visible:outline-none ${
                isActive
                  ? 'border-rose-800 bg-white text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-white/60'
              }`}
            >
              <span className="block font-mono text-[11px] text-slate-400 tabular-nums">
                {sec.number}
              </span>
              <span className="block text-xs sm:text-sm font-medium truncate">
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* 01. DATOS INFORMATIVOS */}
        {activeSection === 'datos' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Datos informativos — Área de Inglés (Secundaria)
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Completa los datos que aparecen en el encabezado, los ítems 1.1 al 1.7, el pie de página y las firmas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-3">
                <label htmlFor="session-num" className={LABEL_CLASS}>
                  Sesión N°
                </label>
                <input
                  id="session-num"
                  type="text"
                  value={plan.sessionNumber}
                  onChange={(e) => updateField('sessionNumber', e.target.value)}
                  placeholder="08"
                  className={`${INPUT_CLASS} font-mono tabular-nums`}
                />
              </div>

              <div className="sm:col-span-5">
                <label htmlFor="session-title" className={LABEL_CLASS}>
                  Título de la sesión (English topic)
                </label>
                <input
                  id="session-title"
                  type="text"
                  value={plan.sessionTitle}
                  onChange={(e) => updateField('sessionTitle', e.target.value)}
                  placeholder='Ej. “Help doctor”'
                  className={INPUT_CLASS}
                />
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="book-pages" className={LABEL_CLASS}>
                  Páginas del libro (opcional)
                </label>
                <input
                  id="book-pages"
                  type="text"
                  value={plan.bookPages}
                  onChange={(e) => updateField('bookPages', e.target.value)}
                  placeholder="Pag. Del Libro 48 - 49"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="grade-select" className={LABEL_CLASS}>
                  1.1. Grado ({plan.cycle})
                </label>
                <select
                  id="grade-select"
                  value={plan.grade}
                  onChange={(e) => handleGradeChange(e.target.value as GradeLevel)}
                  className={INPUT_CLASS}
                >
                  {GRADE_LEVELS.map((g) => (
                    <option key={g.grade} value={g.grade}>
                      {g.grade} — {g.cycle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="section-input" className={LABEL_CLASS}>
                  Sección
                </label>
                <input
                  id="section-input"
                  type="text"
                  value={plan.section}
                  onChange={(e) => updateField('section', e.target.value)}
                  placeholder="A, B, Única"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="teacher-name" className={LABEL_CLASS}>
                  1.2. Docente (Teacher)
                </label>
                <input
                  id="teacher-name"
                  type="text"
                  value={plan.teacherName}
                  onChange={(e) => updateField('teacherName', e.target.value)}
                  placeholder="Ej. Segura Venturo Williams Aaron"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="date-input" className={LABEL_CLASS}>
                  1.5. Fecha
                </label>
                <input
                  id="date-input"
                  type="text"
                  value={plan.date}
                  onChange={(e) => updateField('date', e.target.value)}
                  placeholder="Ej. 14 / 7"
                  className={`${INPUT_CLASS} tabular-nums`}
                />
              </div>

              <div>
                <label htmlFor="school-year" className={LABEL_CLASS}>
                  1.6. Año lectivo
                </label>
                <input
                  id="school-year"
                  type="text"
                  value={plan.schoolYear}
                  onChange={(e) => updateField('schoolYear', e.target.value)}
                  placeholder="2026"
                  className={`${INPUT_CLASS} font-mono tabular-nums`}
                />
              </div>

              <div>
                <label htmlFor="unit-num" className={LABEL_CLASS}>
                  1.7. Unidad
                </label>
                <input
                  id="unit-num"
                  type="text"
                  value={plan.unitNumber}
                  onChange={(e) => updateField('unitNumber', e.target.value)}
                  placeholder="Ej. IV"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            {/* Firmas */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Firmas institucionales (pie de Secuencia Didáctica)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="director-name" className={LABEL_CLASS}>
                    Directora / Director
                  </label>
                  <input
                    id="director-name"
                    type="text"
                    value={plan.directorName}
                    onChange={(e) => updateField('directorName', e.target.value)}
                    placeholder="Ej. Miss Yessica"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="subdirector-name" className={LABEL_CLASS}>
                    Sub Directora / Sub Director
                  </label>
                  <input
                    id="subdirector-name"
                    type="text"
                    value={plan.subDirectorName}
                    onChange={(e) => updateField('subDirectorName', e.target.value)}
                    placeholder="Ej. Miss Yessica"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-500 pt-1">
                Para editar el nombre del colegio, el ícono o la línea del encabezado del Word, usa el botón{' '}
                <strong className="font-medium text-slate-700">Encabezado Word</strong> en la barra superior.
              </p>
            </div>
          </div>
        )}

        {/* 02. PROPÓSITOS Y EVALUACIÓN */}
        {activeSection === 'propositos' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                II. Propósitos de Inglés ({plan.grade} · {plan.cycle})
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Al elegir la competencia de inglés, se cargan automáticamente el estándar oficial MINEDU del {plan.cycle}, las capacidades y la rúbrica sugerida.
              </p>
            </div>

            {/* 3 Official English Competencies Segmented Selector */}
            <div>
              <span className={LABEL_CLASS}>Competencia de Inglés (CNEB)</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {ENGLISH_COMPETENCIES.map((comp) => {
                  const selected = comp.id === plan.competencyId;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => handleCompetencyChange(comp.id)}
                      className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? 'border-rose-800 bg-rose-50/70 text-rose-950'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="block text-xs font-semibold">
                        {comp.shortLabel}
                      </span>
                      <span className="block text-xs text-slate-600 mt-1 line-clamp-2">
                        {comp.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Official Capacities */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-700">
                  Capacidades ({plan.selectedCapacityIds.length} de{' '}
                  {currentComp.capacities.length} marcadas)
                </span>
                <button
                  type="button"
                  onClick={toggleAllCapacities}
                  className="text-xs font-medium text-rose-800 hover:text-rose-950 cursor-pointer"
                >
                  {plan.selectedCapacityIds.length ===
                  currentComp.capacities.length
                    ? 'Desmarcar todas'
                    : 'Seleccionar todas'}
                </button>
              </div>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                {currentComp.capacities.map((cap) => {
                  const checked = plan.selectedCapacityIds.includes(cap.id);
                  return (
                    <label
                      key={cap.id}
                      className={`flex items-start gap-3 px-3.5 py-2.5 cursor-pointer transition-colors ${
                        checked
                          ? 'bg-rose-50/60 text-slate-900'
                          : 'bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'bg-rose-800 border-rose-800 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCapacity(cap.id)}
                        className="sr-only"
                      />
                      <span className="text-sm leading-snug">{cap.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Estándar oficial CNEB editable */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="standard-text" className="text-xs font-medium text-slate-700">
                  Estándar de aprendizaje ({plan.cycle} — MINEDU)
                </label>
                <button
                  type="button"
                  onClick={() =>
                    updateField('standardText', currentComp.standards[plan.cycle])
                  }
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-800 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Restaurar oficial</span>
                </button>
              </div>
              <textarea
                id="standard-text"
                rows={4}
                value={plan.standardText}
                onChange={(e) => updateField('standardText', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            {/* Desempeños & Criterios */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="desempenos" className={LABEL_CLASS}>
                  Desempeños precisados
                </label>
                <textarea
                  id="desempenos"
                  rows={5}
                  value={plan.desempenos}
                  onChange={(e) => updateField('desempenos', e.target.value)}
                  placeholder="Describe los desempeños específicos de inglés para esta sesión..."
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="criterios" className={LABEL_CLASS}>
                  Criterios de evaluación
                </label>
                <textarea
                  id="criterios"
                  rows={5}
                  value={plan.criteriosEvaluacion}
                  onChange={(e) =>
                    updateField('criteriosEvaluacion', e.target.value)
                  }
                  placeholder="Describe los criterios observables para evaluar la evidencia..."
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            {/* Tabla EVALUACIÓN (Página 2 del modelo PDF) */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Evaluación, Competencia Intercurricular y Enfoque Transversal
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="evidence" className={LABEL_CLASS}>
                    Evidencia de aprendizaje
                  </label>
                  <textarea
                    id="evidence"
                    rows={2}
                    value={plan.evidence}
                    onChange={(e) => updateField('evidence', e.target.value)}
                    placeholder="Ej. Participación en un diálogo oral (Role-play) en parejas..."
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="instrument" className={LABEL_CLASS}>
                    Instrumento
                  </label>
                  <select
                    id="instrument"
                    value={plan.instrument}
                    onChange={(e) => updateField('instrument', e.target.value)}
                    className={INPUT_CLASS}
                  >
                    {EVALUATION_INSTRUMENTS.map((inst) => (
                      <option key={inst} value={inst}>
                        {inst}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="intercurricular" className={LABEL_CLASS}>
                  Competencia intercurricular / transversal
                </label>
                <select
                  id="intercurricular"
                  value={plan.intercurricularCompetency}
                  onChange={(e) =>
                    updateField('intercurricularCompetency', e.target.value)
                  }
                  className={INPUT_CLASS}
                >
                  {INTERCURRICULAR_COMPETENCIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enfoque-select" className={LABEL_CLASS}>
                    Enfoque transversal
                  </label>
                  <select
                    id="enfoque-select"
                    value={plan.transversalApproachId}
                    onChange={(e) => handleApproachChange(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    {ENFOQUES_TRANSVERSALES.map((ap) => (
                      <option key={ap.id} value={ap.id}>
                        {ap.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enfoque-values" className={LABEL_CLASS}>
                    Valores
                  </label>
                  <input
                    id="enfoque-values"
                    type="text"
                    value={plan.transversalValues}
                    onChange={(e) =>
                      updateField('transversalValues', e.target.value)
                    }
                    placeholder={currentApproach.values.join(', ')}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enfoque-obs" className={LABEL_CLASS}>
                  Desempeño observable
                </label>
                <textarea
                  id="enfoque-obs"
                  rows={2}
                  value={plan.transversalObservable}
                  onChange={(e) =>
                    updateField('transversalObservable', e.target.value)
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        )}

        {/* 03. SECUENCIA DIDÁCTICA */}
        {activeSection === 'secuencia' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  III. Secuencia didáctica (Inicio · Proceso · Cierre)
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Usa la estructura exacta del modelo institucional con bloques de presentación, práctica y producción en inglés.
                </p>
              </div>
              <div className="text-right tabular-nums">
                <span className="block text-xs text-slate-500">TIME total</span>
                <span className="text-base font-semibold font-mono text-rose-800">
                  {totalMinutes} min
                </span>
              </div>
            </div>

            {/* INICIO */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">INICIO</h3>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <span>Minutos</span>
                  <input
                    type="number"
                    min={5}
                    max={60}
                    step={5}
                    value={plan.inicio.minutes}
                    onChange={(e) =>
                      updateField('inicio', {
                        ...plan.inicio,
                        minutes: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-16 rounded-md border border-slate-300 px-2 py-1 text-xs font-mono text-right tabular-nums"
                  />
                </label>
              </div>

              <div>
                <label className={LABEL_CLASS}>Actividad previa (Warm-up & Greeting)</label>
                <textarea
                  rows={3}
                  value={plan.inicio.actividadPrevia}
                  onChange={(e) =>
                    updateField('inicio', {
                      ...plan.inicio,
                      actividadPrevia: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {QUICK_EFL_SNIPPETS.actividadPrevia.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => appendInicioSnippet('actividadPrevia', s)}
                      className="text-xs px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 text-slate-600 cursor-pointer"
                    >
                      + {s.slice(2, 46)}...
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label htmlFor="motivacion-select" className="text-xs font-medium text-slate-700">
                    Motivación
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Elige una opción lista o edítala abajo
                  </span>
                </div>
                <select
                  id="motivacion-select"
                  aria-label="Seleccionar motivación rápida"
                  value={
                    MOTIVATION_PRESETS.find(
                      (m) => m.text.trim() === plan.inicio.motivacion.trim()
                    )?.id ?? ''
                  }
                  onChange={(e) => {
                    const selected = MOTIVATION_PRESETS.find(
                      (m) => m.id === e.target.value
                    );
                    if (selected) {
                      updateField('inicio', {
                        ...plan.inicio,
                        motivacion: selected.text,
                      });
                    }
                  }}
                  className={`${INPUT_CLASS} mb-2 bg-slate-50 font-medium text-slate-800`}
                >
                  <option value="" disabled>
                    Elegir motivación rápida (10 opciones listas)...
                  </option>
                  {MOTIVATION_PRESETS.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.label}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={3}
                  value={plan.inicio.motivacion}
                  onChange={(e) =>
                    updateField('inicio', {
                      ...plan.inicio,
                      motivacion: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS}>Conocimiento previo</label>
                  <textarea
                    rows={3}
                    value={plan.inicio.conocimientoPrevio}
                    onChange={(e) =>
                      updateField('inicio', {
                        ...plan.inicio,
                        conocimientoPrevio: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Conflicto cognitivo</label>
                  <textarea
                    rows={3}
                    value={plan.inicio.conflictoCognitivo}
                    onChange={(e) =>
                      updateField('inicio', {
                        ...plan.inicio,
                        conflictoCognitivo: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS}>Propósito de la sesión</label>
                <textarea
                  rows={3}
                  value={plan.inicio.proposito}
                  onChange={(e) =>
                    updateField('inicio', {
                      ...plan.inicio,
                      proposito: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            {/* PROCESO */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">PROCESO</h3>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <span>Minutos</span>
                  <input
                    type="number"
                    min={5}
                    max={120}
                    step={5}
                    value={plan.proceso.minutes}
                    onChange={(e) =>
                      updateField('proceso', {
                        ...plan.proceso,
                        minutes: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-16 rounded-md border border-slate-300 px-2 py-1 text-xs font-mono text-right tabular-nums"
                  />
                </label>
              </div>

              <div>
                <label className={LABEL_CLASS}>
                  Adquisición de conocimientos (Presentation)
                </label>
                <textarea
                  rows={4}
                  value={plan.proceso.adquisicionConocimientos}
                  onChange={(e) =>
                    updateField('proceso', {
                      ...plan.proceso,
                      adquisicionConocimientos: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {QUICK_EFL_SNIPPETS.adquisicionConocimientos.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        appendProcesoSnippet('adquisicionConocimientos', s)
                      }
                      className="text-xs px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 text-slate-600 cursor-pointer"
                    >
                      + {s.slice(2, 50)}...
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS}>
                  Aplicación del aprendizaje (Practice)
                </label>
                <textarea
                  rows={4}
                  value={plan.proceso.aplicacionAprendizaje}
                  onChange={(e) =>
                    updateField('proceso', {
                      ...plan.proceso,
                      aplicacionAprendizaje: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {QUICK_EFL_SNIPPETS.aplicacionAprendizaje.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        appendProcesoSnippet('aplicacionAprendizaje', s)
                      }
                      className="text-xs px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 text-slate-600 cursor-pointer"
                    >
                      + {s.slice(2, 50)}...
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* CIERRE */}
            <div className="border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">CIERRE</h3>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <span>Minutos</span>
                  <input
                    type="number"
                    min={5}
                    max={90}
                    step={5}
                    value={plan.cierre.minutes}
                    onChange={(e) =>
                      updateField('cierre', {
                        ...plan.cierre,
                        minutes: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-16 rounded-md border border-slate-300 px-2 py-1 text-xs font-mono text-right tabular-nums"
                  />
                </label>
              </div>

              <div>
                <label className={LABEL_CLASS}>
                  Evaluación (Production / Role-Play / Task)
                </label>
                <textarea
                  rows={4}
                  value={plan.cierre.evaluacionProduccion}
                  onChange={(e) =>
                    updateField('cierre', {
                      ...plan.cierre,
                      evaluacionProduccion: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {QUICK_EFL_SNIPPETS.evaluacionProduccion.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        appendCierreSnippet('evaluacionProduccion', s)
                      }
                      className="text-xs px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 text-slate-600 cursor-pointer"
                    >
                      + {s.slice(2, 48)}...
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS}>Metacognición</label>
                <textarea
                  rows={3}
                  value={plan.cierre.metacognicion}
                  onChange={(e) =>
                    updateField('cierre', {
                      ...plan.cierre,
                      metacognicion: e.target.value,
                    })
                  }
                  className={INPUT_CLASS}
                />
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {QUICK_EFL_SNIPPETS.metacognicion.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => appendCierreSnippet('metacognicion', s)}
                      className="text-xs px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 text-slate-600 cursor-pointer"
                    >
                      + {s.slice(2, 46)}...
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 04. BIBLIOGRAFÍA Y ANEXOS */}
        {activeSection === 'anexos' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Bibliografía y Anexos del documento
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Configura la página de bibliografía y anexa opcionalmente imágenes de las páginas de tu libro de inglés (Anexo 1).
              </p>
            </div>

            <div>
              <label htmlFor="bibliography" className={LABEL_CLASS}>
                Bibliografía
              </label>
              <textarea
                id="bibliography"
                rows={3}
                value={plan.bibliography}
                onChange={(e) => updateField('bibliography', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-3">
              <span className="block text-xs font-medium text-slate-700">
                Lista de anexos (Anexo 1 al 4)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx}>
                    <label className="block text-[11px] text-slate-500 mb-1">
                      Anexo {idx + 1}
                    </label>
                    <input
                      type="text"
                      value={plan.anexos[idx] ?? ''}
                      onChange={(e) => updateAnexo(idx, e.target.value)}
                      placeholder="-"
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Book page images upload for Anexo 1 */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Anexo 1: Imágenes de páginas del libro (opcional)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Sube capturas o fotos de las páginas del libro para incluirlas automáticamente en el Word descargado.
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800 cursor-pointer">
                  <ImagePlus className="h-4 w-4 text-rose-700" />
                  <span>Subir imágenes</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleBookImagesUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              {plan.bookPageImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {plan.bookPageImages.map((img) => (
                    <div
                      key={img.id}
                      className="relative border border-slate-200 rounded-lg overflow-hidden bg-slate-50"
                    >
                      <img
                        src={img.dataUrl}
                        alt={img.name}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-2 flex items-center justify-between gap-2 bg-white border-t border-slate-200">
                        <span className="text-[11px] text-slate-600 truncate">
                          {img.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeBookImage(img.id)}
                          aria-label="Quitar imagen"
                          className="text-slate-400 hover:text-rose-700 cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 05. RÚBRICA DE EVALUACIÓN */}
        {activeSection === 'rubrica' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Anexo 2: Rúbrica de evaluación (AD, A, B, C)
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Personaliza los niveles de logro y pega la lista de tus estudiantes para imprimir la rúbrica lista para calificar.
                </p>
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={plan.includeRubric}
                  onChange={(e) =>
                    updateField('includeRubric', e.target.checked)
                  }
                  className="h-4 w-4 accent-rose-800"
                />
                <span>Incluir Rúbrica en el Word</span>
              </label>
            </div>

            {plan.includeRubric && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">
                    Descriptores por nivel — {currentComp.shortLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('rubricDescriptors', {
                        ...currentComp.defaultRubric,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-800 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Restaurar sugeridos</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(
                    [
                      { key: 'ad', label: 'AD · Logro destacado' },
                      { key: 'a', label: 'A · Logro esperado' },
                      { key: 'b', label: 'B · En proceso' },
                      { key: 'c', label: 'C · En inicio' },
                    ] as const
                  ).map((item) => (
                    <div key={item.key}>
                      <label className={LABEL_CLASS}>{item.label}</label>
                      <textarea
                        rows={3}
                        value={plan.rubricDescriptors[item.key]}
                        onChange={(e) =>
                          updateField('rubricDescriptors', {
                            ...plan.rubricDescriptors,
                            [item.key]: e.target.value,
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label htmlFor="attitude-crit" className={LABEL_CLASS}>
                    Columna de participación / convivencia
                  </label>
                  <input
                    id="attitude-crit"
                    type="text"
                    value={plan.rubricDescriptors.attitudeCriterion}
                    onChange={(e) =>
                      updateField('rubricDescriptors', {
                        ...plan.rubricDescriptors,
                        attitudeCriterion: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="students-list"
                      className="text-xs font-medium text-slate-700"
                    >
                      Lista de estudiantes (un nombre por línea)
                    </label>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {studentCount > 0
                        ? `${studentCount} estudiantes`
                        : '15 filas numeradas en blanco'}
                    </span>
                  </div>
                  <textarea
                    id="students-list"
                    rows={6}
                    value={plan.studentsText}
                    onChange={(e) => updateField('studentsText', e.target.value)}
                    placeholder={
                      'APELLIDOS, Nombres (puedes copiar y pegar directo desde Excel)\nCASTILLO POLO, Luis Kevin\nCERNAQUE SANTAMARIA, Adriel Dennis'
                    }
                    className={`${INPUT_CLASS} font-mono text-xs`}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Bottom Stepper */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Paso{' '}
            <strong className="font-mono text-slate-700 tabular-nums">
              {SECTIONS.findIndex((s) => s.id === activeSection) + 1} /{' '}
              {SECTIONS.length}
            </strong>
          </span>

          {activeSection !== 'rubrica' ? (
            <button
              type="button"
              onClick={goNextSection}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Siguiente sección</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <span className="text-xs font-medium text-emerald-700">
              Sesión lista para descargar en Word (.docx)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
