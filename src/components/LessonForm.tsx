import { useState } from 'react';
import {
  Check,
  ChevronRight,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CNEB_AREAS,
  ENFOQUES_TRANSVERSALES,
  EVALUATION_INSTRUMENTS,
  GRADE_LEVELS,
  QUICK_ACTIVITY_SNIPPETS,
  QUICK_RESOURCES,
  TRANSVERSAL_COMPETENCIES,
  findAreaById,
  findCompetency,
  getCycleForGrade,
} from '../data/cnebSecundaria';
import type {
  DidacticStep,
  GradeLevel,
  LessonPlan,
  MomentPhase,
} from '../types/lessonPlan';

type FormSection = 'datos' | 'propositos' | 'secuencia' | 'evaluacion';

interface LessonFormProps {
  plan: LessonPlan;
  onChange: (updater: (prev: LessonPlan) => LessonPlan) => void;
}

const SECTIONS: { id: FormSection; number: string; label: string }[] = [
  { id: 'datos', number: '01', label: 'Datos generales' },
  { id: 'propositos', number: '02', label: 'Propósitos CNEB' },
  { id: 'secuencia', number: '03', label: 'Secuencia didáctica' },
  { id: 'evaluacion', number: '04', label: 'Evaluación y recursos' },
];

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-700/15 transition-colors';

const LABEL_CLASS = 'block text-xs font-medium text-slate-700 mb-1.5';

export function LessonForm({ plan, onChange }: LessonFormProps) {
  const [activeSection, setActiveSection] = useState<FormSection>('datos');

  const currentArea = findAreaById(plan.areaId);
  const currentCompetency = findCompetency(plan.areaId, plan.competencyId);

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

  const handleAreaChange = (newAreaId: string) => {
    const newArea = findAreaById(newAreaId);
    const firstComp = newArea.competencies[0];
    onChange((prev) => ({
      ...prev,
      areaId: newArea.id,
      competencyId: firstComp.id,
      selectedCapacityIds: firstComp.capacities.slice(0, 2).map((c) => c.id),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleCompetencyChange = (newCompId: string) => {
    const comp = findCompetency(plan.areaId, newCompId);
    onChange((prev) => ({
      ...prev,
      competencyId: comp.id,
      selectedCapacityIds: comp.capacities.map((c) => c.id),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleGradeChange = (grade: GradeLevel) => {
    onChange((prev) => ({
      ...prev,
      grade,
      cycle: getCycleForGrade(grade),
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
    const allIds = currentCompetency.capacities.map((c) => c.id);
    const allSelected = allIds.every((id) =>
      plan.selectedCapacityIds.includes(id)
    );
    updateField('selectedCapacityIds', allSelected ? [] : allIds);
  };

  const toggleTransversalComp = (compId: string) => {
    const comp = TRANSVERSAL_COMPETENCIES.find((c) => c.id === compId);
    if (!comp) return;
    onChange((prev) => {
      const exists = prev.transversalCompetencies.some(
        (t) => t.competencyId === compId
      );
      if (exists) {
        return {
          ...prev,
          transversalCompetencies: prev.transversalCompetencies.filter(
            (t) => t.competencyId !== compId
          ),
        };
      }
      return {
        ...prev,
        transversalCompetencies: [
          ...prev.transversalCompetencies,
          {
            competencyId: comp.id,
            capacityIds: comp.capacities.slice(0, 2).map((c) => c.id),
            application:
              comp.id === 'trans-tic'
                ? 'Utiliza herramientas digitales para investigar, organizar o presentar la evidencia de aprendizaje.'
                : 'Define metas, organiza estrategias y evalúa sus avances durante la sesión.',
          },
        ],
      };
    });
  };

  const toggleTransversalCap = (compId: string, capId: string) => {
    onChange((prev) => ({
      ...prev,
      transversalCompetencies: prev.transversalCompetencies.map((tc) => {
        if (tc.competencyId !== compId) return tc;
        const exists = tc.capacityIds.includes(capId);
        return {
          ...tc,
          capacityIds: exists
            ? tc.capacityIds.filter((id) => id !== capId)
            : [...tc.capacityIds, capId],
        };
      }),
    }));
  };

  const addApproach = (approachId: string) => {
    const found = ENFOQUES_TRANSVERSALES.find((a) => a.id === approachId);
    if (!found) return;
    if (plan.transversalApproaches.some((a) => a.approachId === approachId)) {
      return;
    }
    onChange((prev) => ({
      ...prev,
      transversalApproaches: [
        ...prev.transversalApproaches,
        {
          approachId: found.id,
          value: found.values[0],
          observableAction: found.defaultAttitude,
        },
      ],
    }));
  };

  const removeApproach = (approachId: string) => {
    onChange((prev) => ({
      ...prev,
      transversalApproaches: prev.transversalApproaches.filter(
        (a) => a.approachId !== approachId
      ),
    }));
  };

  const updateApproach = (
    approachId: string,
    field: 'value' | 'observableAction',
    val: string
  ) => {
    onChange((prev) => ({
      ...prev,
      transversalApproaches: prev.transversalApproaches.map((a) =>
        a.approachId === approachId ? { ...a, [field]: val } : a
      ),
    }));
  };

  const updateStep = (
    stepId: string,
    patch: Partial<Omit<DidacticStep, 'id'>>
  ) => {
    onChange((prev) => {
      const nextSteps = prev.didacticSequence.map((s) =>
        s.id === stepId ? { ...s, ...patch } : s
      );
      const total = nextSteps.reduce((acc, s) => acc + (Number(s.minutes) || 0), 0);
      return {
        ...prev,
        didacticSequence: nextSteps,
        durationMinutes: total,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const appendSnippetToStep = (stepId: string, snippet: string) => {
    const target = plan.didacticSequence.find((s) => s.id === stepId);
    if (!target) return;
    const nextText = target.activities.trim()
      ? `${target.activities.trim()}\n• ${snippet}`
      : `• ${snippet}`;
    updateStep(stepId, { activities: nextText });
  };

  const addDidacticStep = (phase: MomentPhase) => {
    const newStep: DidacticStep = {
      id: `step-${Date.now()}`,
      phase,
      pedagogicalProcess:
        phase === 'Inicio'
          ? 'Activación y motivación'
          : phase === 'Desarrollo'
          ? 'Construcción y práctica guiada'
          : 'Metacognición y cierre',
      activities: '',
      minutes: 15,
    };
    onChange((prev) => {
      const next = [...prev.didacticSequence, newStep];
      return {
        ...prev,
        didacticSequence: next,
        durationMinutes: next.reduce((acc, s) => acc + (Number(s.minutes) || 0), 0),
      };
    });
  };

  const removeDidacticStep = (stepId: string) => {
    onChange((prev) => {
      if (prev.didacticSequence.length <= 1) return prev;
      const next = prev.didacticSequence.filter((s) => s.id !== stepId);
      return {
        ...prev,
        didacticSequence: next,
        durationMinutes: next.reduce((acc, s) => acc + (Number(s.minutes) || 0), 0),
      };
    });
  };

  const appendResource = (resource: string) => {
    const current = plan.resourcesAndMaterials.trim();
    if (current.toLowerCase().includes(resource.toLowerCase())) return;
    const next = current ? `${current}, ${resource.toLowerCase()}` : resource;
    updateField('resourcesAndMaterials', next);
  };

  const addCriterion = () => {
    onChange((prev) => ({
      ...prev,
      evaluationCriteria: [
        ...prev.evaluationCriteria,
        {
          id: `crit-${Date.now()}`,
          criterion: '',
          evidence: prev.evidenceOfLearning || '',
          instrument: prev.evaluationInstrument,
        },
      ],
    }));
  };

  const updateCriterion = (
    id: string,
    field: 'criterion' | 'evidence' | 'instrument',
    value: string
  ) => {
    onChange((prev) => ({
      ...prev,
      evaluationCriteria: prev.evaluationCriteria.map((c) =>
        c.id === id ? { ...c, [field]: value } : c
      ),
    }));
  };

  const removeCriterion = (id: string) => {
    onChange((prev) => ({
      ...prev,
      evaluationCriteria: prev.evaluationCriteria.filter((c) => c.id !== id),
    }));
  };

  const goNextSection = () => {
    const idx = SECTIONS.findIndex((s) => s.id === activeSection);
    if (idx < SECTIONS.length - 1) {
      setActiveSection(SECTIONS[idx + 1].id);
    }
  };

  const totalMinutes = plan.didacticSequence.reduce(
    (acc, s) => acc + (Number(s.minutes) || 0),
    0
  );

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Horizontal Section Step Tabs */}
      <div
        role="tablist"
        aria-label="Secciones de la planeación"
        className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-200 bg-slate-50/70"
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
              className={`px-3.5 py-3 text-left transition-colors border-b-2 cursor-pointer focus-visible:outline-none ${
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

      {/* Active Form Section Content */}
      <div className="p-5 sm:p-6 space-y-6">
        {activeSection === 'datos' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Datos informativos de la sesión
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Completa los datos institucionales, grado de secundaria y el título de tu clase.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ie-name" className={LABEL_CLASS}>
                  Institución Educativa
                </label>
                <input
                  id="ie-name"
                  type="text"
                  value={plan.institutionName}
                  onChange={(e) => updateField('institutionName', e.target.value)}
                  placeholder="Ej. I.E. José María Arguedas"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="ugel-name" className={LABEL_CLASS}>
                  UGEL / DRE
                </label>
                <input
                  id="ugel-name"
                  type="text"
                  value={plan.ugel}
                  onChange={(e) => updateField('ugel', e.target.value)}
                  placeholder="Ej. UGEL 03 - Lima"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="teacher-name" className={LABEL_CLASS}>
                  Docente responsable
                </label>
                <input
                  id="teacher-name"
                  type="text"
                  value={plan.teacherName}
                  onChange={(e) => updateField('teacherName', e.target.value)}
                  placeholder="Ej. Prof. Ana Torres Quispe"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="area-select" className={LABEL_CLASS}>
                  Área curricular (CNEB Secundaria)
                </label>
                <select
                  id="area-select"
                  value={plan.areaId}
                  onChange={(e) => handleAreaChange(e.target.value)}
                  className={INPUT_CLASS}
                >
                  {CNEB_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="grade-select" className={LABEL_CLASS}>
                  Grado ({plan.cycle})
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
                  placeholder="Ej. A, B, Única"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="date-input" className={LABEL_CLASS}>
                  Fecha de ejecución
                </label>
                <input
                  id="date-input"
                  type="date"
                  value={plan.date}
                  onChange={(e) => updateField('date', e.target.value)}
                  className={`${INPUT_CLASS} tabular-nums`}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="unit-num" className={LABEL_CLASS}>
                    N° de Unidad / EdA
                  </label>
                  <input
                    id="unit-num"
                    type="text"
                    value={plan.unitNumber}
                    onChange={(e) => updateField('unitNumber', e.target.value)}
                    placeholder="Unidad 01"
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="unit-title" className={LABEL_CLASS}>
                    Título de la Unidad o Experiencia de Aprendizaje
                  </label>
                  <input
                    id="unit-title"
                    type="text"
                    value={plan.unitTitle}
                    onChange={(e) => updateField('unitTitle', e.target.value)}
                    placeholder="Ej. Promovemos hábitos saludables y economía responsable"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="session-num" className={LABEL_CLASS}>
                    N° de Sesión
                  </label>
                  <input
                    id="session-num"
                    type="text"
                    value={plan.sessionNumber}
                    onChange={(e) => updateField('sessionNumber', e.target.value)}
                    placeholder="Sesión 01"
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="session-title" className={LABEL_CLASS}>
                    Título de la Sesión de Aprendizaje
                  </label>
                  <input
                    id="session-title"
                    type="text"
                    value={plan.sessionTitle}
                    onChange={(e) => updateField('sessionTitle', e.target.value)}
                    placeholder="Ej. Resolvemos problemas con porcentajes en compras cotidianas"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'propositos' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Propósitos de aprendizaje — {currentArea.name}
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Selecciona la competencia oficial del Programa Curricular de Educación Secundaria (MINEDU) y marca las capacidades que movilizarás.
              </p>
            </div>

            {/* Official Competency selector */}
            <div>
              <label htmlFor="comp-select" className={LABEL_CLASS}>
                Competencia del área ({currentArea.competencies.length} disponibles)
              </label>
              <select
                id="comp-select"
                value={plan.competencyId}
                onChange={(e) => handleCompetencyChange(e.target.value)}
                className={INPUT_CLASS}
              >
                {currentArea.competencies.map((comp) => (
                  <option key={comp.id} value={comp.id}>
                    {comp.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Official Capacities checkboxes */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-700">
                  Capacidades de la competencia ({plan.selectedCapacityIds.length} de{' '}
                  {currentCompetency.capacities.length} seleccionadas)
                </span>
                <button
                  type="button"
                  onClick={toggleAllCapacities}
                  className="text-xs font-medium text-rose-800 hover:text-rose-950 cursor-pointer"
                >
                  {plan.selectedCapacityIds.length ===
                  currentCompetency.capacities.length
                    ? 'Desmarcar todas'
                    : 'Seleccionar todas'}
                </button>
              </div>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                {currentCompetency.capacities.map((cap) => {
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

            {/* Purpose & Desempeño */}
            <div className="space-y-4">
              <div>
                <label htmlFor="learning-purpose" className={LABEL_CLASS}>
                  Propósito de la sesión (qué aprenderán hoy)
                </label>
                <textarea
                  id="learning-purpose"
                  rows={2}
                  value={plan.learningPurpose}
                  onChange={(e) => updateField('learningPurpose', e.target.value)}
                  placeholder="Ej. Hoy resolveremos situaciones de compra con descuentos porcentuales..."
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="desempeno" className={LABEL_CLASS}>
                  Desempeño precisado ({plan.grade} · {plan.cycle})
                </label>
                <textarea
                  id="desempeno"
                  rows={3}
                  value={plan.desempenoPrecisado}
                  onChange={(e) => updateField('desempenoPrecisado', e.target.value)}
                  placeholder="Describe el desempeño específico del grado contextualizado a la sesión..."
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="evidence" className={LABEL_CLASS}>
                    Evidencia de aprendizaje (producto / actuación)
                  </label>
                  <input
                    id="evidence"
                    type="text"
                    value={plan.evidenceOfLearning}
                    onChange={(e) => updateField('evidenceOfLearning', e.target.value)}
                    placeholder="Ej. Ficha resuelta y exposición grupal"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="instrument" className={LABEL_CLASS}>
                    Instrumento de evaluación
                  </label>
                  <select
                    id="instrument"
                    value={plan.evaluationInstrument}
                    onChange={(e) => updateField('evaluationInstrument', e.target.value)}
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
            </div>

            {/* Competencias Transversales */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Competencias transversales (CNEB)
              </h3>
              <div className="space-y-3">
                {TRANSVERSAL_COMPETENCIES.map((tc) => {
                  const selected = plan.transversalCompetencies.find(
                    (item) => item.competencyId === tc.id
                  );
                  return (
                    <div
                      key={tc.id}
                      className="border border-slate-200 rounded-lg p-3.5 space-y-2.5"
                    >
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(selected)}
                          onChange={() => toggleTransversalComp(tc.id)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 accent-rose-800"
                        />
                        <span className="text-sm font-medium text-slate-900">
                          {tc.name}
                        </span>
                      </label>

                      {selected && (
                        <div className="pl-6 space-y-2.5">
                          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                            {tc.capacities.map((cap) => {
                              const capChecked = selected.capacityIds.includes(
                                cap.id
                              );
                              return (
                                <label
                                  key={cap.id}
                                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={capChecked}
                                    onChange={() =>
                                      toggleTransversalCap(tc.id, cap.id)
                                    }
                                    className="h-3.5 w-3.5 accent-rose-800"
                                  />
                                  <span>{cap.name}</span>
                                </label>
                              );
                            })}
                          </div>
                          <input
                            type="text"
                            value={selected.application}
                            onChange={(e) =>
                              onChange((prev) => ({
                                ...prev,
                                transversalCompetencies:
                                  prev.transversalCompetencies.map((item) =>
                                    item.competencyId === tc.id
                                      ? { ...item, application: e.target.value }
                                      : item
                                  ),
                              }))
                            }
                            placeholder="Aplicación en esta sesión..."
                            className={INPUT_CLASS}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Enfoques Transversales */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Enfoques transversales
                </h3>
                <select
                  aria-label="Agregar enfoque transversal"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) {
                      addApproach(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700"
                >
                  <option value="" disabled>
                    + Agregar enfoque...
                  </option>
                  {ENFOQUES_TRANSVERSALES.map((ap) => (
                    <option key={ap.id} value={ap.id}>
                      {ap.name}
                    </option>
                  ))}
                </select>
              </div>

              {plan.transversalApproaches.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No hay enfoques seleccionados. Usa el selector superior para añadir uno.
                </p>
              ) : (
                <div className="space-y-3">
                  {plan.transversalApproaches.map((selectedAp) => {
                    const apDef = ENFOQUES_TRANSVERSALES.find(
                      (a) => a.id === selectedAp.approachId
                    );
                    if (!apDef) return null;
                    return (
                      <div
                        key={selectedAp.approachId}
                        className="border border-slate-200 rounded-lg p-3.5 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-slate-900">
                            {apDef.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeApproach(selectedAp.approachId)}
                            className="text-slate-400 hover:text-rose-700 p-1 cursor-pointer"
                            aria-label={`Quitar ${apDef.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <select
                            aria-label="Valor del enfoque"
                            value={selectedAp.value}
                            onChange={(e) =>
                              updateApproach(
                                selectedAp.approachId,
                                'value',
                                e.target.value
                              )
                            }
                            className={INPUT_CLASS}
                          >
                            {apDef.values.map((v) => (
                              <option key={v} value={v}>
                                {v}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={selectedAp.observableAction}
                            onChange={(e) =>
                              updateApproach(
                                selectedAp.approachId,
                                'observableAction',
                                e.target.value
                              )
                            }
                            placeholder="Actitud o acción observable..."
                            className={`${INPUT_CLASS} sm:col-span-2`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {activeSection === 'secuencia' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Secuencia didáctica
                </h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Organiza los momentos de Inicio, Desarrollo y Cierre. El tiempo total se suma automáticamente.
                </p>
              </div>
              <div className="text-right tabular-nums">
                <span className="block text-xs text-slate-500">Duración total</span>
                <span className="text-base font-semibold font-mono text-rose-800">
                  {totalMinutes} min
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {plan.didacticSequence.map((step, index) => (
                <div
                  key={step.id}
                  className="border border-slate-200 rounded-lg p-4 space-y-3 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <select
                        aria-label="Momento pedagógico"
                        value={step.phase}
                        onChange={(e) =>
                          updateStep(step.id, {
                            phase: e.target.value as MomentPhase,
                          })
                        }
                        className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-rose-900"
                      >
                        <option value="Inicio">Inicio</option>
                        <option value="Desarrollo">Desarrollo</option>
                        <option value="Cierre">Cierre</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                        <span>Minutos</span>
                        <input
                          type="number"
                          min={5}
                          max={180}
                          step={5}
                          value={step.minutes}
                          onChange={(e) =>
                            updateStep(step.id, {
                              minutes: Math.max(0, Number(e.target.value)),
                            })
                          }
                          className="w-16 rounded-md border border-slate-300 px-2 py-1 text-xs font-mono text-right tabular-nums text-slate-900"
                        />
                      </label>

                      {plan.didacticSequence.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDidacticStep(step.id)}
                          className="p-1 text-slate-400 hover:text-rose-700 cursor-pointer"
                          aria-label="Eliminar bloque"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Proceso pedagógico</label>
                    <input
                      type="text"
                      value={step.pedagogicalProcess}
                      onChange={(e) =>
                        updateStep(step.id, { pedagogicalProcess: e.target.value })
                      }
                      placeholder="Ej. Motivación, saberes previos y conflicto cognitivo"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>
                      Estrategias y actividades de enseñanza-aprendizaje
                    </label>
                    <textarea
                      rows={4}
                      value={step.activities}
                      onChange={(e) =>
                        updateStep(step.id, { activities: e.target.value })
                      }
                      placeholder="Describe paso a paso lo que realiza el docente y los estudiantes..."
                      className={INPUT_CLASS}
                    />
                  </div>

                  {/* Quick-insert pedagogical strategies */}
                  <div className="pt-1">
                    <span className="block text-[11px] font-medium text-slate-500 mb-1.5">
                      Inserción rápida para {step.phase}:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_ACTIVITY_SNIPPETS[step.phase].map((snippet, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={() => appendSnippetToStep(step.id, snippet)}
                          className="text-left text-xs px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-900 text-slate-600 transition-colors cursor-pointer"
                        >
                          + {snippet.slice(0, 52)}...
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-500">Añadir bloque:</span>
              {(['Inicio', 'Desarrollo', 'Cierre'] as MomentPhase[]).map(
                (phase) => (
                  <button
                    key={phase}
                    type="button"
                    onClick={() => addDidacticStep(phase)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{phase}</span>
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {activeSection === 'evaluacion' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Preparación, criterios de evaluación y formato Word
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Define materiales, criterios de logro y opciones finales del documento exportado.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="before-session" className={LABEL_CLASS}>
                  ¿Qué necesitamos hacer antes de la sesión?
                </label>
                <textarea
                  id="before-session"
                  rows={2}
                  value={plan.beforeSession}
                  onChange={(e) => updateField('beforeSession', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="resources" className={LABEL_CLASS}>
                  Recursos y materiales educativos
                </label>
                <textarea
                  id="resources"
                  rows={2}
                  value={plan.resourcesAndMaterials}
                  onChange={(e) =>
                    updateField('resourcesAndMaterials', e.target.value)
                  }
                  className={INPUT_CLASS}
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {QUICK_RESOURCES.map((res) => (
                    <button
                      key={res}
                      type="button"
                      onClick={() => appendResource(res)}
                      className="text-xs px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                    >
                      + {res}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Criterios de Evaluación */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">
                  Criterios de evaluación
                </h3>
                <button
                  type="button"
                  onClick={addCriterion}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-800 hover:text-rose-950 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Agregar criterio</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {plan.evaluationCriteria.map((crit, idx) => (
                  <div
                    key={crit.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start border border-slate-200 rounded-lg p-3"
                  >
                    <div className="sm:col-span-7">
                      <label className="block text-[11px] text-slate-500 mb-1">
                        Criterio {idx + 1}
                      </label>
                      <input
                        type="text"
                        value={crit.criterion}
                        onChange={(e) =>
                          updateCriterion(crit.id, 'criterion', e.target.value)
                        }
                        placeholder="Describe qué se observará en el estudiante..."
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-[11px] text-slate-500 mb-1">
                        Evidencia asociada
                      </label>
                      <input
                        type="text"
                        value={crit.evidence}
                        onChange={(e) =>
                          updateCriterion(crit.id, 'evidence', e.target.value)
                        }
                        placeholder="Ej. Ficha resuelta"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="sm:col-span-1 flex sm:justify-end sm:pt-6">
                      <button
                        type="button"
                        onClick={() => removeCriterion(crit.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-700 cursor-pointer"
                        aria-label="Eliminar criterio"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reflexión docente */}
            <div className="pt-4 border-t border-slate-200">
              <label htmlFor="reflection" className={LABEL_CLASS}>
                Reflexiones sobre el aprendizaje (para completar post-clase)
              </label>
              <textarea
                id="reflection"
                rows={2}
                value={plan.teacherReflection}
                onChange={(e) => updateField('teacherReflection', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            {/* Word Document Options */}
            <div className="pt-4 border-t border-slate-200 space-y-2.5">
              <h3 className="text-sm font-semibold text-slate-900">
                Opciones del archivo Word (.docx)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={plan.includeCnebScale}
                    onChange={(e) =>
                      updateField('includeCnebScale', e.target.checked)
                    }
                    className="h-4 w-4 accent-rose-800"
                  />
                  <span>Escala CNEB (AD, A, B, C)</span>
                </label>

                <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={plan.includeSignatureBlock}
                    onChange={(e) =>
                      updateField('includeSignatureBlock', e.target.checked)
                    }
                    className="h-4 w-4 accent-rose-800"
                  />
                  <span>Bloque de firmas</span>
                </label>

                <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={plan.includeHorseEmblem}
                    onChange={(e) =>
                      updateField('includeHorseEmblem', e.target.checked)
                    }
                    className="h-4 w-4 accent-rose-800"
                  />
                  <span>Emblema en cabecera</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Form Stepper Footer */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Paso{' '}
            <strong className="font-mono text-slate-700 tabular-nums">
              {SECTIONS.findIndex((s) => s.id === activeSection) + 1} /{' '}
              {SECTIONS.length}
            </strong>
          </span>

          {activeSection !== 'evaluacion' ? (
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
              Planeación lista para descargar en Word
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
