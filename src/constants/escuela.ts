export interface EscuelaCourse    { name: string; objective: string; step?: string; }
export interface EscuelaLevel     { label: string; title: string; description: string; courses: EscuelaCourse[]; }
export interface EscuelaPurpose   { number: string; title: string; text: string; }
export interface EscuelaDimension { number: string; title: string; subtitle: string; points: string[]; }
export interface EscuelaMission   { letter: string; text: string; }
export interface EscuelaPhoto     { src: string; alt: string; wide?: boolean; tall?: boolean; position?: string; }
export interface EscuelaVideo     { file?: string; youtubeUrl?: string; title?: string; }
export interface EscuelaQuote     { text: string; source: string; }

// Block colors live in the program section styles (components/escuela/program), not here.
export const ESCUELA_LEVELS: EscuelaLevel[] = [
  {
    label: 'Primer bloque',
    title: 'Jesús está vivo',
    description: 'Experimentar la salvación de Dios, mediante un encuentro personal con Jesús resucitado y una nueva efusión de Espíritu Santo, que nos haga nacer de nuevo, para vivir como hijo de Dios y herederos de su Reino.',
    courses: [
      { name: 'Felipe', objective: 'Iniciación cristiana (Kerygma)' },
      { name: 'Isaías', objective: 'Introducción a Jesús Palabra' },
      { name: 'Emaús', objective: 'Formación en la Palabra de Dios' },
      { name: 'Jesús en los 4 Evangelios', objective: 'Formación en el Evangelio' },
      { name: 'José', objective: 'Formación en la sanación etapas evangelizador' },
      { name: 'Abba', objective: 'Formación en amor del Padre', step: '1er. paso Kerygma' },
      { name: 'Jeremías', objective: 'Formación corazones restaurados al servicio de Dios', step: '2do. paso Kerygma' },
      { name: 'Historia de la Salvación', objective: 'Formación en tu historia de salvación', step: '3er. paso Kerygma' },
      { name: 'Eliseo', objective: 'Formación evangelizador con una visión nueva', step: '4to. y 5to. paso Kerygma' },
      { name: 'Nuevo Pentecostés', objective: 'Formación en los carismas', step: '6to. paso Kerygma' },
      { name: 'Koinonía', objective: 'Formación en cómo vivir la experiencia comunitaria', step: '7mo. paso Kerygma' },
      { name: 'Tobit', objective: 'Formación evangelizador en la oración' },
      { name: 'Juan', objective: 'Formación de discípulos' },
      { name: 'Pedro', objective: 'El espejo del evangelizador' },
    ],
  },
  {
    label: 'Segundo bloque',
    title: 'Jesús nos capacita',
    description: 'Después de haber tenido un encuentro personal con Jesús Resucitado, Él nos llama a ser sus discípulos, a estar a los pies del maestro. Cuando Jesús nos llama nos capacita, nos prepara y nos bendice.',
    courses: [
      { name: 'David', objective: 'Formación de animadores' },
      { name: 'Pablo', objective: 'Formación de evangelizadores' },
      { name: 'Esteban', objective: 'Formación de testigos' },
      { name: 'Elías', objective: 'Formación de Intercesores' },
      { name: 'Profecía', objective: 'Formación de profetas' },
      { name: 'Liturgia', objective: 'Formación en la Liturgia' },
      { name: 'A24/7', objective: 'Formación de adoradores' },
      { name: 'Bartimeo', objective: 'Formación de evangelizadores con la visión de Jesús' },
      { name: 'Huellas del Resucitado', objective: 'Formación para vivir en clave de pascua' },
    ],
  },
  {
    label: 'Tercer bloque',
    title: 'Jesús nos envía',
    description: 'Al estar a los pies del maestro, el discípulo es convertido en Apóstol para anunciar la Buena Nueva de Salvación e ir hasta los confines de la tierra proclamando que Jesús está vivo.',
    courses: [
      { name: 'Apolo', objective: 'Formación de predicadores' },
      { name: 'Secreto de Pablo', objective: 'Formación de apóstoles' },
      { name: 'Moisés', objective: 'Formación de líderes' },
      { name: 'Timoteo', objective: 'Profundización en la Palabra de Dios' },
      { name: 'Andrés', objective: 'Formación evangelizador para el futuro' },
      { name: 'Transformación en Cristo', objective: 'Formación evangelizador con un nuevo corazón' },
      { name: 'Echen las redes', objective: 'Formación de evangelizadores para una Nueva Evangelización' },
      { name: 'Quo Vadis', objective: 'Formación de evangelizadores misioneros de la misericordia' },
      { name: 'Constructores del reino', objective: 'Formación de evangelizadores con espíritu misionero' },
      { name: 'María, Estrella de la Evangelización', objective: 'Para amar e imitar a María' },
      { name: 'María, Madre Nuestra', objective: 'Para reconocernos hijos de María' },
      { name: 'Jacob', objective: '' },
      { name: 'Nehemías', objective: 'Formación de evangelizadores restaurados y restauradores' },
      { name: 'Amós', objective: 'Formación sobre la misericordia y doctrina social de la Iglesia' },
    ],
  },
];

// Short description shown on the featured course, keyed by course name.
export const ESCUELA_COURSE_DESC: Record<string, string> = {
  'Felipe': 'Iniciación cristiana.',
  'Jesús en los 4 Evangelios': 'Introducción a los evangelios.',
  'José': 'Sanación de las etapas del evangelizador.',
  'Abba': 'El amor del Padre.',
  'Jeremías': 'Pecado y arrepentimiento.',
  'Historia de la Salvación': 'Sobre tu propia historia de salvación.',
  'Eliseo': 'Sobre fe y conversión.',
  'Nuevo Pentecostés': 'El Espíritu Santo y sus dones.',
  'Koinonía': 'Cómo vivir la experiencia comunitaria.',
  'Tobit': 'Una vida de oración.',
  'Pedro': 'Mostrar el camino de un evangelizador.',
  'Profecía': 'Cómo ser profeta de Dios.',
  'Liturgia': 'Cómo ser ministro de la Liturgia.',
  'A24/7': 'Sobre la Adoración como ministerio.',
  'Pablo': 'Mostrar el camino de un evangelizador.',
  'Timoteo': 'Profundizando en la Biblia.',
  'Andrés': 'Cómo evangelizar en el futuro.',
};

export const ESCUELA_PURPOSE: EscuelaPurpose[] = [
  { number: '1', title: 'Un programa en tres niveles', text: 'El desarrollo de un programa de cursos dividido en tres niveles, logrando así una formación integral del evangelizador.' },
  { number: '2', title: 'Laboratorios de Evangelizadores', text: 'La metodología activa-participativa hace de nuestras aulas unos verdaderos “Laboratorios de Evangelizadores”.' },
  { number: '3', title: 'Líderes para las parroquias', text: 'Nuestra misión culmina cuando entregamos a las respectivas parroquias sus líderes formados.' },
];

export const ESCUELA_DIMENSIONS: EscuelaDimension[] = [
  {
    number: '01',
    title: 'Kerigmáticos',
    subtitle: 'Cristo-céntricos y bíblicos',
    points: [
      'Nuestro objetivo final es que todo tenga a Cristo por cabeza. “Hacer que todo tenga a Cristo por cabeza, lo que está en los cielos y lo que está en la tierra” (Ef. 1,10b).',
      'La enseñanza y mentalidad con la que trabajamos son bíblicas. “Él y sólo Él es nuestra salvación, nuestra justicia, nuestra paz y nuestra reconciliación” (Documento Santo Domingo #6).',
      'Utilizamos el Catecismo de la Iglesia, los documentos conciliares y, sobre cualquier otro texto, la Biblia. Como nuestras citas bíblicas son tomadas de la Biblia Jerusalén, es recomendable que se haga uso de la misma. También se necesitan el taller del curso, el manual del curso, y el libro sobre el curso.',
    ],
  },
  {
    number: '02',
    title: 'Carismáticos',
    subtitle: 'Al impulso del Espíritu Santo',
    points: [
      'Si el Espíritu Santo es el protagonista de la evangelización, sólo a su impulso se puede evangelizar y formar evangelizadores. “No habrá nunca evangelización posible sin la acción del Espíritu Santo” (Evangelii Nuntiandi #75).',
      'La “parresía” y la “dynamis” del Espíritu Santo son columnas fundamentales de la Escuela y de cada curso.',
    ],
  },
  {
    number: '03',
    title: 'Koinonía',
    subtitle: 'Dimensión comunitaria',
    points: [
      'Se evangeliza en comunidad para formar la comunidad cristiana, que es el primer fruto de la evangelización. Se evangeliza como Iglesia para construir el Reino.',
    ],
  },
];

export const ESCUELA_MISSION: EscuelaMission[] = [
  { letter: 'a', text: 'Evangelizar a los bautizados' },
  { letter: 'b', text: 'Formar evangelizadores' },
  { letter: 'c', text: 'Formar formadores de evangelizadores' },
  { letter: 'd', text: 'Formar iniciadores de escuelas de evangelización' },
];

export const ESCUELA_QUOTES: EscuelaQuote[] = [
  { text: 'Nosotros debemos atender a la oración y al ministerio de la Palabra.', source: 'Hechos 6, 4' },
  { text: 'Hacer que todo tenga a Cristo por cabeza, lo que está en los cielos y lo que está en la tierra.', source: 'Efesios 1, 10b' },
  { text: 'Él y sólo Él es nuestra salvación, nuestra justicia, nuestra paz y nuestra reconciliación.', source: 'Documento Santo Domingo #6' },
  { text: 'No habrá nunca evangelización posible sin la acción del Espíritu Santo.', source: 'Evangelii Nuntiandi #75' },
  { text: 'La Iglesia existe para evangelizar.', source: 'San Pablo VI' },
];

export const ESCUELA_TOTAL_COURSES = ESCUELA_LEVELS.reduce((total, level) => total + level.courses.length, 0);

// Galería. Add photos to public/images/escuela/ and list them here.
// `wide` spans 2 columns, `tall` spans 2 rows, `position` is the CSS object-position.
export const ESCUELA_GALLERY: EscuelaPhoto[] = [
  { src: '/images/escuela/emaus.jpg', alt: 'Curso Emaús', wide: true, tall: true },
  { src: '/images/escuela/salon1.jpg', alt: 'Estudiantes en un salón de la Escuela de Evangelización', wide: true },
  { src: '/images/escuela/grupo1.jpg', alt: 'Foto de grupo de estudiantes de la Escuela de Evangelización', position: 'center 35%' },
  { src: '/images/escuela/grupo2.jpg', alt: 'Grupo del curso Emaús de la Escuela de Evangelización', position: 'center 45%' },
  { src: '/images/escuela/hero.jpg', alt: 'Escuela de Evangelización' },
];

// Videos shown in the "Video" tab. Each one is a file under public/videos/ (`file`) or a YouTube link (`youtubeUrl`).
// `title` is optional. An empty list shows the "Próximamente" panel.
export const ESCUELA_VIDEOS: EscuelaVideo[] = [
  { file: '/videos/IMG_5083.mov' },
  { file: '/videos/1ba3b417-dc40-482b-9cf8-41a1d53e8cf6.mov' },
  { file: '/videos/da4ee66a-e04e-4e58-847c-71848f4f8c3b.MOV' },
];

// Image behind the "Próximamente" panel when there are no videos.
export const ESCUELA_VIDEO_POSTER = '/images/escuela/emaus.jpg';
