export interface ParejasScheduleItem {
  time: string;
  title: string;
  detail: string;
}

export const PAREJAS_CHIPS: string[] = [
  'Oración en pareja',
  'Palabra de Dios',
  'Experiencias de vida',
  'Espíritu Santo',
];

export const PAREJAS_RETIRO_GOALS: string[] = [
  'Mejorar su relación y su comunicación.',
  'Renovarse en su sacramento, si están casados por la Iglesia.',
  'Descubrir la grandeza del don que Dios les ofrece en el sacramento, si aún no lo están.',
];

export const PAREJAS_SCHEDULE: ParejasScheduleItem[] = [
  {
    time: '7:30 pm',
    title: 'Llegamos y oramos juntos',
    detail: 'Ponemos nuestra relación en las manos de Dios.',
  },
  {
    time: 'Palabra',
    title: 'Compartimos la Palabra de Dios',
    detail: 'Y nuestras experiencias de vida como esposos.',
  },
  {
    time: '10:00 pm',
    title: 'Renovados en el Espíritu',
    detail: 'Oramos para que nos renueve en el amor y el compromiso conyugal.',
  },
];
