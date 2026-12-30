import type {
  Competency,
  CurricularArea,
  CycleLevel,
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

export const CNEB_AREAS: CurricularArea[] = [
  {
    id: 'matematica',
    name: 'Matemática',
    shortName: 'Matemática',
    competencies: [
      {
        id: 'mat-cantidad',
        name: 'Resuelve problemas de cantidad',
        capacities: [
          { id: 'mat-cant-1', name: 'Traduce cantidades a expresiones numéricas.' },
          { id: 'mat-cant-2', name: 'Comunica su comprensión sobre los números y las operaciones.' },
          { id: 'mat-cant-3', name: 'Usa estrategias y procedimientos de estimación y cálculo.' },
          { id: 'mat-cant-4', name: 'Argumenta afirmaciones sobre las relaciones numéricas y las operaciones.' },
        ],
      },
      {
        id: 'mat-regularidad',
        name: 'Resuelve problemas de regularidad, equivalencia y cambio',
        capacities: [
          { id: 'mat-reg-1', name: 'Traduce datos y condiciones a expresiones algebraicas y gráficas.' },
          { id: 'mat-reg-2', name: 'Comunica su comprensión sobre las relaciones algebraicas.' },
          { id: 'mat-reg-3', name: 'Usa estrategias y procedimientos para encontrar equivalencias y reglas generales.' },
          { id: 'mat-reg-4', name: 'Argumenta afirmaciones sobre relaciones de cambio y equivalencia.' },
        ],
      },
      {
        id: 'mat-forma',
        name: 'Resuelve problemas de forma, movimiento y localización',
        capacities: [
          { id: 'mat-for-1', name: 'Modela objetos con formas geométricas y sus transformaciones.' },
          { id: 'mat-for-2', name: 'Comunica su comprensión sobre las formas y relaciones geométricas.' },
          { id: 'mat-for-3', name: 'Usa estrategias y procedimientos para medir y orientarse en el espacio.' },
          { id: 'mat-for-4', name: 'Argumenta afirmaciones sobre relaciones geométricas.' },
        ],
      },
      {
        id: 'mat-datos',
        name: 'Resuelve problemas de gestión de datos e incertidumbre',
        capacities: [
          { id: 'mat-dat-1', name: 'Representa datos con gráficos y medidas estadísticas o probabilísticas.' },
          { id: 'mat-dat-2', name: 'Comunica su comprensión de los conceptos estadísticos y probabilísticos.' },
          { id: 'mat-dat-3', name: 'Usa estrategias y procedimientos para recopilar y procesar datos.' },
          { id: 'mat-dat-4', name: 'Sustenta conclusiones o decisiones con base en la información obtenida.' },
        ],
      },
    ],
  },
  {
    id: 'comunicacion',
    name: 'Comunicación',
    shortName: 'Comunicación',
    competencies: [
      {
        id: 'com-oral',
        name: 'Se comunica oralmente en su lengua materna',
        capacities: [
          { id: 'com-or-1', name: 'Obtiene información del texto oral.' },
          { id: 'com-or-2', name: 'Infiere e interpreta información del texto oral.' },
          { id: 'com-or-3', name: 'Adecúa, organiza y desarrolla las ideas de forma coherente y cohesionada.' },
          { id: 'com-or-4', name: 'Utiliza recursos no verbales y paraverbales de forma estratégica.' },
          { id: 'com-or-5', name: 'Interactúa estratégicamente con distintos interlocutores.' },
          { id: 'com-or-6', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto oral.' },
        ],
      },
      {
        id: 'com-lee',
        name: 'Lee diversos tipos de textos escritos en lengua materna',
        capacities: [
          { id: 'com-le-1', name: 'Obtiene información del texto escrito.' },
          { id: 'com-le-2', name: 'Infiere e interpreta información del texto.' },
          { id: 'com-le-3', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto.' },
        ],
      },
      {
        id: 'com-escribe',
        name: 'Escribe diversos tipos de textos en lengua materna',
        capacities: [
          { id: 'com-es-1', name: 'Adecúa el texto a la situación comunicativa.' },
          { id: 'com-es-2', name: 'Organiza y desarrolla las ideas de forma coherente y cohesionada.' },
          { id: 'com-es-3', name: 'Utiliza convenciones del lenguaje escrito de forma pertinente.' },
          { id: 'com-es-4', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto escrito.' },
        ],
      },
    ],
  },
  {
    id: 'cyt',
    name: 'Ciencia y Tecnología',
    shortName: 'Ciencia y Tec.',
    competencies: [
      {
        id: 'cyt-indaga',
        name: 'Indaga mediante métodos científicos para construir sus conocimientos',
        capacities: [
          { id: 'cyt-in-1', name: 'Problematiza situaciones para hacer indagación.' },
          { id: 'cyt-in-2', name: 'Diseña estrategias para hacer indagación.' },
          { id: 'cyt-in-3', name: 'Genera y registra datos e información.' },
          { id: 'cyt-in-4', name: 'Analiza datos e información.' },
          { id: 'cyt-in-5', name: 'Evalúa y comunica el proceso y resultados de su indagación.' },
        ],
      },
      {
        id: 'cyt-explica',
        name: 'Explica el mundo físico basándose en conocimientos sobre los seres vivos, materia y energía, biodiversidad, Tierra y universo',
        capacities: [
          { id: 'cyt-ex-1', name: 'Comprende y usa conocimientos sobre los seres vivos, materia y energía, biodiversidad, Tierra y universo.' },
          { id: 'cyt-ex-2', name: 'Evalúa las implicancias del saber y del quehacer científico y tecnológico.' },
        ],
      },
      {
        id: 'cyt-disena',
        name: 'Diseña y construye soluciones tecnológicas para resolver problemas de su entorno',
        capacities: [
          { id: 'cyt-di-1', name: 'Determina una alternativa de solución tecnológica.' },
          { id: 'cyt-di-2', name: 'Diseña la alternativa de solución tecnológica.' },
          { id: 'cyt-di-3', name: 'Implementa y valida la alternativa de solución tecnológica.' },
          { id: 'cyt-di-4', name: 'Evalúa y comunica el funcionamiento y los impactos de su alternativa de solución tecnológica.' },
        ],
      },
    ],
  },
  {
    id: 'ccss',
    name: 'Ciencias Sociales',
    shortName: 'Ciencias Sociales',
    competencies: [
      {
        id: 'ccss-historia',
        name: 'Construye interpretaciones históricas',
        capacities: [
          { id: 'ccss-hi-1', name: 'Interpreta críticamente fuentes diversas.' },
          { id: 'ccss-hi-2', name: 'Comprende el tiempo histórico.' },
          { id: 'ccss-hi-3', name: 'Elabora explicaciones sobre procesos históricos.' },
        ],
      },
      {
        id: 'ccss-ambiente',
        name: 'Gestiona responsablemente el espacio y el ambiente',
        capacities: [
          { id: 'ccss-am-1', name: 'Comprende las relaciones entre los elementos naturales y sociales.' },
          { id: 'ccss-am-2', name: 'Maneja fuentes de información para comprender el espacio geográfico y el ambiente.' },
          { id: 'ccss-am-3', name: 'Genera acciones para conservar el ambiente local y global.' },
        ],
      },
      {
        id: 'ccss-economia',
        name: 'Gestiona responsablemente los recursos económicos',
        capacities: [
          { id: 'ccss-ec-1', name: 'Comprende las relaciones entre los elementos del sistema económico y financiero.' },
          { id: 'ccss-ec-2', name: 'Toma decisiones económicas y financieras.' },
        ],
      },
    ],
  },
  {
    id: 'dpcc',
    name: 'Desarrollo Personal, Ciudadanía y Cívica',
    shortName: 'DPCC',
    competencies: [
      {
        id: 'dpcc-identidad',
        name: 'Construye su identidad',
        capacities: [
          { id: 'dpcc-id-1', name: 'Se valora a sí mismo.' },
          { id: 'dpcc-id-2', name: 'Autorregula sus emociones.' },
          { id: 'dpcc-id-3', name: 'Reflexiona y argumenta éticamente.' },
          { id: 'dpcc-id-4', name: 'Vive su sexualidad de manera integral y responsable de acuerdo a su etapa de desarrollo y madurez.' },
        ],
      },
      {
        id: 'dpcc-convive',
        name: 'Convive y participa democráticamente en la búsqueda del bien común',
        capacities: [
          { id: 'dpcc-co-1', name: 'Interactúa con todas las personas.' },
          { id: 'dpcc-co-2', name: 'Construye normas y asume acuerdos y leyes.' },
          { id: 'dpcc-co-3', name: 'Maneja conflictos de manera constructiva.' },
          { id: 'dpcc-co-4', name: 'Delibera sobre asuntos públicos.' },
          { id: 'dpcc-co-5', name: 'Participa en acciones que promueven el bienestar común.' },
        ],
      },
    ],
  },
  {
    id: 'ingles',
    name: 'Inglés como Lengua Extranjera',
    shortName: 'Inglés',
    competencies: [
      {
        id: 'ing-oral',
        name: 'Se comunica oralmente en inglés como lengua extranjera',
        capacities: [
          { id: 'ing-or-1', name: 'Obtiene información de textos orales.' },
          { id: 'ing-or-2', name: 'Infiere e interpreta información de textos orales.' },
          { id: 'ing-or-3', name: 'Adecúa, organiza y desarrolla las ideas de forma coherente y cohesionada.' },
          { id: 'ing-or-4', name: 'Utiliza recursos no verbales y paraverbales de forma estratégica.' },
          { id: 'ing-or-5', name: 'Interactúa estratégicamente con distintos interlocutores.' },
          { id: 'ing-or-6', name: 'Reflexiona y evalúa la forma, el contenido y el contexto del texto oral.' },
        ],
      },
      {
        id: 'ing-lee',
        name: 'Lee diversos tipos de textos en inglés como lengua extranjera',
        capacities: [
          { id: 'ing-le-1', name: 'Obtiene información del texto escrito.' },
          { id: 'ing-le-2', name: 'Infiere e interpreta información del texto escrito.' },
          { id: 'ing-le-3', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto.' },
        ],
      },
      {
        id: 'ing-escribe',
        name: 'Escribe diversos tipos de textos en inglés como lengua extranjera',
        capacities: [
          { id: 'ing-es-1', name: 'Adecúa el texto a la situación comunicativa.' },
          { id: 'ing-es-2', name: 'Organiza y desarrolla las ideas de forma coherente y cohesionada.' },
          { id: 'ing-es-3', name: 'Utiliza convenciones del lenguaje escrito de forma pertinente.' },
          { id: 'ing-es-4', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto escrito.' },
        ],
      },
    ],
  },
  {
    id: 'arte',
    name: 'Arte y Cultura',
    shortName: 'Arte y Cultura',
    competencies: [
      {
        id: 'art-aprecia',
        name: 'Aprecia de manera crítica manifestaciones artístico-culturales',
        capacities: [
          { id: 'art-ap-1', name: 'Percibe manifestaciones artístico-culturales.' },
          { id: 'art-ap-2', name: 'Contextualiza manifestaciones artístico-culturales.' },
          { id: 'art-ap-3', name: 'Reflexiona creativa y críticamente sobre manifestaciones artístico-culturales.' },
        ],
      },
      {
        id: 'art-crea',
        name: 'Crea proyectos desde los lenguajes artísticos',
        capacities: [
          { id: 'art-cr-1', name: 'Explora y experimenta los lenguajes artísticos.' },
          { id: 'art-cr-2', name: 'Aplica procesos creativos.' },
          { id: 'art-cr-3', name: 'Evalúa y comunica sus procesos y proyectos.' },
        ],
      },
    ],
  },
  {
    id: 'edfisica',
    name: 'Educación Física',
    shortName: 'Ed. Física',
    competencies: [
      {
        id: 'ef-motricidad',
        name: 'Se desenvuelve de manera autónoma a través de su motricidad',
        capacities: [
          { id: 'ef-mo-1', name: 'Comprende su cuerpo.' },
          { id: 'ef-mo-2', name: 'Se expresa corporalmente.' },
        ],
      },
      {
        id: 'ef-salud',
        name: 'Asume una vida saludable',
        capacities: [
          { id: 'ef-sa-1', name: 'Comprende las relaciones entre la actividad física, alimentación, postura e higiene personal y del ambiente, y la salud.' },
          { id: 'ef-sa-2', name: 'Incorpora prácticas que mejoran su calidad de vida.' },
        ],
      },
      {
        id: 'ef-interactua',
        name: 'Interactúa a través de sus habilidades sociomotrices',
        capacities: [
          { id: 'ef-in-1', name: 'Se relaciona utilizando sus habilidades sociomotrices.' },
          { id: 'ef-in-2', name: 'Crea y aplica estrategias y tácticas de juego.' },
        ],
      },
    ],
  },
  {
    id: 'ept',
    name: 'Educación para el Trabajo',
    shortName: 'EPT',
    competencies: [
      {
        id: 'ept-emprendimiento',
        name: 'Gestiona proyectos de emprendimiento económico o social',
        capacities: [
          { id: 'ept-em-1', name: 'Crea propuestas de valor.' },
          { id: 'ept-em-2', name: 'Aplica habilidades técnicas.' },
          { id: 'ept-em-3', name: 'Trabaja cooperativamente para lograr objetivos y metas.' },
          { id: 'ept-em-4', name: 'Evalúa los resultados del proyecto de emprendimiento.' },
        ],
      },
    ],
  },
  {
    id: 'religion',
    name: 'Educación Religiosa',
    shortName: 'Ed. Religiosa',
    competencies: [
      {
        id: 'rel-identidad',
        name: 'Construye su identidad como persona humana, amada por Dios, digna, libre y trascendente, comprendiendo la doctrina de su propia religión, abierto al diálogo con las que le son cercanas',
        capacities: [
          { id: 'rel-id-1', name: 'Conoce a Dios y asume su identidad religiosa y espiritual como persona digna, libre y trascendente.' },
          { id: 'rel-id-2', name: 'Cultiva y valora las manifestaciones religiosas de su entorno argumentando su fe de manera comprensible y respetuosa.' },
        ],
      },
      {
        id: 'rel-asume',
        name: 'Asume la experiencia del encuentro personal y comunitario con Dios en su proyecto de vida en coherencia con su creencia religiosa',
        capacities: [
          { id: 'rel-as-1', name: 'Transforma su entorno desde el encuentro personal y comunitario con Dios y desde la fe que profesa.' },
          { id: 'rel-as-2', name: 'Actúa coherentemente en razón de su fe según los principios de su conciencia moral en situaciones concretas de la vida.' },
        ],
      },
    ],
  },
  {
    id: 'castellano-l2',
    name: 'Castellano como Segunda Lengua',
    shortName: 'Castellano L2',
    competencies: [
      {
        id: 'cl2-oral',
        name: 'Se comunica oralmente en castellano como segunda lengua',
        capacities: [
          { id: 'cl2-or-1', name: 'Obtiene información del texto oral.' },
          { id: 'cl2-or-2', name: 'Infiere e interpreta información del texto oral.' },
          { id: 'cl2-or-3', name: 'Adecúa, organiza y desarrolla las ideas de forma coherente y cohesionada.' },
          { id: 'cl2-or-4', name: 'Utiliza recursos no verbales y paraverbales de forma estratégica.' },
          { id: 'cl2-or-5', name: 'Interactúa estratégicamente con distintos interlocutores.' },
          { id: 'cl2-or-6', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto oral.' },
        ],
      },
      {
        id: 'cl2-lee',
        name: 'Lee diversos tipos de textos escritos en castellano como segunda lengua',
        capacities: [
          { id: 'cl2-le-1', name: 'Obtiene información del texto escrito.' },
          { id: 'cl2-le-2', name: 'Infiere e interpreta información del texto escrito.' },
          { id: 'cl2-le-3', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto escrito.' },
        ],
      },
      {
        id: 'cl2-escribe',
        name: 'Escribe diversos tipos de textos en castellano como segunda lengua',
        capacities: [
          { id: 'cl2-es-1', name: 'Adecúa el texto a la situación comunicativa.' },
          { id: 'cl2-es-2', name: 'Organiza y desarrolla las ideas de forma coherente y cohesionada.' },
          { id: 'cl2-es-3', name: 'Utiliza convenciones del lenguaje escrito de forma pertinente.' },
          { id: 'cl2-es-4', name: 'Reflexiona y evalúa la forma, el contenido y contexto del texto escrito.' },
        ],
      },
    ],
  },
];

export const TRANSVERSAL_COMPETENCIES: Competency[] = [
  {
    id: 'trans-tic',
    name: 'Se desenvuelve en entornos virtuales generados por las TIC',
    capacities: [
      { id: 'tic-1', name: 'Personaliza entornos virtuales.' },
      { id: 'tic-2', name: 'Gestiona información del entorno virtual.' },
      { id: 'tic-3', name: 'Interactúa en entornos virtuales.' },
      { id: 'tic-4', name: 'Crea objetos virtuales en diversos formatos.' },
    ],
  },
  {
    id: 'trans-autonomia',
    name: 'Gestiona su aprendizaje de manera autónoma',
    capacities: [
      { id: 'aut-1', name: 'Define metas de aprendizaje.' },
      { id: 'aut-2', name: 'Organiza acciones estratégicas para alcanzar sus metas de aprendizaje.' },
      { id: 'aut-3', name: 'Monitorea y ajusta su desempeño durante el proceso de aprendizaje.' },
    ],
  },
];

export const ENFOQUES_TRANSVERSALES: TransversalApproach[] = [
  {
    id: 'enfoque-derechos',
    name: 'Enfoque de Derechos',
    values: ['Conciencia de derechos', 'Libertad y responsabilidad', 'Diálogo y concertación'],
    defaultAttitude:
      'Los docentes y estudiantes practican la deliberación y el diálogo respetuoso para arribar a consensos en la elaboración de acuerdos de convivencia y proyectos de aula.',
  },
  {
    id: 'enfoque-inclusivo',
    name: 'Enfoque Inclusivo o de Atención a la Diversidad',
    values: ['Respeto por las diferencias', 'Equidad en la enseñanza', 'Confianza en la persona'],
    defaultAttitude:
      'Docentes y estudiantes demuestran tolerancia, apertura y respeto a todos y cada uno, evitando cualquier forma de discriminación basada en el prejuicio.',
  },
  {
    id: 'enfoque-intercultural',
    name: 'Enfoque Intercultural',
    values: ['Respeto a la identidad cultural', 'Justicia', 'Diálogo intercultural'],
    defaultAttitude:
      'Los docentes y estudiantes acogen con respeto las distintas expresiones culturales, lenguas y saberes ancestrales de la comunidad y del país.',
  },
  {
    id: 'enfoque-genero',
    name: 'Enfoque de Igualdad de Género',
    values: ['Igualdad y Dignidad', 'Justicia', 'Empatía'],
    defaultAttitude:
      'Docentes y estudiantes reconocen el mismo valor y derechos de varones y mujeres, promoviendo la participación equitativa en los equipos de trabajo.',
  },
  {
    id: 'enfoque-ambiental',
    name: 'Enfoque Ambiental',
    values: ['Solidaridad planetaria y equidad intergeneracional', 'Justicia y solidaridad', 'Respeto a toda forma de vida'],
    defaultAttitude:
      'Docentes y estudiantes plantean soluciones en relación con la realidad ambiental de su comunidad, promoviendo hábitos de consumo responsable y cuidado del entorno.',
  },
  {
    id: 'enfoque-bien-comun',
    name: 'Enfoque Orientación al Bien Común',
    values: ['Equidad y justicia', 'Solidaridad', 'Empatía', 'Responsabilidad'],
    defaultAttitude:
      'Los estudiantes comparten siempre los bienes disponibles en el aula con sentido de equidad y justicia, asumiendo responsabilidades diversas en beneficio del grupo.',
  },
  {
    id: 'enfoque-excelencia',
    name: 'Enfoque Búsqueda de la Excelencia',
    values: ['Flexibilidad y apertura', 'Superación personal'],
    defaultAttitude:
      'Docentes y estudiantes utilizan sus cualidades y recursos al máximo posible para cumplir con éxito las metas propuestas a nivel personal y colectivo.',
  },
];

export const EVALUATION_INSTRUMENTS: string[] = [
  'Lista de cotejo',
  'Rúbrica de evaluación analítica',
  'Escala de valoración (AD, A, B, C)',
  'Ficha de observación',
  'Guía de práctica calificada',
  'Registro anecdótico',
  'Ficha de autoevaluación y coevaluación',
];

export const QUICK_RESOURCES: string[] = [
  'Pizarra acrílica y plumones',
  'Fichas de trabajo impresas',
  'Papelógrafos y cinta masking tape',
  'Proyector multimedia y laptop',
  'Cuaderno de trabajo del MINEDU',
  'Textos escolares y lecturas seleccionadas',
  'Regla, compás y escuadras',
  'Material de laboratorio / reactivos',
  'Tablets o sala de innovación pedagógica (AIP)',
];

export const QUICK_ACTIVITY_SNIPPETS: Record<'Inicio' | 'Desarrollo' | 'Cierre', string[]> = {
  Inicio: [
    'Saludo cordial y establecimiento de acuerdos de convivencia para el desarrollo de la sesión.',
    'Presentación de una situación significativa cotidiana vinculada al entorno de los estudiantes.',
    'Recojo de saberes previos mediante lluvia de ideas y preguntas abiertas en pizarra.',
    'Generación del conflicto cognitivo mediante una pregunta retadora y comunicación del propósito y criterios de evaluación.',
  ],
  Desarrollo: [
    'Organización en equipos cooperativos con roles asignados para analizar la ficha de trabajo.',
    'Acompañamiento y retroalimentación formativa por descubrimiento mesa por mesa.',
    'Socialización de estrategias y productos grupales en plenaria con aportes entre pares.',
    'Formalización y sistematización de conceptos clave en el cuaderno mediante organizador visual.',
  ],
  Cierre: [
    'Aplicación de la ficha de metacognición: ¿Qué aprendimos hoy?, ¿cómo lo aprendimos?, ¿para qué nos sirve?',
    'Verificación del logro del propósito de la sesión y retroalimentación final.',
    'Evaluación de la evidencia presentada utilizando el instrumento previsto y cierre motivador.',
  ],
};

export function findAreaById(areaId: string): CurricularArea {
  return CNEB_AREAS.find((a) => a.id === areaId) ?? CNEB_AREAS[0];
}

export function findCompetency(areaId: string, competencyId: string): Competency {
  const area = findAreaById(areaId);
  return area.competencies.find((c) => c.id === competencyId) ?? area.competencies[0];
}
