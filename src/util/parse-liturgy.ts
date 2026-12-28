// Turns one hour page of liturgiadelashoras.github.io into sections of plain text.
// Lines under a heading that is not listed here stay in the current section, so
// no text is dropped.
import { FIXED_PARTS } from '@/constants/liturgia';
import type { HourId, LiturgyBlock, LiturgySection } from '@/interfaces/liturgy';
import { htmlToText } from '@/util/html-text';

type HeadingId =
  | 'invocacion' | 'invitatorio' | 'examen' | 'himno' | 'salmodia' | 'lectura'
  | 'lectura-breve' | 'responsorio-breve' | 'cantico' | 'preces' | 'oracion'
  | 'bendicion' | 'antifona' | 'conclusion';

interface Heading {
  id: HeadingId;
  kicker: string;
  title: string;
}

// Lower case, without accents or final punctuation.
const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\s.:;,]+$/, '');

const EXACT_HEADINGS: Record<string, HeadingId> = {
  'invocacion inicial': 'invocacion',
  'invitatorio': 'invitatorio',
  'examen de conciencia': 'examen',
  'salmodia': 'salmodia',
  'responsorio breve': 'responsorio-breve',
  'cantico evangelico': 'cantico',
  'preces': 'preces',
  'oracion': 'oracion',
  'bendicion': 'bendicion',
  'conclusion': 'conclusion',
};

const KICKERS: Record<Exclude<HeadingId, 'lectura'>, string> = {
  'invocacion': 'Invocación inicial',
  'invitatorio': 'Invitatorio',
  'examen': 'Examen de conciencia',
  'himno': 'Himno',
  'salmodia': 'Salmodia',
  'lectura-breve': 'Lectura breve',
  'responsorio-breve': 'Responsorio breve',
  'cantico': 'Cántico evangélico',
  'preces': 'Preces',
  'oracion': 'Oración',
  'bendicion': 'Bendición',
  'antifona': 'Antífona final',
  'conclusion': 'Conclusión',
};

const defaultTitle = (id: HeadingId, hour: HourId): string => {
  switch (id) {
    case 'invocacion': return 'Dios mío, ven en mi auxilio';
    case 'invitatorio': return 'Invitación a la alabanza';
    case 'examen': return 'Yo confieso';
    case 'himno': return 'Himno del día';
    case 'salmodia': return hour === 'completas' ? 'Salmos de la noche' : 'Salmos y antífonas';
    case 'lectura':
    case 'lectura-breve': return 'Palabra de Dios';
    case 'responsorio-breve': return 'Respuesta a la Palabra';
    case 'cantico':
      if (hour === 'laudes') return 'Benedictus, cántico de Zacarías';
      if (hour === 'visperas') return 'Magníficat, cántico de María';
      return 'Nunc dimittis, cántico de Simeón';
    case 'preces': return 'Oración de los fieles';
    case 'oracion': return 'Oración conclusiva';
    case 'bendicion': return 'Una noche tranquila';
    case 'antifona': return 'A la Santísima Virgen';
    case 'conclusion':
      return hour === 'laudes' || hour === 'visperas' ? 'El Señor nos bendiga' : 'Bendigamos al Señor';
  }
};

const READING = /^(primera|segunda|tercera|cuarta) lectura(?=$|\s)/;

const toHeading = (line: string, hour: HourId): Heading | null => {
  if (line.length > 80) return null;
  const key = normalize(line);
  const make = (id: Exclude<HeadingId, 'lectura'>, title = ''): Heading => ({
    id,
    kicker: KICKERS[id],
    title: title || defaultTitle(id, hour),
  });

  const exact = EXACT_HEADINGS[key];
  if (exact && exact !== 'lectura') return make(exact);

  const hymn = line.match(/^himno\s*(?::\s*(.*))?$/i);
  if (hymn) return make('himno', hymn[1]?.replace(/\.$/, ''));

  if (/^lectura breve(?=$|\s)/.test(key)) return make('lectura-breve', line.slice('lectura breve'.length).trim());

  const reading = key.match(READING);
  // A sentence that merely starts with "Segunda lectura" is not a heading.
  if (reading && line.length < 50) {
    const name = reading[0];
    return {
      id: 'lectura',
      kicker: name.charAt(0).toUpperCase() + name.slice(1),
      title: line.slice(name.length).trim() || defaultTitle('lectura', hour),
    };
  }

  if (key.startsWith('antifona final')) return make('antifona');
  return null;
};

const PAGE_TITLE = /^(oficio de lectura|laudes|(hora )?(tercia|sexta|nona)|(i |ii )?visperas|completas|\(oracion [^)]*\))$/;
const HOUR_LINKS = /<a\s[^>]*href="(?:oficio|laudes|tercia|sexta|nona|visperas|completas)\.htm"[^>]*>[\s\S]*?<\/a>/gi;
const MARKER = /^(V\.|R\.|Ant\.?(?:\s*\d+)?\.)(?=\s|$)\s*/;
const SUBHEADING = /^(Salmo|SALMO|Cántico|CÁNTICO)(:|\s+(\d|[A-ZÁÉÍÓÚÑ]|de\s))/;
const OUR_FATHER = /^padre nuestro\s*(\.\.\.|…)/i;

const toLines = (html: string): string[] => {
  const start = html.search(/<div[^>]*id=["']?cuerpo\b/i);
  if (start < 0) return [];

  const body = html
    .slice(html.indexOf('>', start) + 1)
    .replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/gi, '')
    .replace(HOUR_LINKS, '')
    // The source wraps its own lines; only tags mean a real line break.
    .replace(/\s+/g, ' ')
    .replace(/<br\b[^>]*>|<\/(p|div|li|center|h\d)>/gi, '<br>');

  return htmlToText(body)
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim());
};

// The source writes hymn names in capitals. The first line of the hymn usually
// repeats the name with its proper capitals.
const hymnTitle = (title: string, firstLine: string): string => {
  if (title !== title.toUpperCase()) return title;
  const name = title.normalize('NFC');
  const first = firstLine.normalize('NFC');
  if (normalize(first).startsWith(normalize(name))) return first.slice(0, name.length);
  const lower = name.toLowerCase();
  return lower.replace(/\p{L}/u, (letter) => letter.toUpperCase());
};

// Groups lines into blocks. A blank line, a marker or a subheading starts a new one.
const toBlocks = (lines: string[]): LiturgyBlock[] => {
  const blocks: { marker: string | null; subheading: boolean; lines: string[] }[] = [];
  let open = false;

  for (const line of lines) {
    if (line === '') {
      // A marker alone on its line waits for its text.
      const last = blocks[blocks.length - 1];
      if (!last || last.lines.length > 0) open = false;
      continue;
    }
    const marker = line.match(MARKER);
    const last = blocks[blocks.length - 1];
    if (marker) {
      const text = line.slice(marker[0].length);
      blocks.push({ marker: marker[1], subheading: false, lines: text ? [text] : [] });
      open = true;
    } else if (SUBHEADING.test(line)) {
      blocks.push({ marker: null, subheading: true, lines: [line] });
      open = false;
    } else if (open && last) {
      last.lines.push(line);
    } else {
      blocks.push({ marker: null, subheading: false, lines: [line] });
      open = true;
    }
  }

  return blocks.map(({ marker, subheading, lines: text }) => ({
    kind: subheading ? 'subheading' : text.length > 1 ? 'verse' : 'prose',
    marker,
    text: text.join('\n'),
  }));
};

export const parseLiturgy = (html: string, hour: HourId): LiturgySection[] => {
  const lines = toLines(html);
  while (lines.length > 0 && (lines[0] === '' || PAGE_TITLE.test(normalize(lines[0])))) lines.shift();

  const drafts: { heading: Heading; lines: string[] }[] = [];
  const ourFather = hour === 'laudes' || hour === 'visperas'
    ? FIXED_PARTS[hour].find((part) => part.id === 'fixed-padre-nuestro')
    : undefined;
  // Index in `drafts` after which the full Our Father goes.
  let ourFatherAt = -1;

  for (const line of lines) {
    const heading = toHeading(line, hour);
    if (heading) {
      drafts.push({ heading, lines: [] });
      continue;
    }
    if (ourFather && OUR_FATHER.test(line)) {
      ourFatherAt = drafts.length;
      continue;
    }
    if (drafts.length === 0) {
      if (line === '') continue;
      drafts.push({
        heading: { id: 'invocacion', kicker: KICKERS.invocacion, title: defaultTitle('invocacion', hour) },
        lines: [],
      });
    }
    drafts[drafts.length - 1].lines.push(line);
  }

  const sections: LiturgySection[] = drafts.map(({ heading, lines: body }, index) => {
    let { title } = heading;
    let text = body;
    const firstIndex = body.findIndex((line) => line !== '');
    const first = body[firstIndex] ?? '';

    if (heading.id === 'himno') title = hymnTitle(title, first);
    // On the first hour of the day the source opens with a different verse.
    if (heading.id === 'invocacion' && /^V\.\s*Señor,? abre mis labios/i.test(first)) {
      title = 'Señor, abre mis labios';
    }
    // "Del libro del Éxodo 1, 8-16. 22" names the reading better than a generic title.
    if (heading.id === 'lectura' && title === defaultTitle('lectura', hour) && first && first.length < 90) {
      title = first;
      text = body.slice(firstIndex + 1);
    }

    return { id: `${heading.id}-${index}`, kicker: heading.kicker, title, blocks: toBlocks(text) };
  });

  if (ourFather && ourFatherAt >= 0) sections.splice(ourFatherAt, 0, ourFather);
  return sections;
};
