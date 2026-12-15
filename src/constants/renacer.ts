export interface RenacerFact { value: string; label: string; }
export interface RenacerPillar { number: string; icon: string; title: string; text: string; }
export interface RenacerWeekendDay { day: string; detail: string; }
export type RenacerGender = 'mujeres' | 'hombres';
export interface RenacerPhoto { gender: RenacerGender; stage: 1 | 2; src: string; label: string; }
export type RenacerTestimonialType = 'hombre' | 'mujer' | 'familia';
export interface RenacerTestimonial { type: RenacerTestimonialType; who: string; text: string; }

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
  'Sicología',
  'Sanación de heridas emocionales',
];

export const RENACER_TESTIMONIALS: RenacerTestimonial[] = [
  { type: 'hombre', who: 'Renacista hombre', text: 'El retiro Renacer ha significado el cambio que mi vida necesitaba... ha sido la fuente de donde comencé a alimentarme del Espíritu de Dios.' },
  { type: 'mujer', who: 'Renacista mujer', text: 'Dios fue bondadoso al darme la oportunidad de reencontrarme con él a través del retiro Renacer.' },
  { type: 'hombre', who: 'Renacista hombre', text: 'A pesar de que ya conocía al Señor y venía sirviéndole a él, el retiro Renacer me dio la oportunidad de exteriorizar recuerdos dolorosos que se mantenían ocultos por más de 30 años. La alegría que obtuve fue indescriptible.' },
  { type: 'familia', who: 'Familia Renacista', text: 'El retiro Renacer fue el principio de una relación de matrimonio con respeto mutuo. Comenzamos a estar en comunicación permanente y con objetivos compartidos. Fue una oportunidad de cambio para ver al otro como ser humano valioso y estar unidos en el amor de Dios.' },
  { type: 'familia', who: 'Familia Renacista', text: 'El retiro Renacer nos devolvió la alegría y la esperanza. Experimentamos la misericordia de Dios y recibimos un corazón nuevo capaz de perdonar, permitiendo así el reencuentro de nuestra familia después de un doloroso divorcio. Ha sido una bendición para nosotros y nuestro hijo.' },
];
