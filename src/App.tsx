import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CurriculumExplorer } from './components/CurriculumExplorer';
import { DocumentPreview } from './components/DocumentPreview';
import {
  EditorToolbar,
  type WordHeaderConfig,
  type WorkspaceLayout,
} from './components/EditorToolbar';
import { LessonForm } from './components/LessonForm';
import { SavedPlansView } from './components/SavedPlansView';
import { TemplatesGallery } from './components/TemplatesGallery';
import { TopBar, type AppView } from './components/TopBar';
import { findEnglishCompetency } from './data/cnebSecundaria';
import {
  PRESET_EXAMPLES,
  createBlankEnglishPlan,
  findFormatById,
} from './data/templates';
import type {
  CycleLevel,
  EnglishCompetencyId,
  FormatTemplateId,
  LessonPlan,
} from './types/lessonPlan';

const STORAGE_SAVED_KEY = 'equus_ingles_saved_plans_v2';
const STORAGE_DRAFT_KEY = 'equus_ingles_active_draft_v2';

function loadInitialPlan(): LessonPlan {
  try {
    const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LessonPlan>;
      if (parsed && parsed.id && parsed.inicio && parsed.proceso && parsed.cierre) {
        return {
          ...PRESET_EXAMPLES[0].plan,
          ...parsed,
          headerSchoolName: parsed.headerSchoolName ?? 'I.E.P. Secundaria',
          headerSubtitle: parsed.headerSubtitle ?? 'Área de Inglés · Nivel Secundaria',
          headerIconMode:
            parsed.headerIconMode ?? (parsed.includeHorseEmblem === false ? 'none' : 'horse'),
          headerCustomIconDataUrl: parsed.headerCustomIconDataUrl ?? null,
          headerIconPosition: parsed.headerIconPosition ?? 'right',
          headerRuleColor: parsed.headerRuleColor ?? '#E69F5C',
        } as LessonPlan;
      }
    }
  } catch {
    // Ignore invalid storage
  }
  const starter = PRESET_EXAMPLES[0];
  return {
    ...starter.plan,
    id: `plan-${Date.now()}`,
    updatedAt: new Date().toISOString(),
  };
}

function loadSavedPlans(): LessonPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LessonPlan[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore invalid storage
  }
  return [];
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('editor');
  const [layout, setLayout] = useState<WorkspaceLayout>('split');
  const [plan, setPlan] = useState<LessonPlan>(loadInitialPlan);
  const [savedPlans, setSavedPlans] = useState<LessonPlan[]>(loadSavedPlans);
  const [isExporting, setIsExporting] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(plan));
    } catch {
      // Ignore quota errors (e.g. if very large book page images are attached)
    }
  }, [plan]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedPlans));
    } catch {
      // Ignore quota errors
    }
  }, [savedPlans]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const handleExportWord = async (targetPlan: LessonPlan = plan) => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const { exportLessonPlanToDocx } = await import('./utils/exportDocx');
      const fileName = await exportLessonPlanToDocx(targetPlan);
      showToast(`Word descargado: ${fileName}`);
    } catch {
      showToast('No se pudo generar el archivo Word. Intenta nuevamente.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleSelectFormat = (formatId: FormatTemplateId) => {
    const fmt = findFormatById(formatId);
    const comp = findEnglishCompetency(fmt.defaultCompetencyId);
    setPlan((prev) => ({
      ...prev,
      formatId,
      competencyId: comp.id,
      standardText: comp.standards[prev.cycle],
      selectedCapacityIds: comp.capacities.slice(0, 2).map((c) => c.id),
      rubricDescriptors: { ...comp.defaultRubric },
      inicio: { ...fmt.defaultInicio },
      proceso: { ...fmt.defaultProceso },
      cierre: { ...fmt.defaultCierre },
      updatedAt: new Date().toISOString(),
    }));
    showToast(`Formato aplicado: ${fmt.shortLabel}`);
  };

  const handleUpdateHeader = (patch: Partial<WordHeaderConfig>) => {
    setPlan((prev) => ({
      ...prev,
      ...patch,
      includeHorseEmblem:
        patch.headerIconMode !== undefined
          ? patch.headerIconMode !== 'none'
          : prev.includeHorseEmblem,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleLoadExample = (exampleId: string) => {
    const example = PRESET_EXAMPLES.find((ex) => ex.id === exampleId);
    if (!example) return;
    setPlan((prev) => ({
      ...example.plan,
      headerSchoolName: prev.headerSchoolName,
      headerSubtitle: prev.headerSubtitle,
      headerIconMode: prev.headerIconMode,
      headerCustomIconDataUrl: prev.headerCustomIconDataUrl,
      headerIconPosition: prev.headerIconPosition,
      headerRuleColor: prev.headerRuleColor,
      id: `plan-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    }));
    setActiveView('editor');
    showToast(`Ejemplo cargado: ${example.grade} · ${example.title}`);
  };

  const handleSavePlan = () => {
    const stamped: LessonPlan = {
      ...plan,
      updatedAt: new Date().toISOString(),
    };
    setPlan(stamped);
    setSavedPlans((prev) => {
      const exists = prev.some((p) => p.id === stamped.id);
      if (exists) {
        return prev.map((p) => (p.id === stamped.id ? stamped : p));
      }
      return [stamped, ...prev];
    });
    setJustSaved(true);
    showToast('Sesión guardada en "Mis Planes"');
    setTimeout(() => setJustSaved(false), 1800);
  };

  const handleNewPlan = () => {
    const fresh = createBlankEnglishPlan(plan.formatId, plan.competencyId, plan.grade);
    fresh.teacherName = plan.teacherName;
    fresh.directorName = plan.directorName;
    fresh.subDirectorName = plan.subDirectorName;
    fresh.studentsText = plan.studentsText;
    fresh.headerSchoolName = plan.headerSchoolName;
    fresh.headerSubtitle = plan.headerSubtitle;
    fresh.headerIconMode = plan.headerIconMode;
    fresh.headerCustomIconDataUrl = plan.headerCustomIconDataUrl;
    fresh.headerIconPosition = plan.headerIconPosition;
    fresh.headerRuleColor = plan.headerRuleColor;
    setPlan(fresh);
    setActiveView('editor');
    showToast('Nueva sesión de inglés lista (conservando encabezado y lista)');
  };

  const handleStartWithCompetency = (
    competencyId: EnglishCompetencyId,
    cycle: CycleLevel
  ) => {
    const grade = cycle === 'Ciclo VI' ? '2° Secundaria' : '4° Secundaria';
    const formatId: FormatTemplateId =
      competencyId === 'ing-lee'
        ? 'reading-comprehension'
        : competencyId === 'ing-escribe'
        ? 'writing-workshop'
        : 'ppp-speaking';
    const fresh = createBlankEnglishPlan(formatId, competencyId, grade);
    fresh.teacherName = plan.teacherName;
    fresh.directorName = plan.directorName;
    fresh.subDirectorName = plan.subDirectorName;
    fresh.studentsText = plan.studentsText;
    fresh.headerSchoolName = plan.headerSchoolName;
    fresh.headerSubtitle = plan.headerSubtitle;
    fresh.headerIconMode = plan.headerIconMode;
    fresh.headerCustomIconDataUrl = plan.headerCustomIconDataUrl;
    fresh.headerIconPosition = plan.headerIconPosition;
    fresh.headerRuleColor = plan.headerRuleColor;
    setPlan(fresh);
    setActiveView('editor');
    showToast(`Sesión creada para ${cycle}`);
  };

  const handleOpenSavedPlan = (target: LessonPlan) => {
    setPlan(target);
    setActiveView('editor');
  };

  const handleDuplicateSavedPlan = (target: LessonPlan) => {
    const copy: LessonPlan = {
      ...target,
      id: `plan-${Date.now()}`,
      sessionTitle: target.sessionTitle
        ? `${target.sessionTitle} (Copia)`
        : 'Sesión duplicada',
      updatedAt: new Date().toISOString(),
    };
    setSavedPlans((prev) => [copy, ...prev]);
    showToast('Sesión duplicada');
  };

  const handleDeleteSavedPlan = (planId: string) => {
    setSavedPlans((prev) => prev.filter((p) => p.id !== planId));
    showToast('Sesión eliminada');
  };

  const handlePrintPreview = () => {
    if (layout === 'form') {
      setLayout('preview');
      setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  const totalMinutes =
    (Number(plan.inicio.minutes) || 0) +
    (Number(plan.proceso.minutes) || 0) +
    (Number(plan.cierre.minutes) || 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopBar
        activeView={activeView}
        onChangeView={setActiveView}
        onExportWord={() => handleExportWord(plan)}
        isExporting={isExporting}
        savedCount={savedPlans.length}
      />

      {activeView === 'editor' && (
        <EditorToolbar
          plan={plan}
          onUpdateHeader={handleUpdateHeader}
          onSelectFormat={handleSelectFormat}
          onLoadExample={handleLoadExample}
          onSavePlan={handleSavePlan}
          onNewPlan={handleNewPlan}
          onPrintPreview={handlePrintPreview}
          layout={layout}
          onChangeLayout={setLayout}
          totalMinutes={totalMinutes}
          selectedCapacitiesCount={plan.selectedCapacityIds.length}
          justSaved={justSaved}
        />
      )}

      <main className="flex-1">
        {activeView === 'editor' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
            {layout === 'split' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6">
                  <LessonForm plan={plan} onChange={setPlan} />
                </div>
                <div className="lg:col-span-6 lg:sticky lg:top-[124px]">
                  <div className="flex items-center justify-between mb-2.5 px-1">
                    <span className="text-xs font-medium text-slate-500">
                      Vista previa fiel al modelo Word (.docx)
                    </span>
                    <span className="text-xs text-slate-400 tabular-nums">
                      Inglés · {plan.grade} ({plan.cycle})
                    </span>
                  </div>
                  <div className="lg:max-h-[calc(100vh-166px)] lg:overflow-y-auto lg:pr-1">
                    <DocumentPreview plan={plan} />
                  </div>
                </div>
              </div>
            )}

            {layout === 'form' && (
              <div className="max-w-3xl mx-auto">
                <LessonForm plan={plan} onChange={setPlan} />
              </div>
            )}

            {layout === 'preview' && (
              <div className="max-w-[840px] mx-auto space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-medium text-slate-500">
                    Vista completa del documento Word (.docx)
                  </span>
                  <span className="text-xs text-slate-400 tabular-nums">
                    Inglés · {totalMinutes} min
                  </span>
                </div>
                <DocumentPreview plan={plan} />
              </div>
            )}
          </div>
        )}

        {activeView === 'formatos' && (
          <TemplatesGallery
            currentFormatId={plan.formatId}
            onUseFormat={(fmtId) => {
              handleSelectFormat(fmtId);
              setActiveView('editor');
            }}
            onUseExample={handleLoadExample}
          />
        )}

        {activeView === 'mis-planes' && (
          <SavedPlansView
            plans={savedPlans}
            activePlanId={plan.id}
            onOpenPlan={handleOpenSavedPlan}
            onDuplicatePlan={handleDuplicateSavedPlan}
            onDeletePlan={handleDeleteSavedPlan}
            onExportPlan={(p) => handleExportWord(p)}
            onCreateNew={handleNewPlan}
          />
        )}

        {activeView === 'curriculo' && (
          <CurriculumExplorer
            onStartWithCompetency={handleStartWithCompetency}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Equus Planea · Área de Inglés — Nivel Secundaria (EBR Perú)
          </span>
          <span>
            Alineado al Currículo Nacional de Educación Básica — MINEDU
          </span>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg bg-slate-900 text-white px-4 py-2.5 text-sm shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
