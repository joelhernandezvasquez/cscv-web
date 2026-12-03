/* eslint-disable @next/next/no-img-element */
import { MARIA_COUNTRIES, MARIA_FACTS } from "@/constants/fundadores";
import style from "./style.module.css";

export const FundadoresMaria = () => {
  return (
    <div className={style.maria_root}>
      <section className={style.maria_intro}>
        <div className={style.maria_intro_grid}>
          <div className={style.maria_photo}>
            <span className={style.maria_photo_block} aria-hidden="true" />
            <img
              className={style.maria_photo_img}
              src="/images/fundadores/maria-1.png"
              alt="María Armenteros Malla"
              loading="lazy"
            />
          </div>

          <div>
            <span className={style.maria_tag}>Asesora Permanente de la CSCV</span>
            <h2 className={style.maria_name}>María Armenteros Malla</h2>
            <p className={style.maria_alias}>
              Conocida en la Renovación Carismática como María Sangiovanni
            </p>

            <ul className={style.maria_facts}>
              {MARIA_FACTS.map(fact => (
                <li key={fact.label} className={style.maria_fact}>
                  <span className={style.maria_fact_label}>{fact.label}</span>
                  <span className={style.maria_fact_value}>{fact.value}</span>
                </li>
              ))}
            </ul>

            <p className={style.maria_bio}>
              Mujer de fe, cuyo dramático primer encuentro con el Señor en el año 1973 le lanzó a la predicación por el mundo, proclamando el amor compasivo y misericordioso del Padre. Madre de cinco hijos, mujer probada en la fe cuya vida representa un testimonio para su familia y la Comunidad de Siervos de Cristo Vivo, la cual fundó junto al Padre Emiliano Tardif, m.s.c. y al Diácono Evaristo Guzmán. Hoy día continúa su ministerio y es Asesora Permanente de la CSCV.
            </p>
          </div>
        </div>
      </section>

      <section className={style.maria_houses}>
        <h3 className={style.maria_label}>Casas de Oración y evangelización</h3>
        <ul className={style.maria_countries}>
          {MARIA_COUNTRIES.map(country => (
            <li key={country} className={style.maria_country}>{country}</li>
          ))}
        </ul>
      </section>

      <section className={style.maria_quote_section}>
        <div className={style.maria_quote_panel}>
          <img
            className={style.maria_quote_img}
            src="/images/fundadores/maria-2.png"
            alt="María Armenteros Malla"
            loading="lazy"
          />
          <div className={style.maria_quote_text}>
            <span className={style.maria_quote_mark} aria-hidden="true">“</span>
            <p className={style.maria_quote_statement}>
              No les pido que hagan muchas cosas, pero sí les pido que amen mucho.
            </p>
            <details className={style.maria_more}>
              <summary className={style.maria_more_summary}>
                <span className={style.maria_more_open}>Leer el mensaje completo</span>
                <span className={style.maria_more_close}>Ver menos</span>
              </summary>
              <p className={style.maria_more_body}>
                “Ustedes son como corona para mi cabeza. Mientras unos se afanan por acumular riquezas, ustedes se afanan por acumular tesoros para el Reino. Ustedes son mi regocijo, ustedes son mi consuelo… la obra que les encargo es, por eso, una obra de amor. Porque sólo el amor puede llegar a los hombres que me han dado la espalda… Comprendan que esto es obra mía, obra de mi sacratísimo corazón que está siempre latiendo por los hombres. Mi amor no se cansa, no se apaga, mi amor se renueva a cada instante. Mi amor es como fuego ardiente que quema lo más íntimo del corazón del hombre. De ustedes quiero que vivan una vida de amor. No les pido que hagan muchas cosas, pero sí les pido que amen mucho. Que amen hasta que se les destroce el corazón como Yo dejé que destrozaran el mío… No se propongan a hacer grandes planes. Propónganse a amar mucho. Pocas cosas, pero lo que hagan, háganlo con amor”.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
};
