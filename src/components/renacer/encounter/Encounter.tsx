/* eslint-disable @next/next/no-img-element */
import { RENACER_TOPICS } from "@/constants/renacer";
import style from "./style.module.css";

export const RenacerEncounter = () => {
  return (
    <section className={style.encounter_section}>
      <div className={style.encounter_container}>
        <img
          className={style.encounter_image}
          src="/images/renacer/hombres-1.jpg"
          alt="Renacer de Hombres 1"
          loading="lazy"
        />

        <div className={style.encounter_copy}>
          <p className={style.encounter_eyebrow}>Un encuentro contigo y con Dios</p>
          <h2 className={style.encounter_title}>
            El Dios misericordioso que te creó y que te ama sin medida.
          </h2>
          <p className={style.encounter_text}>
            El retiro Renacer está enfocado en su espiritualidad y psicología. Sin embargo, también podrás encontrarte o reencontrarte más íntimamente con el Dios misericordioso y perdonador que te creó y que te ama sin medida.
          </p>
          <ul className={style.encounter_topics}>
            {RENACER_TOPICS.map(topic => (
              <li key={topic} className={style.encounter_topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
