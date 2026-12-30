export type FormatTemplateId =
  | 'estandar-minedu'
  | 'express-45'
  | 'indagacion-cyt'
  | 'taller-abp'
  | 'evaluacion-formativa';

export type GradeLevel =
  | '1° Secundaria'
  | '2° Secundaria'
  | '3° Secundaria'
  | '4° Secundaria'
  | '5° Secundaria';

export type CycleLevel = 'Ciclo VI' | 'Ciclo VII';

export type MomentPhase = 'Inicio' | 'Desarrollo' | 'Cierre';

export interface Capacity {
  id: string;
  name: string;
}

export interface Competency {
  id: string;
  name: string;
  capacities: Capacity[];
}

export interface CurricularArea {
  id: string;
  name: string;
  shortName: string;
  competencies: Competency[];
}

export interface TransversalApproach {
  id: string;
  name: string;
  values: string[];
  defaultAttitude: string;
}

export interface SelectedTransversalApproach {
  approachId: string;
  value: string;
  observableAction: string;
}

export interface SelectedTransversalCompetency {
  competencyId: string;
  capacityIds: string[];
  application: string;
}

export interface DidacticStep {
  id: string;
  phase: MomentPhase;
  pedagogicalProcess: string;
  activities: string;
  minutes: number;
}

export interface EvaluationCriterion {
  id: string;
  criterion: string;
  evidence: string;
  instrument: string;
}

export interface LessonPlan {
  id: string;
  updatedAt: string;
  formatId: FormatTemplateId;
  // I. Datos Informativos
  institutionName: string;
  ugel: string;
  teacherName: string;
  areaId: string;
  grade: GradeLevel;
  section: string;
  cycle: CycleLevel;
  date: string;
  unitNumber: string;
  unitTitle: string;
  sessionNumber: string;
  sessionTitle: string;
  durationMinutes: number;
  // II. Propósitos de Aprendizaje (CNEB)
  competencyId: string;
  selectedCapacityIds: string[];
  learningPurpose: string;
  desempenoPrecisado: string;
  evidenceOfLearning: string;
  evaluationInstrument: string;
  // Transversales
  transversalCompetencies: SelectedTransversalCompetency[];
  transversalApproaches: SelectedTransversalApproach[];
  // III. Preparación y Recursos
  beforeSession: string;
  resourcesAndMaterials: string;
  // IV. Secuencia Didáctica
  didacticSequence: DidacticStep[];
  // V. Criterios / Rúbrica y Reflexión
  evaluationCriteria: EvaluationCriterion[];
  includeCnebScale: boolean;
  includeSignatureBlock: boolean;
  includeHorseEmblem: boolean;
  teacherReflection: string;
}

export interface FormatDefinition {
  id: FormatTemplateId;
  name: string;
  shortLabel: string;
  durationMinutes: number;
  idealFor: string;
  description: string;
  sectionsSummary: string[];
  defaultSequence: Omit<DidacticStep, 'id'>[];
  includeCnebScale: boolean;
}

export interface PresetExample {
  id: string;
  title: string;
  areaName: string;
  grade: GradeLevel;
  formatId: FormatTemplateId;
  summary: string;
  plan: Omit<LessonPlan, 'id' | 'updatedAt'>;
}
