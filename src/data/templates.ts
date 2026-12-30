import type {
  DidacticStep,
  FormatDefinition,
  FormatTemplateId,
  LessonPlan,
  PresetExample,
} from '../types/lessonPlan';
import { findAreaById, getCycleForGrade } from './cnebSecundaria';

export const FORMAT_TEMPLATES: FormatDefinition[] = [
  {
    id: 'estandar-minedu',
    name: 'Sesión de Aprendizaje Estándar (MINEDU)',
    shortLabel: 'Estándar 90 min',
    durationMinutes: 90,
    idealFor: 'Todas las áreas curriculares (2 horas pedagógicas)',
    description:
      'Estructura oficial CNEB completa con Propósitos de Aprendizaje, Enfoques Transversales, Secuencia Didáctica (Inicio, Desarrollo y Cierre) y Reflexión Docente.',
    sectionsSummary: [
      'Datos informativos y propósito',
      'Competencia, capacidades y desempeños',
      'Secuencia pedagógica (90 min)',
      'Evaluación formativa y firmas',
    ],
    includeCnebScale: true,
    defaultSequence: [
      {
        phase: 'Inicio',
        pedagogicalProcess: 'Motivación, saberes previos y conflicto cognitivo',
        activities:
          'El docente da la bienvenida y recuerda los acuerdos de convivencia. Presenta una situación significativa cercana a la realidad estudiantil, recoge saberes previos mediante preguntas abiertas y plantea la pregunta retadora. Comunica el propósito de la sesión y los criterios de evaluación.',
        minutes: 15,
      },
      {
        phase: 'Desarrollo',
        pedagogicalProcess: 'Gestión y acompañamiento del desarrollo de la competencia',
        activities:
          'Los estudiantes se organizan en equipos cooperativos para analizar la información y resolver las actividades propuestas en la ficha de trabajo. El docente monitorea el avance, brinda retroalimentación reflexiva por descubrimiento y guía la socialización de los hallazgos en plenaria para formalizar las conclusiones clave.',
        minutes: 60,
      },
      {
        phase: 'Cierre',
        pedagogicalProcess: 'Evaluación y metacognición',
        activities:
          'Se consolida el aprendizaje verificando el logro del propósito. Los estudiantes responden preguntas de metacognición (¿Qué aprendí hoy?, ¿qué dificultades tuve y cómo las superé?, ¿cómo aplicaré lo aprendido?) y entregan su evidencia de aprendizaje.',
        minutes: 15,
      },
    ],
  },
  {
    id: 'express-45',
    name: 'Sesión Express (1 Hora Pedagógica)',
    shortLabel: 'Express 45 min',
    durationMinutes: 45,
    idealFor: 'Reforzamiento, repaso o bloques de 45 minutos',
    description:
      'Formato ágil y compacto diseñado para planificar sesiones breves en menos de 3 minutos manteniendo el rigor curricular del CNEB.',
    sectionsSummary: [
      'Cabecera simplificada',
      'Competencia y capacidades clave',
      'Secuencia ágil (45 min)',
      'Lista de cotejo rápida',
    ],
    includeCnebScale: false,
    defaultSequence: [
      {
        phase: 'Inicio',
        pedagogicalProcess: 'Activación y propósito',
        activities:
          'Saludo inicial, activación de saberes previos con un reto rápido en la pizarra y comunicación clara del propósito de la clase.',
        minutes: 10,
      },
      {
        phase: 'Desarrollo',
        pedagogicalProcess: 'Práctica guiada y producción',
        activities:
          'Explicación breve del concepto central seguida de resolución individual o en pares de la actividad práctica, con acompañamiento directo del docente.',
        minutes: 25,
      },
      {
        phase: 'Cierre',
        pedagogicalProcess: 'Síntesis y salida',
        activities:
          'Revisión conjunta de respuestas, aclaración de dudas puntuales y ticket de salida con una pregunta de metacognición.',
        minutes: 10,
      },
    ],
  },
  {
    id: 'indagacion-cyt',
    name: 'Sesión de Indagación / Laboratorio',
    shortLabel: 'Laboratorio CyT',
    durationMinutes: 90,
    idealFor: 'Ciencia y Tecnología (Experimentos y método científico)',
    description:
      'Organiza el desarrollo en los procesos didácticos de indagación científica: problematización, hipótesis, diseño experimental, registro y análisis de datos.',
    sectionsSummary: [
      'Pregunta de indagación e hipótesis',
      'Diseño experimental y seguridad',
      'Registro y análisis de resultados',
      'Conclusiones y comunicación científica',
    ],
    includeCnebScale: true,
    defaultSequence: [
      {
        phase: 'Inicio',
        pedagogicalProcess: 'Planteamiento del problema y propósito',
        activities:
          'Observación de un fenómeno natural o demostración breve en el laboratorio. Recojo de ideas previas, planteamiento de la pregunta de indagación, identificación de variables (independiente, dependiente e interviniente) y presentación del propósito.',
        minutes: 15,
      },
      {
        phase: 'Desarrollo',
        pedagogicalProcess: 'Hipótesis, experimentación y análisis de datos',
        activities:
          '1. Formulación de hipótesis en equipos.\n2. Diseño del procedimiento experimental y medidas de seguridad.\n3. Ejecución de la experiencia, medición y registro de datos en tablas.\n4. Contrastación de resultados con fuentes científicas y elaboración de conclusiones.',
        minutes: 60,
      },
      {
        phase: 'Cierre',
        pedagogicalProcess: 'Evaluación, comunicación científica y metacognición',
        activities:
          'Exposición breve de conclusiones por equipo, evaluación de dificultades metodológicas encontradas y reflexión metacognitiva sobre el rigor científico.',
        minutes: 15,
      },
    ],
  },
  {
    id: 'taller-abp',
    name: 'Taller Práctico / Resolución de Problemas (ABP)',
    shortLabel: 'Taller ABP',
    durationMinutes: 90,
    idealFor: 'Matemática (Polya), EPT, Arte y Comunicación',
    description:
      'Centrado en el enfoque de resolución de problemas y aprendizaje basado en retos: familiarización, búsqueda de estrategias, ejecución y formalización.',
    sectionsSummary: [
      'Situación problemática contextualizada',
      'Búsqueda y ejecución de estrategias',
      'Socialización y formalización',
      'Transferencia a nuevos retos',
    ],
    includeCnebScale: true,
    defaultSequence: [
      {
        phase: 'Inicio',
        pedagogicalProcess: 'Familiarización con el problema y propósito',
        activities:
          'Presentación de un problema auténtico de la vida cotidiana. Comprensión lectora del reto mediante preguntas guía (¿De qué trata?, ¿qué datos tenemos?, ¿qué nos piden hallar?) y presentación del propósito.',
        minutes: 15,
      },
      {
        phase: 'Desarrollo',
        pedagogicalProcess: 'Búsqueda de estrategias, representación y formalización',
        activities:
          '1. Búsqueda y ejecución de estrategias heurísticas en grupos colaborativos.\n2. Socialización de representaciones (gráficas, simbólicas o prototipos) en papelógrafos.\n3. Reflexión y formalización del procedimiento con mediación del docente.\n4. Planteamiento de otros problemas para transferir lo aprendido.',
        minutes: 60,
      },
      {
        phase: 'Cierre',
        pedagogicalProcess: 'Reflexión sobre estrategias y evaluación',
        activities:
          'Comparación de estrategias más eficientes, autoevaluación según los criterios de logro y cierre metacognitivo.',
        minutes: 15,
      },
    ],
  },
  {
    id: 'evaluacion-formativa',
    name: 'Sesión de Evaluación Formativa y Retroalimentación',
    shortLabel: 'Evaluación CNEB',
    durationMinutes: 90,
    idealFor: 'Cierre de unidad, exposiciones, productos finales y rúbricas',
    description:
      'Enfocada en la valoración de evidencias auténticas, aplicación de rúbricas con escala literal CNEB (AD, A, B, C) y retroalimentación descriptiva.',
    sectionsSummary: [
      'Socialización de criterios y rúbrica',
      'Presentación y valoración de evidencias',
      'Escala literal CNEB (AD, A, B, C)',
      'Compromisos de mejora estudiantil',
    ],
    includeCnebScale: true,
    defaultSequence: [
      {
        phase: 'Inicio',
        pedagogicalProcess: 'Socialización de criterios y propósito evaluativo',
        activities:
          'El docente recuerda la situación significativa de la unidad, revisa junto con los estudiantes los criterios de la rúbrica o lista de cotejo y explica la dinámica de evaluación y coevaluación.',
        minutes: 15,
      },
      {
        phase: 'Desarrollo',
        pedagogicalProcess: 'Demostración de evidencias y retroalimentación formativa',
        activities:
          'Los estudiantes presentan, sustentan o completan la evidencia integradora de aprendizaje. El docente aplica el instrumento de evaluación, registra avances y brinda retroalimentación oportuna basada en la escalera de Wilson (clarificar, valorar, expresar inquietudes y hacer sugerencias).',
        minutes: 60,
      },
      {
        phase: 'Cierre',
        pedagogicalProcess: 'Autoevaluación y plan de mejora',
        activities:
          'Cada estudiante identifica sus fortalezas y escribe un compromiso concreto de mejora para la siguiente experiencia de aprendizaje.',
        minutes: 15,
      },
    ],
  },
];

export function findFormatById(formatId: FormatTemplateId): FormatDefinition {
  return FORMAT_TEMPLATES.find((f) => f.id === formatId) ?? FORMAT_TEMPLATES[0];
}

export function createStepsFromFormat(formatId: FormatTemplateId): DidacticStep[] {
  const format = findFormatById(formatId);
  return format.defaultSequence.map((step, index) => ({
    ...step,
    id: `step-${Date.now()}-${index}`,
  }));
}

export function createBlankLessonPlan(
  formatId: FormatTemplateId = 'estandar-minedu',
  areaId = 'matematica',
  competencyId?: string
): LessonPlan {
  const format = findFormatById(formatId);
  const area = findAreaById(areaId);
  const competency =
    area.competencies.find((c) => c.id === competencyId) ?? area.competencies[0];
  const today = new Date().toISOString().split('T')[0];

  return {
    id: `plan-${Date.now()}`,
    updatedAt: new Date().toISOString(),
    formatId,
    institutionName: 'I.E. Secundaria',
    ugel: 'UGEL 01',
    teacherName: '',
    areaId: area.id,
    grade: '2° Secundaria',
    section: 'A',
    cycle: getCycleForGrade('2° Secundaria'),
    date: today,
    unitNumber: 'Unidad 01',
    unitTitle: '',
    sessionNumber: 'Sesión 01',
    sessionTitle: '',
    durationMinutes: format.durationMinutes,
    competencyId: competency.id,
    selectedCapacityIds: competency.capacities.slice(0, 2).map((c) => c.id),
    learningPurpose: '',
    desempenoPrecisado: '',
    evidenceOfLearning: '',
    evaluationInstrument: 'Lista de cotejo',
    transversalCompetencies: [
      {
        competencyId: 'trans-autonomia',
        capacityIds: ['aut-1', 'aut-2'],
        application: 'Organiza su tiempo y estrategias para cumplir con la evidencia de la sesión.',
      },
    ],
    transversalApproaches: [
      {
        approachId: 'enfoque-bien-comun',
        value: 'Responsabilidad',
        observableAction:
          'Los estudiantes asumen responsabilidades diversas en el equipo respetando los aportes de sus compañeros.',
      },
    ],
    beforeSession: 'Preparar fichas de trabajo impresas, revisar los criterios de evaluación y organizar el mobiliario para trabajo colaborativo.',
    resourcesAndMaterials: 'Pizarra acrílica, plumones, fichas de trabajo impresas, cuaderno de trabajo del MINEDU.',
    didacticSequence: createStepsFromFormat(formatId),
    evaluationCriteria: [
      {
        id: 'crit-1',
        criterion: 'Comprende la situación planteada e identifica los datos o conceptos principales.',
        evidence: 'Ficha de trabajo resuelta',
        instrument: 'Lista de cotejo',
      },
      {
        id: 'crit-2',
        criterion: 'Aplica estrategias pertinentes y sustenta sus conclusiones con claridad.',
        evidence: 'Exposición o producto final',
        instrument: 'Lista de cotejo',
      },
    ],
    includeCnebScale: format.includeCnebScale,
    includeSignatureBlock: true,
    includeHorseEmblem: true,
    teacherReflection:
      '¿Qué avances tuvieron mis estudiantes? ¿Qué dificultades se presentaron? ¿Qué actividades, estrategias y materiales funcionaron y cuáles no?',
  };
}

export const PRESET_EXAMPLES: PresetExample[] = [
  {
    id: 'ejemplo-matematica-2do',
    title: 'Proporcionalidad y porcentajes en el presupuesto familiar',
    areaName: 'Matemática',
    grade: '2° Secundaria',
    formatId: 'taller-abp',
    summary: 'Taller ABP con resolución de problemas cotidianos de descuentos e IGV.',
    plan: {
      formatId: 'taller-abp',
      institutionName: 'I.E. José María Arguedas',
      ugel: 'UGEL 03 - Lima',
      teacherName: 'Prof. Carlos Mendoza Ríos',
      areaId: 'matematica',
      grade: '2° Secundaria',
      section: 'B',
      cycle: 'Ciclo VI',
      date: '2026-04-14',
      unitNumber: 'Unidad 02',
      unitTitle: 'Tomamos decisiones responsables administrando nuestra economía familiar',
      sessionNumber: 'Sesión 03',
      sessionTitle: 'Calculamos descuentos sucesivos e IGV en compras familiares',
      durationMinutes: 90,
      competencyId: 'mat-cantidad',
      selectedCapacityIds: ['mat-cant-1', 'mat-cant-3', 'mat-cant-4'],
      learningPurpose:
        'Resolver situaciones problemáticas de compras cotidianas aplicando aumentos, descuentos porcentuales sucesivos e IGV, justificando la opción más conveniente.',
      desempenoPrecisado:
        'Establece relaciones entre datos y acciones de comparar cantidades referidas a descuentos sucesivos e IGV; las transforma en expresiones numéricas y justifica sus procedimientos usando propiedades de los números racionales.',
      evidenceOfLearning:
        'Cuadro comparativo de presupuestos de compra en papelógrafo y ficha de resolución argumentada.',
      evaluationInstrument: 'Rúbrica de evaluación analítica',
      transversalCompetencies: [
        {
          competencyId: 'trans-autonomia',
          capacityIds: ['aut-2', 'aut-3'],
          application: 'Monitorea sus cálculos y corrige errores de procedimiento durante el trabajo en equipo.',
        },
      ],
      transversalApproaches: [
        {
          approachId: 'enfoque-excelencia',
          value: 'Superación personal',
          observableAction:
            'Los estudiantes perseveran en la búsqueda de distintas estrategias matemáticas para verificar sus resultados.',
        },
      ],
      beforeSession:
        'Imprimir boletas de venta simuladas y catálogos de ofertas de útiles escolares. Organizar grupos de 4 estudiantes.',
      resourcesAndMaterials:
        'Catálogos de ofertas impresos, papelógrafos, plumones de colores, fichas de trabajo, cuaderno de trabajo MINEDU.',
      didacticSequence: [
        {
          id: 'm-1',
          phase: 'Inicio',
          pedagogicalProcess: 'Familiarización con el problema y propósito',
          activities:
            'El docente presenta dos afiches reales de ofertas escolares: Tienda A ofrece "30% de descuento único" y Tienda B ofrece "20% + 10% de descuento adicional". Pregunta: ¿Ambas tiendas cobran lo mismo? Se recogen hipótesis y se comunica el propósito y los criterios de evaluación.',
          minutes: 15,
        },
        {
          id: 'm-2',
          phase: 'Desarrollo',
          pedagogicalProcess: 'Búsqueda de estrategias, representación y formalización',
          activities:
            'En equipos cooperativos analizan la situación usando representaciones gráficas (cuadrículas de 100) y cálculo porcentual paso a paso. Socializan sus papelógrafos demostrando por qué 20% + 10% equivale a 28% y no a 30%. El docente formaliza la fórmula de descuento único y el cálculo del IGV (18%), luego resuelven dos retos aplicados al presupuesto familiar.',
          minutes: 60,
        },
        {
          id: 'm-3',
          phase: 'Cierre',
          pedagogicalProcess: 'Reflexión y metacognición',
          activities:
            'Se contrastan las hipótesis iniciales con los resultados verificados. Los estudiantes completan una breve ficha metacognitiva sobre qué estrategia les resultó más clara y cómo evitar confusiones al comprar.',
          minutes: 15,
        },
      ],
      evaluationCriteria: [
        {
          id: 'mc-1',
          criterion: 'Traduce correctamente los descuentos sucesivos y el IGV a expresiones numéricas.',
          evidence: 'Ficha de trabajo',
          instrument: 'Rúbrica de evaluación analítica',
        },
        {
          id: 'mc-2',
          criterion: 'Emplea estrategias de cálculo pertinentes para comparar precios finales.',
          evidence: 'Cuadro comparativo grupal',
          instrument: 'Rúbrica de evaluación analítica',
        },
        {
          id: 'mc-3',
          criterion: 'Sustenta con argumentos numéricos cuál oferta resulta más beneficiosa.',
          evidence: 'Sustentación oral y escrita',
          instrument: 'Rúbrica de evaluación analítica',
        },
      ],
      includeCnebScale: true,
      includeSignatureBlock: true,
      includeHorseEmblem: true,
      teacherReflection:
        'Verificar si la representación gráfica ayudó a los estudiantes que inicialmente sumaron los porcentajes de forma directa.',
    },
  },
  {
    id: 'ejemplo-comunicacion-3ro',
    title: 'Planificamos y redactamos una columna de opinión',
    areaName: 'Comunicación',
    grade: '3° Secundaria',
    formatId: 'estandar-minedu',
    summary: 'Sesión estándar MINEDU de producción escrita con planificación y revisión.',
    plan: {
      formatId: 'estandar-minedu',
      institutionName: 'I.E. Emblemática Juana Alarco de Dammert',
      ugel: 'UGEL 07 - San Borja',
      teacherName: 'Prof. Lucía Paredes Salgado',
      areaId: 'comunicacion',
      grade: '3° Secundaria',
      section: 'A',
      cycle: 'Ciclo VII',
      date: '2026-05-06',
      unitNumber: 'Unidad 03',
      unitTitle: 'Expresamos nuestra postura crítica frente al uso responsable de las redes sociales',
      sessionNumber: 'Sesión 04',
      sessionTitle: 'Planificamos y escribimos el borrador de nuestra columna de opinión',
      durationMinutes: 90,
      competencyId: 'com-escribe',
      selectedCapacityIds: ['com-es-1', 'com-es-2', 'com-es-3', 'com-es-4'],
      learningPurpose:
        'Planificar y redactar el primer borrador de una columna de opinión con tesis clara y dos argumentos sólidos sobre el uso responsable de redes sociales en adolescentes.',
      desempenoPrecisado:
        'Adecúa su columna de opinión al propósito comunicativo y al registro formal; organiza sus ideas en introducción, argumentos y conclusión utilizando conectores lógicos de causa, contraste y consecuencia.',
      evidenceOfLearning:
        'Cuadro de planificación textual y primer borrador de la columna de opinión (350 palabras).',
      evaluationInstrument: 'Lista de cotejo',
      transversalCompetencies: [
        {
          competencyId: 'trans-tic',
          capacityIds: ['tic-2', 'tic-4'],
          application: 'Consulta fuentes confiables digitales para respaldar los argumentos de su texto.',
        },
      ],
      transversalApproaches: [
        {
          approachId: 'enfoque-derechos',
          value: 'Diálogo y concertación',
          observableAction:
            'Los estudiantes expresan sus opiniones con fundamento y respetan las posturas divergentes de sus compañeros.',
        },
      ],
      beforeSession:
        'Seleccionar un ejemplo breve de columna de opinión juvenil y preparar la ficha de planificación y lista de cotejo.',
      resourcesAndMaterials:
        'Texto modelo impreso, ficha de planificación, guía de conectores lógicos, hojas rayadas, pizarra y plumones.',
      didacticSequence: [
        {
          id: 'c-1',
          phase: 'Inicio',
          pedagogicalProcess: 'Motivación, saberes previos y conflicto cognitivo',
          activities:
            'Lectura comentada de un titular polémico sobre el tiempo frente a pantallas en secundaria. Se recogen opiniones rápidas y se pregunta: ¿Qué diferencia a un comentario impulsivo de una columna de opinión fundamentada? Se presenta el propósito y criterios.',
          minutes: 15,
        },
        {
          id: 'c-2',
          phase: 'Desarrollo',
          pedagogicalProcess: 'Planificación, textualización y revisión entre pares',
          activities:
            '1. Planificación: completan el cuadro (destinatario, propósito, tesis, argumentos y registro).\n2. Textualización: redactan el primer borrador cuidando la estructura y el uso de conectores argumentativos con monitoreo individual del docente.\n3. Revisión: intercambian borradores en parejas aplicando la lista de cotejo para proponer mejoras.',
          minutes: 60,
        },
        {
          id: 'c-3',
          phase: 'Cierre',
          pedagogicalProcess: 'Socialización breve y metacognición',
          activities:
            'Dos voluntarios leen su tesis y argumento principal. Reflexión grupal sobre qué parte de la redacción les demandó mayor esfuerzo y cómo mejorarán la versión final.',
          minutes: 15,
        },
      ],
      evaluationCriteria: [
        {
          id: 'cc-1',
          criterion: 'Define claramente la tesis y el propósito comunicativo en su cuadro de planificación.',
          evidence: 'Cuadro de planificación',
          instrument: 'Lista de cotejo',
        },
        {
          id: 'cc-2',
          criterion: 'Desarrolla al menos dos argumentos coherentes utilizando conectores pertinentes.',
          evidence: 'Primer borrador de columna',
          instrument: 'Lista de cotejo',
        },
        {
          id: 'cc-3',
          criterion: 'Aplica correctamente signos de puntuación y ortografía básica.',
          evidence: 'Primer borrador revisado',
          instrument: 'Lista de cotejo',
        },
      ],
      includeCnebScale: true,
      includeSignatureBlock: true,
      includeHorseEmblem: true,
      teacherReflection:
        'Anotar qué conectores lógicos requieren mayor refuerzo antes de redactar la versión final.',
    },
  },
  {
    id: 'ejemplo-cyt-4to',
    title: 'Factores que influyen en la actividad enzimática',
    areaName: 'Ciencia y Tecnología',
    grade: '4° Secundaria',
    formatId: 'indagacion-cyt',
    summary: 'Sesión experimental de laboratorio siguiendo los 5 procesos de indagación.',
    plan: {
      formatId: 'indagacion-cyt',
      institutionName: 'I.E. Alfonso Ugarte',
      ugel: 'UGEL 03 - Lima',
      teacherName: 'Prof. Jorge Villanueva Castro',
      areaId: 'cyt',
      grade: '4° Secundaria',
      section: 'C',
      cycle: 'Ciclo VII',
      date: '2026-06-10',
      unitNumber: 'Unidad 04',
      unitTitle: 'Comprendemos las reacciones químicas que sostienen la vida celular',
      sessionNumber: 'Sesión 02',
      sessionTitle: 'Indagamos cómo la temperatura afecta la acción de la enzima catalasa',
      durationMinutes: 90,
      competencyId: 'cyt-indaga',
      selectedCapacityIds: ['cyt-in-1', 'cyt-in-2', 'cyt-in-3', 'cyt-in-4', 'cyt-in-5'],
      learningPurpose:
        'Indagar experimentalmente el efecto de la temperatura sobre la velocidad de descomposición del peróxido de hidrógeno por la enzima catalasa presente en la papa.',
      desempenoPrecisado:
        'Formula preguntas de indagación e hipótesis relacionando temperatura y actividad enzimática; diseña y ejecuta pruebas controladas midiendo la altura de espuma generada, analiza los datos en tablas y comunica conclusiones científicas.',
      evidenceOfLearning:
        'Informe breve de laboratorio con tabla de mediciones, gráfico de barras y conclusiones contrastadas.',
      evaluationInstrument: 'Rúbrica de evaluación analítica',
      transversalCompetencies: [
        {
          competencyId: 'trans-autonomia',
          capacityIds: ['aut-1', 'aut-2'],
          application: 'Cumple las normas de bioseguridad y coordina los tiempos de medición experimental.',
        },
      ],
      transversalApproaches: [
        {
          approachId: 'enfoque-ambiental',
          value: 'Respeto a toda forma de vida',
          observableAction:
            'Dispone adecuadamente los residuos orgánicos y reactivos tras culminar la práctica de laboratorio.',
        },
      ],
      beforeSession:
        'Preparar agua oxigenada (H2O2 10 vol.), cubos de papa cruda, papa refrigerada y papa hervida, tubos de ensayo, reglas y cronómetros.',
      resourcesAndMaterials:
        'Tubos de ensayo, gradilla, agua oxigenada, muestras de papa (fría, ambiente, cocida), regla milimetrada, ficha de laboratorio.',
      didacticSequence: [
        {
          id: 'cy-1',
          phase: 'Inicio',
          pedagogicalProcess: 'Problematización e identificación de variables',
          activities:
            'El docente vierte unas gotas de agua oxigenada sobre un trozo de papa cruda observando el burbujeo inmediato. Pregunta por qué ocurre y qué pasaría si la papa estuviera cocida. Se redacta la pregunta de indagación, identificando variable independiente (temperatura) y dependiente (altura de espuma).',
          minutes: 15,
        },
        {
          id: 'cy-2',
          phase: 'Desarrollo',
          pedagogicalProcess: 'Hipótesis, experimentación y análisis de resultados',
          activities:
            '1. Cada equipo plantea su hipótesis científica.\n2. Ejecutan la prueba con 3 muestras (fría, ambiente, hervida) agregando igual volumen de H2O2 y miden la altura de espuma en milímetros a los 60 segundos.\n3. Registran resultados en una tabla comparativa, elaboran un gráfico y contrastan con el concepto de desnaturalización enzimática.',
          minutes: 60,
        },
        {
          id: 'cy-3',
          phase: 'Cierre',
          pedagogicalProcess: 'Comunicación científica y metacognición',
          activities:
            'Los equipos comparten si validaron o refutaron su hipótesis y señalan posibles fuentes de error experimental. Cierre metacognitivo y limpieza de mesas.',
          minutes: 15,
        },
      ],
      evaluationCriteria: [
        {
          id: 'cyc-1',
          criterion: 'Plantea una hipótesis coherente relacionando las variables independiente y dependiente.',
          evidence: 'Ficha de indagación',
          instrument: 'Rúbrica de evaluación analítica',
        },
        {
          id: 'cyc-2',
          criterion: 'Registra mediciones precisas en tablas y las representa en un gráfico pertinente.',
          evidence: 'Tabla y gráfico de resultados',
          instrument: 'Rúbrica de evaluación analítica',
        },
        {
          id: 'cyc-3',
          criterion: 'Sustenta sus conclusiones usando conocimientos científicos sobre desnaturalización.',
          evidence: 'Conclusiones del informe',
          instrument: 'Rúbrica de evaluación analítica',
        },
      ],
      includeCnebScale: true,
      includeSignatureBlock: true,
      includeHorseEmblem: true,
      teacherReflection:
        'Evaluar si el control de variables intervinientes (tamaño del cubo de papa) fue comprendido por todos los equipos.',
    },
  },
  {
    id: 'ejemplo-ccss-1ro',
    title: 'Fuentes históricas sobre el Tahuantinsuyo',
    areaName: 'Ciencias Sociales',
    grade: '1° Secundaria',
    formatId: 'express-45',
    summary: 'Sesión express de 45 minutos para análisis crítico de fuentes primarias.',
    plan: {
      formatId: 'express-45',
      institutionName: 'I.E. Inca Garcilaso de la Vega',
      ugel: 'UGEL Cusco',
      teacherName: 'Prof. Rosa Huamán Quispe',
      areaId: 'ccss',
      grade: '1° Secundaria',
      section: 'A',
      cycle: 'Ciclo VI',
      date: '2026-07-08',
      unitNumber: 'Unidad 04',
      unitTitle: 'Valoramos el legado organizativo de las civilizaciones andinas',
      sessionNumber: 'Sesión 01',
      sessionTitle: 'Analizamos fuentes históricas sobre la reciprocidad en el Tahuantinsuyo',
      durationMinutes: 45,
      competencyId: 'ccss-historia',
      selectedCapacityIds: ['ccss-hi-1', 'ccss-hi-3'],
      learningPurpose:
        'Clasificar fuentes primarias y secundarias sobre el ayni y la minka para explicar cómo la reciprocidad organizaba el trabajo en el Tahuantinsuyo.',
      desempenoPrecisado:
        'Utiliza fuentes históricas diversas (crónicas e ilustraciones de Guamán Poma) para obtener información sobre las formas de trabajo comunitario incaico y explica su vigencia en la actualidad.',
      evidenceOfLearning:
        'Cuadro de análisis de fuentes históricas completado y respuesta argumentada breve.',
      evaluationInstrument: 'Lista de cotejo',
      transversalCompetencies: [
        {
          competencyId: 'trans-autonomia',
          capacityIds: ['aut-1'],
          application: 'Identifica qué información requiere extraer de cada fuente para cumplir el reto.',
        },
      ],
      transversalApproaches: [
        {
          approachId: 'enfoque-intercultural',
          value: 'Respeto a la identidad cultural',
          observableAction:
            'Valora los saberes ancestrales de cooperación andina y los relaciona con prácticas comunitarias actuales.',
        },
      ],
      beforeSession: 'Fotocopiar la ficha con dos fragmentos cortos (crónica de Guamán Poma y texto historiográfico actual).',
      resourcesAndMaterials: 'Ficha de lectura con imágenes de Guamán Poma, cuaderno, plumones y pizarra.',
      didacticSequence: [
        {
          id: 'cs-1',
          phase: 'Inicio',
          pedagogicalProcess: 'Activación y propósito',
          activities:
            'Se muestra una ilustración de Guamán Poma sobre labores agrícolas en comunidad. Pregunta disparadora: ¿Cómo sabemos hoy cómo trabajaban los incas hace más de 500 años? Comunicación del propósito.',
          minutes: 10,
        },
        {
          id: 'cs-2',
          phase: 'Desarrollo',
          pedagogicalProcess: 'Análisis de fuentes y sistematización',
          activities:
            'En pares leen las dos fuentes, identifican autor, época y tipo de fuente (primaria o secundaria), y completan el cuadro comparativo explicando en qué consistían el ayni y la minka.',
          minutes: 25,
        },
        {
          id: 'cs-3',
          phase: 'Cierre',
          pedagogicalProcess: 'Síntesis y metacognición',
          activities:
            'Puesta en común rápida de dos ejemplos actuales de solidaridad comunitaria y cierre con pregunta de salida.',
          minutes: 10,
        },
      ],
      evaluationCriteria: [
        {
          id: 'csc-1',
          criterion: 'Distingue con precisión entre fuente primaria y secundaria señalando autor y época.',
          evidence: 'Cuadro de análisis de fuentes',
          instrument: 'Lista de cotejo',
        },
        {
          id: 'csc-2',
          criterion: 'Explica con sus propias palabras la importancia de la reciprocidad andina.',
          evidence: 'Respuesta breve en cuaderno',
          instrument: 'Lista de cotejo',
        },
      ],
      includeCnebScale: false,
      includeSignatureBlock: true,
      includeHorseEmblem: true,
      teacherReflection: 'Revisar la comprensión de vocabulario histórico en los estudiantes de 1° grado.',
    },
  },
  {
    id: 'ejemplo-dpcc-5to',
    title: 'Deliberamos sobre asuntos públicos en nuestra comunidad',
    areaName: 'Desarrollo Personal, Ciudadanía y Cívica',
    grade: '5° Secundaria',
    formatId: 'evaluacion-formativa',
    summary: 'Sesión de evaluación formativa con debate público y escala CNEB.',
    plan: {
      formatId: 'evaluacion-formativa',
      institutionName: 'I.E. Nuestra Señora de Guadalupe',
      ugel: 'UGEL 03 - Lima',
      teacherName: 'Prof. Elena Salazar Torres',
      areaId: 'dpcc',
      grade: '5° Secundaria',
      section: 'D',
      cycle: 'Ciclo VII',
      date: '2026-08-20',
      unitNumber: 'Unidad 05',
      unitTitle: 'Ejercemos una ciudadanía activa frente a los desafíos de nuestra localidad',
      sessionNumber: 'Sesión 06',
      sessionTitle: 'Sustentamos propuestas ciudadanas en una mesa de deliberación',
      durationMinutes: 90,
      competencyId: 'dpcc-convive',
      selectedCapacityIds: ['dpcc-co-3', 'dpcc-co-4', 'dpcc-co-5'],
      learningPurpose:
        'Deliberar democráticamente sobre un asunto público local (seguridad vial escolar o gestión de residuos), sustentando propuestas viables basadas en derechos y deberes ciudadanos.',
      desempenoPrecisado:
        'Delibera sobre asuntos públicos que afectan los derechos de la comunidad escolar sustentando su posición en argumentos razonados, normas vigentes y principios democráticos, y arriba a consensos respetuosos.',
      evidenceOfLearning:
        'Participación en mesa de deliberación y acta de propuestas ciudadanas consensuadas.',
      evaluationInstrument: 'Escala de valoración (AD, A, B, C)',
      transversalCompetencies: [
        {
          competencyId: 'trans-autonomia',
          capacityIds: ['aut-3'],
          application: 'Evalúa la solidez de sus argumentos a partir de la retroalimentación del docente y sus pares.',
        },
      ],
      transversalApproaches: [
        {
          approachId: 'enfoque-derechos',
          value: 'Conciencia de derechos',
          observableAction:
            'Sustenta sus propuestas reconociendo a todas las personas como sujetos de derechos y deberes.',
        },
      ],
      beforeSession:
        'Disponer el aula en semicírculo para la mesa de deliberación y entregar a cada equipo la escala de valoración.',
      resourcesAndMaterials:
        'Fichas de propuestas ciudadanas, Constitución Política (artículos seleccionados), cronómetro, escala de valoración impresa.',
      didacticSequence: [
        {
          id: 'dp-1',
          phase: 'Inicio',
          pedagogicalProcess: 'Socialización de criterios y reglas de deliberación',
          activities:
            'Se repasan las normas de respeto, escucha activa y turnos de palabra. El docente revisa los criterios de la escala de valoración (AD, A, B, C) con toda la clase.',
          minutes: 15,
        },
        {
          id: 'dp-2',
          phase: 'Desarrollo',
          pedagogicalProcess: 'Mesa de deliberación y retroalimentación formativa',
          activities:
            'Cada equipo expone su diagnóstico y propuesta de acción ciudadana (5 min) y responde preguntas de sus compañeros. Al finalizar cada bloque, el docente ofrece retroalimentación descriptiva valorando el sustento ético y legal de las posturas y promoviendo acuerdos consensuados.',
          minutes: 60,
        },
        {
          id: 'dp-3',
          phase: 'Cierre',
          pedagogicalProcess: 'Consenso final y autoevaluación',
          activities:
            'Se lee el acta final con las tres propuestas priorizadas por el aula y cada estudiante completa su ficha de autoevaluación ciudadana.',
          minutes: 15,
        },
      ],
      evaluationCriteria: [
        {
          id: 'dpc-1',
          criterion: 'Sustenta su postura sobre el asunto público con evidencias y marco de derechos.',
          evidence: 'Intervención en mesa de deliberación',
          instrument: 'Escala de valoración (AD, A, B, C)',
        },
        {
          id: 'dpc-2',
          criterion: 'Escucha activamente y responde a posturas opuestas sin descalificaciones.',
          evidence: 'Observación directa en debate',
          instrument: 'Escala de valoración (AD, A, B, C)',
        },
        {
          id: 'dpc-3',
          criterion: 'Formula propuestas viables orientadas al bien común escolar o local.',
          evidence: 'Acta de propuestas consensuadas',
          instrument: 'Escala de valoración (AD, A, B, C)',
        },
      ],
      includeCnebScale: true,
      includeSignatureBlock: true,
      includeHorseEmblem: true,
      teacherReflection:
        'Registrar el nivel de autonomía alcanzado en la argumentación oral y los acuerdos logrados.',
    },
  },
];
