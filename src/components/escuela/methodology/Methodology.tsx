/* eslint-disable @next/next/no-img-element */
import style from "./style.module.css";

export const EscuelaMethodology = () => {
  return (
    <section className={style.method_section}>
      <div className={style.method_grid}>
        <div>
          <p className={style.method_eyebrow}>Metodología</p>
          <h2 className={style.method_title}>
            ¡A evangelizar se aprende <span className={style.method_title_accent}>evangelizando!</span>
          </h2>

          <div className={style.method_text}>
            <p>
              Nuestra metodología es activa y participativa donde el alumno es participante y es quien marca el ritmo de proceso de enseñanza. Las dinámicas y actividades de cada tema son una forma privilegiada de asimilar, profundizar y vivir la enseñanza.
            </p>
            <p>
              El éxito de la Evangelización depende del poder de Dios y no de las fuerzas humanas. Por eso, la espiritualidad de nuestra escuela está centrada en la Adoración al Santísimo Sacramento y la Evangelización.
            </p>
          </div>
        </div>

        <figure className={style.method_figure}>
          <img
            className={style.method_image}
            src="/images/escuela/emaus.jpg"
            alt="Curso Emaús, Escuela de Evangelización"
            loading="lazy"
          />
          <figcaption className={style.method_caption}>“Laboratorios de Evangelizadores”</figcaption>
        </figure>
      </div>
    </section>
  );
};
