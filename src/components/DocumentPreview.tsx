import {
  findApproachById,
  findEnglishCompetency,
} from '../data/cnebSecundaria';
import type { LessonPlan } from '../types/lessonPlan';
import { HorseEmblem } from './HorseEmblem';

interface DocumentPreviewProps {
  plan: LessonPlan;
}

function PageChromeHeader({ plan }: { plan: LessonPlan }) {
  const iconMode =
    plan.headerIconMode ?? (plan.includeHorseEmblem ? 'horse' : 'none');
  const iconPosition = plan.headerIconPosition ?? 'right';
  const ruleColor = plan.headerRuleColor || '#E69F5C';
  const schoolName = (plan.headerSchoolName ?? '').trim();
  const subtitle = (plan.headerSubtitle ?? '').trim();

  const iconEl =
    iconMode === 'horse' ? (
      <HorseEmblem size="md" />
    ) : iconMode === 'custom' && plan.headerCustomIconDataUrl ? (
      <img
        src={plan.headerCustomIconDataUrl}
        alt="Logo institucional"
        className="h-10 w-10 object-contain rounded shrink-0"
      />
    ) : null;

  const textEl = (
    <div
      className={`min-w-0 flex-1 font-sans ${
        iconEl && iconPosition === 'left' ? 'text-right' : 'text-left'
      }`}
    >
      {schoolName && (
        <div className="text-xs font-bold text-slate-900 leading-tight truncate">
          {schoolName}
        </div>
      )}
      {subtitle && (
        <div className="text-[10.5px] italic text-slate-500 leading-tight truncate mt-0.5">
          {subtitle}
        </div>
      )}
    </div>
  );

  return (
    <div
      className="flex items-center justify-between gap-3 pb-2 mb-4 border-b"
      style={{ borderColor: ruleColor }}
    >
      {iconEl && iconPosition === 'left' ? (
        <>
          {iconEl}
          {textEl}
        </>
      ) : (
        <>
          {textEl}
          {iconEl}
        </>
      )}
    </div>
  );
}

function PageChromeFooter({
  teacherName,
  grade,
  section,
  ruleColor,
}: {
  teacherName: string;
  grade: string;
  section: string;
  ruleColor: string;
}) {
  const gradeShort = grade.replace(' Secundaria', '');
  return (
    <div
      className="mt-6 pt-2 border-t flex items-center justify-between text-[11px] italic text-slate-800"
      style={{ borderColor: ruleColor }}
    >
      <span>Teacher {teacherName || 'Docente de Inglés'}</span>
      <span>
        {gradeShort} &ldquo;{section || 'A'}&rdquo; Secundaria
      </span>
    </div>
  );
}

function GreenLabel({ children }: { children: string }) {
  return (
    <span className="inline-block bg-[#22C55E] text-black font-bold text-[11px] px-1 py-0.5 leading-tight">
      {children}
    </span>
  );
}

export function DocumentPreview({ plan }: DocumentPreviewProps) {
  const competency = findEnglishCompetency(plan.competencyId);
  const approach = findApproachById(plan.transversalApproachId);
  const selectedCapacities = competency.capacities.filter((c) =>
    plan.selectedCapacityIds.includes(c.id)
  );
  const totalMinutes =
    (Number(plan.inicio.minutes) || 0) +
    (Number(plan.proceso.minutes) || 0) +
    (Number(plan.cierre.minutes) || 0);

  const gradeShort = plan.grade.replace(' Secundaria', '');
  const ruleColor = plan.headerRuleColor || '#E69F5C';
  const parsedStudents = plan.studentsText
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const previewStudentRows = Math.max(8, parsedStudents.length);

  return (
    <div className="print-doc-target space-y-6">
      {/* PAGE 1: DATOS INFORMATIVOS + II. PROPÓSITOS */}
      <div className="doc-paper bg-white border border-slate-200 rounded-md p-6 sm:p-8 text-[11.5px] leading-snug text-black font-serif">
        <PageChromeHeader plan={plan} />

        <h1 className="text-center text-sm font-bold underline tracking-wide">
          SESIÓN DE APRENDIZAJE N°{plan.sessionNumber || '01'}
        </h1>

        <p className="mt-3 font-bold text-xs">
          TÍTULO: {plan.sessionTitle || 'Sin título'}
          {plan.bookPages ? `  ${plan.bookPages}` : ''}
        </p>

        <h2 className="mt-3 font-bold text-xs">DATOS INFORMATIVOS</h2>

        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs">
          <div className="space-y-0.5">
            <p>
              <strong>1.1. GRADO:</strong> {plan.grade} &ldquo;{plan.section || 'A'}&rdquo; ({plan.cycle})
            </p>
            <p>
              <strong>1.2. DOCENTE:</strong> {plan.teacherName || '—'}
            </p>
            <p>
              <strong>1.3. ÁREA:</strong> Inglés
            </p>
            <p className="tabular-nums">
              <strong>1.4. TIME:</strong> {totalMinutes} minutos
            </p>
          </div>
          <div className="space-y-0.5">
            <p className="tabular-nums">
              <strong>1.5. FECHA:</strong> {plan.date || '—'}
            </p>
            <p className="tabular-nums">
              <strong>1.6. AÑO LECTIVO:</strong> {plan.schoolYear || '2026'}
            </p>
            <p>
              <strong>1.7. UNIDAD:</strong> {plan.unitNumber || 'I'}
            </p>
          </div>
        </div>

        <h2 className="mt-5 mb-1.5 font-bold text-xs">II. PROPÓSITOS</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-slate-800 text-[10.5px]">
            <thead>
              <tr className="bg-[#FFF2CC] text-left font-bold">
                <th className="border border-slate-800 p-1.5 w-[26%]">ESTÁNDAR</th>
                <th className="border border-slate-800 p-1.5 w-[14%]">COMPETENCIA</th>
                <th className="border border-slate-800 p-1.5 w-[18%]">CAPACIDADES</th>
                <th className="border border-slate-800 p-1.5 w-[21%]">DESEMPEÑOS</th>
                <th className="border border-slate-800 p-1.5 w-[21%]">
                  CRITERIOS DE EVALUACIÓN
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="align-top">
                <td className="border border-slate-800 p-1.5 whitespace-pre-line">
                  {plan.standardText || '—'}
                </td>
                <td className="border border-slate-800 p-1.5">
                  {competency.name}
                </td>
                <td className="border border-slate-800 p-1.5 space-y-1.5">
                  {selectedCapacities.length > 0
                    ? selectedCapacities.map((c) => <p key={c.id}>{c.name}</p>)
                    : '—'}
                </td>
                <td className="border border-slate-800 p-1.5 whitespace-pre-line">
                  {plan.desempenos || '—'}
                </td>
                <td className="border border-slate-800 p-1.5 whitespace-pre-line">
                  {plan.criteriosEvaluacion || '—'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <PageChromeFooter
          teacherName={plan.teacherName}
          grade={plan.grade}
          section={plan.section}
          ruleColor={ruleColor}
        />
      </div>

      {/* PAGE 2: EVALUACIÓN Y TRANSVERSALES */}
      <div className="doc-paper bg-white border border-slate-200 rounded-md p-6 sm:p-8 text-[11.5px] leading-snug text-black font-serif">
        <PageChromeHeader plan={plan} />

        <table className="w-full border-collapse border border-slate-800 text-xs">
          <tbody>
            <tr className="bg-[#FFF2CC] font-bold text-center">
              <td colSpan={2} className="border border-slate-800 p-1.5">
                EVALUACIÓN
              </td>
            </tr>
            <tr className="bg-[#FFF2CC] font-bold">
              <td className="border border-slate-800 p-1.5 w-1/2">Evidencia</td>
              <td className="border border-slate-800 p-1.5 w-1/2">Instrumento</td>
            </tr>
            <tr className="align-top">
              <td className="border border-slate-800 p-2 whitespace-pre-line">
                {plan.evidence ? `- ${plan.evidence.replace(/^-\s*/, '')}` : '—'}
              </td>
              <td className="border border-slate-800 p-2">
                {plan.instrument ? `- ${plan.instrument.replace(/^-\s*/, '')}` : '—'}
              </td>
            </tr>
            <tr className="bg-[#FFF2CC] font-bold">
              <td className="border border-slate-800 p-1.5">
                COMPETENCIA INTERCURRICULAR
              </td>
              <td className="border border-slate-800 p-1.5" />
            </tr>
            <tr>
              <td className="border border-slate-800 p-2">
                - {plan.intercurricularCompetency}
              </td>
              <td className="border border-slate-800 p-2" />
            </tr>
            <tr className="bg-[#FFF2CC] font-bold">
              <td className="border border-slate-800 p-1.5">ENFOQUE TRANSVERSAL</td>
              <td className="border border-slate-800 p-1.5">
                VALORES / DESEMPEÑO OBSERVABLE
              </td>
            </tr>
            <tr className="align-top">
              <td className="border border-slate-800 p-2">- {approach.name}</td>
              <td className="border border-slate-800 p-2">
                <strong>- {plan.transversalValues || approach.values[0]}:</strong>{' '}
                {plan.transversalObservable || approach.defaultObservable}
              </td>
            </tr>
          </tbody>
        </table>

        <PageChromeFooter
          teacherName={plan.teacherName}
          grade={plan.grade}
          section={plan.section}
          ruleColor={ruleColor}
        />
      </div>

      {/* PAGE 3: III. SECUENCIA DIDÁCTICA + FIRMAS */}
      <div className="doc-paper bg-white border border-slate-200 rounded-md p-6 sm:p-8 text-[11.5px] leading-snug text-black font-sans">
        <PageChromeHeader plan={plan} />

        <h2 className="font-serif font-bold text-xs mb-2.5">
          III. SECUENCIA DIDÁCTICA
        </h2>

        <table className="w-full border-collapse border border-slate-800 text-[11px]">
          <thead>
            <tr className="bg-[#FFF2CC] font-serif font-bold text-center">
              <th className="border border-slate-800 p-1.5 w-[18%]">MOMENTOS</th>
              <th className="border border-slate-800 p-1.5 w-[82%]">ACTIVIDADES</th>
            </tr>
          </thead>
          <tbody>
            {/* INICIO */}
            <tr className="align-top">
              <td className="border border-slate-800 p-2 text-center align-middle">
                <div className="font-bold">INICIO</div>
                <div className="mt-2 tabular-nums">({plan.inicio.minutes} minutos)</div>
              </td>
              <td className="border border-slate-800 p-2.5 space-y-2.5">
                <div>
                  <GreenLabel>ACTIVIDAD PREVIA:</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">{plan.inicio.actividadPrevia || '—'}</p>
                </div>
                <div>
                  <GreenLabel>MOTIVACIÓN:</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">{plan.inicio.motivacion || '—'}</p>
                </div>
                <div>
                  <GreenLabel>CONOCIMIENTO PREVIO:</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">{plan.inicio.conocimientoPrevio || '—'}</p>
                </div>
                <div>
                  <GreenLabel>CONFLICTO COGNITIVO:</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">{plan.inicio.conflictoCognitivo || '—'}</p>
                </div>
                <div>
                  <GreenLabel>PROPÓSITO:</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">{plan.inicio.proposito || '—'}</p>
                </div>
              </td>
            </tr>

            {/* PROCESO */}
            <tr className="align-top">
              <td className="border border-slate-800 p-2 text-center align-middle">
                <div className="font-bold">PROCESO</div>
                <div className="mt-2 tabular-nums">({plan.proceso.minutes} minutos)</div>
              </td>
              <td className="border border-slate-800 p-2.5 space-y-2.5">
                <div>
                  <GreenLabel>ADQUISICIÓN DE CONOCIMIENTOS (Presentation):</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">
                    {plan.proceso.adquisicionConocimientos || '—'}
                  </p>
                </div>
                <div>
                  <GreenLabel>APLICACIÓN DEL APRENDIZAJE (Practice):</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">
                    {plan.proceso.aplicacionAprendizaje || '—'}
                  </p>
                </div>
              </td>
            </tr>

            {/* CIERRE */}
            <tr className="align-top">
              <td className="border border-slate-800 p-2 text-center align-middle">
                <div className="font-bold">CIERRE</div>
                <div className="mt-2 tabular-nums">({plan.cierre.minutes} minutos)</div>
              </td>
              <td className="border border-slate-800 p-2.5 space-y-2.5">
                <div>
                  <GreenLabel>EVALUACIÓN (Production):</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">
                    {plan.cierre.evaluacionProduccion || '—'}
                  </p>
                </div>
                <div>
                  <GreenLabel>METACOGNICIÓN:</GreenLabel>
                  <p className="mt-1 whitespace-pre-line">
                    {plan.cierre.metacognicion || '—'}
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* 3 Signatures */}
        <div className="mt-10 grid grid-cols-3 gap-4 text-center font-serif text-[11px]">
          <div>
            <div className="border-t border-dotted border-slate-700 w-4/5 mx-auto pt-1 font-bold">
              DOCENTE DE ÁREA
            </div>
            <div>{plan.teacherName || 'Docente de Inglés'}</div>
          </div>
          <div>
            <div className="border-t border-dotted border-slate-700 w-4/5 mx-auto pt-1 font-bold">
              DIRECTORA
            </div>
            <div>{plan.directorName || 'Directora'}</div>
          </div>
          <div>
            <div className="border-t border-dotted border-slate-700 w-4/5 mx-auto pt-1 font-bold">
              SUB DIRECTORA
            </div>
            <div>{plan.subDirectorName || 'Sub Directora'}</div>
          </div>
        </div>

        <PageChromeFooter
          teacherName={plan.teacherName}
          grade={plan.grade}
          section={plan.section}
          ruleColor={ruleColor}
        />
      </div>

      {/* PAGE 4: BIBLIOGRAFÍA, ANEXOS Y PÁGINAS DEL LIBRO */}
      <div className="doc-paper bg-white border border-slate-200 rounded-md p-6 sm:p-8 text-xs leading-snug text-black font-serif space-y-6">
        <PageChromeHeader plan={plan} />

        <table className="w-full border-collapse border border-slate-800">
          <tbody>
            <tr className="bg-[#D9E2F3] font-bold">
              <td className="border border-slate-800 p-2">BIBLIOGRAFÍA</td>
            </tr>
            <tr>
              <td className="border border-slate-800 p-2 font-bold whitespace-pre-line">
                {plan.bibliography || '—'}
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full border-collapse border border-slate-800">
          <tbody>
            <tr className="bg-[#D9E2F3] font-bold">
              <td className="border border-slate-800 p-2">ANEXOS</td>
            </tr>
            {[0, 1, 2, 3].map((idx) => (
              <tr key={idx}>
                <td className="border border-slate-800 p-2">
                  <strong>Anexo {idx + 1}:</strong> {plan.anexos[idx] || '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {plan.bookPageImages.length > 0 && (
          <div className="space-y-2 pt-2">
            <h3 className="text-center font-bold underline text-xs">
              ANEXO 1: PÁGINAS DEL LIBRO
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {plan.bookPageImages.map((img) => (
                <img
                  key={img.id}
                  src={img.dataUrl}
                  alt={img.name}
                  className="w-full border border-slate-200 rounded"
                />
              ))}
            </div>
          </div>
        )}

        <PageChromeFooter
          teacherName={plan.teacherName}
          grade={plan.grade}
          section={plan.section}
          ruleColor={ruleColor}
        />
      </div>

      {/* PAGE 5: ANEXO 2 — RÚBRICA */}
      {plan.includeRubric && (
        <div className="doc-paper bg-white border border-slate-200 rounded-md p-6 sm:p-8 text-[10.5px] leading-snug text-black font-serif">
          <PageChromeHeader plan={plan} />

          <h2 className="text-center font-bold underline text-xs mb-2">RÚBRICA</h2>

          <table className="w-full border-collapse border border-slate-800 text-[10.5px] mb-3">
            <tbody>
              <tr>
                <td className="border border-slate-800 p-1 font-bold w-[22%]">
                  GRADO Y SECCIÓN:
                </td>
                <td className="border border-slate-800 p-1 w-[28%]">
                  {gradeShort} &ldquo;{plan.section || 'A'}&rdquo; SECUNDARIA
                </td>
                <td className="border border-slate-800 p-1 font-bold w-[18%]">
                  SESIÓN N°:
                </td>
                <td className="border border-slate-800 p-1 w-[32%] tabular-nums">
                  {plan.sessionNumber || '01'}
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 p-1 font-bold">ÁREA:</td>
                <td className="border border-slate-800 p-1">English</td>
                <td className="border border-slate-800 p-1 font-bold">TEMA:</td>
                <td className="border border-slate-800 p-1">
                  {plan.sessionTitle || '—'}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-800 text-[9.5px]">
              <thead>
                <tr>
                  <th rowSpan={3} className="border border-slate-800 p-1 w-[5%] text-center">
                    N°
                  </th>
                  <th className="border border-slate-800 p-1 w-[21%] text-center">
                    COMPETENCIA
                  </th>
                  <th className="border border-slate-800 p-1 w-[13.5%] text-center">AD</th>
                  <th className="border border-slate-800 p-1 w-[13.5%] text-center">A</th>
                  <th className="border border-slate-800 p-1 w-[13.5%] text-center">B</th>
                  <th className="border border-slate-800 p-1 w-[13.5%] text-center">C</th>
                  <th rowSpan={3} className="border border-slate-800 p-1 w-[12%] text-center font-normal">
                    {plan.rubricDescriptors.attitudeCriterion}
                  </th>
                  <th rowSpan={3} className="border border-slate-800 p-1 w-[8%] text-center">
                    Nota final
                  </th>
                </tr>
                <tr className="align-top font-normal">
                  <td className="border border-slate-800 p-1 text-center align-middle">
                    {competency.name}
                  </td>
                  <td rowSpan={2} className="border border-slate-800 p-1">
                    {plan.rubricDescriptors.ad}
                  </td>
                  <td rowSpan={2} className="border border-slate-800 p-1">
                    {plan.rubricDescriptors.a}
                  </td>
                  <td rowSpan={2} className="border border-slate-800 p-1">
                    {plan.rubricDescriptors.b}
                  </td>
                  <td rowSpan={2} className="border border-slate-800 p-1">
                    {plan.rubricDescriptors.c}
                  </td>
                </tr>
                <tr>
                  <th className="border border-slate-800 p-1 text-center">
                    Estudiantes
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: previewStudentRows }, (_, i) => (
                  <tr key={i}>
                    <td className="border border-slate-800 p-1 text-center tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </td>
                    <td className="border border-slate-800 p-1">
                      {parsedStudents[i] || '\u00A0'}
                    </td>
                    <td className="border border-slate-800 p-1" />
                    <td className="border border-slate-800 p-1" />
                    <td className="border border-slate-800 p-1" />
                    <td className="border border-slate-800 p-1" />
                    <td className="border border-slate-800 p-1" />
                    <td className="border border-slate-800 p-1" />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PageChromeFooter
            teacherName={plan.teacherName}
            grade={plan.grade}
            section={plan.section}
            ruleColor={ruleColor}
          />
        </div>
      )}
    </div>
  );
}
