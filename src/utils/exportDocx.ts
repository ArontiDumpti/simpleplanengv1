import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeightRule,
  ImageRun,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import {
  ENFOQUES_TRANSVERSALES,
  TRANSVERSAL_COMPETENCIES,
  findAreaById,
  findCompetency,
} from '../data/cnebSecundaria';
import { findFormatById } from '../data/templates';
import type { LessonPlan } from '../types/lessonPlan';

const COLOR_CRIMSON = '9F1239';
const COLOR_INK = '0F172A';
const COLOR_MUTED = '475569';
const COLOR_BORDER = 'CBD5E1';
const COLOR_SURFACE = 'F8FAFC';
const COLOR_SOFT_ROSE = 'FFF1F2';

const FONT_NAME = 'Calibri';

const CELL_MARGINS = {
  top: 90,
  bottom: 90,
  left: 120,
  right: 120,
};

const HAIRLINE_BORDER = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: COLOR_BORDER,
};

const TABLE_BORDERS = {
  top: HAIRLINE_BORDER,
  bottom: HAIRLINE_BORDER,
  left: HAIRLINE_BORDER,
  right: HAIRLINE_BORDER,
  insideHorizontal: HAIRLINE_BORDER,
  insideVertical: HAIRLINE_BORDER,
};

const NO_BORDERS = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

async function loadCroppedHorseEmblemBytes(): Promise<Uint8Array | null> {
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = '/assets/aistudio/image_e8c3a50d.png';
    });

    const size = 180;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, 0, size, size);

    // Crop centered circular emblem cleanly without outer white edge
    const minSide = Math.min(img.width, img.height);
    const cropSize = minSide * 0.68;
    const sx = (img.width - cropSize) / 2;
    const sy = (img.height - cropSize) / 2;
    ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, size, size);
    ctx.restore();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png')
    );
    if (!blob) return null;
    const buffer = await blob.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function makeTextParagraphs(text: string, size = 20, color = COLOR_INK): Paragraph[] {
  const safeText = text.trim() || '—';
  const lines = safeText.split(/\r?\n/);
  return lines.map(
    (line, idx) =>
      new Paragraph({
        spacing: {
          before: idx === 0 ? 0 : 40,
          after: idx === lines.length - 1 ? 0 : 40,
          line: 260,
        },
        children: [
          new TextRun({
            text: line,
            font: FONT_NAME,
            size,
            color,
          }),
        ],
      })
  );
}

function sectionHeading(title: string): Paragraph {
  return new Paragraph({
    spacing: { before: 240, after: 100 },
    border: {
      bottom: {
        style: BorderStyle.SINGLE,
        size: 8,
        color: COLOR_CRIMSON,
      },
    },
    children: [
      new TextRun({
        text: title,
        bold: true,
        font: FONT_NAME,
        size: 22,
        color: COLOR_CRIMSON,
      }),
    ],
  });
}

function headerCell(text: string, widthPct: number): TableCell {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    shading: { type: ShadingType.CLEAR, fill: COLOR_INK, color: 'auto' },
    margins: CELL_MARGINS,
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: true,
            font: FONT_NAME,
            size: 19,
            color: 'FFFFFF',
          }),
        ],
      }),
    ],
  });
}

function labelCell(text: string, widthPct: number): TableCell {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    shading: { type: ShadingType.CLEAR, fill: COLOR_SURFACE, color: 'auto' },
    margins: CELL_MARGINS,
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: true,
            font: FONT_NAME,
            size: 19,
            color: COLOR_INK,
          }),
        ],
      }),
    ],
  });
}

function valueCell(text: string, widthPct: number, bold = false): TableCell {
  return new TableCell({
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    margins: CELL_MARGINS,
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text: text.trim() || '—',
            bold,
            font: FONT_NAME,
            size: 19,
            color: COLOR_INK,
          }),
        ],
      }),
    ],
  });
}

function formatDateEs(dateStr: string): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function slugifyFileName(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 56);
}

export async function exportLessonPlanToDocx(plan: LessonPlan): Promise<string> {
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

  const emblemBytes = plan.includeHorseEmblem
    ? await loadCroppedHorseEmblemBytes()
    : null;

  // Institutional Title Header Table
  const headerChildren: TableCell[] = [];
  if (emblemBytes) {
    headerChildren.push(
      new TableCell({
        width: { size: 14, type: WidthType.PERCENTAGE },
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 60, bottom: 60, left: 60, right: 100 },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new ImageRun({
                data: emblemBytes,
                transformation: { width: 54, height: 54 },
                type: 'png',
              }),
            ],
          }),
        ],
      })
    );
  }

  headerChildren.push(
    new TableCell({
      width: { size: emblemBytes ? 86 : 100, type: WidthType.PERCENTAGE },
      verticalAlign: VerticalAlign.CENTER,
      margins: { top: 80, bottom: 80, left: 100, right: 80 },
      children: [
        new Paragraph({
          children: [
            new TextRun({
              text: (plan.institutionName || 'INSTITUCIÓN EDUCATIVA').toUpperCase(),
              bold: true,
              font: FONT_NAME,
              size: 22,
              color: COLOR_INK,
            }),
            new TextRun({
              text: plan.ugel ? `   ·   ${plan.ugel}` : '',
              font: FONT_NAME,
              size: 18,
              color: COLOR_MUTED,
            }),
          ],
        }),
        new Paragraph({
          spacing: { before: 40, after: 20 },
          children: [
            new TextRun({
              text: `${plan.sessionNumber ? plan.sessionNumber.toUpperCase() + ': ' : 'SESIÓN DE APRENDIZAJE: '}`,
              bold: true,
              font: FONT_NAME,
              size: 26,
              color: COLOR_CRIMSON,
            }),
            new TextRun({
              text: plan.sessionTitle || 'Sin título asignado',
              bold: true,
              font: FONT_NAME,
              size: 24,
              color: COLOR_INK,
            }),
          ],
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: `${format.name} · Nivel Secundaria (EBR - CNEB Perú)`,
              italics: true,
              font: FONT_NAME,
              size: 18,
              color: COLOR_MUTED,
            }),
          ],
        }),
      ],
    })
  );

  const bannerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 12, color: COLOR_CRIMSON },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: COLOR_BORDER },
      left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    },
    rows: [new TableRow({ children: headerChildren })],
  });

  // I. Datos Informativos
  const infoTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        children: [
          labelCell('Área Curricular', 22),
          valueCell(area.name, 28, true),
          labelCell('Grado y Sección', 22),
          valueCell(`${plan.grade} "${plan.section || 'A'}" (${plan.cycle})`, 28),
        ],
      }),
      new TableRow({
        children: [
          labelCell('Docente', 22),
          valueCell(plan.teacherName || 'Por completar', 28),
          labelCell('Fecha y Duración', 22),
          valueCell(`${formatDateEs(plan.date)} · ${totalMinutes || plan.durationMinutes} min`, 28),
        ],
      }),
      new TableRow({
        children: [
          labelCell('Unidad / Experiencia', 22),
          new TableCell({
            columnSpan: 3,
            width: { size: 78, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: [plan.unitNumber, plan.unitTitle].filter(Boolean).join(' — ') || '—',
                    font: FONT_NAME,
                    size: 19,
                    color: COLOR_INK,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  // Propósito destacado
  const purposeTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: HAIRLINE_BORDER,
      bottom: HAIRLINE_BORDER,
      left: { style: BorderStyle.SINGLE, size: 18, color: COLOR_CRIMSON },
      right: HAIRLINE_BORDER,
      insideHorizontal: HAIRLINE_BORDER,
      insideVertical: HAIRLINE_BORDER,
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: COLOR_SOFT_ROSE, color: 'auto' },
            margins: { top: 100, bottom: 100, left: 150, right: 150 },
            children: [
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: 'PROPÓSITO DE LA SESIÓN',
                    bold: true,
                    font: FONT_NAME,
                    size: 18,
                    color: COLOR_CRIMSON,
                  }),
                ],
              }),
              ...makeTextParagraphs(
                plan.learningPurpose || 'Definir el propósito específico que lograrán los estudiantes en la sesión.',
                20,
                COLOR_INK
              ),
            ],
          }),
        ],
      }),
    ],
  });

  // II. Propósitos de Aprendizaje (CNEB)
  const capacityParagraphs: Paragraph[] = [
    new Paragraph({
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: competency.name,
          bold: true,
          font: FONT_NAME,
          size: 19,
          color: COLOR_INK,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: 'Capacidades:',
          bold: true,
          italics: true,
          font: FONT_NAME,
          size: 18,
          color: COLOR_MUTED,
        }),
      ],
    }),
    ...(selectedCapacities.length > 0
      ? selectedCapacities.map(
          (cap) =>
            new Paragraph({
              spacing: { before: 20, after: 20 },
              children: [
                new TextRun({
                  text: `• ${cap.name}`,
                  font: FONT_NAME,
                  size: 18,
                  color: COLOR_INK,
                }),
              ],
            })
        )
      : [
          new Paragraph({
            children: [
              new TextRun({
                text: '• Ninguna capacidad seleccionada.',
                italics: true,
                font: FONT_NAME,
                size: 18,
                color: COLOR_MUTED,
              }),
            ],
          }),
        ]),
  ];

  const cnebMatrixTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          headerCell('Competencia y Capacidades (CNEB)', 34),
          headerCell('Desempeño Precisado', 30),
          headerCell('Evidencia de Aprendizaje', 20),
          headerCell('Instrumento', 16),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 34, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: capacityParagraphs,
          }),
          new TableCell({
            width: { size: 30, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(plan.desempenoPrecisado, 18),
          }),
          new TableCell({
            width: { size: 20, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(plan.evidenceOfLearning, 18),
          }),
          new TableCell({
            width: { size: 16, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(plan.evaluationInstrument, 18),
          }),
        ],
      }),
    ],
  });

  // III. Competencias Transversales y Enfoques Transversales
  const transversalRows: TableRow[] = [
    new TableRow({
      tableHeader: true,
      children: [
        headerCell('Tipo / Denominación', 30),
        headerCell('Capacidades / Valores', 30),
        headerCell('Acciones Observables / Aplicación en el Aula', 40),
      ],
    }),
  ];

  for (const tc of plan.transversalCompetencies) {
    const compObj = TRANSVERSAL_COMPETENCIES.find((c) => c.id === tc.competencyId);
    if (!compObj) continue;
    const capNames = compObj.capacities
      .filter((cap) => tc.capacityIds.includes(cap.id))
      .map((c) => `• ${c.name}`)
      .join('\n');

    transversalRows.push(
      new TableRow({
        children: [
          new TableCell({
            width: { size: 30, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Competencia Transversal',
                    bold: true,
                    font: FONT_NAME,
                    size: 16,
                    color: COLOR_CRIMSON,
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 30 },
                children: [
                  new TextRun({
                    text: compObj.name,
                    bold: true,
                    font: FONT_NAME,
                    size: 18,
                    color: COLOR_INK,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 30, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(capNames || 'Todas las capacidades', 18),
          }),
          new TableCell({
            width: { size: 40, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(tc.application, 18),
          }),
        ],
      })
    );
  }

  for (const ta of plan.transversalApproaches) {
    const approachObj = ENFOQUES_TRANSVERSALES.find((a) => a.id === ta.approachId);
    if (!approachObj) continue;
    transversalRows.push(
      new TableRow({
        children: [
          new TableCell({
            width: { size: 30, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Enfoque Transversal',
                    bold: true,
                    font: FONT_NAME,
                    size: 16,
                    color: COLOR_MUTED,
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 30 },
                children: [
                  new TextRun({
                    text: approachObj.name,
                    bold: true,
                    font: FONT_NAME,
                    size: 18,
                    color: COLOR_INK,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 30, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(ta.value, 18),
          }),
          new TableCell({
            width: { size: 40, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(ta.observableAction, 18),
          }),
        ],
      })
    );
  }

  const transversalTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: transversalRows,
  });

  // IV. Preparación y Recursos
  const prepTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          headerCell('¿Qué necesitamos hacer antes de la sesión?', 50),
          headerCell('¿Qué recursos o materiales se utilizarán?', 50),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(plan.beforeSession, 19),
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeTextParagraphs(plan.resourcesAndMaterials, 19),
          }),
        ],
      }),
    ],
  });

  // V. Secuencia Didáctica
  const sequenceRows: TableRow[] = [
    new TableRow({
      tableHeader: true,
      children: [
        headerCell('Momento', 16),
        headerCell('Procesos Pedagógicos y Estrategias Metodológicas', 72),
        headerCell('Tiempo', 12),
      ],
    }),
    ...plan.didacticSequence.map(
      (step) =>
        new TableRow({
          children: [
            new TableCell({
              width: { size: 16, type: WidthType.PERCENTAGE },
              shading: { type: ShadingType.CLEAR, fill: COLOR_SURFACE, color: 'auto' },
              margins: CELL_MARGINS,
              verticalAlign: VerticalAlign.TOP,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: step.phase.toUpperCase(),
                      bold: true,
                      font: FONT_NAME,
                      size: 19,
                      color: COLOR_CRIMSON,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 72, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  spacing: { after: 60 },
                  children: [
                    new TextRun({
                      text: step.pedagogicalProcess || 'Actividad pedagógica',
                      bold: true,
                      font: FONT_NAME,
                      size: 19,
                      color: COLOR_INK,
                    }),
                  ],
                }),
                ...makeTextParagraphs(step.activities, 19),
              ],
            }),
            new TableCell({
              width: { size: 12, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              verticalAlign: VerticalAlign.CENTER,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text: `${step.minutes} min`,
                      bold: true,
                      font: FONT_NAME,
                      size: 19,
                      color: COLOR_INK,
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
    ),
    new TableRow({
      children: [
        new TableCell({
          columnSpan: 2,
          shading: { type: ShadingType.CLEAR, fill: COLOR_SURFACE, color: 'auto' },
          margins: CELL_MARGINS,
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: 'DURACIÓN TOTAL DE LA SESIÓN',
                  bold: true,
                  font: FONT_NAME,
                  size: 18,
                  color: COLOR_INK,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: COLOR_SOFT_ROSE, color: 'auto' },
          margins: CELL_MARGINS,
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: `${totalMinutes} min`,
                  bold: true,
                  font: FONT_NAME,
                  size: 19,
                  color: COLOR_CRIMSON,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  ];

  const sequenceTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: sequenceRows,
  });

  // Document body children assembly
  const docChildren: (Paragraph | Table)[] = [
    bannerTable,
    sectionHeading('I. DATOS INFORMATIVOS'),
    infoTable,
    new Paragraph({ spacing: { before: 120, after: 0 } }),
    purposeTable,
    sectionHeading('II. PROPÓSITOS DE APRENDIZAJE Y EVALUACIÓN (CNEB - SECUNDARIA)'),
    cnebMatrixTable,
  ];

  if (plan.transversalCompetencies.length > 0 || plan.transversalApproaches.length > 0) {
    docChildren.push(
      sectionHeading('III. COMPETENCIAS Y ENFOQUES TRANSVERSALES'),
      transversalTable
    );
  }

  docChildren.push(
    sectionHeading('IV. PREPARACIÓN DE LA SESIÓN Y RECURSOS'),
    prepTable,
    sectionHeading('V. SECUENCIA DIDÁCTICA'),
    sequenceTable
  );

  // VI. Criterios de Evaluación y Escala CNEB
  if (plan.evaluationCriteria.length > 0 || plan.includeCnebScale) {
    docChildren.push(sectionHeading('VI. CRITERIOS E INSTRUMENTO DE EVALUACIÓN'));

    if (plan.evaluationCriteria.length > 0) {
      const criteriaTable = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        borders: TABLE_BORDERS,
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              headerCell('N°', 8),
              headerCell('Criterio de Evaluación', 52),
              headerCell('Evidencia', 22),
              headerCell('Nivel (AD / A / B / C)', 18),
            ],
          }),
          ...plan.evaluationCriteria.map(
            (crit, idx) =>
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 8, type: WidthType.PERCENTAGE },
                    margins: CELL_MARGINS,
                    verticalAlign: VerticalAlign.CENTER,
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [
                          new TextRun({
                            text: `${idx + 1}`,
                            bold: true,
                            font: FONT_NAME,
                            size: 18,
                          }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 52, type: WidthType.PERCENTAGE },
                    margins: CELL_MARGINS,
                    children: makeTextParagraphs(crit.criterion, 18),
                  }),
                  new TableCell({
                    width: { size: 22, type: WidthType.PERCENTAGE },
                    margins: CELL_MARGINS,
                    children: makeTextParagraphs(crit.evidence || plan.evidenceOfLearning, 18),
                  }),
                  new TableCell({
                    width: { size: 18, type: WidthType.PERCENTAGE },
                    margins: CELL_MARGINS,
                    verticalAlign: VerticalAlign.CENTER,
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [
                          new TextRun({
                            text: 'AD  |  A  |  B  |  C',
                            font: FONT_NAME,
                            size: 17,
                            color: COLOR_MUTED,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              })
          ),
        ],
      });
      docChildren.push(criteriaTable);
    }

    if (plan.includeCnebScale) {
      docChildren.push(
        new Paragraph({ spacing: { before: 120, after: 40 } }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          layout: TableLayoutType.FIXED,
          borders: TABLE_BORDERS,
          rows: [
            new TableRow({
              children: [
                labelCell('AD · Logro destacado', 25),
                labelCell('A · Logro esperado', 25),
                labelCell('B · En proceso', 25),
                labelCell('C · En inicio', 25),
              ],
            }),
            new TableRow({
              children: [
                valueCell('Supera el nivel esperado demostrando manejo solvente.', 25),
                valueCell('Demuestra el nivel esperado respecto a la competencia.', 25),
                valueCell('Está próximo al nivel esperado; requiere acompañamiento.', 25),
                valueCell('Muestra progreso mínimo; requiere mayor acompañamiento.', 25),
              ],
            }),
          ],
        })
      );
    }
  }

  // VII. Reflexiones sobre el aprendizaje
  if (plan.teacherReflection.trim()) {
    docChildren.push(
      sectionHeading('VII. REFLEXIONES SOBRE EL APRENDIZAJE'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        borders: TABLE_BORDERS,
        rows: [
          new TableRow({
            height: { value: 900, rule: HeightRule.ATLEAST },
            children: [
              new TableCell({
                margins: CELL_MARGINS,
                children: makeTextParagraphs(plan.teacherReflection, 18, COLOR_MUTED),
              }),
            ],
          }),
        ],
      })
    );
  }

  // Signatures
  if (plan.includeSignatureBlock) {
    docChildren.push(
      new Paragraph({ spacing: { before: 480, after: 0 } }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        borders: NO_BORDERS,
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 45, type: WidthType.PERCENTAGE },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new TextRun({
                        text: '________________________________________',
                        font: FONT_NAME,
                        size: 18,
                        color: COLOR_MUTED,
                      }),
                    ],
                  }),
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 60 },
                    children: [
                      new TextRun({
                        text: plan.teacherName || 'Docente del Área',
                        bold: true,
                        font: FONT_NAME,
                        size: 19,
                        color: COLOR_INK,
                      }),
                    ],
                  }),
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new TextRun({
                        text: `Docente de ${area.name}`,
                        font: FONT_NAME,
                        size: 17,
                        color: COLOR_MUTED,
                      }),
                    ],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 10, type: WidthType.PERCENTAGE },
                children: [new Paragraph({})],
              }),
              new TableCell({
                width: { size: 45, type: WidthType.PERCENTAGE },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new TextRun({
                        text: '________________________________________',
                        font: FONT_NAME,
                        size: 18,
                        color: COLOR_MUTED,
                      }),
                    ],
                  }),
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    spacing: { before: 60 },
                    children: [
                      new TextRun({
                        text: 'V° B° Dirección / Subdirección',
                        bold: true,
                        font: FONT_NAME,
                        size: 19,
                        color: COLOR_INK,
                      }),
                    ],
                  }),
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new TextRun({
                        text: plan.institutionName || 'Institución Educativa',
                        font: FONT_NAME,
                        size: 17,
                        color: COLOR_MUTED,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }

  const doc = new Document({
    creator: 'Equus Planea',
    title: plan.sessionTitle || 'Sesión de Aprendizaje',
    description: `Planeación de ${area.name} - ${plan.grade} (CNEB Perú)`,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906,
              height: 16838,
            },
            margin: {
              top: 1000,
              bottom: 1000,
              left: 1050,
              right: 1050,
            },
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${plan.institutionName || 'Equus Planea'} · CNEB Secundaria (MINEDU) · Página `,
                    font: FONT_NAME,
                    size: 16,
                    color: COLOR_MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: FONT_NAME,
                    size: 16,
                    color: COLOR_MUTED,
                  }),
                  new TextRun({
                    text: ' de ',
                    font: FONT_NAME,
                    size: 16,
                    color: COLOR_MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    font: FONT_NAME,
                    size: 16,
                    color: COLOR_MUTED,
                  }),
                ],
              }),
            ],
          }),
        },
        children: docChildren,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileBase = slugifyFileName(
    `${plan.sessionNumber || 'Sesion'}_${area.shortName}_${plan.grade}_${plan.sessionTitle || 'CNEB'}`
  );
  const fileName = `${fileBase || 'Sesion_Aprendizaje_CNEB'}.docx`;

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 4000);

  return fileName;
}
