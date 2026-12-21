import style from "./style.module.css";

export const ReadingsError = () => {
  return (
    <section className={style.error_section} aria-live="polite">
      <div className={style.error_card}>
        <h2 className={style.error_title}>No pudimos cargar las lecturas de este día.</h2>
        <p className={style.error_text}>Puedes verlas directamente en Vatican News.</p>
        <a
          className={style.error_link}
          href="https://www.vaticannews.va/es/evangelio-de-hoy.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver en Vatican News →
        </a>
      </div>
    </section>
  );
};
