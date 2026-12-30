import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  Packer,
  PageBreak,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  UnderlineType,
  VerticalAlign,
  WidthType,
} from 'docx';
import {
  findApproachById,
  findEnglishCompetency,
} from '../data/cnebSecundaria';
import type { LessonPlan } from '../types/lessonPlan';

const FONT_SERIF = 'Times New Roman';
const FONT_SANS = 'Calibri';

const COLOR_CREAM = 'FFF2CC';
const COLOR_BLUE_HEADER = 'D9E2F3';
const COLOR_AMBER_RULE = 'E69F5C';
const COLOR_BORDER = '333333';
const COLOR_BLACK = '000000';

const CELL_MARGINS = {
  top: 75,
  bottom: 75,
  left: 100,
  right: 100,
};

const SOLID_BORDER = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: COLOR_BORDER,
};

const TABLE_BORDERS = {
  top: SOLID_BORDER,
  bottom: SOLID_BORDER,
  left: SOLID_BORDER,
  right: SOLID_BORDER,
  insideHorizontal: SOLID_BORDER,
  insideVertical: SOLID_BORDER,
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
    return new Uint8Array(await blob.arrayBuffer());
  } catch {
    return null;
  }
}

async function dataUrlToPngBytes(
  dataUrl: string
): Promise<{ bytes: Uint8Array; width: number; height: number } | null> {
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Book page image failed'));
      img.src = dataUrl;
    });

    const maxW = 520;
    const scale = Math.min(1, maxW / img.width);
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);

    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png')
    );
    if (!blob) return null;
    return {
      bytes: new Uint8Array(await blob.arrayBuffer()),
      width: w,
      height: h,
    };
  } catch {
    return null;
  }
}

function makeParagraphs(
  text: string,
  opts?: {
    font?: string;
    size?: number;
    bold?: boolean;
    italics?: boolean;
    spacingAfter?: number;
  }
): Paragraph[] {
  const font = opts?.font ?? FONT_SERIF;
  const size = opts?.size ?? 19;
  const lines = (text || '—').split(/\r?\n/);

  return lines.map(
    (line, idx) =>
      new Paragraph({
        spacing: {
          before: idx === 0 ? 0 : 40,
          after: idx === lines.length - 1 ? (opts?.spacingAfter ?? 60) : 40,
          line: 240,
        },
        children: [
          new TextRun({
            text: line,
            font,
            size,
            bold: opts?.bold,
            italics: opts?.italics,
            color: COLOR_BLACK,
          }),
        ],
      })
  );
}

function makeHighlightedBlock(label: string, content: string): Paragraph[] {
  const heading = new Paragraph({
    spacing: { before: 120, after: 40 },
    children: [
      new TextRun({
        text: label,
        bold: true,
        font: FONT_SANS,
        size: 19,
        color: COLOR_BLACK,
        highlight: 'green',
      }),
    ],
  });

  if (!content.trim()) {
    return [heading];
  }

  return [
    heading,
    ...makeParagraphs(content, { font: FONT_SANS, size: 19, spacingAfter: 80 }),
  ];
}

function creamHeaderCell(
  text: string,
  widthPct: number,
  align: (typeof AlignmentType)[keyof typeof AlignmentType] = AlignmentType.LEFT,
  colSpan?: number
): TableCell {
  return new TableCell({
    columnSpan: colSpan,
    width: { size: widthPct, type: WidthType.PERCENTAGE },
    shading: { type: ShadingType.CLEAR, fill: COLOR_CREAM, color: 'auto' },
    margins: CELL_MARGINS,
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        alignment: align,
        children: [
          new TextRun({
            text,
            bold: true,
            font: FONT_SERIF,
            size: 19,
            color: COLOR_BLACK,
          }),
        ],
      }),
    ],
  });
}

function blueHeaderCell(text: string): TableCell {
  return new TableCell({
    width: { size: 100, type: WidthType.PERCENTAGE },
    shading: { type: ShadingType.CLEAR, fill: COLOR_BLUE_HEADER, color: 'auto' },
    margins: CELL_MARGINS,
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: true,
            font: FONT_SERIF,
            size: 20,
            color: COLOR_BLACK,
          }),
        ],
      }),
    ],
  });
}

function slugifyFileName(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 60);
}

async function loadCustomHeaderIconBytes(
  dataUrl: string
): Promise<Uint8Array | null> {
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Custom icon load failed'));
      img.src = dataUrl;
    });

    const size = 180;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Fit proportionally centered inside square transparent canvas
    const scale = Math.min(size / img.width, size / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const dx = (size - drawW) / 2;
    const dy = (size - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png')
    );
    if (!blob) return null;
    return new Uint8Array(await blob.arrayBuffer());
  } catch {
    return null;
  }
}

export async function exportLessonPlanToDocx(plan: LessonPlan): Promise<string> {
  const competency = findEnglishCompetency(plan.competencyId);
  const approach = findApproachById(plan.transversalApproachId);
  const selectedCapacities = competency.capacities.filter((cap) =>
    plan.selectedCapacityIds.includes(cap.id)
  );
  const totalMinutes =
    (Number(plan.inicio.minutes) || 0) +
    (Number(plan.proceso.minutes) || 0) +
    (Number(plan.cierre.minutes) || 0);

  const iconMode =
    plan.headerIconMode ?? (plan.includeHorseEmblem ? 'horse' : 'none');
  const iconPosition = plan.headerIconPosition ?? 'right';
  const ruleHex = (plan.headerRuleColor || '#E69F5C').replace('#', '').toUpperCase();
  const schoolName = (plan.headerSchoolName ?? '').trim();
  const headerSubtitle = (plan.headerSubtitle ?? '').trim();

  let headerIconBytes: Uint8Array | null = null;
  if (iconMode === 'horse') {
    headerIconBytes = await loadCroppedHorseEmblemBytes();
  } else if (iconMode === 'custom' && plan.headerCustomIconDataUrl) {
    headerIconBytes = await loadCustomHeaderIconBytes(plan.headerCustomIconDataUrl);
  }

  const gradeShort = plan.grade.replace(' Secundaria', '');
  const footerRightText = `${gradeShort} “${plan.section || 'A'}” Secundaria`;
  const footerLeftText = `Teacher ${plan.teacherName || 'Docente de Inglés'}`;

  // Running Header Table (supports school name + subtitle + left/right icon + custom rule color)
  const textAlign =
    headerIconBytes && iconPosition === 'left'
      ? AlignmentType.RIGHT
      : AlignmentType.LEFT;

  const textParagraphs: Paragraph[] = [];
  if (schoolName) {
    textParagraphs.push(
      new Paragraph({
        alignment: textAlign,
        spacing: { after: headerSubtitle ? 20 : 0 },
        children: [
          new TextRun({
            text: schoolName,
            bold: true,
            font: FONT_SANS,
            size: 21,
            color: COLOR_BLACK,
          }),
        ],
      })
    );
  }
  if (headerSubtitle) {
    textParagraphs.push(
      new Paragraph({
        alignment: textAlign,
        children: [
          new TextRun({
            text: headerSubtitle,
            italics: true,
            font: FONT_SANS,
            size: 17,
            color: '475569',
          }),
        ],
      })
    );
  }
  if (textParagraphs.length === 0) {
    textParagraphs.push(new Paragraph({}));
  }

  const textCell = new TableCell({
    width: { size: headerIconBytes ? 84 : 100, type: WidthType.PERCENTAGE },
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 20, bottom: 80, left: 0, right: 0 },
    children: textParagraphs,
  });

  const iconCell = headerIconBytes
    ? new TableCell({
        width: { size: 16, type: WidthType.PERCENTAGE },
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 10, bottom: 80, left: 0, right: 0 },
        children: [
          new Paragraph({
            alignment:
              iconPosition === 'left' ? AlignmentType.LEFT : AlignmentType.RIGHT,
            children: [
              new ImageRun({
                data: headerIconBytes,
                transformation: { width: 46, height: 46 },
                type: 'png',
              }),
            ],
          }),
        ],
      })
    : null;

  const headerRowCells: TableCell[] = iconCell
    ? iconPosition === 'left'
      ? [iconCell, textCell]
      : [textCell, iconCell]
    : [textCell];

  const docHeader = new Header({
    children: [
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        borders: {
          top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          bottom: {
            style: BorderStyle.SINGLE,
            size: 10,
            color: ruleHex || COLOR_AMBER_RULE,
          },
          left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        },
        rows: [new TableRow({ children: headerRowCells })],
      }),
    ],
  });

  // Running Footer with matching accent rule & Teacher / Grade
  const docFooter = new Footer({
    children: [
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        borders: {
          top: {
            style: BorderStyle.SINGLE,
            size: 10,
            color: ruleHex || COLOR_AMBER_RULE,
          },
          bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
          insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
        },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 65, type: WidthType.PERCENTAGE },
                margins: { top: 60, bottom: 0, left: 0, right: 60 },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: footerLeftText,
                        italics: true,
                        font: FONT_SANS,
                        size: 20,
                        color: COLOR_BLACK,
                      }),
                    ],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 35, type: WidthType.PERCENTAGE },
                margins: { top: 60, bottom: 0, left: 60, right: 0 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [
                      new TextRun({
                        text: footerRightText,
                        italics: true,
                        font: FONT_SANS,
                        size: 20,
                        color: COLOR_BLACK,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  // PAGE 1: Title + Datos Informativos + II. PROPÓSITOS
  const titleParagraph = new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 40, after: 140 },
    children: [
      new TextRun({
        text: `SESIÓN DE APRENDIZAJE N°${plan.sessionNumber || '01'}`,
        bold: true,
        underline: { type: UnderlineType.SINGLE },
        font: FONT_SERIF,
        size: 24,
        color: COLOR_BLACK,
      }),
    ],
  });

  const sessionTitleLine = new Paragraph({
    spacing: { after: 140 },
    children: [
      new TextRun({
        text: 'TÍTULO: ',
        bold: true,
        font: FONT_SERIF,
        size: 21,
        color: COLOR_BLACK,
      }),
      new TextRun({
        text: `${plan.sessionTitle || 'Sin título'}${plan.bookPages ? `  ${plan.bookPages}` : ''}`,
        bold: true,
        font: FONT_SERIF,
        size: 21,
        color: COLOR_BLACK,
      }),
    ],
  });

  const datosHeading = new Paragraph({
    spacing: { before: 40, after: 100 },
    children: [
      new TextRun({
        text: 'DATOS INFORMATIVOS',
        bold: true,
        font: FONT_SERIF,
        size: 21,
        color: COLOR_BLACK,
      }),
    ],
  });

  const infoGrid = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 58, type: WidthType.PERCENTAGE },
            margins: { top: 20, bottom: 20, left: 0, right: 80 },
            children: [
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: '1.1. GRADO: ', bold: true, font: FONT_SERIF, size: 20 }),
                  new TextRun({ text: `${plan.grade} "${plan.section || 'A'}" (${plan.cycle})`, font: FONT_SERIF, size: 20 }),
                ],
              }),
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: '1.2. DOCENTE: ', bold: true, font: FONT_SERIF, size: 20 }),
                  new TextRun({ text: plan.teacherName || '—', font: FONT_SERIF, size: 20 }),
                ],
              }),
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: '1.3. ÁREA: ', bold: true, font: FONT_SERIF, size: 20 }),
                  new TextRun({ text: 'Inglés', font: FONT_SERIF, size: 20 }),
                ],
              }),
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: '1.4. TIME: ', bold: true, font: FONT_SERIF, size: 20 }),
                  new TextRun({ text: `${totalMinutes} minutos`, font: FONT_SERIF, size: 20 }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 42, type: WidthType.PERCENTAGE },
            margins: { top: 20, bottom: 20, left: 80, right: 0 },
            children: [
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: '1.5. FECHA: ', bold: true, font: FONT_SERIF, size: 20 }),
                  new TextRun({ text: plan.date || '—', font: FONT_SERIF, size: 20 }),
                ],
              }),
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: '1.6. AÑO LECTIVO: ', bold: true, font: FONT_SERIF, size: 20 }),
                  new TextRun({ text: plan.schoolYear || '2026', font: FONT_SERIF, size: 20 }),
                ],
              }),
              new Paragraph({
                spacing: { after: 40 },
                children: [
                  new TextRun({ text: '1.7. UNIDAD: ', bold: true, font: FONT_SERIF, size: 20 }),
                  new TextRun({ text: plan.unitNumber || 'I', font: FONT_SERIF, size: 20 }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const propositosHeading = new Paragraph({
    spacing: { before: 220, after: 100 },
    children: [
      new TextRun({
        text: 'II. PROPÓSITOS',
        bold: true,
        font: FONT_SERIF,
        size: 21,
        color: COLOR_BLACK,
      }),
    ],
  });

  const capacitiesParagraphs: Paragraph[] =
    selectedCapacities.length > 0
      ? selectedCapacities.map(
          (cap) =>
            new Paragraph({
              spacing: { after: 100, line: 230 },
              children: [
                new TextRun({
                  text: cap.name,
                  font: FONT_SERIF,
                  size: 18,
                  color: COLOR_BLACK,
                }),
              ],
            })
        )
      : [
          new Paragraph({
            children: [
              new TextRun({
                text: '—',
                font: FONT_SERIF,
                size: 18,
              }),
            ],
          }),
        ];

  const propositosTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          creamHeaderCell('ESTÁNDAR', 26),
          creamHeaderCell('COMPETENCIA', 14),
          creamHeaderCell('CAPACIDADES', 18),
          creamHeaderCell('DESEMPEÑOS', 21),
          creamHeaderCell('CRITERIOS DE EVALUACIÓN', 21),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 26, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(plan.standardText, { size: 18 }),
          }),
          new TableCell({
            width: { size: 14, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(competency.name, { size: 18 }),
          }),
          new TableCell({
            width: { size: 18, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: capacitiesParagraphs,
          }),
          new TableCell({
            width: { size: 21, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(plan.desempenos, { size: 18 }),
          }),
          new TableCell({
            width: { size: 21, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(plan.criteriosEvaluacion, { size: 18 }),
          }),
        ],
      }),
    ],
  });

  // PAGE 2: EVALUACIÓN, COMPETENCIA INTERCURRICULAR, ENFOQUE TRANSVERSAL
  const evaluacionTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        children: [
          creamHeaderCell('EVALUACIÓN', 100, AlignmentType.CENTER, 2),
        ],
      }),
      new TableRow({
        children: [
          creamHeaderCell('Evidencia', 50),
          creamHeaderCell('Instrumento', 50),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(
              plan.evidence ? `- ${plan.evidence.replace(/^-\s*/, '')}` : '—',
              { size: 19 }
            ),
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(
              plan.instrument ? `- ${plan.instrument.replace(/^-\s*/, '')}` : '—',
              { size: 19 }
            ),
          }),
        ],
      }),
      new TableRow({
        children: [
          creamHeaderCell('COMPETENCIA INTERCURRICULAR', 50),
          creamHeaderCell('', 50),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(
              `- ${plan.intercurricularCompetency.replace(/^-\s*/, '')}`,
              { size: 19 }
            ),
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [new Paragraph({})],
          }),
        ],
      }),
      new TableRow({
        children: [
          creamHeaderCell('ENFOQUE TRANSVERSAL', 50),
          creamHeaderCell('VALORES / DESEMPEÑO OBSERVABLE', 50),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(`- ${approach.name}`, { size: 19 }),
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [
              new Paragraph({
                spacing: { after: 60, line: 240 },
                children: [
                  new TextRun({
                    text: `- ${plan.transversalValues || approach.values[0]}: `,
                    bold: true,
                    font: FONT_SERIF,
                    size: 19,
                    color: COLOR_BLACK,
                  }),
                  new TextRun({
                    text: plan.transversalObservable || approach.defaultObservable,
                    font: FONT_SERIF,
                    size: 19,
                    color: COLOR_BLACK,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  // PAGE 3-4: III. SECUENCIA DIDÁCTICA + 3 SIGNATURES
  const secuenciaHeading = new Paragraph({
    spacing: { before: 40, after: 120 },
    children: [
      new TextRun({
        text: 'III. SECUENCIA DIDÁCTICA',
        bold: true,
        font: FONT_SERIF,
        size: 21,
        color: COLOR_BLACK,
      }),
    ],
  });

  const secuenciaTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          creamHeaderCell('MOMENTOS', 17, AlignmentType.CENTER),
          creamHeaderCell('ACTIVIDADES', 83, AlignmentType.CENTER),
        ],
      }),
      // INICIO
      new TableRow({
        children: [
          new TableCell({
            width: { size: 17, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'INICIO',
                    bold: true,
                    font: FONT_SANS,
                    size: 20,
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 120 },
                children: [
                  new TextRun({
                    text: `(${plan.inicio.minutes} minutos)`,
                    font: FONT_SANS,
                    size: 19,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 83, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [
              ...makeHighlightedBlock('ACTIVIDAD PREVIA:', plan.inicio.actividadPrevia),
              ...makeHighlightedBlock('MOTIVACIÓN:', plan.inicio.motivacion),
              ...makeHighlightedBlock('CONOCIMIENTO PREVIO:', plan.inicio.conocimientoPrevio),
              ...makeHighlightedBlock('CONFLICTO COGNITIVO:', plan.inicio.conflictoCognitivo),
              ...makeHighlightedBlock('PROPÓSITO:', plan.inicio.proposito),
            ],
          }),
        ],
      }),
      // PROCESO
      new TableRow({
        children: [
          new TableCell({
            width: { size: 17, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'PROCESO',
                    bold: true,
                    font: FONT_SANS,
                    size: 20,
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 120 },
                children: [
                  new TextRun({
                    text: `(${plan.proceso.minutes} minutos)`,
                    font: FONT_SANS,
                    size: 19,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 83, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [
              ...makeHighlightedBlock(
                'ADQUISICIÓN DE CONOCIMIENTOS (Presentation):',
                plan.proceso.adquisicionConocimientos
              ),
              ...makeHighlightedBlock(
                'APLICACIÓN DEL APRENDIZAJE (Practice):',
                plan.proceso.aplicacionAprendizaje
              ),
            ],
          }),
        ],
      }),
      // CIERRE
      new TableRow({
        children: [
          new TableCell({
            width: { size: 17, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'CIERRE',
                    bold: true,
                    font: FONT_SANS,
                    size: 20,
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 120 },
                children: [
                  new TextRun({
                    text: `(${plan.cierre.minutes} minutos)`,
                    font: FONT_SANS,
                    size: 19,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 83, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: [
              ...makeHighlightedBlock(
                'EVALUACIÓN (Production):',
                plan.cierre.evaluacionProduccion
              ),
              ...makeHighlightedBlock('METACOGNICIÓN:', plan.cierre.metacognicion),
            ],
          }),
        ],
      }),
    ],
  });

  // 3-Column Signatures Table (exact match to PDF page 4)
  const signaturesTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: [
          { role: 'DOCENTE DE ÁREA', name: plan.teacherName || 'Docente de Inglés' },
          { role: 'DIRECTORA', name: plan.directorName || 'Directora' },
          { role: 'SUB DIRECTORA', name: plan.subDirectorName || 'Sub Directora' },
        ].map(
          (sig) =>
            new TableCell({
              width: { size: 33.3, type: WidthType.PERCENTAGE },
              margins: { top: 420, bottom: 0, left: 60, right: 60 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text: '…………………………………',
                      font: FONT_SERIF,
                      size: 19,
                    }),
                  ],
                }),
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  spacing: { before: 40 },
                  children: [
                    new TextRun({
                      text: sig.role,
                      bold: true,
                      font: FONT_SERIF,
                      size: 19,
                    }),
                  ],
                }),
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text: sig.name,
                      font: FONT_SERIF,
                      size: 19,
                    }),
                  ],
                }),
              ],
            })
        ),
      }),
    ],
  });

  // PAGE 5: BIBLIOGRAFÍA & ANEXOS
  const bibTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({ children: [blueHeaderCell('BIBLIOGRAFÍA')] }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 100, type: WidthType.PERCENTAGE },
            margins: CELL_MARGINS,
            children: makeParagraphs(plan.bibliography, {
              bold: true,
              size: 19,
            }),
          }),
        ],
      }),
    ],
  });

  const anexosList =
    plan.anexos.length > 0
      ? plan.anexos
      : ['Páginas del libro', 'Instrumento de evaluación: Rúbrica', '-', '-'];

  const anexosTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({ children: [blueHeaderCell('ANEXOS')] }),
      ...anexosList.map(
        (item, idx) =>
          new TableRow({
            children: [
              new TableCell({
                width: { size: 100, type: WidthType.PERCENTAGE },
                margins: CELL_MARGINS,
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: `Anexo ${idx + 1}: `,
                        bold: true,
                        font: FONT_SERIF,
                        size: 19,
                      }),
                      new TextRun({
                        text: item || '-',
                        font: FONT_SERIF,
                        size: 19,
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

  // Build document flow
  const docChildren: (Paragraph | Table)[] = [
    titleParagraph,
    sessionTitleLine,
    datosHeading,
    infoGrid,
    propositosHeading,
    propositosTable,
    new Paragraph({ children: [new PageBreak()] }),
    evaluacionTable,
    new Paragraph({ children: [new PageBreak()] }),
    secuenciaHeading,
    secuenciaTable,
    signaturesTable,
    new Paragraph({ children: [new PageBreak()] }),
    bibTable,
    new Paragraph({ spacing: { before: 320, after: 0 } }),
    anexosTable,
  ];

  // OPTIONAL ANEXO 1: Uploaded Book Pages
  if (plan.bookPageImages.length > 0) {
    docChildren.push(
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: `ANEXO 1: PÁGINAS DEL LIBRO ${plan.bookPages ? `(${plan.bookPages})` : ''}`,
            bold: true,
            underline: { type: UnderlineType.SINGLE },
            font: FONT_SERIF,
            size: 22,
          }),
        ],
      })
    );

    for (const pageImg of plan.bookPageImages) {
      const converted = await dataUrlToPngBytes(pageImg.dataUrl);
      if (converted) {
        docChildren.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
            children: [
              new ImageRun({
                data: converted.bytes,
                transformation: {
                  width: converted.width,
                  height: converted.height,
                },
                type: 'png',
              }),
            ],
          })
        );
      }
    }
  }

  // FINAL PAGE: ANEXO 2 — RÚBRICA (matches PDF page 7)
  if (plan.includeRubric) {
    const parsedStudents = plan.studentsText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const totalRows = Math.max(15, parsedStudents.length + 2);

    const rubricMetaTable = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 22, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'GRADO Y SECCIÓN:',
                      bold: true,
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 28, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `${gradeShort} "${plan.section || 'A'}" SECUNDARIA`,
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 18, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'SESIÓN N°:',
                      bold: true,
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 32, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: plan.sessionNumber || '01',
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        new TableRow({
          children: [
            new TableCell({
              width: { size: 22, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'ÁREA:',
                      bold: true,
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 28, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'English',
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 18, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: 'TEMA:',
                      bold: true,
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 32, type: WidthType.PERCENTAGE },
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: plan.sessionTitle || '—',
                      font: FONT_SERIF,
                      size: 18,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });

    const rubricRows: TableRow[] = [
      // Row 1: Column titles
      new TableRow({
        tableHeader: true,
        children: [
          new TableCell({
            rowSpan: 3,
            width: { size: 5, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 40, bottom: 40, left: 40, right: 40 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: 'N°', bold: true, font: FONT_SERIF, size: 17 }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 21, type: WidthType.PERCENTAGE },
            margins: { top: 40, bottom: 40, left: 60, right: 60 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'COMPETENCIA',
                    bold: true,
                    font: FONT_SERIF,
                    size: 17,
                  }),
                ],
              }),
            ],
          }),
          ...(['AD', 'A', 'B', 'C'] as const).map(
            (lvl) =>
              new TableCell({
                width: { size: 13.5, type: WidthType.PERCENTAGE },
                margins: { top: 40, bottom: 40, left: 40, right: 40 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new TextRun({
                        text: lvl,
                        bold: true,
                        font: FONT_SERIF,
                        size: 17,
                      }),
                    ],
                  }),
                ],
              })
          ),
          new TableCell({
            rowSpan: 3,
            width: { size: 12, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 40, bottom: 40, left: 50, right: 50 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: plan.rubricDescriptors.attitudeCriterion,
                    font: FONT_SERIF,
                    size: 16,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            rowSpan: 3,
            width: { size: 8, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 40, bottom: 40, left: 40, right: 40 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'Nota final',
                    bold: true,
                    font: FONT_SERIF,
                    size: 16,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      // Row 2: Competency name + Descriptors
      new TableRow({
        tableHeader: true,
        children: [
          new TableCell({
            width: { size: 21, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            margins: { top: 60, bottom: 60, left: 60, right: 60 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: competency.name,
                    font: FONT_SERIF,
                    size: 17,
                  }),
                ],
              }),
            ],
          }),
          ...[
            plan.rubricDescriptors.ad,
            plan.rubricDescriptors.a,
            plan.rubricDescriptors.b,
            plan.rubricDescriptors.c,
          ].map(
            (desc) =>
              new TableCell({
                rowSpan: 2,
                width: { size: 13.5, type: WidthType.PERCENTAGE },
                margins: { top: 50, bottom: 50, left: 50, right: 50 },
                children: [
                  new Paragraph({
                    spacing: { line: 210 },
                    children: [
                      new TextRun({
                        text: desc || '—',
                        font: FONT_SERIF,
                        size: 15,
                      }),
                    ],
                  }),
                ],
              })
          ),
        ],
      }),
      // Row 3: Estudiantes subheader
      new TableRow({
        tableHeader: true,
        children: [
          new TableCell({
            width: { size: 21, type: WidthType.PERCENTAGE },
            margins: { top: 40, bottom: 40, left: 60, right: 60 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: 'Estudiantes',
                    bold: true,
                    font: FONT_SERIF,
                    size: 17,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      // Student rows
      ...Array.from({ length: totalRows }, (_, i) => {
        const studentName = parsedStudents[i] ?? '';
        return new TableRow({
          children: [
            new TableCell({
              width: { size: 5, type: WidthType.PERCENTAGE },
              margins: { top: 45, bottom: 45, left: 40, right: 40 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [
                    new TextRun({
                      text: String(i + 1).padStart(2, '0'),
                      font: FONT_SERIF,
                      size: 17,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 21, type: WidthType.PERCENTAGE },
              margins: { top: 45, bottom: 45, left: 60, right: 60 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: studentName,
                      font: FONT_SERIF,
                      size: 17,
                    }),
                  ],
                }),
              ],
            }),
            ...Array.from({ length: 6 }, () => (
              new TableCell({
                margins: { top: 45, bottom: 45, left: 40, right: 40 },
                children: [new Paragraph({})],
              })
            )),
          ],
        });
      }),
    ];

    docChildren.push(
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [
          new TextRun({
            text: 'RÚBRICA',
            bold: true,
            underline: { type: UnderlineType.SINGLE },
            font: FONT_SERIF,
            size: 22,
          }),
        ],
      }),
      rubricMetaTable,
      new Paragraph({ spacing: { before: 140, after: 0 } }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        borders: TABLE_BORDERS,
        rows: rubricRows,
      })
    );
  }

  const doc = new Document({
    creator: 'Equus Planea - Área de Inglés',
    title: `Sesión N°${plan.sessionNumber} - ${plan.sessionTitle}`,
    description: `Planeación de Inglés (${plan.grade}) - CNEB Perú`,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906,
              height: 16838,
            },
            margin: {
              top: 1050,
              bottom: 950,
              left: 950,
              right: 950,
              header: 420,
              footer: 420,
            },
          },
        },
        headers: {
          default: docHeader,
        },
        footers: {
          default: docFooter,
        },
        children: docChildren,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileBase = slugifyFileName(
    `SESION_N_${plan.sessionNumber || '01'}_Ingles_${gradeShort}_Sec_${plan.sessionTitle || 'CNEB'}`
  );
  const fileName = `${fileBase || 'Sesion_Ingles_Secundaria'}.docx`;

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
