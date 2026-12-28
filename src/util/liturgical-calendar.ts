// Port of the calendar in templates/Liturgia de las Horas.html (United States calendar,
// Ascension on Thursday). Pure code on ISO strings; days are counted in UTC.
import { SEASONS } from '@/constants/liturgia';
import type { LiturgicalColor, LiturgicalDay, LiturgicalYear, SeasonId } from '@/interfaces/liturgy';

type Rank = 'Solemnidad' | 'Fiesta' | 'Memoria' | 'Conmemoración' | 'Domingo' | 'Feria' | 'Triduo Pascual';
// name, rank, color; 'S' = takes precedence over an ordinary Sunday
type Feast = [string, Rank, LiturgicalColor, 'S'?];

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII', 'XXVIII', 'XXIX', 'XXX', 'XXXI', 'XXXII', 'XXXIII', 'XXXIV'];
const WEEKDAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

// Keys are "month-day".
const FIESTAS: Record<string, Feast> = {
  "1-25": ["Conversión de San Pablo", "Fiesta", "blanco"],
  "2-2": ["Presentación del Señor", "Fiesta", "blanco", "S"],
  "2-22": ["Cátedra de San Pedro", "Fiesta", "blanco"],
  "4-25": ["San Marcos, evangelista", "Fiesta", "rojo"],
  "5-3": ["Santos Felipe y Santiago", "Fiesta", "rojo"],
  "5-14": ["San Matías, apóstol", "Fiesta", "rojo"],
  "5-31": ["Visitación de la Virgen María", "Fiesta", "blanco"],
  "6-24": ["Natividad de San Juan Bautista", "Solemnidad", "blanco", "S"],
  "6-29": ["Santos Pedro y Pablo", "Solemnidad", "rojo", "S"],
  "7-3": ["Santo Tomás, apóstol", "Fiesta", "rojo"],
  "7-22": ["Santa María Magdalena", "Fiesta", "blanco"],
  "7-25": ["Santiago, apóstol", "Fiesta", "rojo"],
  "8-6": ["Transfiguración del Señor", "Fiesta", "blanco", "S"],
  "8-10": ["San Lorenzo, mártir", "Fiesta", "rojo"],
  "8-15": ["Asunción de la Virgen María", "Solemnidad", "blanco", "S"],
  "8-24": ["San Bartolomé, apóstol", "Fiesta", "rojo"],
  "9-8": ["Natividad de la Virgen María", "Fiesta", "blanco"],
  "9-14": ["Exaltación de la Santa Cruz", "Fiesta", "rojo", "S"],
  "9-21": ["San Mateo, evangelista", "Fiesta", "rojo"],
  "9-29": ["Santos Arcángeles", "Fiesta", "blanco"],
  "10-18": ["San Lucas, evangelista", "Fiesta", "rojo"],
  "10-28": ["Santos Simón y Judas", "Fiesta", "rojo"],
  "11-1": ["Todos los Santos", "Solemnidad", "blanco", "S"],
  "11-2": ["Todos los Fieles Difuntos", "Conmemoración", "morado", "S"],
  "11-9": ["Dedicación de la Basílica de Letrán", "Fiesta", "blanco", "S"],
  "11-30": ["San Andrés, apóstol", "Fiesta", "rojo"],
  "12-12": ["Nuestra Señora de Guadalupe", "Fiesta", "blanco"],
  "12-25": ["Natividad del Señor", "Solemnidad", "blanco", "S"],
  "12-26": ["San Esteban, protomártir", "Fiesta", "rojo"],
  "12-27": ["San Juan, apóstol y evangelista", "Fiesta", "blanco"],
  "12-28": ["Los Santos Inocentes", "Fiesta", "rojo"],
  "1-1": ["Santa María, Madre de Dios", "Solemnidad", "blanco", "S"],
};

const DAY_MS = 864e5;

// Day numbers since the Unix epoch.
const dayNumber = (year: number, month: number, day: number): number =>
  Date.UTC(year, month - 1, day) / DAY_MS;

const fromIso = (iso: string): number => Date.parse(`${iso}T00:00:00Z`) / DAY_MS;
const toIso = (n: number): string => new Date(n * DAY_MS).toISOString().slice(0, 10);

const parts = (n: number) => {
  const date = new Date(n * DAY_MS);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    weekday: date.getUTCDay(),
  };
};

// The Sunday on or before `n`.
const sunday = (n: number): number => n - parts(n).weekday;

const pascua = (year: number): number => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const q = h + l - 7 * m + 114;
  return dayNumber(year, Math.floor(q / 31), (q % 31) + 1);
};

// First Sunday of Advent.
const adviento = (year: number): number => sunday(dayNumber(year, 12, 24)) - 21;

interface Segment {
  id: SeasonId;
  a: number;
  b: number;
}

// The liturgical year that contains day `n`.
const anioDe = (n: number) => {
  const year = parts(n).year;
  const start = n >= adviento(year) ? adviento(year) : adviento(year - 1);
  const Y = parts(start).year + 1;
  const easter = pascua(Y);
  const epiphany = sunday(dayNumber(Y, 1, 8));
  const baptism = parts(epiphany).day >= 7 ? epiphany + 1 : epiphany + 7;
  const end = adviento(Y) - 1;
  const segments: Segment[] = [
    { id: 'adv', a: start, b: dayNumber(Y - 1, 12, 24) },
    { id: 'nav', a: dayNumber(Y - 1, 12, 25), b: baptism },
    { id: 'or1', a: baptism + 1, b: easter - 47 },
    { id: 'cua', a: easter - 46, b: easter - 1 },
    { id: 'pas', a: easter, b: easter + 49 },
    { id: 'or2', a: easter + 50, b: end },
  ];
  return {
    start,
    Y,
    easter,
    epiphany,
    baptism,
    ashWednesday: easter - 46,
    end,
    segments,
  };
};

const seasonLabel = (id: SeasonId): string => {
  if (id === 'or1' || id === 'or2') return 'Tiempo Ordinario';
  return `Tiempo de ${SEASONS[id].name}`;
};

// "de Adviento", "del Tiempo Ordinario"
const seasonOf = (id: SeasonId): string =>
  id === 'or1' || id === 'or2' ? 'del Tiempo Ordinario' : `de ${SEASONS[id].name}`;

export const getLiturgicalDay = (iso: string): LiturgicalDay => {
  const n = fromIso(iso);
  const year = anioDe(n);
  const { Y, easter: E } = year;
  const p = parts(n);
  const seasonId = year.segments.find((s) => n >= s.a && n <= s.b)!.id;

  let week = 0;
  if (seasonId === 'adv') week = Math.floor((n - year.start) / 7) + 1;
  if (seasonId === 'or1') week = Math.floor((n - sunday(year.baptism)) / 7) + 1;
  if (seasonId === 'or2') week = 34 - (sunday(year.end) - sunday(n)) / 7;
  if (seasonId === 'cua') week = n < year.ashWednesday + 4 ? 0 : Math.floor((n - year.ashWednesday - 4) / 7) + 1;
  if (seasonId === 'pas') week = Math.floor((n - E) / 7) + 1;

  let psalter = week ? ((week - 1) % 4) + 1 : 0;
  if (seasonId === 'cua' && !week) psalter = 4;
  if (seasonId === 'nav' && n >= year.epiphany) psalter = 2;
  if (seasonId === 'pas' && n < E + 7) psalter = 0;

  let color = SEASONS[seasonId].color;
  let rank: Rank = p.weekday === 0 ? 'Domingo' : 'Feria';
  let season = seasonLabel(seasonId);
  let name =
    p.weekday === 0
      ? `Domingo ${ROMAN[week]} ${seasonOf(seasonId)}`
      : `${WEEKDAYS[p.weekday]} de la semana ${ROMAN[week]} ${seasonOf(seasonId)}`;

  if (seasonId === 'nav') {
    name =
      n <= dayNumber(Y - 1, 12, 31)
        ? `Día ${ROMAN[n - dayNumber(Y - 1, 12, 25) + 1]} de la octava de Navidad`
        : `${WEEKDAYS[p.weekday]} del tiempo de Navidad`;
  }
  if (seasonId === 'cua' && !week) name = `${WEEKDAYS[p.weekday]} después de Ceniza`;
  if (p.weekday === 0 && ((seasonId === 'adv' && week === 3) || (seasonId === 'cua' && week === 4))) {
    color = 'rosa';
  }

  const apply = (feast: Feast) => {
    [name, rank, color] = feast;
  };

  const holyDays = n >= E - 7 && n < E + 7;
  const feast = FIESTAS[`${p.month}-${p.day}`];
  const strongSeason = seasonId === 'adv' || seasonId === 'cua' || seasonId === 'pas';
  if (feast && !holyDays && (p.weekday !== 0 || (feast[3] && !strongSeason))) apply(feast);

  // Solemnities that move
  let joseph = dayNumber(Y, 3, 19);
  if (parts(joseph).weekday === 0) joseph += 1;
  if (joseph >= E - 7) joseph = E - 8;
  let annunciation = dayNumber(Y, 3, 25);
  if (annunciation >= E - 7 && annunciation < E + 8) annunciation = E + 8;
  else if (parts(annunciation).weekday === 0) annunciation += 1;
  let immaculate = dayNumber(Y - 1, 12, 8);
  if (parts(immaculate).weekday === 0) immaculate += 1;
  let holyFamily = sunday(dayNumber(Y - 1, 12, 31));
  if (parts(holyFamily).day === 25) holyFamily = dayNumber(Y - 1, 12, 30);

  const movable: Record<number, Feast> = {
    [joseph]: ['San José, esposo de la Virgen María', 'Solemnidad', 'blanco'],
    [annunciation]: ['Anunciación del Señor', 'Solemnidad', 'blanco'],
    [immaculate]: ['Inmaculada Concepción de María', 'Solemnidad', 'blanco'],
    [holyFamily]: ['La Sagrada Familia de Jesús, María y José', 'Fiesta', 'blanco'],
    [year.epiphany]: ['Epifanía del Señor', 'Solemnidad', 'blanco'],
    [year.baptism]: ['Bautismo del Señor', 'Fiesta', 'blanco'],
    [year.ashWednesday]: ['Miércoles de Ceniza', 'Feria', 'morado'],
    [E - 7]: ['Domingo de Ramos', 'Domingo', 'rojo'],
    [E - 6]: ['Lunes Santo', 'Feria', 'morado'],
    [E - 5]: ['Martes Santo', 'Feria', 'morado'],
    [E - 4]: ['Miércoles Santo', 'Feria', 'morado'],
    [E - 3]: ['Jueves Santo', 'Triduo Pascual', 'blanco'],
    [E - 2]: ['Viernes Santo', 'Triduo Pascual', 'rojo'],
    [E - 1]: ['Sábado Santo', 'Triduo Pascual', 'morado'],
    [E]: ['Domingo de Resurrección', 'Solemnidad', 'blanco'],
    [E + 39]: ['Ascensión del Señor', 'Solemnidad', 'blanco'],
    [E + 49]: ['Pentecostés', 'Solemnidad', 'rojo'],
    [E + 50]: ['María, Madre de la Iglesia', 'Memoria', 'blanco'],
    [E + 56]: ['Santísima Trinidad', 'Solemnidad', 'blanco'],
    [E + 63]: ['Cuerpo y Sangre de Cristo', 'Solemnidad', 'blanco'],
    [E + 68]: ['Sagrado Corazón de Jesús', 'Solemnidad', 'blanco'],
    [year.end - 6]: ['Jesucristo, Rey del Universo', 'Solemnidad', 'blanco'],
  };
  if (movable[n]) apply(movable[n]);

  // `rank` is reassigned inside apply(), which TypeScript cannot follow.
  let finalRank = rank as Rank;
  if (n > E && n < E + 7) {
    name = `${WEEKDAYS[p.weekday]} de la octava de Pascua`;
    finalRank = 'Solemnidad';
  }
  if (n >= E - 3 && n < E) season = 'Triduo Pascual';
  if (finalRank === 'Solemnidad' || finalRank === 'Triduo Pascual') psalter = 0;

  return {
    name,
    rank: finalRank,
    season,
    seasonId,
    color,
    psalterWeek: psalter || null,
    sundayCycle: (['C', 'A', 'B'] as const)[Y % 3],
  };
};

export const getLiturgicalYear = (iso: string): LiturgicalYear => {
  const year = anioDe(fromIso(iso));
  return {
    start: toIso(year.start),
    end: toIso(year.end),
    seasons: year.segments.map(({ id, a, b }) => ({ id, start: toIso(a), end: toIso(b) })),
  };
};
