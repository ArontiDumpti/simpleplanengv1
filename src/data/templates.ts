import type {
  EnglishCompetencyId,
  FormatDefinition,
  FormatTemplateId,
  GradeLevel,
  LessonPlan,
  PresetExample,
} from '../types/lessonPlan';
import {
  ENFOQUES_TRANSVERSALES,
  findEnglishCompetency,
  getCycleForGrade,
} from './cnebSecundaria';

export const FORMAT_TEMPLATES: FormatDefinition[] = [
  {
    id: 'ppp-speaking',
    name: 'Sesión Oral / Role-Play (Metodología PPP)',
    shortLabel: 'Speaking PPP · 90 min',
    defaultCompetencyId: 'ing-oral',
    durationMinutes: 90,
    idealFor: 'Diálogos, role-plays y producción oral comunicativa',
    description:
      'Formato exacto del modelo institucional: Inicio (15 min), Proceso con Presentation & Practice (45 min) y Cierre con Production Role-Play + Metacognición (30 min), incluyendo Rúbrica.',
    highlights: [
      'Inicio: Actividad previa, motivación, saberes, conflicto y propósito',
      'Proceso: Presentation (15 min) + Practice (30 min)',
      'Cierre: Production Role-Play (25 min) + Metacognición (5 min)',
      'Incluye Bibliografía, Anexos y Rúbrica AD/A/B/C',
    ],
    defaultInicio: {
      minutes: 15,
      actividadPrevia:
        '- El docente saluda, da la bienvenida y pregunta "How are you today?".\n- Se realiza una dinámica corta de calentamiento (warm-up) en inglés.\n- Se recuerdan las normas de convivencia del aula.\n- El docente toma asistencia indicando que respondan "Here!" o "Present!".',
      motivacion:
        '- El docente presenta un video breve o situación real con imágenes sobre la temática del día para activar el interés comunicativo.',
      conocimientoPrevio:
        '- Mediante preguntas abiertas y lluvia de ideas en pizarra, los estudiantes mencionan palabras o frases en inglés que ya conocen relacionadas al tema.',
      conflictoCognitivo:
        '- How do we express this situation naturally in English?\n- What expressions do we need to ask and answer politely?',
      proposito:
        '- Los estudiantes emplean vocabulario clave y estructuras gramaticales pertinentes para interactuar en un diálogo breve (role-play) en inglés.',
    },
    defaultProceso: {
      minutes: 45,
      adquisicionConocimientos:
        '- El docente presenta el tema, el propósito y los criterios de evaluación.\n- Presenta el vocabulario clave con flashcards/diapositivas y modela la pronunciación y entonación (drilling).\n- Gramática en contexto: El docente ejemplifica la estructura en situaciones reales y explica su uso comunicativo.',
      aplicacionAprendizaje:
        '- Actividad A (Práctica guiada - 10 min): Juego en pizarra por equipos relacionando expresiones y respuestas correctas.\n- Actividad B (Hoja de trabajo / Libro - 15 min): Los estudiantes completan los ejercicios del libro y verifican respuestas en parejas.\n- El docente explica los criterios de la rúbrica para la actividad de producción (5 min).',
    },
    defaultCierre: {
      minutes: 30,
      evaluacionProduccion:
        '- Planificación (5 min): Las parejas organizan su diálogo asignando roles (Estudiante A y Estudiante B).\n- Dinámica de Parejas (15 min): Los estudiantes practican e intercambian roles usando las expresiones trabajadas.\n- Monitoreo constante: El docente circula por el aula brindando retroalimentación de pronunciación y vocabulario.\n- Plenaria (5 min): Parejas voluntarias presentan su dramatización frente a la clase.',
      metacognicion:
        '- What new words or expressions did we learn in English today?\n- What was the easiest and the hardest part of the role-play?\n- How can you use these expressions in real life?',
    },
  },
  {
    id: 'reading-comprehension',
    name: 'Sesión de Reading Comprehension (Pre / While / Post)',
    shortLabel: 'Reading · 90 min',
    defaultCompetencyId: 'ing-lee',
    durationMinutes: 90,
    idealFor: 'Lectura de artículos, correos, infografías y textos en inglés',
    description:
      'Alineado a la competencia "Lee diversos tipos de textos escritos en inglés" con estrategias de skimming, scanning, inferencia lexical y reflexión crítica.',
    highlights: [
      'Pre-Reading: Predicción visual y vocabulario clave',
      'While-Reading: Skimming (idea global) y Scanning (detalles)',
      'Post-Reading: Inferencia, opinión personal y transferencia',
      'Rúbrica adaptada a comprensión lectora en inglés',
    ],
    defaultInicio: {
      minutes: 15,
      actividadPrevia:
        '- El docente saluda en inglés, toma asistencia ("Present!") y recuerda los acuerdos de convivencia del aula.',
      motivacion:
        '- El docente muestra el título y las imágenes del texto en el proyector/libro y pide a los estudiantes predecir de qué tratará la lectura.',
      conocimientoPrevio:
        '- Los estudiantes comparten en inglés palabras clave que asocian con las imágenes y el tema central.',
      conflictoCognitivo:
        '- Do we need to translate every single word to understand an English text?\n- Which reading strategies help us find specific information quickly?',
      proposito:
        '- Los estudiantes leen y comprenden un texto en inglés identificando información explícita e implícita mediante estrategias de skimming y scanning.',
    },
    defaultProceso: {
      minutes: 45,
      adquisicionConocimientos:
        '- Pre-Reading (15 min): El docente pre-enseña 6 a 8 palabras clave del texto mediante definiciones en inglés e imágenes (vocabulary matching). Se aclara el propósito lector y los criterios de evaluación.',
      aplicacionAprendizaje:
        '- While-Reading / Skimming (10 min): Primera lectura rápida para identificar la idea principal y validar sus predicciones iniciales.\n- While-Reading / Scanning (20 min): Segunda lectura detallada para completar actividades de Verdadero/Falso, preguntas de comprensión y cuadro de información específica del libro.',
    },
    defaultCierre: {
      minutes: 30,
      evaluacionProduccion:
        '- Post-Reading (20 min): En parejas contrastan sus respuestas, infieren el significado de expresiones por contexto y redactan una opinión breve en inglés sobre el contenido del texto.\n- Socialización (5 min): Revisión grupal con retroalimentación del docente.',
      metacognicion:
        '- Which strategy helped you understand the text better: skimming or scanning?\n- What new vocabulary did you infer from the context?',
    },
  },
  {
    id: 'writing-workshop',
    name: 'Taller de Writing (Planning, Drafting & Editing)',
    shortLabel: 'Writing · 90 min',
    defaultCompetencyId: 'ing-escribe',
    durationMinutes: 90,
    idealFor: 'Párrafos, correos, posts, reseñas y ensayos breves en inglés',
    description:
      'Diseñado para la competencia "Escribe diversos tipos de textos en inglés", guiando el análisis de texto modelo, planificación, redacción y coevaluación.',
    highlights: [
      'Análisis de texto modelo y conectores (linkers)',
      'Planificación estructurada de párrafos',
      'Redacción de borrador y revisión entre pares (Peer Review)',
      'Rúbrica específica de escritura en inglés',
    ],
    defaultInicio: {
      minutes: 15,
      actividadPrevia:
        '- Saludo en inglés, control de asistencia y recordatorio de los acuerdos de trabajo individual y cooperativo.',
      motivacion:
        '- El docente muestra dos textos cortos en inglés (uno desordenado y otro bien estructurado con conectores) y pregunta cuál se entiende mejor.',
      conocimientoPrevio:
        '- Lluvia de ideas sobre conectores básicos en inglés (and, but, because, however, first, finally) y partes de un texto.',
      conflictoCognitivo:
        '- How can we organize our ideas clearly in English so our reader understands our message?',
      proposito:
        '- Los estudiantes planifican, redactan y revisan un texto escrito en inglés utilizando vocabulario pertinente, conectores adecuados y correcta puntuación.',
    },
    defaultProceso: {
      minutes: 45,
      adquisicionConocimientos:
        '- Model Text Analysis (15 min): Lectura guiada de un modelo en el libro identificando estructura (Introduction, Body, Conclusion), conectores clave y tiempo verbal predominante.',
      aplicacionAprendizaje:
        '- Planning / Brainstorming (10 min): Los estudiantes completan un organizador gráfico con sus ideas principales en inglés.\n- Drafting (20 min): Redactan su primer borrador siguiendo la estructura modelo con acompañamiento individual del docente.',
    },
    defaultCierre: {
      minutes: 30,
      evaluacionProduccion:
        '- Peer Editing (10 min): Intercambian borradores en parejas aplicando un checklist (ortografía, conectores, gramática).\n- Final Version (15 min): Escriben la versión final mejorada de su texto para su evaluación con rúbrica.',
      metacognicion:
        '- What connectors did you use to link your ideas?\n- What mistakes did you correct during the editing stage?',
    },
  },
  {
    id: 'grammar-context',
    name: 'Grammar & Vocabulary in Context (Inductivo)',
    shortLabel: 'Grammar · 90 min',
    defaultCompetencyId: 'ing-oral',
    durationMinutes: 90,
    idealFor: 'Tiempos verbales, modales, condicionales y vocabulario temático',
    description:
      'Enfoque comunicativo inductivo donde los estudiantes descubren la regla gramatical en contexto antes de aplicarla en ejercicios y conversación.',
    highlights: [
      'Descubrimiento guiado de la regla en contexto real',
      'Ejercicios controlados y semicontrolados del libro',
      'Transferencia oral o escrita personalizada',
      'Rúbrica comunicativa lista para imprimir',
    ],
    defaultInicio: {
      minutes: 15,
      actividadPrevia:
        '- Saludo cordial en inglés, warm-up verbal rápido y registro de asistencia.',
      motivacion:
        '- Presentación de un diálogo breve o historieta con ejemplos resaltados de la estructura gramatical meta.',
      conocimientoPrevio:
        '- Los estudiantes identifican verbos y vocabulario conocido dentro de las oraciones presentadas.',
      conflictoCognitivo:
        '- Why does the verb or auxiliary change in these sentences? When do we use each form?',
      proposito:
        '- Los estudiantes deducen y aplican correctamente la estructura gramatical y el vocabulario de la unidad en contextos comunicativos reales.',
    },
    defaultProceso: {
      minutes: 45,
      adquisicionConocimientos:
        '- Discovery & Form (15 min): El docente guía la deducción de la forma afirmativa, negativa e interrogativa en la pizarra usando código de colores y preguntas de verificación (CCQs).',
      aplicacionAprendizaje:
        '- Controlled Practice (15 min): Resolución de ejercicios de completar y transformar oraciones en el libro.\n- Semi-Controlled Practice (15 min): Creación de oraciones personalizadas sobre su propia vida y verificación en pares.',
    },
    defaultCierre: {
      minutes: 30,
      evaluacionProduccion:
        '- Communicative Task (25 min): Dinámica "Find someone who..." o entrevista rápida en parejas empleando la estructura estudiada y reporte oral ante la clase.',
      metacognicion:
        '- When do we use this grammar structure?\n- Can you create one original sentence using what we learned today?',
    },
  },
  {
    id: 'express-45',
    name: 'Sesión Express de Inglés (1 Hora Pedagógica)',
    shortLabel: 'Express · 45 min',
    defaultCompetencyId: 'ing-oral',
    durationMinutes: 45,
    idealFor: 'Bloques de 45 minutos, refuerzo o repaso de unidad',
    description:
      'Versión compacta del mismo modelo institucional ajustada a 45 minutos (Inicio 10 min, Proceso 20 min, Cierre 15 min) para planificar rápido.',
    highlights: [
      'Inicio ágil (10 min)',
      'Proceso focalizado (20 min)',
      'Cierre comunicativo y metacognición (15 min)',
      'Mismo formato oficial y Rúbrica lista',
    ],
    defaultInicio: {
      minutes: 10,
      actividadPrevia:
        '- Saludo en inglés, asistencia rápida ("Present!") y normas de clase.',
      motivacion:
        '- Pregunta o imagen disparadora en pizarra vinculada al tema.',
      conocimientoPrevio:
        '- Activación rápida de 5 palabras clave en inglés.',
      conflictoCognitivo:
        '- How do we say and use this expression correctly in English?',
      proposito:
        '- Los estudiantes practican y consolidan el vocabulario y expresión comunicativa clave de la lección en una actividad breve.',
    },
    defaultProceso: {
      minutes: 20,
      adquisicionConocimientos:
        '- Presentación concisa del vocabulario y estructura clave con modelado de pronunciación (8 min).',
      aplicacionAprendizaje:
        '- Resolución guiada de la actividad principal del libro y revisión inmediata en pares (12 min).',
    },
    defaultCierre: {
      minutes: 15,
      evaluacionProduccion:
        '- Mini-intercambio oral en parejas (10 min) con monitoreo directo del docente.',
      metacognicion:
        '- Exit ticket oral: cada estudiante dice una frase usando lo aprendido hoy (5 min).',
    },
  },
];

export function findFormatById(formatId: FormatTemplateId): FormatDefinition {
  return FORMAT_TEMPLATES.find((f) => f.id === formatId) ?? FORMAT_TEMPLATES[0];
}

export function createBlankEnglishPlan(
  formatId: FormatTemplateId = 'ppp-speaking',
  competencyId?: EnglishCompetencyId,
  grade: GradeLevel = '2° Secundaria'
): LessonPlan {
  const format = findFormatById(formatId);
  const compId = competencyId ?? format.defaultCompetencyId;
  const comp = findEnglishCompetency(compId);
  const cycle = getCycleForGrade(grade);
  const defaultApproach = ENFOQUES_TRANSVERSALES[0];

  const now = new Date();
  const dateFormatted = `${now.getDate()} / ${now.getMonth() + 1}`;

  return {
    id: `plan-${Date.now()}`,
    updatedAt: now.toISOString(),
    formatId,
    sessionNumber: '01',
    sessionTitle: '',
    bookPages: 'Pag. Del Libro ',
    grade,
    section: 'A',
    cycle,
    teacherName: '',
    date: dateFormatted,
    schoolYear: String(now.getFullYear()),
    unitNumber: 'I',
    competencyId: comp.id,
    standardText: comp.standards[cycle],
    selectedCapacityIds: comp.capacities.slice(0, 2).map((c) => c.id),
    desempenos: '',
    criteriosEvaluacion: '',
    evidence: '',
    instrument: 'Rúbrica',
    intercurricularCompetency: 'Gestiona su aprendizaje de manera autónoma.',
    transversalApproachId: defaultApproach.id,
    transversalValues: defaultApproach.values[0],
    transversalObservable: defaultApproach.defaultObservable,
    inicio: { ...format.defaultInicio },
    proceso: { ...format.defaultProceso },
    cierre: { ...format.defaultCierre },
    directorName: '',
    subDirectorName: '',
    bibliography:
      'DISEÑO CURRICULAR NACIONAL DE EDUCACIÓN BÁSICA REGULAR. Ministerio de Educación. Lima, 2016',
    anexos: [
      'Páginas del libro',
      'Instrumento de evaluación: Rúbrica',
      '-',
      '-',
    ],
    bookPageImages: [],
    includeRubric: true,
    rubricDescriptors: { ...comp.defaultRubric },
    studentsText: '',
    includeHorseEmblem: true,
    headerSchoolName: 'I.E.P. Secundaria',
    headerSubtitle: 'Área de Inglés · Nivel Secundaria',
    headerIconMode: 'horse',
    headerCustomIconDataUrl: null,
    headerIconPosition: 'right',
    headerRuleColor: '#E69F5C',
  };
}

export const PRESET_EXAMPLES: PresetExample[] = [
  {
    id: 'ejemplo-help-doctor-2do',
    title: '“Help doctor” — Illnesses & Should / Shouldn’t',
    grade: '2° Secundaria',
    competencyLabel: 'Se comunica oralmente',
    formatId: 'ppp-speaking',
    summary:
      'Basado en tu modelo oficial: Role-play Doctor/Paciente usando illnesses y modal should/shouldn’t con Rúbrica completa.',
    plan: {
      formatId: 'ppp-speaking',
      sessionNumber: '08',
      sessionTitle: '“Help doctor”',
      bookPages: 'Pag. Del Libro 48 - 49',
      grade: '2° Secundaria',
      section: 'Única',
      cycle: 'Ciclo VI',
      teacherName: 'Segura Venturo Williams Aaron',
      date: '14 / 7',
      schoolYear: '2026',
      unitNumber: 'IV',
      competencyId: 'ing-oral',
      standardText: findEnglishCompetency('ing-oral').standards['Ciclo VI'],
      selectedCapacityIds: ['ing-or-3', 'ing-or-5'],
      desempenos:
        'Organiza sus ideas para expresar problemas de salud (illnesses) y dar consejos médicos, utilizando vocabulario pertinente y el verbo modal apropiado (should / shouldn\'t).\n\nParticipa en un intercambio oral (role-play en parejas), asumiendo el rol de paciente o doctor, expresando dolencias ("I have a...") y respondiendo con recomendaciones de salud claras.',
      criteriosEvaluacion:
        'Organiza sus ideas de forma comprensible para expresar correctamente un síntoma y formular un consejo médico adecuado a la situación.\n\nInteractúa con su compañero formulando dolencias y dando consejos utilizando correctamente should (para acciones positivas) y shouldn\'t (para acciones negativas) con una pronunciación inteligible.\n\nParticipa activamente asumiendo su rol (doctor/paciente), usando lenguaje corporal y respetando los acuerdos de convivencia durante el trabajo en parejas.',
      evidence:
        'Participación en un diálogo oral (Role-play) asumiendo los roles de paciente y doctor, donde expresan problemas de salud y brindan consejos utilizando should y shouldn\'t.',
      instrument: 'Rúbrica',
      intercurricularCompetency: 'Gestiona su aprendizaje de manera autónoma.',
      transversalApproachId: 'enfoque-bien-comun',
      transversalValues: 'Empatía y Solidaridad',
      transversalObservable:
        'Los estudiantes demuestran preocupación, cuidado y empatía al escuchar los problemas de salud de su compañero (en el rol de "paciente") y al brindarle consejos positivos para su bienestar.',
      inicio: {
        minutes: 15,
        actividadPrevia:
          '- El docente saluda, da la bienvenida y pregunta “How are you today?”, fomentando respuestas en inglés.\n- El docente realiza una dinámica corta de calentamiento y recuerda las normas de convivencia del aula.\n- El docente toma asistencia indicando a los estudiantes que levanten la mano y respondan “Here!” o “Present!”.',
        motivacion:
          '- El docente presenta un video breve o diálogo animado (“At the Doctor’s Office”) para que los estudiantes observen a personajes describiendo síntomas y recibiendo recomendaciones.',
        conocimientoPrevio:
          '- El docente realiza mímica de dolores básicos (dolor de cabeza, tos, dolor de estómago) y pide a los estudiantes que mencionen las palabras que conozcan en inglés para activar saberes previos.',
        conflictoCognitivo:
          '- How do we say “Me duele la cabeza” in English?\n- If a friend is sick, how do we say “Deberías descansar” o “No deberías tomar bebidas frías”?',
        proposito:
          '- Los estudiantes identifican vocabulario sobre problemas de salud (illnesses) y utilizan los verbos modales “Should” y “Shouldn’t” para dar y recibir consejos médicos en un juego de roles.',
      },
      proceso: {
        minutes: 45,
        adquisicionConocimientos:
          '- El docente presenta el tema (“Help doctor”), el propósito y los criterios de evaluación.\n- Presenta el vocabulario de salud con flashcards (headache, stomachache, toothache, backache, sore throat, fever, cough) y practican pronunciación.\n- Gramática en contexto: El docente dramatiza estar enfermo (“Oh, I have a fever.”) y escribe dos columnas en pizarra: recomendación positiva (You should rest) y negativa (You shouldn\'t drink cold beverages).\n- Explica el uso de should y shouldn\'t seguido del verbo en forma base.',
        aplicacionAprendizaje:
          '- Actividad A (Juego de pizarra - 10 min): “The Good Doctor”. En dos equipos relacionan tarjetas de dolencias con el consejo correcto usando should o shouldn\'t.\n- Actividades B y C del libro (15 min): Completan las páginas 48 y 49 uniendo enfermedades y escribiendo dos recomendaciones para cada problema de salud.\n- El docente explica cómo serán evaluados con la rúbrica en la actividad de cierre (5 min).',
      },
      cierre: {
        minutes: 30,
        evaluacionProduccion:
          '- Planificación (5 min): El docente entrega tarjetas de roles a las parejas (Estudiante A: paciente, Estudiante B: doctor).\n- Dinámica de Parejas - "At the Clinic" (15 min): Practican su diálogo: “Doctor, I have a [illness]. What should I do?” — “You should [good advice] and you shouldn\'t [bad action].” Luego intercambian roles.\n- Monitoreo constante: El docente recorre el aula, escucha las interacciones y asiste con la pronunciación.\n- Plenaria (5 min): 2 o 3 parejas voluntarias presentan su dramatización frente a la clase.',
        metacognicion:
          '- What health problems did we learn to say in English today?\n- Why do we use "should" and "shouldn\'t"?\n- If a friend has a sore throat, what advice can you give them in English?',
      },
      directorName: 'Miss Yessica',
      subDirectorName: 'Miss Yessica',
      bibliography:
        'DISEÑO CURRICULAR NACIONAL DE EDUCACIÓN BÁSICA REGULAR. Ministerio de Educación. Lima, 2016',
      anexos: [
        'Páginas del libro (48 - 49)',
        'Instrumento de evaluación: Rúbrica',
        '-',
        '-',
      ],
      bookPageImages: [],
      includeRubric: true,
      rubricDescriptors: {
        ...findEnglishCompetency('ing-oral').defaultRubric,
      },
      studentsText:
        'CASTILLO POLO, Luis Kevin\nCERNAQUE SANTAMARIA, Adriel Dennis\nDAMACEN MARTINEZ, Matias Sebastian\nENRIQUEZ GARCIA, Thiago Eduardo\nGALVEZ ALVA, Jorge Alexander\nLOPEZ JUAREZ, Aldair Esau\nPONCE MENDOZA, Emily Celeste\nPONTE SAENZ, Lucy Natzumy',
      includeHorseEmblem: true,
      headerSchoolName: 'I.E.P. Secundaria',
      headerSubtitle: 'Área de Inglés · Nivel Secundaria',
      headerIconMode: 'horse',
      headerCustomIconDataUrl: null,
      headerIconPosition: 'right',
      headerRuleColor: '#E69F5C',
    },
  },
  {
    id: 'ejemplo-reading-3ro',
    title: '“Digital Balance for Teens” — Reading Comprehension',
    grade: '3° Secundaria',
    competencyLabel: 'Lee diversos tipos de textos',
    formatId: 'reading-comprehension',
    summary:
      'Sesión Ciclo VII de comprensión lectora sobre uso saludable de redes sociales con skimming y scanning.',
    plan: {
      formatId: 'reading-comprehension',
      sessionNumber: '04',
      sessionTitle: '“Digital Balance for Teens”',
      bookPages: 'Pag. Del Libro 32 - 33',
      grade: '3° Secundaria',
      section: 'A',
      cycle: 'Ciclo VII',
      teacherName: 'Prof. Valeria Ramos',
      date: '18 / 5',
      schoolYear: '2026',
      unitNumber: 'II',
      competencyId: 'ing-lee',
      standardText: findEnglishCompetency('ing-lee').standards['Ciclo VII'],
      selectedCapacityIds: ['ing-le-1', 'ing-le-2', 'ing-le-3'],
      desempenos:
        'Identifica información explícita, relevante y complementaria en un artículo en inglés sobre hábitos digitales en adolescentes.\n\nDeduce el significado de palabras y expresiones en contexto y opina sobre el impacto del tiempo frente a pantallas justificando sus ideas.',
      criteriosEvaluacion:
        'Localiza datos específicos en el texto mediante la técnica de scanning.\n\nInfiere la idea principal y el significado de vocabulario tecnológico por contexto.\n\nExpresa una postura personal fundamentada en inglés sobre el equilibrio digital.',
      evidence:
        'Ficha de comprensión lectora resuelta y párrafo breve de opinión crítica sobre hábitos digitales.',
      instrument: 'Rúbrica',
      intercurricularCompetency:
        'Se desenvuelve en entornos virtuales generados por las TIC.',
      transversalApproachId: 'enfoque-excelencia',
      transversalValues: 'Superación personal',
      transversalObservable:
        'Los estudiantes reflexionan sobre sus propios hábitos de estudio y uso responsable del celular para mejorar su desempeño académico.',
      inicio: {
        minutes: 15,
        actividadPrevia:
          '- Saludo en inglés, control de asistencia ("Present!") y repaso de acuerdos de convivencia.',
        motivacion:
          '- El docente muestra una infografía con el promedio diario de horas frente a pantallas en adolescentes y pregunta: "How many hours a day do you spend on your phone?"',
        conocimientoPrevio:
          '- Lluvia de ideas en inglés sobre actividades online y offline (scrolling, streaming, studying, sleeping, exercising).',
        conflictoCognitivo:
          '- How can we identify the main idea of an English article in less than two minutes?\n- Is technology helping or distracting teenagers today?',
        proposito:
          '- Los estudiantes comprenden un artículo en inglés sobre equilibrio digital identificando ideas principales, detalles específicos e infiriendo vocabulario en contexto.',
      },
      proceso: {
        minutes: 45,
        adquisicionConocimientos:
          '- Pre-Reading (15 min): Presentación de 6 términos clave del artículo (screen time, notification, focus, addiction, mindful, unplug) mediante asociación con definiciones en inglés.',
        aplicacionAprendizaje:
          '- Skimming (10 min): Lectura rápida del artículo de la pág. 32 para elegir el mejor subtítulo para cada párrafo.\n- Scanning (20 min): Lectura detallada para resolver ítems de True/False/Not Given y responder 4 preguntas de inferencia en la pág. 33.',
      },
      cierre: {
        minutes: 30,
        evaluacionProduccion:
          '- Post-Reading (20 min): En parejas completan el cuadro "My Digital Habits" y redactan 3 consejos en inglés para mantener un equilibrio saludable.\n- Plenaria (5 min): Socialización de los mejores consejos y retroalimentación.',
        metacognicion:
          '- What reading strategy was most useful today?\n- Which new English words can you remember without looking at the book?',
      },
      directorName: 'Dirección General',
      subDirectorName: 'Subdirección Académica',
      bibliography:
        'DISEÑO CURRICULAR NACIONAL DE EDUCACIÓN BÁSICA REGULAR. Ministerio de Educación. Lima, 2016',
      anexos: [
        'Páginas del libro (32 - 33)',
        'Instrumento de evaluación: Rúbrica de Reading',
        '-',
        '-',
      ],
      bookPageImages: [],
      includeRubric: true,
      rubricDescriptors: {
        ...findEnglishCompetency('ing-lee').defaultRubric,
      },
      studentsText: '',
      includeHorseEmblem: true,
      headerSchoolName: 'I.E.P. Secundaria',
      headerSubtitle: 'Área de Inglés · Nivel Secundaria',
      headerIconMode: 'horse',
      headerCustomIconDataUrl: null,
      headerIconPosition: 'right',
      headerRuleColor: '#E69F5C',
    },
  },
  {
    id: 'ejemplo-writing-5to',
    title: '“My Eco-Friendly Action Plan” — Opinion Paragraph',
    grade: '5° Secundaria',
    competencyLabel: 'Escribe diversos tipos de textos',
    formatId: 'writing-workshop',
    summary:
      'Taller Ciclo VII de redacción en inglés con conectores argumentativos, First Conditional y revisión entre pares.',
    plan: {
      formatId: 'writing-workshop',
      sessionNumber: '06',
      sessionTitle: '“My Eco-Friendly Action Plan”',
      bookPages: 'Pag. Del Libro 64 - 65',
      grade: '5° Secundaria',
      section: 'B',
      cycle: 'Ciclo VII',
      teacherName: 'Prof. Daniel Quispe',
      date: '22 / 8',
      schoolYear: '2026',
      unitNumber: 'V',
      competencyId: 'ing-escribe',
      standardText: findEnglishCompetency('ing-escribe').standards['Ciclo VII'],
      selectedCapacityIds: ['ing-es-1', 'ing-es-2', 'ing-es-3', 'ing-es-4'],
      desempenos:
        'Adecúa su texto argumentativo en inglés al propósito de proponer soluciones ambientales escolares.\n\nOrganiza sus ideas en introducción, desarrollo y conclusión empleando conectores causales y condicionales (if, because, therefore, however) con ortografía y puntuación pertinentes.',
      criteriosEvaluacion:
        'Adecúa el texto al propósito comunicativo y destinatario escolar.\n\nUsa correctamente First Conditional y conectores de causa y consecuencia.\n\nRevisa y corrige errores de ortografía y gramática en su versión final.',
      evidence:
        'Texto escrito en inglés (120–150 palabras) presentando un plan de acción eco-amigable para el colegio.',
      instrument: 'Rúbrica',
      intercurricularCompetency: 'Gestiona su aprendizaje de manera autónoma.',
      transversalApproachId: 'enfoque-ambiental',
      transversalValues: 'Solidaridad planetaria',
      transversalObservable:
        'Los estudiantes proponen acciones concretas y viables para reducir residuos plásticos y ahorrar energía en la institución educativa.',
      inicio: {
        minutes: 15,
        actividadPrevia:
          '- Saludo en inglés, control de asistencia y recordatorio de los acuerdos del taller de redacción.',
        motivacion:
          '- El docente muestra fotos de campañas ecológicas escolares alrededor del mundo y pregunta: "What happens if we reduce plastic in our school?"',
        conocimientoPrevio:
          '- Activación de conectores (First, In addition, However, Therefore) y estructuras con If + Present Simple, will + verb.',
        conflictoCognitivo:
          '- How do we structure a persuasive short text in English so our ideas sound clear and convincing?',
        proposito:
          '- Los estudiantes planifican, redactan y editan un texto breve en inglés proponiendo acciones eco-amigables con conectores pertinentes y First Conditional.',
      },
      proceso: {
        minutes: 45,
        adquisicionConocimientos:
          '- Análisis de modelo (15 min): Revisión del texto ejemplo en la pág. 64 destacando topic sentence, supporting arguments, linkers y conclusión.',
        aplicacionAprendizaje:
          '- Planning (10 min): Llenado del organizador gráfico con 3 problemas ambientales del colegio y 3 propuestas en inglés.\n- Drafting (20 min): Redacción del primer borrador integrando al menos dos oraciones en First Conditional y tres conectores.',
      },
      cierre: {
        minutes: 30,
        evaluacionProduccion:
          '- Peer Review (10 min): Intercambio de borradores usando una lista rápida de verificación ortográfica y gramatical.\n- Final Draft (15 min): Redacción de la versión final limpia y entrega para evaluación con rúbrica.',
        metacognicion:
          '- Which connectors made your text more coherent?\n- What grammar mistake did you fix after peer review?',
      },
      directorName: 'Dirección General',
      subDirectorName: 'Subdirección Académica',
      bibliography:
        'DISEÑO CURRICULAR NACIONAL DE EDUCACIÓN BÁSICA REGULAR. Ministerio de Educación. Lima, 2016',
      anexos: [
        'Páginas del libro (64 - 65)',
        'Instrumento de evaluación: Rúbrica de Writing',
        '-',
        '-',
      ],
      bookPageImages: [],
      includeRubric: true,
      rubricDescriptors: {
        ...findEnglishCompetency('ing-escribe').defaultRubric,
      },
      studentsText: '',
      includeHorseEmblem: true,
      headerSchoolName: 'I.E.P. Secundaria',
      headerSubtitle: 'Área de Inglés · Nivel Secundaria',
      headerIconMode: 'horse',
      headerCustomIconDataUrl: null,
      headerIconPosition: 'right',
      headerRuleColor: '#E69F5C',
    },
  },
];
