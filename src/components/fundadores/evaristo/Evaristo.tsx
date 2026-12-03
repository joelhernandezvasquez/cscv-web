/* eslint-disable @next/next/no-img-element */
import { EVARISTO_FACTS, EVARISTO_VALUES } from "@/constants/fundadores";
import { StoryItem } from "../story-item/StoryItem";
import style from "./style.module.css";

export const FundadoresEvaristo = () => {
  return (
    <div className={style.evaristo_root}>
      <section className={style.evaristo_intro}>
        <div className={style.evaristo_intro_grid}>
          <div className={style.evaristo_photo}>
            <span className={style.evaristo_photo_block} aria-hidden="true" />
            <img
              className={style.evaristo_photo_img}
              src="/images/fundadores/evaristo.png"
              alt="Diácono Evaristo Guzmán"
              loading="lazy"
            />
          </div>

          <div>
            <span className={style.evaristo_tag}>Diácono</span>
            <h2 className={style.evaristo_name}>Evaristo Guzmán Hilario</h2>
            <p className={style.evaristo_tagline}>
              El Diácono de la palabra de fuego, el siervo de la proclamación poderosa.
            </p>
            <ul className={style.evaristo_facts}>
              {EVARISTO_FACTS.map(fact => (
                <li key={fact.label} className={style.evaristo_fact}>
                  <span className={style.evaristo_fact_label}>{fact.label}</span>
                  <span className={style.evaristo_fact_value}>{fact.value}</span>
                  {fact.detail && <span className={style.evaristo_fact_detail}>{fact.detail}</span>}
                </li>
              ))}
            </ul>
            <ul className={style.evaristo_values}>
              {EVARISTO_VALUES.map(value => (
                <li key={value} className={style.evaristo_value}>{value}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={style.evaristo_story}>
        <h3 className={style.evaristo_label}>Su historia</h3>

        <StoryItem number="01" title="El origen de la Comunidad" defaultOpen>
          <p>
            {`Nace en los sentimientos del Sagrado Corazón de Jesús por el hombre, los cuales inspiraron al Siervo de Dios Padre Emiliano Tardif, M.S.C., al Diácono Evaristo Guzmán Hilario (ambos de feliz memoria) y María Armenteros Malla. Luego de ocho años de experiencia en el Amor de Dios y en la predicación, a fundar una comunidad que fuera contemplativa y evangelizadora, y cuyo trabajo tenga su centro y fortaleza en el corazón de aquel que dice "Sin mi no pueden hacer nada" (Juan 15,5).`}
          </p>
          <p>
            Lo conocimos hace años y lo volvimos a encontrar en el año 1985, cuando se inauguró en la ciudad de Santo Domingo, la Casa de la Anunciación, bajo los auspicios de la Comunidad Siervos de Cristo Vivo, fundada por el Padre Emiliano Tardif, m.s.c.., María Armenteros y el propio Evaristo. Comunidad de fe y esperanza, unida en tres propósitos esenciales, tres finalidades: Adoración a la Eucaristía, Evangelización y Transformación en Cristo.
          </p>
          <p>
            Durante todo este tiempo, en que afortunadamente coincidimos con él en la CSCV, (veinte años), vimos a Evaristo crecer incesantemente en la dimensión de estas tres finalidades: Amor a la Eucaristía; Evangelizador a toda prueba; y en la propia transformación en Cristo.
          </p>
        </StoryItem>

        <StoryItem number="02" title="Sus carismas y su testimonio">
          <p>
            Los carismas extraordinarios: profecía, sanación, lenguas, etc., que en él correrían como un torrente inagotable, puestos al servicio de la comunidad, fueron aumentando en el ámbito trascendente del auxilio y el amor a los pobres.
          </p>
          <p>
            Su testimonio personal, impactante, esplendente, limpio. Era capaz de sacudir la asamblea por el paso evidente del Espíritu Santo, de una forma tan portentosa, que a seguidas nuestras mentes se llenaban con la pregunta.
          </p>
          <blockquote className={style.evaristo_quote}>
            ¿Quién es de veras este hombre? ¿Qué se trae Dios con él, que lo usa de forma tan magnífica?
          </blockquote>
          <p>
            Nunca perdió su ardor inicial; ni se marchitó en él, el frescor de su verbo apasionado, y la radicalidad de su compromiso en Cristo. Aumentó en estatura en el dominio y conocimiento de la Palabra de Dios. Se hizo prodigo en obras; acogió todos los dones del Espíritu. Grande en las pruebas y sufrimientos. Inmenso en el perdón. De él podría decirse que pasó por este mundo haciendo mucho bien.
          </p>
        </StoryItem>

        <StoryItem number="03" title="Nueva Evangelización">
          <p>
            Nueva Evangelización –diría Papa San Juan Pablo II—nueva en sus métodos, nueva en su ardor, nueva en su expresión. Y acaso estas palabras esclarecidas del Gran Santo Padre, estén encarnadas en lo que fue precisamente la persona y la vida de Evaristo Guzmán.
          </p>
          <p>
            Del fogón de Dios saltó una chispa, nació un lucero, que, con su anuncio de Siervo de Cristo Vivo, iluminaría y esclarecería en todo el mundo muchos corazones que estaban en tinieblas. Muchos prisioneros, atados y encadenados, se liberarían de los cepos del pecado y la opresión. Nueva Evangelización, diría el Venerado Papa Juan Pablo II, nueva en sus métodos, nueva en su ardor, nueva en su expresión.
          </p>
          <p>
            En la reciedumbre de Evaristo, en su autenticidad a toda prueba, encontramos las evidencias, para afirmar que son las grandes personalidades las que mueven una época; y, que su actividad en la Iglesia Católica sería la expresión de un patrón, la manifestación de un arquetipo del Evangelizador requerido para estos tiempos. Siglo XXI que ya en sus inicios está matizado por el culto al placer y la despersonalización del hombre; impregnado de secularismo y descreimiento. Con pérdida de los contenidos humanísticos, que dan paso al materialismo y a la ausencia de valores espirituales.
          </p>
        </StoryItem>

        <StoryItem number="04" title="Esposo y padre">
          <p>
            Independientemente de su liderazgo empresarial en la sociedad civil de este pueblo y de su generosidad para todos los que lo conocieron. En la vida familiar, Buen Padre; Esposo Solícito. Porque vamos al matrimonio más para amar que para ser amados. Logró el culmen de todo hombre: hacer feliz a la mujer amada. Yolanda, su compañera fiel, infatigable… de tantos años. La columna de este servidor de todos. La yunta buena, que marca el paso de los laicos trabajadores del Evangelio.
          </p>
        </StoryItem>

        <StoryItem number="05" title="Una luz que nunca se apagará">
          <p>
            Nagua pierde uno de sus hijos más queridos. Nagua esta triste ¡Y cómo no! Pero, al mismo tiempo, ¡Oh bendita contradicción!, Nagua ha ganado un lucero muy grande. Se ha encendido una gran luz perenne; un destello, al que habrá de auscultar cuantas veces se pretenda buscar un modelo de lo que es la conducta de los Discípulos de Cristo.
          </p>
          <p>
            Parafraseando al profeta Isaías, decimos a todo pulmón esta tarde: ¡República, despójate de tu manto de tristeza!, no te olvides de que los que se fatigan por el Bien, los que educan para la Justicia –y ese es el caso de nuestro querido Evaristo—sus nombres resplandecerán perpetuamente en el firmamento como las estrellas.
          </p>
          <p>
            Y estas palabras se hacen vida hoy, se evidencian aquí en Nagua, ya que, Evaristo Guzmán, el Diácono de la palabra de fuego, el siervo de la proclamación poderosa, confirmada por los signos del Espíritu de Dios, es una luz que, en la Gloria de Dios, nunca se apagará.
          </p>
        </StoryItem>
      </section>

      <section className={style.evaristo_banner_section}>
        <div className={style.evaristo_banner}>
          <img
            className={style.evaristo_banner_img}
            src="/images/fundadores/comunidad.png"
            alt="Comunidad Siervos de Cristo Vivo Brooklyn"
            loading="lazy"
          />
          <div className={style.evaristo_banner_overlay}>
            <p className={style.evaristo_banner_statement}>
              Una luz que, en la Gloria de Dios, nunca se apagará.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
