/* eslint-disable @next/next/no-img-element */
import { ChapterLink } from "@/components/carisma/chapter-tabs/ChapterTabs";
import { FlipCard } from "@/components/carisma/flip-card/FlipCard";
import { CARISMA_FLIPS } from "@/constants/carisma";
import style from "./style.module.css";

export const CarismaEvangelization = () => {
  return (
    <div className={style.chapter}>
      {/* Intro */}
      <section className={style.block}>
        <div className={style.intro_grid}>
          <div className={style.intro_text}>
            <div className={style.label}>
              <span className={style.label_bar} aria-hidden="true" />
              2. LA EVANGELIZACIÓN
            </div>
            <p className={style.lead}>“Llamados para estar con Él, y para ser enviados a predicar con poder”</p>
            <p>La segunda vocación de la Comunidad Siervos de Cristo Vivo, según los Estatutos, es &quot;la evangelización, como testigos de Jesucristo muerto y resucitado, a través de todos los medios&quot; (Estatutos 1.5.2.). La Comunidad participa así, conscientemente, de la vocación de toda la Iglesia que, en palabras de Pablo VI, &quot;existe para evangelizar&quot; (E. N.14), un evangelizar que es fruto del <strong>«ser llamados para estar con Él, y para ser enviados a predicar con poder» (Marcos 3, 13-14).</strong></p>
          </div>
          <img
            className={style.image}
            src="/images/carisma/miembros.jpg"
            alt="Miembros de la Comunidad"
            loading="lazy"
          />
        </div>
      </section>

      {/* Assembly */}
      <section className={style.block}>
        <div className={style.assembly}>
          <img
            className={style.image}
            src="/images/carisma/asamblea.jpg"
            alt="Asamblea de alabanza"
            loading="lazy"
          />
          <p className={style.text}>&quot;Sólo un corazón contemplativo y transformado, decíamos al hablar de la contemplación, puede ser un corazón que evangeliza y proclama en la fuerza del Espíritu, la buena nueva de Cristo Resucitado&quot;. Y la experiencia de la Comunidad es, en este aspecto, como en tantos otros, una experiencia llena de gozo y de humilde acción de gracias y, a la vez, profundamente comprometedora para el futuro de mayor fidelidad a esta triple vocación.</p>
        </div>
      </section>

      {/* Thanksgiving statement */}
      <section className={style.block}>
        <div className={style.thanks_panel}>
          <p className={style.thanks_text}>Verdaderamente <span className={style.thanks_verse}>« el Señor ha estado grande con nosotros y estamos alegres »</span> <span className={style.thanks_ref}>(Salmo 126, 3)</span> y, por eso, brota de nuestro corazón una honda acción de gracias por la forma superabundante en que ha confirmado con sus frutos esta vocación evangelizadora.</p>
        </div>
      </section>

      {/* New evangelization + flip cards */}
      <section className={`${style.block} ${style.closing}`}>
        <div className={style.label}>
          <span className={style.label_bar} aria-hidden="true" />
          NUEVA EVANGELIZACIÓN
        </div>
        <h2 className={style.h2}>Hombres y mujeres de oración, poderosos en oración</h2>
        <p className={style.text}>Lo que la Iglesia necesita para esta nueva evangelización hoy no son solamente mejores planes, proyectos, ni nueva organización; de lo que tiene necesidad la Iglesia en la actualidad es de hombres y mujeres que puedan ser utilizados por el Espíritu Santo: hombres y mujeres de oración, poderosos en oración.</p>

        <div className={style.flip_hint}>
          El Espíritu Santo… <span className={style.flip_hint_action}>toca cada tarjeta</span>
        </div>
        <div className={style.flips}>
          {CARISMA_FLIPS.map(flip => (
            <FlipCard key={flip.front} front={flip.front} back={flip.back} />
          ))}
        </div>

        <div className={style.next}>
          <ChapterLink to="transformacion">Continuar: 3. La Transformación →</ChapterLink>
        </div>
      </section>
    </div>
  );
};
