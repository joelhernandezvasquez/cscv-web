/* eslint-disable @next/next/no-img-element */
import style from "./style.module.css";

export const EscuelaCall = () => {
  return (
    <section className={style.call_section}>
      <div className={style.call_grid}>
        <div className={style.call_photo}>
          <span className={style.call_photo_block} aria-hidden="true"/>
          <img
            className={style.call_photo_img}
            src="/images/escuela/tardif.png"
            alt="Padre Emiliano Tardif"
            loading="lazy"
          />
          <div className={style.call_caption}>
            <span className={style.call_caption_name}>P. Emiliano Tardif</span>
            <span className={style.call_caption_role}>Siervo de Dios · m.s.c.</span>
          </div>
        </div>

        <div className={style.call_body}>
          <p className={style.call_eyebrow}>El llamado</p>
          <h2 className={style.call_title}>
            “Vayan por todo el mundo, anuncien la Buena Noticia a toda la creación”
          </h2>
          <p className={style.call_ref}>Mateo 28, 19</p>

          <div className={style.call_text}>
            <p>
              La CSCV es una comunidad evangelizadora y esta misma vocación la impulsa a preparar a sus miembros cada día mejor para vivir intensamente la misma que consiste en la adoración al Santísimo y luego en la proclamación del Evangelio.
            </p>
            <p>
              La Escuela de Evangelización responde al llamado de su Santidad San Juan Pablo II a una Nueva Evangelización, para lo cual se requiere “incentivar una formación integral, gradual y permanente de los laicos mediante organismos que faciliten la ‘Formación de Formadores’ y programen cursos y escuelas diocesanas y nacionales” (IV CELAM/Santo Domingo No. 9, Principal Lineal Pastoral).
            </p>
            <p>
              De esta manera se pretende lograr un surgimiento de escuelas en las que se formen muchos evangelizadores. Así se colabora a crear una conciencia cada vez más fuerte de la misión mandataria que la Iglesia ha recibido.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
