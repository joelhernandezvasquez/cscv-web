export interface RenacerFact { value: string; label: string; }
export interface RenacerPillar { number: string; icon: string; title: string; text: string; }
export interface RenacerWeekendDay { day: string; detail: string; }
export type RenacerGender = 'mujeres' | 'hombres';
export interface RenacerPhoto { gender: RenacerGender; stage: 1 | 2; src: string; label: string; }

export const RENACER_FACTS: RenacerFact[] = [
  { value: '2', label: 'etapas: Renacer 1 y Renacer 2' },
  { value: '3', label: 'días, de viernes a domingo' },
  { value: '♂ ♀', label: 'hombres y mujeres por separado' },
];

export const RENACER_PILLARS: RenacerPillar[] = [
  { number: '01', icon: '✦', title: 'Enseñanzas', text: 'Que te llevarán a hacerte consciente de tu realidad de vida.' },
  { number: '02', icon: '❤', title: 'Testimonios', text: 'La fuerza del testimonio individual y la unción del Espíritu Santo.' },
  { number: '03', icon: '☀', title: 'Dinámicas', text: 'Para obtener la sanación de tus heridas emocionales.' },
];

export const RENACER_WEEKEND: RenacerWeekendDay[] = [
  { day: 'Viernes', detail: 'en la noche · inicia' },
  { day: 'Sábado', detail: 'internados en retiro' },
  { day: 'Domingo', detail: 'al caer la tarde · concluye' },
];

export const RENACER_PHOTOS: RenacerPhoto[] = [
  { gender: 'mujeres', stage: 1, src: '/images/renacer/mujeres-1.jpg', label: 'Renacer de Mujeres 1' },
  { gender: 'mujeres', stage: 2, src: '/images/renacer/mujeres-2.jpg', label: 'Renacer de Mujeres 2' },
  { gender: 'hombres', stage: 1, src: '/images/renacer/hombres-1.jpg', label: 'Renacer de Hombres 1' },
  { gender: 'hombres', stage: 2, src: '/images/renacer/hombres-2.jpg', label: 'Renacer de Hombres 2' },
];

export const RENACER_TOPICS: string[] = [
  'Espiritualidad',
  'Psicología',
  'Sanación de heridas emocionales',
];
