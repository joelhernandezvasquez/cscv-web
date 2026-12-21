import type { ReadingKind } from "@/interfaces/daily-readings";

export const LECTURA_LABELS: Record<ReadingKind, { label: string; kicker: string; closing: string | null }> = {
  first: {
    label: 'Primera lectura',
    kicker: 'Primera lectura',
    closing: 'Palabra de Dios. — Te alabamos, Señor.',
  },
  psalm: {
    label: 'Salmo',
    kicker: 'Salmo responsorial',
    closing: null,
  },
  second: {
    label: 'Segunda lectura',
    kicker: 'Segunda lectura',
    closing: 'Palabra de Dios. — Te alabamos, Señor.',
  },
  gospel: {
    label: 'Evangelio',
    kicker: 'Evangelio',
    closing: 'Palabra del Señor. — Gloria a ti, Señor Jesús.',
  },
  pope: {
    label: 'Palabras del Papa',
    kicker: 'Comentario del Papa',
    closing: null,
  },
};

export interface LectioStep {
  name: string;
  question: string;
}

export const LECTIO_DIVINA_STEPS: LectioStep[] = [
  { name: 'Lectio', question: '¿Qué dice el texto?' },
  { name: 'Meditatio', question: '¿Qué me dice a mí?' },
  { name: 'Oratio', question: '¿Qué le respondo al Señor?' },
  { name: 'Contemplatio', question: 'Permanece en silencio con Él.' },
];
