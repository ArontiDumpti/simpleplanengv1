import {
  ENFOQUES_TRANSVERSALES,
  TRANSVERSAL_COMPETENCIES,
  findAreaById,
  findCompetency,
} from '../data/cnebSecundaria';
import { findFormatById } from '../data/templates';
import type { LessonPlan } from '../types/lessonPlan';
import { HorseEmblem } from './HorseEmblem';

interface DocumentPreviewProps {
  plan: LessonPlan;
}

function formatDateEs(dateStr: string): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function DocumentPreview({ plan }: DocumentPreviewProps) {
  const area = findAreaById(plan.areaId);
  const competency = findCompetency(plan.areaId, plan.competencyId);
  const format = findFormatById(plan.formatId);
  const selectedCapacities = competency.capacities.filter((cap) =>
    plan.selectedCapacityIds.includes(cap.id)
  );
  const totalMinutes = plan.didacticSequence.reduce(
    (sum, s) => sum + (Number(s.minutes) || 0),
    0
  );

  return (
    <div className="print-doc-target doc-paper bg-white border border-slate-200 rounded-lg p-6 sm:p-9 text-[12.5px] leading-relaxed text-slate-900">
      {/* Document Top Institutional Header */}
      <div className="border-t-[3px] border-t-rose-800 border-b border-b-slate-300 py-4 flex items-center gap-4">
        {plan.includeHorseEmblem && <HorseEmblem size="lg" />}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 text-[11px] font-semibold tracking-wide text-slate-700 uppercase">
            <span>{plan.institutionName || 'Institución Educativa'}</span>
            {plan.ugel && (
              <>
                <span className="text-slate-400">·</span>
                <span className="font-normal text-slate-500">{plan.ugel}</span>
              </>
            )}
          </div>
          <h1 className="mt-1 text-base sm:text-lg font-bold text-slate-900 leading-snug">
            <span className="text-rose-800">
              {plan.sessionNumber ? `${plan.sessionNumber}: ` : 'Sesión de Aprendizaje: '}
            </span>
            {plan.sessionTitle || 'Sin título asignado'}
          </h1>
          <p className="text-[11px] italic text-slate-500 mt-0.5">
            {format.name} · Nivel Secundaria (EBR - CNEB Perú)
          </p>
        </div>
      </div>

      {/* I. Datos Informativos */}
      <section className="mt-5">
        <h2 className="text-xs font-bold text-rose-800 border-b border-rose-800 pb-1 mb-2.5 tracking-wide">
          I. DATOS INFORMATIVOS
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-xs">
          <tbody>
            <tr>
              <td className="border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold w-[22%]">
                Área Curricular
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5 font-semibold w-[28%]">
                {area.name}
              </td>
              <td className="border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold w-[22%]">
                Grado y Sección
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5 w-[28%]">
                {plan.grade} &ldquo;{plan.section || 'A'}&rdquo; ({plan.cycle})
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold">
                Docente
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                {plan.teacherName || 'Por completar'}
              </td>
              <td className="border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold">
                Fecha y Duración
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5 tabular-nums">
                {formatDateEs(plan.date)} · {totalMinutes || plan.durationMinutes} min
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold">
                Unidad / Experiencia
              </td>
              <td colSpan={3} className="border border-slate-300 px-2.5 py-1.5">
                {[plan.unitNumber, plan.unitTitle].filter(Boolean).join(' — ') || '—'}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Propósito */}
        <div className="mt-3 border border-rose-200 bg-rose-50/60 rounded-sm px-3.5 py-2.5">
          <div className="text-[11px] font-bold text-rose-800 tracking-wide">
            PROPÓSITO DE LA SESIÓN
          </div>
          <p className="mt-1 text-xs text-slate-800 whitespace-pre-line">
            {plan.learningPurpose ||
              'Completa el propósito de la sesión en la pestaña "Propósitos CNEB".'}
          </p>
        </div>
      </section>

      {/* II. Propósitos de Aprendizaje */}
      <section className="mt-5">
        <h2 className="text-xs font-bold text-rose-800 border-b border-rose-800 pb-1 mb-2.5 tracking-wide">
          II. PROPÓSITOS DE APRENDIZAJE Y EVALUACIÓN (CNEB - SECUNDARIA)
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-xs">
          <thead>
            <tr className="bg-slate-900 text-white text-left">
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[35%]">
                Competencia y Capacidades
              </th>
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[30%]">
                Desempeño Precisado
              </th>
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[20%]">
                Evidencia
              </th>
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[15%]">
                Instrumento
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="align-top">
              <td className="border border-slate-300 px-2.5 py-2 space-y-1.5">
                <p className="font-semibold text-slate-900">{competency.name}</p>
                <p className="text-[11px] italic text-slate-500">Capacidades:</p>
                {selectedCapacities.length > 0 ? (
                  <ul className="space-y-0.5 pl-3 list-disc text-[11.5px]">
                    {selectedCapacities.map((cap) => (
                      <li key={cap.id}>{cap.name}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="italic text-slate-400 text-[11px]">
                    Selecciona al menos una capacidad.
                  </p>
                )}
              </td>
              <td className="border border-slate-300 px-2.5 py-2 whitespace-pre-line">
                {plan.desempenoPrecisado || '—'}
              </td>
              <td className="border border-slate-300 px-2.5 py-2 whitespace-pre-line">
                {plan.evidenceOfLearning || '—'}
              </td>
              <td className="border border-slate-300 px-2.5 py-2">
                {plan.evaluationInstrument || '—'}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* III. Competencias y Enfoques Transversales */}
      {(plan.transversalCompetencies.length > 0 ||
        plan.transversalApproaches.length > 0) && (
        <section className="mt-5">
          <h2 className="text-xs font-bold text-rose-800 border-b border-rose-800 pb-1 mb-2.5 tracking-wide">
            III. COMPETENCIAS Y ENFOQUES TRANSVERSALES
          </h2>
          <table className="w-full border-collapse border border-slate-300 text-xs">
            <thead>
              <tr className="bg-slate-900 text-white text-left">
                <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[30%]">
                  Denominación
                </th>
                <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[30%]">
                  Capacidades / Valor
                </th>
                <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[40%]">
                  Acciones Observables
                </th>
              </tr>
            </thead>
            <tbody>
              {plan.transversalCompetencies.map((tc) => {
                const compObj = TRANSVERSAL_COMPETENCIES.find(
                  (c) => c.id === tc.competencyId
                );
                if (!compObj) return null;
                const caps = compObj.capacities.filter((c) =>
                  tc.capacityIds.includes(c.id)
                );
                return (
                  <tr key={tc.competencyId} className="align-top">
                    <td className="border border-slate-300 px-2.5 py-2">
                      <span className="block text-[10px] font-bold text-rose-800 uppercase">
                        Competencia transversal
                      </span>
                      <span className="font-semibold">{compObj.name}</span>
                    </td>
                    <td className="border border-slate-300 px-2.5 py-2">
                      <ul className="list-disc pl-3 space-y-0.5 text-[11.5px]">
                        {caps.map((cap) => (
                          <li key={cap.id}>{cap.name}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="border border-slate-300 px-2.5 py-2">
                      {tc.application || '—'}
                    </td>
                  </tr>
                );
              })}
              {plan.transversalApproaches.map((ta) => {
                const apObj = ENFOQUES_TRANSVERSALES.find(
                  (a) => a.id === ta.approachId
                );
                if (!apObj) return null;
                return (
                  <tr key={ta.approachId} className="align-top">
                    <td className="border border-slate-300 px-2.5 py-2">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">
                        Enfoque transversal
                      </span>
                      <span className="font-semibold">{apObj.name}</span>
                    </td>
                    <td className="border border-slate-300 px-2.5 py-2">
                      {ta.value}
                    </td>
                    <td className="border border-slate-300 px-2.5 py-2">
                      {ta.observableAction || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}

      {/* IV. Preparación y Recursos */}
      <section className="mt-5">
        <h2 className="text-xs font-bold text-rose-800 border-b border-rose-800 pb-1 mb-2.5 tracking-wide">
          IV. PREPARACIÓN DE LA SESIÓN Y RECURSOS
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-xs">
          <thead>
            <tr className="bg-slate-900 text-white text-left">
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-1/2">
                ¿Qué necesitamos hacer antes de la sesión?
              </th>
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-1/2">
                Recursos o materiales a utilizar
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="align-top">
              <td className="border border-slate-300 px-2.5 py-2 whitespace-pre-line">
                {plan.beforeSession || '—'}
              </td>
              <td className="border border-slate-300 px-2.5 py-2 whitespace-pre-line">
                {plan.resourcesAndMaterials || '—'}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* V. Secuencia Didáctica */}
      <section className="mt-5">
        <h2 className="text-xs font-bold text-rose-800 border-b border-rose-800 pb-1 mb-2.5 tracking-wide">
          V. SECUENCIA DIDÁCTICA
        </h2>
        <table className="w-full border-collapse border border-slate-300 text-xs">
          <thead>
            <tr className="bg-slate-900 text-white text-left">
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[16%]">
                Momento
              </th>
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold w-[71%]">
                Procesos Pedagógicos y Estrategias Metodológicas
              </th>
              <th className="border border-slate-700 px-2.5 py-1.5 font-semibold text-center w-[13%]">
                Tiempo
              </th>
            </tr>
          </thead>
          <tbody>
            {plan.didacticSequence.map((step) => (
              <tr key={step.id} className="align-top">
                <td className="border border-slate-300 bg-slate-50 px-2.5 py-2 font-bold text-rose-800 uppercase text-[11px]">
                  {step.phase}
                </td>
                <td className="border border-slate-300 px-2.5 py-2">
                  <p className="font-semibold text-slate-900 mb-1">
                    {step.pedagogicalProcess || 'Actividad pedagógica'}
                  </p>
                  <p className="whitespace-pre-line text-slate-800">
                    {step.activities || '—'}
                  </p>
                </td>
                <td className="border border-slate-300 px-2.5 py-2 text-center font-semibold font-mono tabular-nums align-middle">
                  {step.minutes} min
                </td>
              </tr>
            ))}
            <tr>
              <td
                colSpan={2}
                className="border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-right font-bold text-[11px]"
              >
                DURACIÓN TOTAL DE LA SESIÓN
              </td>
              <td className="border border-slate-300 bg-rose-50 px-2.5 py-1.5 text-center font-bold font-mono text-rose-800 tabular-nums">
                {totalMinutes} min
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* VI. Criterios y Escala CNEB */}
      {(plan.evaluationCriteria.length > 0 || plan.includeCnebScale) && (
        <section className="mt-5">
          <h2 className="text-xs font-bold text-rose-800 border-b border-rose-800 pb-1 mb-2.5 tracking-wide">
            VI. CRITERIOS E INSTRUMENTO DE EVALUACIÓN
          </h2>

          {plan.evaluationCriteria.length > 0 && (
            <table className="w-full border-collapse border border-slate-300 text-xs">
              <thead>
                <tr className="bg-slate-900 text-white text-left">
                  <th className="border border-slate-700 px-2 py-1.5 text-center w-[7%]">
                    N°
                  </th>
                  <th className="border border-slate-700 px-2.5 py-1.5 w-[53%]">
                    Criterio de Evaluación
                  </th>
                  <th className="border border-slate-700 px-2.5 py-1.5 w-[22%]">
                    Evidencia
                  </th>
                  <th className="border border-slate-700 px-2 py-1.5 text-center w-[18%]">
                    Nivel
                  </th>
                </tr>
              </thead>
              <tbody>
                {plan.evaluationCriteria.map((crit, idx) => (
                  <tr key={crit.id}>
                    <td className="border border-slate-300 px-2 py-1.5 text-center font-mono tabular-nums font-semibold">
                      {idx + 1}
                    </td>
                    <td className="border border-slate-300 px-2.5 py-1.5">
                      {crit.criterion || '—'}
                    </td>
                    <td className="border border-slate-300 px-2.5 py-1.5">
                      {crit.evidence || plan.evidenceOfLearning || '—'}
                    </td>
                    <td className="border border-slate-300 px-2 py-1.5 text-center text-[11px] text-slate-500 font-mono">
                      AD | A | B | C
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {plan.includeCnebScale && (
            <table className="w-full border-collapse border border-slate-300 text-[11px] mt-3">
              <tbody>
                <tr className="bg-slate-50 font-semibold">
                  <td className="border border-slate-300 px-2 py-1 w-1/4">
                    AD · Logro destacado
                  </td>
                  <td className="border border-slate-300 px-2 py-1 w-1/4">
                    A · Logro esperado
                  </td>
                  <td className="border border-slate-300 px-2 py-1 w-1/4">
                    B · En proceso
                  </td>
                  <td className="border border-slate-300 px-2 py-1 w-1/4">
                    C · En inicio
                  </td>
                </tr>
                <tr className="text-slate-600">
                  <td className="border border-slate-300 px-2 py-1.5">
                    Supera el nivel esperado con manejo solvente.
                  </td>
                  <td className="border border-slate-300 px-2 py-1.5">
                    Demuestra el nivel esperado respecto a la competencia.
                  </td>
                  <td className="border border-slate-300 px-2 py-1.5">
                    Próximo al nivel esperado; requiere acompañamiento.
                  </td>
                  <td className="border border-slate-300 px-2 py-1.5">
                    Progreso mínimo; requiere mayor acompañamiento.
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </section>
      )}

      {/* VII. Reflexiones */}
      {plan.teacherReflection.trim() && (
        <section className="mt-5">
          <h2 className="text-xs font-bold text-rose-800 border-b border-rose-800 pb-1 mb-2.5 tracking-wide">
            VII. REFLEXIONES SOBRE EL APRENDIZAJE
          </h2>
          <div className="border border-slate-300 px-3 py-2.5 min-h-[60px] text-xs text-slate-600 whitespace-pre-line">
            {plan.teacherReflection}
          </div>
        </section>
      )}

      {/* Firmas */}
      {plan.includeSignatureBlock && (
        <div className="mt-10 pt-4 grid grid-cols-2 gap-8 text-center text-xs">
          <div>
            <div className="border-t border-slate-400 w-4/5 mx-auto pt-1.5 font-semibold text-slate-900">
              {plan.teacherName || 'Docente del Área'}
            </div>
            <div className="text-[11px] text-slate-500">
              Docente de {area.name}
            </div>
          </div>
          <div>
            <div className="border-t border-slate-400 w-4/5 mx-auto pt-1.5 font-semibold text-slate-900">
              V° B° Dirección / Subdirección
            </div>
            <div className="text-[11px] text-slate-500">
              {plan.institutionName || 'Institución Educativa'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
