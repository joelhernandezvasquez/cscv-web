export type HourId = 'oficio' | 'laudes' | 'tercia' | 'sexta' | 'nona' | 'visperas' | 'completas';

export interface LiturgyBlock {
  kind: 'subheading' | 'verse' | 'prose';
  marker: string | null; // "V.", "R.", "Ant 1."
  text: string;          // plain text; verse keeps its line breaks
}

export interface LiturgySection {
  id: string;     // unique within the hour, used as React key
  kicker: string; // "Himno", "Salmodia", "Lectura breve"
  title: string;  // "Oye turbado el tirano", "Jr 31, 15"
  blocks: LiturgyBlock[];
}

export type LiturgyResult =
  | { status: 'ok'; sections: LiturgySection[] }
  | { status: 'unpublished' | 'error' };

export type LiturgicalColor = 'blanco' | 'rojo' | 'morado' | 'verde' | 'rosa';
export type SeasonId = 'adv' | 'nav' | 'or1' | 'cua' | 'pas' | 'or2';

export interface LiturgicalDay {
  name: string;               // "Los Santos Inocentes"
  rank: string;               // "Fiesta"
  season: string;             // "Tiempo de Navidad"
  seasonId: SeasonId;
  color: LiturgicalColor;
  psalterWeek: number | null; // 1–4, null = "Propio del tiempo"
  sundayCycle: 'A' | 'B' | 'C';
}

export interface LiturgicalYear {
  start: string; // "2026-11-29"
  end: string;
  seasons: { id: SeasonId; start: string; end: string }[]; // 6
}
