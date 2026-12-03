export type FounderId = 'tardif' | 'evaristo' | 'maria';

export interface Founder {
  id: FounderId;
  chipName: string;
  fullName: string;
  image: string;
  imagePosition: string;
}

export interface FounderFact {
  label: string;
  value: string;
  detail?: string;
}

export interface FounderMilestone {
  year: string;
  text: string;
}

export const FOUNDERS: Founder[] = [
  {
    id: 'tardif',
    chipName: 'P. Emiliano Tardif',
    fullName: 'Padre Emiliano Tardif m.s.c.',
    image: '/images/fundadores/tardif-1.png',
    imagePosition: '50% 40%',
  },
  {
    id: 'evaristo',
    chipName: 'Diác. Evaristo Guzmán',
    fullName: 'Diácono Evaristo Guzmán',
    image: '/images/fundadores/evaristo.png',
    imagePosition: '50% 25%',
  },
  {
    id: 'maria',
    chipName: 'María Armenteros',
    fullName: 'María Armenteros Malla',
    image: '/images/fundadores/maria-1.png',
    imagePosition: '50% 35%',
  },
];

export const TARDIF_FACTS: FounderFact[] = [
  { label: 'Nació', value: '1928', detail: 'Quebec, Canadá' },
  { label: 'Sacerdote', value: '1955', detail: '24 de junio' },
  { label: 'Fundó la CSCV', value: '1982', detail: '28 de noviembre' },
];

export const TARDIF_TIMELINE: FounderMilestone[] = [
  { year: '1928', text: 'Nace en Saint Zacharie, Quebec, Canadá' },
  { year: '1941', text: 'Seminario de los Misioneros del Sagrado Corazón' },
  { year: '1955', text: 'Ordenado sacerdote el 24 de junio' },
  { year: '1956', text: 'Llega a la República Dominicana' },
  { year: '1966', text: 'Superior de su Congregación' },
  { year: '1973', text: 'Enfermo de tuberculosis, es sanado por la oración' },
  { year: '1975', text: 'Grupos de oración en Nagua' },
  { year: '1982', text: 'Nace la Comunidad Siervos de Cristo Vivo' },
  { year: '1999', text: 'Parte a la Casa del Padre' },
];

export const EVARISTO_VALUES: string[] = [
  'Adoración a la Eucaristía',
  'Evangelización',
  'Transformación en Cristo',
];

export const EVARISTO_FACTS: FounderFact[] = [
  { label: 'Nació', value: '1945', detail: '2 de febrero' },
  { label: 'Encuentro con el Señor', value: '1973' },
  { label: 'Ordenación de diácono', value: '1990', detail: '21 de enero' },
];

export const MARIA_FACTS: FounderFact[] = [
  { label: 'Encuentro con el Señor', value: '1973' },
  { label: 'Madre de', value: '5 hijos' },
];

export const MARIA_COUNTRIES: string[] = [
  'República Dominicana',
  'Puerto Rico',
  'Colombia',
  'Cuba',
  'Italia',
  'España',
  'Estados Unidos',
  'Costa Rica',
  'Costa de Marfil',
];
