import { RENACER_PILLARS, RENACER_WEEKEND } from "@/constants/renacer";
import style from "./style.module.css";

export const RenacerHealing = () => {
  return (
    <section id="renacer" className={style.healing_section}>
      <div className={style.healing_container}>
        <div className={style.healing_head}>
          <p className={style.healing_eyebrow}>Sanación interior</p>
          <h2 className={style.healing_title}>
            Todos llevamos cargas… aunque a veces no nos damos cuenta.
          </h2>
          <p className={style.healing_text}>
            El Renacer es un retiro de sanación interior que brinda la Comunidad Siervos de Cristo Vivo (CSCV), a hombres y a mujeres por separado, durante un fin de semana en que se internan desde el viernes en la noche hasta el domingo al caer la tarde. Es una experiencia inolvidable destinada a redescubrir la alegría en medio de las pruebas mediante enseñanzas, testimonios y dinámicas que te llevarán a hacerte consciente de tu realidad de vida, además de obtener la sanación de tus heridas emocionales.
          </p>
        </div>

        <ul className={style.healing_pillars}>
          {RENACER_PILLARS.map(pillar => (
            <li key={pillar.number} className={style.healing_pillar_item}>
              <article className={style.healing_pillar}>
                <div className={style.healing_pillar_top}>
                  <span className={style.healing_pillar_number}>{pillar.number}</span>
                  <span className={style.healing_pillar_icon} aria-hidden="true">{pillar.icon}</span>
                </div>
                <h3 className={style.healing_pillar_title}>{pillar.title}</h3>
                <p className={style.healing_pillar_text}>{pillar.text}</p>
              </article>
            </li>
          ))}
        </ul>

        <div className={style.healing_weekend}>
          <p className={style.healing_weekend_label}>Un fin de semana de retiro</p>
          <ol className={style.healing_steps}>
            {RENACER_WEEKEND.map(step => (
              <li key={step.day} className={style.healing_step}>
                <span className={style.healing_step_dot} aria-hidden="true"/>
                <span className={style.healing_step_day}>{step.day}</span>
                <span className={style.healing_step_detail}>{step.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
