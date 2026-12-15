import style from "./style.module.css";

export const RenacerFoundation = () => {
  return (
    <section className={style.foundation_section}>
      <div className={style.foundation_container}>
        <p className={style.foundation_eyebrow}>Fundamento espiritual del retiro</p>
        <blockquote className={style.foundation_quote}>
          “Venid a mí todos los que estáis fatigados y sobrecargados, y yo os daré <span className={style.foundation_accent}>descanso</span>.”
        </blockquote>
        <p className={style.foundation_ref}>Mateo 11, 28</p>

        <div className={style.foundation_body}>
          <p>
            Todos, de una u otra forma, llevamos cargas de las cuales, por más que intentamos, no podemos liberarnos. Por eso, este mandato de Jesús fue la inspiración para ofrecer un espacio de reflexión personal que nos permita identificar y entregar estas cargas al Señor.
          </p>
          <p>
            Este Retiro busca este objetivo apoyándose en la fuerza del testimonio individual y en la unción del Espíritu Santo, tal como dice San Pablo:
          </p>
          <div className={style.foundation_box}>
            <p className={style.foundation_box_text}>
              “Mi palabra y mi predicación no se apoyaban en persuasivos discursos de sabiduría, sino en la demostración del Espíritu y de su poder para que vuestra fe se fundase, no en sabiduría de hombres, sino en el poder de Dios.”
            </p>
            <p className={style.foundation_box_ref}>1 Corintios 2, 4-5</p>
          </div>
        </div>
      </div>
    </section>
  );
};
