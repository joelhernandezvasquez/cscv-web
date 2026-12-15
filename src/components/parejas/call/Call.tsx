import style from "./style.module.css";

export const ParejasCall = () => {
  return (
    <section className={style.call_section}>
      <div className={style.call_container}>
        <div className={style.call_quote_col}>
          <span className={style.call_eyebrow}>Nuestro llamado</span>
          <span className={style.call_mark} aria-hidden="true">“</span>
          <p className={style.call_quote}>
            Creados a imagen y semejanza de Dios, el hombre y la mujer tienen un papel muy importante en el plan de Dios para la gran familia humana.
          </p>
        </div>

        <div className={style.call_text_col}>
          <p>
            Ambos han sido llamados para ser <strong>bendición el uno al otro</strong> en su relación conyugal y para sus hijos.
          </p>
          <p>
            La realidad es que mantener una relación sana en el matrimonio o vida de pareja no es fácil. Por eso nos reunimos: es una oportunidad que Dios nos da para construir una vida matrimonial y relación de pareja sana y fortalecida con su amor misericordioso.
          </p>
        </div>
      </div>
    </section>
  );
};
