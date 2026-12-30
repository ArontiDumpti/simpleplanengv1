import type {
  CycleLevel,
  EnglishCompetency,
  EnglishCompetencyId,
  GradeLevel,
  TransversalApproach,
} from '../types/lessonPlan';

export const GRADE_LEVELS: { grade: GradeLevel; cycle: CycleLevel }[] = [
  { grade: '1° Secundaria', cycle: 'Ciclo VI' },
  { grade: '2° Secundaria', cycle: 'Ciclo VI' },
  { grade: '3° Secundaria', cycle: 'Ciclo VII' },
  { grade: '4° Secundaria', cycle: 'Ciclo VII' },
  { grade: '5° Secundaria', cycle: 'Ciclo VII' },
];

export function getCycleForGrade(grade: GradeLevel): CycleLevel {
  return grade === '1° Secundaria' || grade === '2° Secundaria'
    ? 'Ciclo VI'
    : 'Ciclo VII';
}

export const ENGLISH_COMPETENCIES: EnglishCompetency[] = [
  {
    id: 'ing-oral',
    name: 'Se comunica oralmente en inglés como lengua extranjera.',
    shortLabel: 'Speaking / Oral',
    capacities: [
      { id: 'ing-or-1', name: 'Obtiene información de textos orales.' },
      { id: 'ing-or-2', name: 'Infiere e interpreta información de textos orales.' },
      {
        id: 'ing-or-3',
        name: 'Adecúa, organiza y desarrolla el texto en inglés de forma coherente y cohesionada.',
      },
      {
        id: 'ing-or-4',
        name: 'Utiliza recursos no verbales y paraverbales de forma estratégica.',
      },
      {
        id: 'ing-or-5',
        name: 'Interactúa estratégicamente en inglés con distintos interlocutores.',
      },
      {
        id: 'ing-or-6',
        name: 'Reflexiona y evalúa la forma, el contenido y el contexto del texto oral.',
      },
    ],
    standards: {
      'Ciclo VI':
        'Se comunica oralmente mediante diversos tipos de textos en inglés. Infiere el tema, propósito, hechos y conclusiones a partir de información explícita e interpreta la intención del interlocutor.\n\nSe expresa adecuando el texto a situaciones comunicativas cotidianas usando pronunciación y entonación adecuadas; organiza y desarrolla ideas en torno a un tema central haciendo uso de algunos conectores coordinados y subordinados incluyendo vocabulario cotidiano y construcciones gramaticales determinadas y pertinentes.\n\nUtiliza recursos no verbales y paraverbales para garantizar la pertinencia del mensaje. Reflexiona y evalúa sobre lo escuchado haciendo uso de sus conocimientos sobre el tema. En un intercambio, participa formulando y respondiendo preguntas sobre temas que le son conocidos o habituales y evalúa las respuestas escuchadas para dar sus aportes tomando en cuenta los puntos de vista de otros.',
      'Ciclo VII':
        'Se comunica oralmente mediante diversos tipos de textos en inglés. Infiere el tema, propósito, hechos y conclusiones a partir de información implícita y explícita e interpreta la intención del interlocutor.\n\nSe expresa adecuando el texto a situaciones comunicativas formales e informales usando pronunciación y entonación inteligible; organiza y desarrolla ideas en torno a un tema y las relaciona haciendo uso de algunos recursos cohesivos, vocabulario variado y construcciones gramaticales determinadas y pertinentes.\n\nUtiliza recursos no verbales y paraverbales para garantizar la pertinencia del mensaje. Reflexiona y evalúa sobre lo escuchado justificando su posición de acuerdo a sus conocimientos del tema y al contexto. En un intercambio, participa de forma activa y pertinente acerca de temas variados y evalúa las ideas de los otros para contraargumentar cuando se requiera.',
    },
    defaultRubric: {
      ad: 'Presenta e intercambia información oral completa con excelente coherencia y fluidez. Emplea el vocabulario y la estructura gramatical de la clase con pronunciación y entonación adecuada sin errores.',
      a: 'Presenta e intercambia información oral completa con coherencia y fluidez. Emplea el vocabulario de la clase con una pronunciación y entonación eficiente.',
      b: 'Presenta e intercambia información oral con coherencia limitada. Emplea el vocabulario de la clase con algunos errores de pronunciación y fluidez.',
      c: 'Presenta e intercambia información oral en situaciones comunicativas sin éxito. Tiene dificultades para hacer uso de la adecuada pronunciación y entonación.',
      attitudeCriterion: 'Participa activamente respetando los acuerdos de convivencia.',
    },
  },
  {
    id: 'ing-lee',
    name: 'Lee diversos tipos de textos escritos en inglés como lengua extranjera.',
    shortLabel: 'Reading / Lectura',
    capacities: [
      { id: 'ing-le-1', name: 'Obtiene información del texto escrito.' },
      { id: 'ing-le-2', name: 'Infiere e interpreta información del texto escrito.' },
      {
        id: 'ing-le-3',
        name: 'Reflexiona y evalúa la forma, el contenido y el contexto del texto escrito.',
      },
    ],
    standards: {
      'Ciclo VI':
        'Lee diversos tipos de texto en inglés que presentan estructuras simples y algunos elementos complejos con vocabulario cotidiano. Obtiene información e integra datos que están en distintas partes del texto.\n\nRealiza inferencias locales a partir de información explícita e implícita e interpreta el texto seleccionando información relevante y complementaria.\n\nReflexiona sobre aspectos variados del texto evaluando el uso del lenguaje y la intención de los recursos textuales más comunes a partir de su conocimiento y experiencia.',
      'Ciclo VII':
        'Lee diversos tipos de texto en inglés con algunas estructuras complejas y vocabulario variado y especializado. Integra información contrapuesta ubicada en distintas partes del texto.\n\nInterpreta el texto integrando la idea principal con información específica para construir su sentido global.\n\nReflexiona sobre las formas y contenidos del texto. Evalúa el uso del lenguaje y los recursos textuales así como el efecto del texto en el lector a partir de su conocimiento y del contexto sociocultural en el que fue escrito.',
    },
    defaultRubric: {
      ad: 'Identifica con precisión información explícita e implícita en el texto en inglés, infiere vocabulario por contexto y fundamenta su opinión crítica con claridad.',
      a: 'Identifica información relevante del texto en inglés, realiza inferencias pertinentes y responde adecuadamente a las preguntas de comprensión.',
      b: 'Identifica información literal básica en el texto en inglés, pero presenta dificultad para inferir significados o integrar ideas principales.',
      c: 'Presenta dificultades significativas para localizar información básica y comprender el sentido global del texto en inglés.',
      attitudeCriterion: 'Participa activamente respetando los acuerdos de convivencia.',
    },
  },
  {
    id: 'ing-escribe',
    name: 'Escribe diversos tipos de textos en inglés como lengua extranjera.',
    shortLabel: 'Writing / Escritura',
    capacities: [
      { id: 'ing-es-1', name: 'Adecúa el texto a la situación comunicativa.' },
      {
        id: 'ing-es-2',
        name: 'Organiza y desarrolla las ideas de forma coherente y cohesionada.',
      },
      {
        id: 'ing-es-3',
        name: 'Utiliza convenciones del lenguaje escrito de forma pertinente.',
      },
      {
        id: 'ing-es-4',
        name: 'Reflexiona y evalúa la forma, el contenido y el contexto del texto escrito.',
      },
    ],
    standards: {
      'Ciclo VI':
        'Escribe diversos tipos de textos de mediana extensión en inglés. Adecúa su texto al destinatario, propósito y registro a partir de su experiencia previa y fuentes de información básica.\n\nOrganiza y desarrolla sus ideas en torno a un tema central y las estructura en uno o dos párrafos. Relaciona sus ideas a través del uso de algunos recursos cohesivos (sinónimos, pronominalización y conectores aditivos, adversativos y temporales) con vocabulario cotidiano y construcciones gramaticales simples.\n\nUtiliza recursos ortográficos básicos que permiten claridad en sus textos. Reflexiona sobre el texto que escribe y evalúa los usos del lenguaje con la finalidad de mejorarlo.',
      'Ciclo VII':
        'Escribe diversos tipos de textos de amplia extensión de forma reflexiva en inglés. Adecúa su texto al destinatario, propósito y registro a partir de su experiencia previa y fuentes de información variada.\n\nOrganiza y desarrolla sus ideas alrededor de un tema central y las estructura en párrafos y subtítulos. Relaciona sus ideas a través del uso de algunos recursos cohesivos (sinónimos, antónimos, pronominalización y conectores aditivos, adversativos, temporales, condicionales, disyuntivos y causales) con vocabulario variado y pertinente a la temática tratada y construcciones gramaticales de mediana complejidad.\n\nUtiliza recursos ortográficos que permiten claridad en sus textos. Reflexiona sobre el texto que escribe y evalúa los usos del lenguaje con la finalidad de mejorar el texto que escribe en inglés.',
    },
    defaultRubric: {
      ad: 'Redacta el texto en inglés adecuándolo al propósito y registro, con excelente organización en párrafos, uso preciso del vocabulario, gramática y ortografía sin errores.',
      a: 'Redacta el texto en inglés con ideas organizadas y coherentes, empleando adecuadamente el vocabulario, conectores y convenciones ortográficas.',
      b: 'Redacta el texto en inglés con ideas parcialmente organizadas y presenta algunos errores gramaticales u ortográficos que afectan ligeramente la claridad.',
      c: 'Presenta dificultades para estructurar oraciones coherentes en inglés y comete errores frecuentes de vocabulario, gramática y puntuación.',
      attitudeCriterion: 'Participa activamente respetando los acuerdos de convivencia.',
    },
  },
];

export const INTERCURRICULAR_COMPETENCIES: string[] = [
  'Gestiona su aprendizaje de manera autónoma.',
  'Se desenvuelve en entornos virtuales generados por las TIC.',
  'Gestiona su aprendizaje de manera autónoma. / Se desenvuelve en entornos virtuales generados por las TIC.',
];

export const ENFOQUES_TRANSVERSALES: TransversalApproach[] = [
  {
    id: 'enfoque-bien-comun',
    name: 'Orientación al bien común.',
    values: ['Empatía y Solidaridad', 'Responsabilidad', 'Equidad y justicia'],
    defaultObservable:
      'Los estudiantes demuestran preocupación, cuidado y empatía al escuchar a sus compañeros y colaborar respetuosamente durante el trabajo en parejas o equipos.',
  },
  {
    id: 'enfoque-intercultural',
    name: 'Enfoque Intercultural.',
    values: ['Respeto a la identidad cultural', 'Diálogo intercultural', 'Justicia'],
    defaultObservable:
      'Los estudiantes valoran la diversidad lingüística y cultural al aprender inglés, respetando tanto su propia cultura como otras realidades del mundo.',
  },
  {
    id: 'enfoque-derechos',
    name: 'Enfoque de Derechos.',
    values: ['Diálogo y concertación', 'Libertad y responsabilidad', 'Conciencia de derechos'],
    defaultObservable:
      'Los estudiantes expresan sus opiniones en inglés con respeto y practican la escucha activa para llegar a acuerdos durante las interacciones en el aula.',
  },
  {
    id: 'enfoque-excelencia',
    name: 'Búsqueda de la Excelencia.',
    values: ['Superación personal', 'Flexibilidad y apertura'],
    defaultObservable:
      'Los estudiantes se esfuerzan por mejorar su pronunciación, fluidez y redacción en inglés, aceptando la retroalimentación para superar sus metas.',
  },
  {
    id: 'enfoque-ambiental',
    name: 'Enfoque Ambiental.',
    values: ['Solidaridad planetaria', 'Justicia y solidaridad', 'Respeto a toda forma de vida'],
    defaultObservable:
      'Los estudiantes proponen acciones concretas en inglés para el cuidado del ambiente escolar y promueven hábitos sostenibles en su comunidad.',
  },
  {
    id: 'enfoque-inclusivo',
    name: 'Inclusivo o de Atención a la Diversidad.',
    values: ['Respeto por las diferencias', 'Equidad en la enseñanza', 'Confianza en la persona'],
    defaultObservable:
      'Los estudiantes muestran apertura y apoyo mutuo ante los distintos ritmos de aprendizaje del idioma inglés, evitando burlas frente a errores de pronunciación.',
  },
  {
    id: 'enfoque-genero',
    name: 'Igualdad de Género.',
    values: ['Igualdad y Dignidad', 'Empatía', 'Justicia'],
    defaultObservable:
      'Los estudiantes participan equitativamente en los diálogos, debates y roles comunicativos sin estereotipos de género.',
  },
];

export const EVALUATION_INSTRUMENTS: string[] = [
  'Rúbrica',
  'Lista de cotejo',
  'Escala de valoración',
  'Ficha de observación',
  'Guía de práctica calificada',
];

export interface MotivationPreset {
  id: string;
  label: string;
  text: string;
}

export const MOTIVATION_PRESETS: MotivationPreset[] = [
  {
    id: 'mot-video',
    label: '1. Video corto / Escena real en inglés',
    text: '- El docente presenta un video breve o escena cotidiana en inglés (1–2 min) relacionada al tema para que los estudiantes observen situaciones comunicativas reales y comenten qué entendieron.',
  },
  {
    id: 'mot-imagenes',
    label: '2. Imágenes y predicción (Guess the topic)',
    text: '- El docente proyecta o pega en la pizarra 3 imágenes clave sobre la temática del día y reta a los estudiantes a adivinar el título y el vocabulario en inglés.',
  },
  {
    id: 'mot-mimica',
    label: '3. Mímica y dramatización (Charades)',
    text: '- El docente o un estudiante voluntario realiza mímica breve representando acciones o situaciones del tema para que la clase adivine las palabras en inglés de forma dinámica.',
  },
  {
    id: 'mot-cancion',
    label: '4. Fragmento de canción en inglés (Listening hook)',
    text: '- El docente reproduce un fragmento corto (30–45 s) de una canción conocida en inglés vinculada al tema y pide a los estudiantes identificar palabras o frases clave que escuchen.',
  },
  {
    id: 'mot-encuesta',
    label: '5. Encuesta relámpago (Raise your hand if...)',
    text: '- El docente plantea 3 preguntas rápidas en inglés ("Raise your hand if you...") conectadas con la vida diaria adolescente para generar participación inmediata.',
  },
  {
    id: 'mot-two-truths',
    label: '6. Juego "Two Truths and a Lie"',
    text: '- El docente escribe en la pizarra tres oraciones cortas en inglés relacionadas con el tema (dos verdaderas y una falsa) y los estudiantes descubren cuál es la falsa justificando en inglés.',
  },
  {
    id: 'mot-meme',
    label: '7. Meme, titular o historieta breve en inglés',
    text: '- El docente muestra un meme, titular curioso o historieta corta en inglés que presenta una situación cotidiana para despertar reacciones y opiniones espontáneas.',
  },
  {
    id: 'mot-realia',
    label: '8. Objeto misterioso o tarjetas sorpresa (Realia)',
    text: '- El docente muestra objetos reales o tarjetas sorpresa vinculados al tema y pregunta en inglés: "What is this? When do we use it?" para captar la atención del aula.',
  },
  {
    id: 'mot-word-race',
    label: '9. Reto relámpago en pizarra (Word Race)',
    text: '- En dos equipos frente a la pizarra, los estudiantes disponen de 1 minuto para escribir la mayor cantidad de palabras en inglés asociadas a la palabra central de la sesión.',
  },
  {
    id: 'mot-audio',
    label: '10. Mini-diálogo dramatizado o audio corto',
    text: '- El docente reproduce un audio breve o dramatiza un mini-diálogo en inglés de 4 líneas y pregunta a la clase quiénes hablan, dónde se encuentran y cuál es la situación.',
  },
];

export const QUICK_EFL_SNIPPETS = {
  actividadPrevia: [
    '- El docente saluda, da la bienvenida y pregunta "How are you today?" fomentando respuestas en inglés.',
    '- Se realiza una dinámica rápida de calentamiento (warm-up) y se recuerdan las normas de convivencia del aula.',
    '- El docente toma asistencia indicando a los estudiantes que respondan "Here!" o "Present!".',
  ],
  motivacion: MOTIVATION_PRESETS.map((m) => m.text),
  conocimientoPrevio: [
    '- Mediante lluvia de ideas en pizarra (brainstorming), los estudiantes mencionan palabras o frases en inglés que ya conocen sobre el tema.',
    '- El docente realiza preguntas rápidas de activación vinculadas a la experiencia cotidiana de los adolescentes.',
  ],
  conflictoCognitivo: [
    '- How do we express this idea naturally in English?',
    '- What grammar structure or expressions do we need to communicate clearly in this situation?',
  ],
  adquisicionConocimientos: [
    '- El docente presenta el vocabulario clave con flashcards/diapositivas y modela la pronunciación (drilling coral e individual).',
    '- Gramática en contexto: El docente presenta ejemplos reales en la pizarra, induce la regla junto con los estudiantes y verifica la comprensión (CCQs).',
  ],
  aplicacionAprendizaje: [
    '- Práctica controlada: Los estudiantes resuelven los ejercicios de la página del libro y comparan respuestas en parejas (pair check).',
    '- Práctica guiada: En equipos completan una ficha interactiva aplicando el vocabulario y la estructura gramatical del día.',
  ],
  evaluacionProduccion: [
    '- Planificación (5 min): Los estudiantes preparan su diálogo / producto comunicativo utilizando las expresiones clave.',
    '- Dinámica de Parejas (15 min): Practican e intercambian roles mientras el docente monitorea y corrige sutilmente.',
    '- Plenaria (10 min): Parejas voluntarias presentan su producción frente a la clase mientras se evalúa con la rúbrica.',
  ],
  metacognicion: [
    '- What new vocabulary and grammar did we learn today?',
    '- What was the easiest and the most challenging part of the class?',
    '- How can you use today\'s English expressions in real life?',
  ],
};

export function findEnglishCompetency(
  id: EnglishCompetencyId
): EnglishCompetency {
  return (
    ENGLISH_COMPETENCIES.find((c) => c.id === id) ?? ENGLISH_COMPETENCIES[0]
  );
}

export function findApproachById(id: string): TransversalApproach {
  return (
    ENFOQUES_TRANSVERSALES.find((a) => a.id === id) ?? ENFOQUES_TRANSVERSALES[0]
  );
}
