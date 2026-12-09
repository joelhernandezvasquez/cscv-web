import { ESCUELA_PURPOSE } from "@/constants/escuela";
import style from "./style.module.css";

const CARD_VARIANTS = [style.purpose_card_light, style.purpose_card_red, style.purpose_card_ink];

export const EscuelaPurpose = () => {
  return (
    <section className={style.purpose_section}>
      <p className={style.purpose_eyebrow}>Propósito</p>
      <h2 className={style.purpose_title}>El propósito de la escuela no es dar cursos aislados</h2>

      <ol className={style.purpose_grid}>
        {ESCUELA_PURPOSE.map((item, index) => (
          <li key={item.number} className={`${style.purpose_card} ${CARD_VARIANTS[index]}`}>
            <div className={style.purpose_card_head}>
              <span className={style.purpose_number}>{item.number}</span>
              <span className={style.purpose_rule} aria-hidden="true"/>
            </div>
            <h3 className={style.purpose_card_title}>{item.title}</h3>
            <p className={style.purpose_card_text}>{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};
