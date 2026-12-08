/* eslint-disable @next/next/no-img-element */
import { ChapterLink } from "@/components/carisma/chapter-tabs/ChapterTabs";
import { MiniTabs } from "@/components/carisma/mini-tabs/MiniTabs";
import {
  CARISMA_CONTEMPLATION_KEYS,
  CARISMA_HEARTS,
  CARISMA_PRAYERS,
} from "@/constants/carisma";
import style from "./style.module.css";

const prayerTabs = CARISMA_PRAYERS.map(prayer => ({ id: prayer.id, label: prayer.label }));

const prayerPanels = Object.fromEntries(
  CARISMA_PRAYERS.map(prayer => [
    prayer.id,
    <div key={prayer.id} className={style.pray_card}>
      <div className={style.pray_head}>
        <span className={style.pray_number}>{prayer.number}</span>
        <h3 className={style.pray_title}>{prayer.title}</h3>
      </div>
      <div className={style.pray_body}>
        <p>{prayer.body}</p>
        {prayer.quote && <p className={style.pray_quote}>{prayer.quote}</p>}
      </div>
    </div>,
  ])
);

export const CarismaContemplation = () => {
  return (
    <div className={style.chapter}>
      {/* Intro */}
      <section className={style.block}>
        <div className={style.intro_grid}>
          <div className={style.intro_text}>
            <div className={style.label}>
              <span className={style.label_bar} aria-hidden="true" />
              1. LA CONTEMPLACIÓN
            </div>
            <p>Para comprender y vivir la vocación contemplativa y evangelizadora de la Comunidad, es necesario comprender y vivir la vocación a la transformación en Cristo.</p>
            <p>Sólo un corazón contemplativo puede ser un corazón transformado, y sólo un corazón contemplativo y transformado, puede ser un corazón que evangeliza y proclama, en la fuerza del Espíritu, la buena nueva de Cristo Vivo y Resucitado.</p>
          </div>
          <div className={style.intro_side}>
            <p className={style.statement}>Transformación y evangelización sin contemplación son imposibles.</p>
            <div className={style.keys_card}>
              <div className={style.keys_lead}>La contemplación es…</div>
              <div className={style.keys_chips}>
                {CARISMA_CONTEMPLATION_KEYS.map(key => (
                  <span key={key} className={style.keys_chip}>{key}</span>
                ))}
              </div>
              <div className={style.keys_tail}>…de la transformación que evangeliza.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote panel */}
      <section className={style.block}>
        <div className={style.quote_panel}>
          <img
            className={style.quote_image}
            src="/images/carisma/adoracion.png"
            alt="Adoración al Santísimo Sacramento"
            loading="lazy"
          />
          <div className={style.quote_text}>
            <div className={style.quote_mark} aria-hidden="true">“</div>
            <blockquote className={style.quote_blockquote}>Lo que era desde el principio, lo que hemos oído, lo que hemos visto con nuestros ojos, lo que contemplamos y palparon nuestras manos, tocante al Verbo de Vida, es lo que anunciamos, a fin de que viváis en comunión con nosotros</blockquote>
            <div className={style.quote_ref}>1 JUAN 1, 1-4</div>
          </div>
        </div>
      </section>

      {/* Hearts */}
      <section className={style.block}>
        <div className={style.label}>
          <span className={style.label_bar} aria-hidden="true" />
          SI ERES SIERVO DE CRISTO VIVO, NECESITAS
        </div>
        <h2 className={style.h2}>un corazón contemplativo</h2>
        <ul className={style.hearts}>
          {CARISMA_HEARTS.map(heart => (
            <li key={heart.number} className={style.heart}>
              <span className={style.heart_number}>{heart.number}</span>
              <span className={style.heart_text}>{heart.text}</span>
            </li>
          ))}
        </ul>
        <p className={style.text}>Por eso, si eres Siervo de Cristo Vivo, necesitas un corazón contemplativo, un corazón que escuche, un corazón que obedezca, un corazón que sea transformado. Necesitas ser un corazón que ora. Y la oración está ya dentro de ti, porque el Espíritu Santo habita en ti. Descubre su presencia en tu interior. No apagues el Espíritu. No entristezcas el Espíritu. El viene en ayuda de tu debilidad e inspira la oración en ti.</p>
      </section>

      {/* Prayer paths */}
      <section className={style.block}>
        <div className={style.pray_panel}>
          <div className={style.label}>
            <span className={style.label_bar} aria-hidden="true" />
            LOS CAMINOS DE LA ORACIÓN
          </div>
          <h2 className={style.h2}>De lo personal a la Eucaristía</h2>
          <div className={style.pray_tabs}>
            <MiniTabs tabs={prayerTabs} panels={prayerPanels} label="Los caminos de la oración" />
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className={`${style.block} ${style.closing}`}>
        <p className={style.text}>La Comunidad Siervos de Cristo Vivo no puede &quot;permanecer fiel al misterio de su nacimiento&quot; si no permanece fiel -viviendo por la oración su vocación contemplativa- a los sentimientos del Corazón de Cristo en los que tiene su origen, su fuerza y su vida. Solamente puede proclamar el Evangelio &quot;en el Cenáculo y desde el Cenáculo&quot;, es decir, en la fuerza del Espíritu, si permanece fiel a su vocación primera, la oración y la contemplación.</p>
        <p className={style.closing_statement}>Sólo un corazón contemplativo y transformado puede ser un corazón evangelizador.</p>
        <ChapterLink to="evangelizacion">Continuar: 2. La Evangelización →</ChapterLink>
      </section>
    </div>
  );
};
