export type ReadingKind = 'first' | 'psalm' | 'second' | 'gospel' | 'pope';

export interface DailyReading {
  kind: ReadingKind;
  label: string;          // tab label: "Primera lectura", "Salmo", "Segunda lectura", "Evangelio", "Palabras del Papa"
  kicker: string;         // "Primera lectura", "Salmo responsorial", …, "Comentario del Papa"
  title: string;          // "Evangelio según San Lucas" · for the Pope: "Palabras del Papa"
  cite: string;           // "1,39-45" · for the Pope: the attribution, verbatim
  paragraphs: string[];   // plain text, no HTML
  closing: string | null;
}

export interface DailyReadings {
  date: string;           // "2026-12-21"
  dayName: string | null; // "4o domingo de Adviento", from Evangelizo liturgic_t
  readings: DailyReading[]; // Evangelizo readings only (first, psalm, second, gospel), in this order
}

export interface PopeComment {
  paragraphs: string[];
  attribution: string;    // the final parenthetical, without the parentheses
}
