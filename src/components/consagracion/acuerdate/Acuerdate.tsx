/* eslint-disable @next/next/no-img-element */
import { InvocationCounter } from "../invocation-counter/InvocationCounter";
import style from "./style.module.css";

export const ConsagracionAcuerdate = () => {
  return (
    <section id="acuerdate" className={style.acuerdate_section}>
      <div className={style.acuerdate_inner}>
        <div className={style.acuerdate_copy}>
          <p className={style.acuerdate_kicker}>Oración a la Virgen</p>
          <h2 className={style.acuerdate_title}>Acuérdate</h2>
          <div className={style.acuerdate_prayer}>
            <p>Acuérdate, Nuestra Señora del Sagrado Corazón,<br/> de las maravillas que Dios hizo en ti.<br/> Te escogió como Madre de su Hijo,<br/> a quien seguiste hasta la Cruz.<br/> Te glorificó con Él escuchando con agrado<br/> tus plegarias por todos los hombres.</p>
            <p>Con más confianza en el amor<br/> del Señor y en tu intercesión,<br/> venimos contigo a las fuentes de<br/> su corazón de donde brotan para la vida del mundo,<br/> la esperanza y el perdón, la fidelidad y la salvación...</p>
            <p>Nuestra Señora del Sagrado Corazón,<br/> tú conoces nuestras necesidades:<br/> habla al Señor por nosotros y por todos los hombres.<br/> Ayúdanos a vivir en su amor;<br/> para eso, alcánzanos las gracias que le pedimos<br/> y las que nos son necesarias.<br/> Tu petición de Madre es poderosa:<br/> que Dios responda a nuestra esperanza.</p>
            <p className={style.acuerdate_amen}>Amén</p>
          </div>
        </div>

        <aside className={style.acuerdate_aside}>
          <img
            className={style.acuerdate_image}
            src="/images/consagracion/nuestra-senora.jpg"
            alt="Imagen de Nuestra Señora del Sagrado Corazón con el Niño Jesús"
            loading="lazy"
          />
          <p className={style.acuerdate_label}>Invocación · 3 veces</p>
          <p className={style.acuerdate_invocation}>
            Nuestra Señora del Sagrado Corazón, ruega por nosotros.
          </p>
          <InvocationCounter/>
        </aside>
      </div>
    </section>
  );
};
