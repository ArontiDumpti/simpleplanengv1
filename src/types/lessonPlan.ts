export type EnglishCompetencyId = 'ing-oral' | 'ing-lee' | 'ing-escribe';

export type FormatTemplateId =
  | 'ppp-speaking'
  | 'reading-comprehension'
  | 'writing-workshop'
  | 'grammar-context'
  | 'express-45';

export type GradeLevel =
  | '1° Secundaria'
  | '2° Secundaria'
  | '3° Secundaria'
  | '4° Secundaria'
  | '5° Secundaria';

export type CycleLevel = 'Ciclo VI' | 'Ciclo VII';

export interface Capacity {
  id: string;
  name: string;
}

export interface EnglishCompetency {
  id: EnglishCompetencyId;
  name: string;
  shortLabel: string;
  capacities: Capacity[];
  standards: Record<CycleLevel, string>;
  defaultRubric: RubricDescriptors;
}

export interface TransversalApproach {
  id: string;
  name: string;
  values: string[];
  defaultObservable: string;
}

export interface RubricDescriptors {
  ad: string;
  a: string;
  b: string;
  c: string;
  attitudeCriterion: string;
}

export interface BookPageImage {
  id: string;
  name: string;
  dataUrl: string;
}

export interface SequenceInicio {
  minutes: number;
  actividadPrevia: string;
  motivacion: string;
  conocimientoPrevio: string;
  conflictoCognitivo: string;
  proposito: string;
}

export interface SequenceProceso {
  minutes: number;
  adquisicionConocimientos: string;
  aplicacionAprendizaje: string;
}

export interface SequenceCierre {
  minutes: number;
  evaluacionProduccion: string;
  metacognicion: string;
}

export interface LessonPlan {
  id: string;
  updatedAt: string;
  formatId: FormatTemplateId;
  // Encabezado y Datos Informativos (Modelo PDF)
  sessionNumber: string;
  sessionTitle: string;
  bookPages: string;
  grade: GradeLevel;
  section: string;
  cycle: CycleLevel;
  teacherName: string;
  date: string;
  schoolYear: string;
  unitNumber: string;
  // II. Propósitos (Tabla de 5 columnas)
  competencyId: EnglishCompetencyId;
  standardText: string;
  selectedCapacityIds: string[];
  desempenos: string;
  criteriosEvaluacion: string;
  // Evaluación y Transversales (Página 2)
  evidence: string;
  instrument: string;
  intercurricularCompetency: string;
  transversalApproachId: string;
  transversalValues: string;
  transversalObservable: string;
  // III. Secuencia Didáctica (Páginas 3 y 4)
  inicio: SequenceInicio;
  proceso: SequenceProceso;
  cierre: SequenceCierre;
  // Firmas (3 columnas)
  directorName: string;
  subDirectorName: string;
  // Bibliografía y Anexos (Página 5)
  bibliography: string;
  anexos: string[];
  bookPageImages: BookPageImage[];
  // Anexo 2: Rúbrica (Página 7)
  includeRubric: boolean;
  rubricDescriptors: RubricDescriptors;
  studentsText: string;
  // Opciones visuales del encabezado Word
  includeHorseEmblem: boolean;
  headerSchoolName: string;
  headerSubtitle: string;
  headerIconMode: 'horse' | 'custom' | 'none';
  headerCustomIconDataUrl: string | null;
  headerIconPosition: 'right' | 'left';
  headerRuleColor: string;
}

export interface FormatDefinition {
  id: FormatTemplateId;
  name: string;
  shortLabel: string;
  defaultCompetencyId: EnglishCompetencyId;
  durationMinutes: number;
  idealFor: string;
  description: string;
  highlights: string[];
  defaultInicio: SequenceInicio;
  defaultProceso: SequenceProceso;
  defaultCierre: SequenceCierre;
}

export interface PresetExample {
  id: string;
  title: string;
  grade: GradeLevel;
  competencyLabel: string;
  formatId: FormatTemplateId;
  summary: string;
  plan: Omit<LessonPlan, 'id' | 'updatedAt'>;
}
