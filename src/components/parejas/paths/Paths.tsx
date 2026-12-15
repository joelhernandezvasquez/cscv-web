import { PAREJAS_CHIPS, PAREJAS_RETIRO_GOALS } from "@/constants/parejas";
import style from "./style.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

export const ParejasPaths = () => {
  return (
    <section id="caminos" className={style.paths_section}>
      <div className={style.paths_container}>
        <div className={style.paths_head}>
          <h2 className={style.paths_title}>
            Dos maneras de caminar <span className={style.paths_title_accent}>juntos.</span>
          </h2>
          <p className={style.paths_lead}>
            Vengan una vez al mes, o regálense un fin de semana entero para su relación.
          </p>
        </div>

        <div className={style.paths_cards}>
          <article className={`${style.paths_card} ${style.paths_card_month}`}>
            <div className={style.paths_card_top}>
              <span className={style.paths_card_eyebrow}>Cada mes</span>
              <span className={style.paths_card_num}>01</span>
            </div>
            <h3 className={style.paths_card_title}>Encuentro mensual de oración</h3>
            <p className={style.paths_card_text}>
              Nos reunimos como parejas para orar juntos, compartir la Palabra de Dios y nuestras experiencias de vida, y pedir que el Espíritu Santo nos renueve en el amor de esposos y en nuestro compromiso conyugal.
            </p>
            <ul className={style.paths_chips}>
              {PAREJAS_CHIPS.map(chip => (
                <li key={chip} className={style.paths_chip}>{chip}</li>
              ))}
            </ul>
            <div className={style.paths_when}>
              <div className={style.paths_when_item}>
                <span className={style.paths_when_label}>Cuándo</span>
                <strong>Tercer sábado de mes</strong>
              </div>
              <div className={style.paths_when_item}>
                <span className={style.paths_when_label}>Horario</span>
                <strong>7:30 pm – 10:00 pm</strong>
              </div>
            </div>
          </article>

          <article className={`${style.paths_card} ${style.paths_card_retreat}`}>
            <div className={style.paths_card_top}>
              <span className={style.paths_card_eyebrow}>Un fin de semana</span>
              <span className={style.paths_card_num}>02</span>
            </div>
            <h3 className={style.paths_card_title}>Retiro de parejas</h3>
            <p className={style.paths_card_text}>
              Un retiro de fin de semana en la línea de la sanación interior, para ayudar a las parejas a crecer juntas.
            </p>
            <ol className={style.paths_goals}>
              {PAREJAS_RETIRO_GOALS.map((goal, i) => (
                <li key={goal} className={style.paths_goal}>
                  <span className={style.paths_goal_num}>{pad(i + 1)}</span>
                  <span className={style.paths_goal_text}>{goal}</span>
                </li>
              ))}
            </ol>
            <a className={style.paths_cta} href="#event-list">Ver próximo retiro →</a>
          </article>
        </div>
      </div>
    </section>
  );
};
