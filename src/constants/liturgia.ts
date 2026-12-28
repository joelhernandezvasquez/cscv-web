// Generated from the DCLogic block of templates/Liturgia de las Horas.html (SPEC 23).
import type { HourId, LiturgicalColor, LiturgySection, SeasonId } from '@/interfaces/liturgy';

export interface Hour {
  id: HourId;
  title: string;
  time: string;
  description: string;
}

export const HOURS: Hour[] = [
  { id: "oficio", title: "Oficio de Lectura", time: "A cualquier hora", description: "Meditación pausada de la Palabra de Dios y de los escritos de los santos y maestros de la Iglesia." },
  { id: "laudes", title: "Laudes", time: "Mañana · 5–9 am", description: "Alabanza al comenzar el día, en recuerdo de la Resurrección del Señor." },
  { id: "tercia", title: "Tercia", time: "Media mañana · 9 am", description: "Una pausa a la hora en que el Espíritu Santo descendió sobre los apóstoles." },
  { id: "sexta", title: "Sexta", time: "Mediodía · 12 pm", description: "En medio del trabajo, volvemos el corazón al Señor." },
  { id: "nona", title: "Nona", time: "Media tarde · 3 pm", description: "Oración a la hora en que Jesús entregó su vida en la cruz." },
  { id: "visperas", title: "Vísperas", time: "Tarde · 5–9 pm", description: "Acción de gracias al caer la tarde por el día vivido." },
  { id: "completas", title: "Completas", time: "Antes de dormir", description: "La última oración del día. Ponemos la noche en las manos de Dios." },
];

export const DEFAULT_HOUR: HourId = 'laudes';

export const COLOR_VALUES: Record<LiturgicalColor, string> = {
  blanco: "#e0b04a",
  rojo: "#c8161d",
  morado: "#6b3fa0",
  verde: "#2f7a4d",
  rosa: "#d97a9b",
};

export interface Season {
  name: string;
  color: LiturgicalColor;
  description: string;
  office: string;
}

export const SEASONS: Record<SeasonId, Season> = {
  adv: {
    name: "Adviento",
    color: "morado",
    description: "Cuatro semanas de espera y esperanza. La Iglesia prepara la celebración del nacimiento de Cristo y mira hacia su venida gloriosa.",
    office: "En el oficio resuenan los profetas, sobre todo Isaías, y del 17 al 23 de diciembre las grandes antífonas de la «O» acompañan el Magníficat.",
  },
  nav: {
    name: "Navidad",
    color: "blanco",
    description: "Celebramos que el Verbo se hizo carne. Comienza el 25 de diciembre, incluye la Epifanía y termina con el Bautismo del Señor.",
    office: "Los ocho días de la octava de Navidad se viven como una sola gran fiesta, junto a san Esteban, san Juan y los Santos Inocentes.",
  },
  or1: {
    name: "Ordinario",
    color: "verde",
    description: "Primera parte del Tiempo Ordinario. Seguimos a Jesús en el comienzo de su vida pública, creciendo en la fe de cada día.",
    office: "El salterio se reza en un ciclo de cuatro semanas que ayuda a orar casi todos los salmos.",
  },
  cua: {
    name: "Cuaresma",
    color: "morado",
    description: "Camino de conversión, oración, ayuno y caridad que nos lleva a la Pascua. Comienza el Miércoles de Ceniza.",
    office: "En este tiempo no se dice «Aleluya» en el oficio. La Semana Santa culmina en el Triduo Pascual.",
  },
  pas: {
    name: "Pascua",
    color: "blanco",
    description: "Cincuenta días de alegría por la Resurrección del Señor, celebrados como un solo gran domingo, hasta Pentecostés.",
    office: "El «Aleluya» llena todo el oficio y, tras la Ascensión, la Iglesia pide la venida del Espíritu Santo.",
  },
  or2: {
    name: "Ordinario",
    color: "verde",
    description: "Segunda parte del Tiempo Ordinario. Va del lunes después de Pentecostés hasta la solemnidad de Cristo Rey y la semana que la sigue.",
    office: "Es el tiempo más largo del año, para vivir a Cristo en lo cotidiano.",
  },
};

// Parts of each hour that do not change from day to day. The "Aleluya." at the end of
// the opening verse is not said in Lent.
export const FIXED_PARTS: Record<HourId, LiturgySection[]> = {
  "oficio": [
    {
      "id": "fixed-invitatorio",
      "kicker": "Invitatorio",
      "title": "Señor, abre mis labios",
      "blocks": [
        {
          "kind": "subheading",
          "marker": null,
          "text": "Salmo 94 · Invitación a la alabanza divina"
        },
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Señor, abre mis labios."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Y mi boca proclamará tu alabanza."
        },
        {
          "kind": "prose",
          "marker": null,
          "text": "Solo si esta es tu primera oración del día. Si ya rezaste otra hora, pasa al siguiente."
        }
      ]
    },
    {
      "id": "fixed-invocacion-inicial",
      "kicker": "Invocación inicial",
      "title": "Dios mío, ven en mi auxilio",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Dios mío, ven en mi auxilio."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Señor, date prisa en socorrerme."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén. Aleluya."
        }
      ]
    },
    {
      "id": "fixed-conclusion",
      "kicker": "Conclusión",
      "title": "Bendigamos al Señor",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Bendigamos al Señor."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Demos gracias a Dios."
        }
      ]
    }
  ],
  "laudes": [
    {
      "id": "fixed-invitatorio",
      "kicker": "Invitatorio",
      "title": "Señor, abre mis labios",
      "blocks": [
        {
          "kind": "subheading",
          "marker": null,
          "text": "Salmo 94 · Invitación a la alabanza divina"
        },
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Señor, abre mis labios."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Y mi boca proclamará tu alabanza."
        },
        {
          "kind": "prose",
          "marker": null,
          "text": "Solo si esta es tu primera oración del día. Si ya rezaste otra hora, pasa al siguiente."
        }
      ]
    },
    {
      "id": "fixed-invocacion-inicial",
      "kicker": "Invocación inicial",
      "title": "Dios mío, ven en mi auxilio",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Dios mío, ven en mi auxilio."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Señor, date prisa en socorrerme."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén. Aleluya."
        }
      ]
    },
    {
      "id": "fixed-cantico-evangelico",
      "kicker": "Cántico evangélico",
      "title": "Benedictus, cántico de Zacarías",
      "blocks": [
        {
          "kind": "subheading",
          "marker": null,
          "text": "Lucas 1, 68-79 · El Mesías y su precursor"
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Bendito sea el Señor, Dios de Israel,\nporque ha visitado y redimido a su pueblo,\nsuscitándonos una fuerza de salvación\nen la casa de David, su siervo,\nsegún lo había predicho desde antiguo\npor boca de sus santos profetas."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Es la salvación que nos libra de nuestros enemigos\ny de la mano de todos los que nos odian;\nrealizando la misericordia\nque tuvo con nuestros padres,\nrecordando su santa alianza\ny el juramento que juró a nuestro padre Abrahán."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Para concedernos que, libres de temor,\narrancados de la mano de los enemigos,\nle sirvamos con santidad y justicia,\nen su presencia, todos nuestros días."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Y a ti, niño, te llamarán profeta del Altísimo,\nporque irás delante del Señor\na preparar sus caminos,\nanunciando a su pueblo la salvación,\nel perdón de sus pecados."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Por la entrañable misericordia de nuestro Dios,\nnos visitará el sol que nace de lo alto,\npara iluminar a los que viven en tinieblas\ny en sombra de muerte,\npara guiar nuestros pasos\npor el camino de la paz."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén."
        }
      ]
    },
    {
      "id": "fixed-padre-nuestro",
      "kicker": "Padre nuestro",
      "title": "La oración del Señor",
      "blocks": [
        {
          "kind": "verse",
          "marker": null,
          "text": "Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre;\nvenga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Danos hoy nuestro pan de cada día;\nperdona nuestras ofensas,\ncomo también nosotros perdonamos\na los que nos ofenden;\nno nos dejes caer en la tentación,\ny líbranos del mal. Amén."
        }
      ]
    },
    {
      "id": "fixed-conclusion",
      "kicker": "Conclusión",
      "title": "El Señor nos bendiga",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Amén."
        }
      ]
    }
  ],
  "tercia": [
    {
      "id": "fixed-invocacion-inicial",
      "kicker": "Invocación inicial",
      "title": "Dios mío, ven en mi auxilio",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Dios mío, ven en mi auxilio."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Señor, date prisa en socorrerme."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén. Aleluya."
        }
      ]
    },
    {
      "id": "fixed-conclusion",
      "kicker": "Conclusión",
      "title": "Bendigamos al Señor",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Bendigamos al Señor."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Demos gracias a Dios."
        }
      ]
    }
  ],
  "sexta": [
    {
      "id": "fixed-invocacion-inicial",
      "kicker": "Invocación inicial",
      "title": "Dios mío, ven en mi auxilio",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Dios mío, ven en mi auxilio."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Señor, date prisa en socorrerme."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén. Aleluya."
        }
      ]
    },
    {
      "id": "fixed-conclusion",
      "kicker": "Conclusión",
      "title": "Bendigamos al Señor",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Bendigamos al Señor."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Demos gracias a Dios."
        }
      ]
    }
  ],
  "nona": [
    {
      "id": "fixed-invocacion-inicial",
      "kicker": "Invocación inicial",
      "title": "Dios mío, ven en mi auxilio",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Dios mío, ven en mi auxilio."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Señor, date prisa en socorrerme."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén. Aleluya."
        }
      ]
    },
    {
      "id": "fixed-conclusion",
      "kicker": "Conclusión",
      "title": "Bendigamos al Señor",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Bendigamos al Señor."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Demos gracias a Dios."
        }
      ]
    }
  ],
  "visperas": [
    {
      "id": "fixed-invocacion-inicial",
      "kicker": "Invocación inicial",
      "title": "Dios mío, ven en mi auxilio",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Dios mío, ven en mi auxilio."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Señor, date prisa en socorrerme."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén. Aleluya."
        }
      ]
    },
    {
      "id": "fixed-cantico-evangelico",
      "kicker": "Cántico evangélico",
      "title": "Magníficat, cántico de María",
      "blocks": [
        {
          "kind": "subheading",
          "marker": null,
          "text": "Lucas 1, 46-55 · Alegría del alma en el Señor"
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Proclama mi alma la grandeza del Señor,\nse alegra mi espíritu en Dios, mi salvador;\nporque ha mirado la humillación de su esclava."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Desde ahora me felicitarán todas las generaciones,\nporque el Poderoso ha hecho obras grandes por mí:\nsu nombre es santo,\ny su misericordia llega a sus fieles\nde generación en generación."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Él hace proezas con su brazo:\ndispersa a los soberbios de corazón,\nderriba del trono a los poderosos\ny enaltece a los humildes,\na los hambrientos los colma de bienes\ny a los ricos los despide vacíos."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Auxilia a Israel, su siervo,\nacordándose de la misericordia\n—como lo había prometido a nuestros padres—\nen favor de Abrahán y su descendencia por siempre."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén."
        }
      ]
    },
    {
      "id": "fixed-padre-nuestro",
      "kicker": "Padre nuestro",
      "title": "La oración del Señor",
      "blocks": [
        {
          "kind": "verse",
          "marker": null,
          "text": "Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre;\nvenga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Danos hoy nuestro pan de cada día;\nperdona nuestras ofensas,\ncomo también nosotros perdonamos\na los que nos ofenden;\nno nos dejes caer en la tentación,\ny líbranos del mal. Amén."
        }
      ]
    },
    {
      "id": "fixed-conclusion",
      "kicker": "Conclusión",
      "title": "El Señor nos bendiga",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Amén."
        }
      ]
    }
  ],
  "completas": [
    {
      "id": "fixed-invocacion-inicial",
      "kicker": "Invocación inicial",
      "title": "Dios mío, ven en mi auxilio",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "Dios mío, ven en mi auxilio."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Señor, date prisa en socorrerme."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén. Aleluya."
        }
      ]
    },
    {
      "id": "fixed-examen-de-conciencia",
      "kicker": "Examen de conciencia",
      "title": "Yo confieso",
      "blocks": [
        {
          "kind": "verse",
          "marker": null,
          "text": "Yo confieso ante Dios todopoderoso\ny ante vosotros, hermanos,\nque he pecado mucho\nde pensamiento, palabra, obra y omisión.\nPor mi culpa, por mi culpa, por mi gran culpa."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Por eso ruego a santa María, siempre Virgen,\na los ángeles, a los santos\ny a vosotros, hermanos,\nque intercedáis por mí ante Dios, nuestro Señor."
        },
        {
          "kind": "prose",
          "marker": null,
          "text": "Guarda antes un momento de silencio y repasa tu día delante del Señor."
        }
      ]
    },
    {
      "id": "fixed-cantico-evangelico",
      "kicker": "Cántico evangélico",
      "title": "Nunc dimittis, cántico de Simeón",
      "blocks": [
        {
          "kind": "subheading",
          "marker": null,
          "text": "Lucas 2, 29-32 · Cristo, luz de las naciones"
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Ahora, Señor, según tu promesa,\npuedes dejar a tu siervo irse en paz,"
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "porque mis ojos han visto a tu Salvador,\na quien has presentado ante todos los pueblos:"
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "luz para alumbrar a las naciones\ny gloria de tu pueblo Israel."
        },
        {
          "kind": "verse",
          "marker": null,
          "text": "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén."
        }
      ]
    },
    {
      "id": "fixed-bendicion",
      "kicker": "Bendición",
      "title": "Una noche tranquila",
      "blocks": [
        {
          "kind": "verse",
          "marker": "V.",
          "text": "El Señor todopoderoso nos conceda una noche tranquila y una santa muerte."
        },
        {
          "kind": "verse",
          "marker": "R.",
          "text": "Amén."
        }
      ]
    },
    {
      "id": "fixed-antifona-de-la-virgen",
      "kicker": "Antífona de la Virgen",
      "title": "Bajo tu amparo",
      "blocks": [
        {
          "kind": "verse",
          "marker": null,
          "text": "Bajo tu amparo nos acogemos,\nsanta Madre de Dios;\nno deseches las súplicas\nque te dirigimos en nuestras necesidades,\nantes bien, líbranos siempre de todo peligro,\n¡oh Virgen gloriosa y bendita!"
        }
      ]
    }
  ]
};
