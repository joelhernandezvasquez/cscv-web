export type ChapterId = 'contemplacion' | 'evangelizacion' | 'transformacion';

export interface CarismaChapter  { id: ChapterId; numeral: string; title: string; tag: string; }
export interface CarismaHeart    { number: string; text: string; }
export interface CarismaPrayer   { id: string; label: string; number: string; title: string; body: string; quote?: string; }
export interface CarismaFlip     { front: string; back: string; }
export interface CarismaStatute  { id: string; label: string; text: string; }
export interface CarismaServant  { id: string; label: string; text: string; }
export interface CarismaReflejo  { number: string; kicker: string; text: string; }

export const CARISMA_CHAPTERS: CarismaChapter[] = [
  { id: 'contemplacion', numeral: 'I', title: 'La Contemplación', tag: 'La fuente' },
  { id: 'evangelizacion', numeral: 'II', title: 'La Evangelización', tag: 'Enviados a predicar' },
  { id: 'transformacion', numeral: 'III', title: 'La Transformación', tag: 'Presencia viva de Cristo' },
];

export const CARISMA_CONTEMPLATION_KEYS: string[] = ['la fuente', 'el alimento', 'la garantía'];

export const CARISMA_HEARTS: CarismaHeart[] = [
  {
    number: "01",
    text: "un corazón que escuche"
  },
  {
    number: "02",
    text: "un corazón que obedezca"
  },
  {
    number: "03",
    text: "un corazón que sea transformado"
  },
  {
    number: "04",
    text: "un corazón que ora"
  }
];

export const CARISMA_PRAYERS: CarismaPrayer[] = [
  {
    id: "personal",
    label: "Personal",
    number: "01",
    title: "Ante todo, y sobre todo, la oración personal",
    body: "Ante todo, y sobre todo, la oración personal. Tú a solas con Jesús, cortando toda otra comunicación y dando generosamente el tiempo para el encuentro a solas con Él. Sentarte a los pies de Jesús como María; caminar con Jesús, camino de Emaús, y dejar que Él te explique las Escrituras, y quedarte con El, y reconocerle en la Fracción del Pan; dar tiempo para ir tras Jesús, como Juan y Andrés, ver donde vive Jesús, y quedarte con El desde aquel día, y anunciar luego, lleno de gozo, a todo el mundo:",
    quote: "«¡hemos encontrado al Mesías, a Aquel de quien hablaron los profetas en los Salmos y en todas las Escrituras!»"
  },
  {
    id: "comunitaria",
    label: "Comunitaria",
    number: "02",
    title: "La oración comunitaria en sus diversas formas",
    body: "Pero además de la oración personal, la oración comunitaria en sus diversas formas. La vocación a la fe y, por tanto, a la oración, es profundamente personal, pero es también profundamente comunitaria. El Señor te llama a ti, por tu nombre, a existir y a existir como hijo de Dios, y sólo tú puedes darle esa respuesta, pero te llama en familia, en comunidad de fe. La fe la vivimos personalmente, pero en la comunidad, que es la Iglesia."
  },
  {
    id: "liturgica",
    label: "Litúrgica",
    number: "03",
    title: "La Eucaristía, fuente y cumbre",
    body: "Y en la oración comunitaria, tiene el primer lugar la oración litúrgica, que culmina con la celebración de la Eucaristía, fuente y cumbre de toda la vida cristiana y a la cual están ordenados todos los demás sacramentos. Imposible ser un Siervo de Cristo Vivo sin la participación asidua en la Santa Eucaristía. De Ella proviene todo el bien espiritual de la Iglesia, y no hay comunidad posible sin su celebración. Luego, la oración de las Horas, con el rezo diario al menos de las laudes por la mañana, o de vísperas al atardecer."
  }
];

export const CARISMA_FLIPS: CarismaFlip[] = [
  {
    front: "no pasa a través de métodos",
    back: "sino de hombres"
  },
  {
    front: "no desciende sobre maquinarias",
    back: "sino sobre hombres"
  },
  {
    front: "no unge los planes",
    back: "sino a personas de oración"
  }
];

export const CARISMA_AMBAS: string[] = [
  "provienen del Espíritu.",
  "son presencia viva de Cristo.",
  "son anuncios de evangelio, y evangelio vivo."
];

export const CARISMA_STATUTES: CarismaStatute[] = [
  {
    id: "est-141",
    label: "Estatutos 1. 4. 1",
    text: "La primera finalidad de la Comunidad Siervos de Cristo Vivo, según los Estatutos (1. 4. 1) es \"la búsqueda de una relación personal con Jesús en la Eucaristía, a través de un esfuerzo de cada Siervo, en la contemplación, para llegar a una transformación en Cristo\"."
  },
  {
    id: "est-331",
    label: "Estatutos 3. 3. 1",
    text: "Y cuando los Estatutos hablan de las características del Siervo (3. 3. 1) dicen: \"Cada Siervo tratará de llevar una profunda vida en el Espíritu, consciente de que la transformación nos viene por la acción del Espíritu Santo\"."
  }
];

export const CARISMA_SERVANT: CarismaServant[] = [
  {
    id: "mundo",
    label: "El siervo para el mundo",
    text: "\"El siervo para el mundo es un hombre-esclavo. Es un hombre que es siervo por el egoísmo de los demás.\""
  },
  {
    id: "cristo-vivo",
    label: "El Siervo de Cristo Vivo",
    text: "\"Pero el Siervo de Cristo Vivo es un siervo que se ha hecho esclavo voluntariamente. Es siervo por amor, que no es lo mismo.\""
  }
];

export const CARISMA_REFLEJO: CarismaReflejo[] = [
  {
    number: "01",
    kicker: "LA TENTACIÓN",
    text: "Todavía, hoy día, existe la tentación de revestir a Jesús con las expectativas nuestras. De allí hay sólo un paso para poner en marcha nuestras propias expectativas, creyendo que somos un \"reflejo de la presencia viva de Jesucristo en el mundo\", y destruir lo que más amamos."
  },
  {
    number: "02",
    kicker: "EL EJEMPLO",
    text: "Es aquí donde el ejemplo de nuestro patrono, San Francisco de Asís nos ayuda: su afán de imitar a Jesús no tiene tanto que hacer con la radicalización de su estilo de vida, como con la radicalización de su vida de oración. Se dice que: \"no era tanto un hombre de oración, sino la oración hecha hombre\"."
  },
  {
    number: "03",
    kicker: "LA LUZ",
    text: "La diferencia está precisamente en esta característica de la oración en San Francisco, este reconocer que hay un mundo más allá, donde vive el Creador, el Todopoderoso para quien nada es imposible, donde vive Dios. Y así nosotros los Siervos, mientras estamos en el mundo, estamos invitados a ser luz del mundo, una luz que emana desde el mundo venidero, y nos llena y nos ilumina a través de nuestra vida de oración. Solamente así -llenos de la luz recibida en oración- podemos nosotros iluminar el mundo a nuestro alrededor; llevando luz a las tinieblas, no tanto por nuestras obras, sino por nuestra presencia. Una presencia impregnada con los frutos de la oración, del escuchar y obedecer a la voz del Cristo vivo."
  }
];
