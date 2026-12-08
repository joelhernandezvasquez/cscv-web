/* eslint-disable @next/next/no-img-element */
import { ChapterLink } from "@/components/carisma/chapter-tabs/ChapterTabs";
import { MiniTabs } from "@/components/carisma/mini-tabs/MiniTabs";
import {
  CARISMA_AMBAS,
  CARISMA_REFLEJO,
  CARISMA_SERVANT,
  CARISMA_STATUTES,
} from "@/constants/carisma";
import style from "./style.module.css";

const statuteTabs = CARISMA_STATUTES.map(item => ({ id: item.id, label: item.label }));
const statutePanels = Object.fromEntries(
  CARISMA_STATUTES.map(item => [item.id, <p key={item.id} className={style.mini_text}>{item.text}</p>])
);

const servantTabs = CARISMA_SERVANT.map(item => ({ id: item.id, label: item.label }));
const servantPanels = Object.fromEntries(
  CARISMA_SERVANT.map(item => [item.id, <p key={item.id} className={style.servant_quote}>{item.text}</p>])
);

export const CarismaTransformation = () => {
  return (
    <div className={style.chapter}>
      {/* Intro */}
      <section className={style.block}>
        <div className={style.intro_grid}>
          <div className={style.intro_text}>
            <div className={style.label}>
              <span className={style.label_bar} aria-hidden="true" />
              3. LA TRANSFORMACIÓN
            </div>
            <p>La vida nueva en el Espíritu es fruto de la transformación en Cristo y, a la vez, la transformación en Cristo es fruto de la vida nueva en el Espíritu. En el fondo, vida nueva y transformación se identifican.</p>

            <ul className={style.ambas}>
              {CARISMA_AMBAS.map(item => (
                <li key={item} className={style.ambas_row}>
                  <span className={style.ambas_tag}>AMBAS</span>
                  <span className={style.ambas_text}>{item}</span>
                </li>
              ))}
            </ul>

            <div className={style.statutes}>
              <div className={style.statutes_label}>SEGÚN LOS ESTATUTOS</div>
              <MiniTabs tabs={statuteTabs} panels={statutePanels} label="Según los Estatutos" />
            </div>
          </div>

          <div className={style.intro_media}>
            <img
              className={style.image}
              src="/images/carisma/liturgia.png"
              alt="Celebración litúrgica"
              loading="lazy"
            />
            <p className={style.text}>Por tanto, cada Siervo se compromete a aspirar consciente y permanentemente a que toda su vida se vaya transformando radicalmente, es decir, desde sus raíces, hasta llegar a ser, aún en medio de la inevitable debilidad y pobreza nuestra, una presencia viva de Cristo por la acción del Espíritu Santo.</p>
          </div>
        </div>
      </section>

      {/* Samaná */}
      <section className={style.block}>
        <div className={style.samana_panel}>
          <div className={style.samana_text}>
            <div className={style.label}>
              <span className={style.label_bar} aria-hidden="true" />
              SAMANÁ · NOVIEMBRE 1982
            </div>
            <h2 className={style.h2}>Ser un siervo de todos</h2>
            <div className={style.samana_tabs}>
              <MiniTabs tabs={servantTabs} panels={servantPanels} label="Ser un siervo de todos" />
            </div>

            <details className={style.full}>
              <summary className={style.full_summary}>
                <span className={style.full_open}>Leer el texto completo</span>
                <span className={style.full_close}>Ocultar el texto completo</span>
              </summary>
              <p className={style.full_body}>En Samaná, en noviembre de 1982, el Señor nos habló claramente: &quot;Yo no los llamo &apos;siervos&apos; como el concepto que tiene el mundo. El siervo para el mundo es un hombre-esclavo. Es un hombre que es siervo por el egoísmo de los demás. Pero el Siervo de Cristo Vivo es un siervo que se ha hecho esclavo voluntariamente. Es siervo por amor, que no es lo mismo. Por eso, no separen la palabra &apos;siervo&apos; de la nomenclatura &apos;Siervos de Cristo Vivo&apos; &quot;. Hay que entender que no quisiéramos menospreciar el título de &quot;amigo&quot; ofrecido por el Amigo que nos había dado a conocer todo lo que había oído de Su Padre (cf. Juan 15, 15); pero con San Agustín, estamos diciendo: &quot;Tú puedes llamarme amigo, yo me reconozco siervo&quot;. Estamos voluntariamente haciéndonos esclavos. No rechazamos el honor de ser llamados amigos, pero preferimos elegir un honor más grande todavía: de ser siervos de Él, que vive para siempre.</p>
            </details>

            <p className={style.samana_question}>¿Hay algo más grande que servir al Dios vivo?</p>
          </div>
          <img
            className={style.samana_image}
            src="/images/carisma/sagrado-corazon.png"
            alt="Sagrado Corazón de Jesús"
            loading="lazy"
          />
        </div>
      </section>

      {/* San Francisco */}
      <section className={`${style.block} ${style.closing}`}>
        <div className={style.label}>
          <span className={style.label_bar} aria-hidden="true" />
          SAN FRANCISCO DE ASÍS, NUESTRO PATRONO
        </div>
        <h2 className={style.h2}>Como reflejo de la presencia viva de Jesucristo en el mundo</h2>

        <ul className={style.reflejo}>
          {CARISMA_REFLEJO.map(item => (
            <li key={item.number} className={style.reflejo_card}>
              <span className={style.reflejo_number}>{item.number}</span>
              <span className={style.reflejo_kicker}>{item.kicker}</span>
              <p className={style.reflejo_text}>{item.text}</p>
            </li>
          ))}
        </ul>

        <p className={style.final_quote}>“no era tanto un hombre de oración, sino la oración hecha hombre”</p>
        <ChapterLink to="contemplacion">↺ Volver a 1. La Contemplación</ChapterLink>
      </section>
    </div>
  );
};
